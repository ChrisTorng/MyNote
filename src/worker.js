import { DurableObject } from 'cloudflare:workers';

const DAY = 86400000;
const SESSION_DAYS = 180;
function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers }
  });
}
function fail(message, status = 400) { return json({ error: message }, status); }
function hashHex(bytes) { return [...new Uint8Array(bytes)].map(n => n.toString(16).padStart(2, '0')).join(''); }
async function sha256(text) {
  return hashHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
}
function equalHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== 64 || b.length !== 64) return false;
  let diff = 0;
  for (let i = 0; i < 64; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
function cookieValue(request) {
  const cookie = request.headers.get('cookie') || '';
  const match = cookie.match(/(?:^|;\s*)mynote_session=([A-Za-z0-9_-]{40,100})/);
  return match ? match[1] : null;
}
function sessionCookie(token, path = '/') {
  return 'mynote_session=' + token + '; Path=' + path + '; HttpOnly; Secure; SameSite=Strict; Max-Age=' + (SESSION_DAYS * 86400);
}
function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function lineChanges(base, next) {
  let p=0,e=0;
  while(p<base.length&&p<next.length&&base[p]===next[p])p++;
  while(e<base.length-p&&e<next.length-p&&base[base.length-1-e]===next[next.length-1-e])e++;
  const a=base.slice(p,base.length-e),b=next.slice(p,next.length-e);
  if(!a.length&&!b.length)return [];
  if(!a.length||!b.length|| (a.length+1)*(b.length+1)>1000000)
    return [{start:p,end:p+a.length,lines:b}];
  const width=b.length+1,dp=new Uint32Array((a.length+1)*width);
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)
    dp[i*width+j]=a[i]===b[j]?1+dp[(i+1)*width+j+1]:Math.max(dp[(i+1)*width+j],dp[i*width+j+1]);
  let i=0,j=0,h=null;const out=[];
  function change(){if(!h)h={start:p+i,end:p+i,lines:[]};}
  function finish(){if(h){out.push(h);h=null;}}
  while(i<a.length||j<b.length){
    if(i<a.length&&j<b.length&&a[i]===b[j]){finish();i++;j++;}
    else if(j<b.length&&(i===a.length||dp[i*width+j+1]>dp[(i+1)*width+j])){change();h.lines.push(b[j++]);}
    else{change();i++;h.end=p+i;}
  }
  finish();return out;
}

function overlap(a,b){
  if(a.start===a.end&&b.start===b.end)return a.start===b.start;
  if(a.start===a.end)return b.start<a.start&&a.start<b.end;
  if(b.start===b.end)return a.start<b.start&&b.start<a.end;
  return Math.max(a.start,b.start)<Math.min(a.end,b.end);
}

function applyLines(base, start, end, changes){
  let cursor=start;const out=[];
  for(const h of changes){for(const line of base.slice(cursor,h.start))out.push(line);for(const line of h.lines)out.push(line);cursor=h.end;}
  for(const line of base.slice(cursor,end))out.push(line);return out;
}

function conflictLines(winner,loser,line){
  const out=[];
  for(const h of lineChanges(winner,loser)){
    if(h.lines.length)for(const line of h.lines)out.push(line);
    if(h.end>h.start&&!h.lines.length)out.push("[Other edit removed "+(h.end-h.start)+" line(s) near line "+(line+h.start+1)+"]");
  }
  return out;
}

function mergeNoteText(base,remote,local,preferLocal){
  if(remote===local)return {content:remote,conflicts:[]};
  if(base===null){
    const winner=preferLocal?local:remote,loser=preferLocal?remote:local;
    return {content:winner,conflicts:conflictLines(winner.split('\n'),loser.split('\n'),0)};
  }
  if(remote===base)return {content:local,conflicts:[]};
  if(local===base)return {content:remote,conflicts:[]};
  const lines=base.split('\n');
  const changes=[...lineChanges(lines,remote.split('\n')).map(h=>({...h,side:0})),
                 ...lineChanges(lines,local.split('\n')).map(h=>({...h,side:1}))]
    .sort((a,b)=>a.start-b.start||a.end-b.end||a.side-b.side);
  const groups=[];
  for(const h of changes){
    const last=groups[groups.length-1];
    if(last&&last.some(x=>overlap(x,h)))last.push(h);else groups.push([h]);
  }
  const out=[],conflicts=[];let cursor=0;
  for(const group of groups){
    const start=Math.min(...group.map(h=>h.start)),end=Math.max(...group.map(h=>h.end));
    for(const line of lines.slice(cursor,start))out.push(line);
    const r=group.filter(h=>h.side===0),l=group.filter(h=>h.side===1);
    if(!r.length||!l.length){for(const line of applyLines(lines,start,end,group))out.push(line);}
    else{
      const a=applyLines(lines,start,end,r),b=applyLines(lines,start,end,l);
      if(JSON.stringify(a)===JSON.stringify(b)){for(const line of a)out.push(line);}
      else{
        const winner=preferLocal?b:a,loser=preferLocal?a:b;
        for(const line of winner)out.push(line);for(const line of conflictLines(winner,loser,start))conflicts.push(line);
      }
    }
    cursor=end;
  }
  for(const line of lines.slice(cursor))out.push(line);
  return {content:out.join('\n'),conflicts};
}

async function forward(stub, path, method = 'GET', body, headers = {}) {
  const init = { method, headers };
  if (body !== undefined) {
    init.body = JSON.stringify(body);
    init.headers = { ...headers, 'content-type': 'application/json' };
  }
  return stub.fetch(new Request('https://mynote.internal' + path, init));
}
function safeName(input) { return String(input || '').trim().slice(0, 50) || 'My device'; }

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      const path = url.pathname;
      const pagesOrigin = url.hostname.startsWith('mynote-api.')
        ? 'https://mynote.' + url.host.slice('mynote-api.'.length)
        : null;
      if (path.startsWith('/api/')) return await serveApi(request, env, url, pagesOrigin);
      // Keep legacy API clients working until installed Android apps have migrated.
      // The browser interface is hosted exclusively on GitHub Pages.
      if (!pagesOrigin && (path === '/' || path === '/index.html' || path === '/quick-add' || path === '/quick-add/')) {
        return new Response('MyNote has moved to https://mynote.christorng.idv.tw/', {
          status: 410, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' }
        });
      }
      return fail('Not found', 404);
    } catch {
      return fail('Unable to process request', 500);
    }
  }
};

async function serveApi(request, env, url, pagesOrigin) {
  const origin = request.headers.get('origin');
  const fromPages = pagesOrigin !== null && origin === pagesOrigin;
  const trustedOrigin = fromPages || origin === url.origin;
  const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
  let response;
  try {
    if (request.method === 'OPTIONS' && fromPages && methods.includes(request.headers.get('Access-Control-Request-Method'))) {
      response = new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Methods': methods.join(', '),
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Max-Age': '600'
        }
      });
    } else if (origin && !trustedOrigin) {
      response = fail('Invalid origin', 403);
    } else {
      response = await handleApi(request, env, url.pathname, url.searchParams, trustedOrigin);
    }
  } catch {
    response = fail('Unable to process request', 500);
  }
  if (!pagesOrigin || response.status === 101) return response;

  const headers = new Headers(response.headers);
  headers.append('Vary', 'Origin');
  if (fromPages) {
    headers.set('Access-Control-Allow-Origin', pagesOrigin);
    headers.set('Access-Control-Allow-Credentials', 'true');
  }
  return new Response(response.body, { status: response.status, headers });
}

async function handleApi(request, env, path, searchParams, trustedOrigin) {
  const cookiePath = new URL(request.url).hostname === 'mynote.christorng.idv.tw' ? '/api/' : '/';
  if (!env.STORE) return fail('Storage not configured', 503);
  if (!['GET','POST','PUT','PATCH','DELETE'].includes(request.method)) return fail('Method not allowed', 405);
  if (request.method !== 'GET') {
    if (!trustedOrigin) return fail('Invalid origin', 403);
  }
  const stub = env.STORE.get(env.STORE.idFromName('private-single-user'));
  if (path === '/api/login' && request.method === 'POST') {
    if (!env.SETUP_CODE_HASH) return fail('Access code is not configured', 503);
    const body = await request.json();
    const valid = equalHex(await sha256(String(body.code || '')), env.SETUP_CODE_HASH);
    if (!valid) return fail('Invalid access code', 401);
    const token = randomToken();
    const tokenHash = await sha256(token);
    const reply = await forward(stub, '/internal/login', 'POST', {
      tokenHash, knownDeviceId: String(body.knownDeviceId || '').slice(0, 80),
      name: safeName(body.name)
    });
    if (!reply.ok) return reply;
    const device = await reply.json();
    return json(device, 200, { 'set-cookie': sessionCookie(token, cookiePath) });
  }
  const token = cookieValue(request);
  if (!token) return fail('Unauthorized', 401);
  const tokenHash = await sha256(token);
  const sessionReply = await forward(stub, '/internal/verify', 'POST', { tokenHash });
  if (!sessionReply.ok) return fail('Session expired. Sign in again', 401);
  const session = await sessionReply.json();
  const device = session.device;
  if (path === '/api/me' && request.method === 'GET') {
    return json({ ...device, expiresAt: session.expiresAt }, 200, { 'set-cookie': sessionCookie(token, cookiePath) });
  }
  if (path === '/api/logout' && request.method === 'POST') {
    await forward(stub, '/internal/logout', 'POST', { tokenHash });
    return json({ ok:true }, 200, { 'set-cookie': 'mynote_session=; Path=' + cookiePath + '; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
  }
  if (path === '/api/stream' && request.headers.get('Upgrade')?.toLowerCase() === 'websocket') {
    if (!trustedOrigin) return fail('Invalid origin', 403);
    return stub.fetch(new Request('https://mynote.internal/internal/stream', { headers: { Upgrade: 'websocket' } }));
  }
  let internal, method = request.method, body;
  if (path === '/api/state' && method === 'GET') {
    internal = '/internal/state?version=' + encodeURIComponent(searchParams.get('version') || '0');
  } else if (path === '/api/note-v2' && ['PUT','DELETE'].includes(method)) {
    internal = '/internal/note-v2'; body = { ...await request.json(), device };
  } else if (path === '/api/note' && method === 'PUT') {
    internal = '/internal/note'; body = { ...await request.json(), device };
  } else if (path === '/api/note' && method === 'DELETE') {
    internal = '/internal/note'; body = await request.json();
  } else if (path === '/api/archive' && method === 'PATCH') {
    internal = '/internal/archive'; body = { ...await request.json(), device };
  } else if (path === '/api/category' && ['POST','PATCH','DELETE'].includes(method)) {
    internal = '/internal/category'; body = { ...await request.json(), device };
  } else if (path === '/api/device' && method === 'PATCH') {
    internal = '/internal/device'; body = { ...await request.json(), tokenHash, device };
  } else {
    return fail('Not found', 404);
  }
  const response = await forward(stub, internal, method, body);
  const h = new Headers(response.headers);
  h.set('cache-control', 'no-store');
  h.set('set-cookie', sessionCookie(token, cookiePath));
  return new Response(response.body, { status: response.status, headers: h });
}

export class MyNoteStore extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    const sql = this.ctx.storage.sql;
    sql.exec("CREATE TABLE IF NOT EXISTS sessions (session_hash TEXT PRIMARY KEY, device_id TEXT NOT NULL, name TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL)");
    sql.exec("CREATE TABLE IF NOT EXISTS categories (id TEXT PRIMARY KEY, name TEXT NOT NULL, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, sort_order INTEGER NOT NULL)");
    sql.exec("CREATE TABLE IF NOT EXISTS notes (id TEXT PRIMARY KEY, category_id TEXT NOT NULL, content TEXT NOT NULL, origin_device_id TEXT NOT NULL, origin_device_name TEXT NOT NULL, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, archived_at INTEGER, revision INTEGER NOT NULL)");
    sql.exec("CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value INTEGER NOT NULL)");
    sql.exec("CREATE TABLE IF NOT EXISTS deleted_notes (id TEXT PRIMARY KEY, deleted_at INTEGER NOT NULL)");
    sql.exec("CREATE TABLE IF NOT EXISTS note_sync (id TEXT PRIMARY KEY, last_edit_at INTEGER NOT NULL)");
    sql.exec("CREATE TABLE IF NOT EXISTS note_operations (id TEXT NOT NULL, note_id TEXT NOT NULL, device_id TEXT NOT NULL, PRIMARY KEY(device_id,id))");
    sql.exec("CREATE TABLE IF NOT EXISTS note_edit_chain (note_id TEXT NOT NULL, device_id TEXT NOT NULL, chain_id TEXT NOT NULL, sequence INTEGER NOT NULL, content TEXT NOT NULL, category_id TEXT NOT NULL, PRIMARY KEY(note_id,device_id))");
    sql.exec("INSERT OR IGNORE INTO meta(key,value) VALUES ('version',1)");
    const noteColumns=new Set(sql.exec("PRAGMA table_info(notes)").toArray().map(x=>x.name));
    if(!noteColumns.has('updated_device_id'))sql.exec("ALTER TABLE notes ADD COLUMN updated_device_id TEXT");
    if(!noteColumns.has('updated_device_name')){
      sql.exec("ALTER TABLE notes ADD COLUMN updated_device_name TEXT");
      sql.exec("UPDATE meta SET value=value+1 WHERE key='version'");
    }
    sql.exec("INSERT OR IGNORE INTO categories(id,name,created_at,updated_at,sort_order) VALUES ('inbox','Inbox',0,0,0)");
    sql.exec("UPDATE categories SET name='Inbox' WHERE id='inbox' AND name='隨手記'");
  }
  version() {
    return this.ctx.storage.sql.exec("SELECT value FROM meta WHERE key='version'").one().value;
  }
  changed() {
    this.ctx.storage.sql.exec("UPDATE meta SET value=value+1 WHERE key='version'");
    this.notifyChange();
  }
  notifyChange() {
    for (const ws of this.ctx.getWebSockets()) {
      try { ws.send(JSON.stringify({ type: 'changed', version: this.version() })); } catch { }
    }
  }
  note(id) {
    return this.ctx.storage.sql.exec('SELECT id,category_id AS categoryId,content,origin_device_id AS originDeviceId,origin_device_name AS originDeviceName,updated_device_id AS updatedDeviceId,updated_device_name AS updatedDeviceName,created_at AS createdAt,updated_at AS updatedAt,archived_at AS archivedAt,revision FROM notes WHERE id=?',id).toArray()[0] || null;
  }
  mergeConflict(content, parts, categoryId, device, now) {
    if(!parts.length)return;
    const title=String(content).split('\n')[0].trim().slice(0,160)||'Untitled';
    const text='[Merge Conflict] '+title+'\n'+parts.join('\n');
    this.ctx.storage.sql.exec('INSERT INTO notes(id,category_id,content,origin_device_id,origin_device_name,created_at,updated_at,archived_at,revision) VALUES(?,?,?,?,?,?,?,?,?)',
      crypto.randomUUID(),categoryId,text,device.deviceId,device.name,now,now,null,1);
  }
  updateNoteV2(body,method) {
    const sql=this.ctx.storage.sql,device=body.device,id=String(body.id||''),operation=String(body.operationId||'');
    let base=typeof body.baseContent==='string'?body.baseContent:null;
    let baseCategory=typeof body.baseCategoryId==='string'?body.baseCategoryId:null;
    const chain=String(body.chainId||operation),sequence=Number(body.revision)||1;
    const content=typeof body.content==='string'?body.content:'';
    if(!/^[\w-]{8,80}$/.test(id)||!/^[\w-]{8,80}$/.test(operation)||!/^[\w-]{8,80}$/.test(chain)||!Number.isSafeInteger(sequence)||sequence<1||!device||base!==null&&base.length>1000000||
      method==='PUT'&&(!content.trim()||content.length>1000000))return fail('Invalid note');
    const now=Date.now();
    const requested=Number(body.editAt)||Number(body.updatedAt)||now;
    const editAt=Math.min(now+300000,Math.max(0,requested));
    let changed=false,conflict=false;
    const result=this.ctx.storage.transactionSync(()=>{
      const receipt=sql.exec('SELECT note_id,device_id FROM note_operations WHERE id=? AND device_id=?',operation,device.deviceId).toArray()[0];
      if(receipt){
        if(receipt.note_id!==id||receipt.device_id!==device.deviceId)return {invalid:true};
        return {note:this.note(id)};
      }
      const previous=sql.exec('SELECT chain_id,sequence,content,category_id FROM note_edit_chain WHERE note_id=? AND device_id=?',id,device.deviceId).toArray()[0];
      // Autosaves made while another upload was in flight are based on the submitted
      // text, not the already merged server response. Rebase that same edit chain.
      if(previous&&previous.chain_id===chain&&sequence>previous.sequence){
        base=previous.content;baseCategory=previous.category_id;
      }
      const existing=this.note(id);
      const deleted=sql.exec('SELECT id FROM deleted_notes WHERE id=?',id).toArray().length>0;
      const category=(value)=>sql.exec('SELECT id FROM categories WHERE id=?',String(value||'inbox')).toArray().length?String(value||'inbox'):'inbox';
      const cat=category(body.categoryId);
      const mark=()=>sql.exec('INSERT INTO note_operations(id,note_id,device_id) VALUES(?,?,?)',operation,id,device.deviceId);
      if(method==='DELETE'){
        if(existing&&(base===null||existing.content!==base||baseCategory!==null&&existing.categoryId!==baseCategory)){
          this.mergeConflict(existing.content,[existing.content],existing.categoryId,device,now);conflict=true;
        }
        if(!deleted||existing){
          sql.exec('DELETE FROM notes WHERE id=?',id);
          sql.exec('DELETE FROM note_edit_chain WHERE note_id=?',id);
          sql.exec('DELETE FROM note_sync WHERE id=?',id);
          sql.exec('INSERT OR IGNORE INTO deleted_notes(id,deleted_at) VALUES(?,?)',id,now);changed=true;
        }
      }else if(deleted){
        if(base===null||content!==base||baseCategory!==null&&cat!==baseCategory){
          this.mergeConflict(content,[content],cat,device,now);changed=true;conflict=true;
        }
      }else if(!existing){
        const createdAt=Number(body.createdAt)||now,updatedAt=Number(body.updatedAt)||now;
        sql.exec('INSERT INTO notes(id,category_id,content,origin_device_id,origin_device_name,created_at,updated_at,archived_at,revision) VALUES(?,?,?,?,?,?,?,?,?)',
          id,cat,content,device.deviceId,device.name,createdAt,updatedAt,body.archivedAt==null?null:Number(body.archivedAt)||now,1);
         sql.exec('UPDATE notes SET updated_device_id=?,updated_device_name=? WHERE id=?',device.deviceId,device.name,id);
        sql.exec('INSERT OR REPLACE INTO note_sync(id,last_edit_at) VALUES(?,?)',id,editAt);changed=true;
      }else{
        const last=sql.exec('SELECT last_edit_at FROM note_sync WHERE id=?',id).toArray()[0]?.last_edit_at??existing.updatedAt;
        const preferLocal=editAt>=last;
        const merged=mergeNoteText(base,existing.content,content,preferLocal);
        let categoryId=existing.categoryId;
        if(cat===existing.categoryId||cat===baseCategory)categoryId=existing.categoryId;
        else if(existing.categoryId===baseCategory)categoryId=cat;
        else{
          categoryId=preferLocal?cat:existing.categoryId;
          const alternate=preferLocal?existing.categoryId:cat;
          const name=sql.exec('SELECT name FROM categories WHERE id=?',alternate).toArray()[0]?.name||alternate;
          merged.conflicts.push('[Other edit chose category: '+name+']');
        }
        // Never turn an overlapping deletion into a blank primary note.
        if(!merged.content.trim()){
          merged.content=preferLocal?content:existing.content;
          merged.conflicts.push(...conflictLines(merged.content.split('\n'),(preferLocal?existing.content:content).split('\n'),0));
        }
        if(merged.conflicts.length){
          this.mergeConflict(merged.content,merged.conflicts,categoryId,device,now);conflict=true;changed=true;
        }
        if(merged.content!==existing.content||categoryId!==existing.categoryId){
          const updatedAt=Number(body.updatedAt)||now;
          // Keep the device paired with the timestamp, including when older edits merge late.
          if(updatedAt>existing.updatedAt||updatedAt===existing.updatedAt&&preferLocal){
            sql.exec('UPDATE notes SET updated_device_id=?,updated_device_name=? WHERE id=?',device.deviceId,device.name,id);
          }
          sql.exec('UPDATE notes SET category_id=?,content=?,updated_at=MAX(updated_at,?),revision=revision+1 WHERE id=?',categoryId,merged.content,updatedAt,id);
          sql.exec('INSERT OR REPLACE INTO note_sync(id,last_edit_at) VALUES(?,?)',id,Math.max(last,editAt));changed=true;
        }
      }
      if(method==='PUT'&&!deleted&&(!previous||previous.chain_id!==chain||sequence>previous.sequence)){
        sql.exec('INSERT OR REPLACE INTO note_edit_chain(note_id,device_id,chain_id,sequence,content,category_id) VALUES(?,?,?,?,?,?)',id,device.deviceId,chain,sequence,content,cat);
      }
      mark();
      if(changed)sql.exec("UPDATE meta SET value=value+1 WHERE key='version'");
      return {note:this.note(id)};
    });
    if(result.invalid)return fail('Operation ID already used',409);
    if(changed)this.notifyChange();
    return json({ok:true,note:result.note,deleted:!result.note,conflict,version:this.version()});
  }
  webSocketMessage() {}
  webSocketClose(ws) { try { ws.close(1000, 'closed'); } catch {} }
  async fetch(request) {
    try {
      const path = new URL(request.url).pathname;
      const method = request.method;
      const sql = this.ctx.storage.sql;
      if (path === '/internal/stream' && request.headers.get('Upgrade')?.toLowerCase() === 'websocket') {
        const pair = new WebSocketPair();
        const [client, server] = Object.values(pair);
        this.ctx.acceptWebSocket(server);
        return new Response(null, { status: 101, webSocket: client });
      }
      const body = method === 'GET' ? {} : await request.json();
      if (path === '/internal/login' && method === 'POST') {
        const now = Date.now();
        const ids = sql.exec("SELECT device_id FROM sessions WHERE device_id=? LIMIT 1", body.knownDeviceId || '').toArray();
        const oldNotes = body.knownDeviceId && sql.exec("SELECT id FROM notes WHERE origin_device_id=? LIMIT 1", body.knownDeviceId).toArray().length;
        const deviceId = (ids.length || oldNotes) ? body.knownDeviceId : crypto.randomUUID();
        const name = safeName(body.name);
        sql.exec('INSERT INTO sessions(session_hash,device_id,name,created_at,expires_at) VALUES(?,?,?,?,?)', body.tokenHash, deviceId, name, now, now + SESSION_DAYS*DAY);
        sql.exec('UPDATE notes SET origin_device_name=? WHERE origin_device_id=?', name, deviceId);
        sql.exec('UPDATE notes SET updated_device_name=? WHERE updated_device_id=?', name, deviceId);
        this.changed();
        return json({ deviceId, name });
      }
      if (path === '/internal/verify' && method === 'POST') {
        const row = sql.exec('SELECT device_id,name,expires_at FROM sessions WHERE session_hash=?',body.tokenHash).toArray()[0];
        if (!row || row.expires_at < Date.now()) return fail('Unauthorized',401);
        let expiry = row.expires_at;
        if (expiry - Date.now() < 90*DAY) {
          expiry = Date.now() + SESSION_DAYS*DAY;
          sql.exec('UPDATE sessions SET expires_at=? WHERE session_hash=?', expiry, body.tokenHash);
        }
        return json({ device: { deviceId: row.device_id, name: row.name }, expiresAt:expiry });
      }
      if (path === '/internal/logout' && method === 'POST') {
        sql.exec('DELETE FROM sessions WHERE session_hash=?', body.tokenHash);
        return json({ ok:true });
      }
      if (path === '/internal/state' && method === 'GET') {
        const v = this.version();
        const asked = Number(new URL(request.url).searchParams.get('version') || 0);
        if (asked === v) return json({ unchanged: true, version:v });
        return json({
          version:v,
          categories:sql.exec('SELECT id,name,created_at AS createdAt,updated_at AS updatedAt FROM categories ORDER BY sort_order,created_at').toArray(),
          notes:sql.exec('SELECT id,category_id AS categoryId,content,origin_device_id AS originDeviceId,origin_device_name AS originDeviceName,updated_device_id AS updatedDeviceId,updated_device_name AS updatedDeviceName,created_at AS createdAt,updated_at AS updatedAt,archived_at AS archivedAt,revision FROM notes ORDER BY updated_at DESC').toArray(),
          deletedIds:sql.exec('SELECT id FROM deleted_notes').toArray().map(x=>x.id)
        });
      }
      if (path === '/internal/device' && method === 'PATCH') {
        const name = safeName(body.name);
        sql.exec('UPDATE sessions SET name=? WHERE session_hash=?',name,body.tokenHash);
        sql.exec('UPDATE notes SET origin_device_name=? WHERE origin_device_id=?',name,body.device.deviceId);
        sql.exec('UPDATE notes SET updated_device_name=? WHERE updated_device_id=?',name,body.device.deviceId);
        this.changed();
        return json({ name });
      }
      if (path === '/internal/category') {
        const id = String(body.id || '');
        const name = String(body.name || '').trim().slice(0,60);
        if (method === 'POST') {
          if (!name || !/^[\w-]{4,80}$/.test(id)) return fail('Invalid category');
          const now=Date.now();
          sql.exec('INSERT OR IGNORE INTO categories(id,name,created_at,updated_at,sort_order) VALUES(?,?,?,?,?)',id,name,now,now,now);
        } else if (method === 'PATCH') {
          if (!name || id === 'inbox' && !name) return fail('Category name required');
          sql.exec('UPDATE categories SET name=?,updated_at=? WHERE id=?',name,Date.now(),id);
        } else if (method === 'DELETE') {
          if (id === 'inbox') return fail('Cannot delete the default category');
          this.ctx.storage.transactionSync(() => {
            sql.exec("UPDATE notes SET category_id='inbox' WHERE category_id=?",id);
            sql.exec('DELETE FROM categories WHERE id=?',id);
          });
        } else return fail('Method not allowed',405);
        this.changed();
        return json({ ok:true,version:this.version() });
      }
      if (path === '/internal/archive' && method === 'PATCH') {
        const id = String(body.id || '');
        if (!/^[\w-]{8,80}$/.test(id) || typeof body.archived !== 'boolean') return fail('Invalid archive request');
        const record = sql.exec('SELECT archived_at AS archivedAt FROM notes WHERE id=?', id).toArray()[0];
        if (!record) return fail('Note not found', 404);
        const oldArchived = record.archivedAt != null;
        if (oldArchived === body.archived) return json({ ok:true, archivedAt:record.archivedAt, version:this.version() });
        const archivedAt = body.archived ? Date.now() : null;
        sql.exec('UPDATE notes SET archived_at=? WHERE id=?', archivedAt, id);
        this.changed();
        return json({ ok:true, archivedAt, version:this.version() });
      }
      if (path === '/internal/note-v2' && ['PUT','DELETE'].includes(method)) return this.updateNoteV2(body,method);
      if (path === '/internal/note' && method === 'DELETE') {
        const id = String(body.id || '');
        if (!/^[\w-]{8,80}$/.test(id)) return fail('Invalid note ID');
        if (sql.exec('SELECT id FROM note_sync WHERE id=?',id).toArray().length && this.note(id)) return fail('Update MyNote before deleting this note; local deletion was kept',409);
        const present = sql.exec('SELECT id FROM notes WHERE id=?',id).toArray().length;
        const already = sql.exec('SELECT id FROM deleted_notes WHERE id=?',id).toArray().length;
        if (!already || present) {
          this.ctx.storage.transactionSync(() => {
            sql.exec('DELETE FROM notes WHERE id=?',id);
            sql.exec('DELETE FROM note_edit_chain WHERE note_id=?',id);
            sql.exec('DELETE FROM note_sync WHERE id=?',id);
            sql.exec('INSERT OR IGNORE INTO deleted_notes(id,deleted_at) VALUES(?,?)',id,Date.now());
          });
          this.changed();
        }
        return json({ok:true,version:this.version()});
      }
      if (path === '/internal/note' && method === 'PUT') {
        const device = body.device;
        const id = String(body.id || '');
        const content = String(body.content ?? '');
        const revision = Number(body.revision);
        if (!/^[\w-]{8,80}$/.test(id) || content.length>200000 || !Number.isSafeInteger(revision) || revision<1)
          return fail('Invalid note');
        if (sql.exec('SELECT id FROM deleted_notes WHERE id=?',id).toArray().length) return fail('This note was deleted',410);
        if (!content.trim()) return fail('Blank notes must be deleted',422);
        const existing = sql.exec('SELECT origin_device_id AS owner, revision, content FROM notes WHERE id=?',id).toArray()[0];
        if (existing && sql.exec('SELECT id FROM note_sync WHERE id=?',id).toArray().length) {
          if (existing.content===content && this.note(id).categoryId===String(body.categoryId||'inbox')) return json({ok:true,revision:existing.revision,version:this.version()});
          return fail('Update MyNote before editing this note; local copy was kept',409);
        }
        if (existing && existing.owner !== device.deviceId) return fail('Only the creating device may edit this note',403);
        if (existing && revision <= existing.revision) {
          if (revision === existing.revision && existing.content === content) return json({ ok:true,revision:existing.revision,version:this.version() });
          return fail('Note has a newer revision; local copy was kept',409);
        }
        const now=Date.now();
        const createdAt = Number(body.createdAt) || now;
        const updatedAt = Number(body.updatedAt) || now;
        const archivedAt = body.archivedAt == null ? null : Number(body.archivedAt) || now;
        const cat = String(body.categoryId || 'inbox');
        const categoryId = sql.exec('SELECT id FROM categories WHERE id=?',cat).toArray().length ? cat : 'inbox';
        if (!existing) {
          sql.exec('INSERT INTO notes(id,category_id,content,origin_device_id,origin_device_name,created_at,updated_at,archived_at,revision) VALUES(?,?,?,?,?,?,?,?,?)',
            id,categoryId,content,device.deviceId,device.name,createdAt,updatedAt,archivedAt,revision);
          sql.exec('UPDATE notes SET updated_device_id=?,updated_device_name=? WHERE id=?',device.deviceId,device.name,id);
        } else {
          sql.exec('UPDATE notes SET updated_device_id=?,updated_device_name=? WHERE id=? AND updated_at<=?',device.deviceId,device.name,id,updatedAt);
          sql.exec('UPDATE notes SET category_id=?,content=?,updated_at=MAX(updated_at,?),revision=? WHERE id=?',
            categoryId,content,updatedAt,revision,id);
        }
        this.changed();
        return json({ ok:true,revision,version:this.version() });
      }
      return fail('Not found',404);
    } catch(e) {
      return fail('Storage error',500);
    }
  }
}
