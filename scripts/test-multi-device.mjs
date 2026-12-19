import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';

const source=readFileSync(new URL('../src/worker.js',import.meta.url),'utf8')
  .replace("import { DurableObject } from 'cloudflare:workers';","class DurableObject {constructor(ctx){this.ctx=ctx;}}")
  .replace("export default {","const worker = {")
  .replace("export class MyNoteStore","class MyNoteStore");
const {MyNoteStore,mergeNoteText}=new Function(source+'\nreturn {MyNoteStore,mergeNoteText};')();

function setup(){
  const db=new DatabaseSync(':memory:');
  const sql={exec(query,...args){
    const stmt=db.prepare(query);
    const rows=/^\s*(SELECT|PRAGMA)\b/i.test(query)?stmt.all(...args):(stmt.run(...args),[]);
    return {toArray:()=>rows,one:()=>{assert.equal(rows.length,1);return rows[0];}};
  }};
  const ctx={storage:{sql,transactionSync(fn){
    db.exec('BEGIN');try{const r=fn();db.exec('COMMIT');return r;}catch(e){db.exec('ROLLBACK');throw e;}
  }},getWebSockets:()=>[]};
  const store=new MyNoteStore(ctx,{});
  // A second initialization must be safe after adding nullable device columns.
  new MyNoteStore(ctx,{});
  const a={deviceId:'device-A',name:'A'},b={deviceId:'device-B',name:'B'};
  const id='note-00000001',t=Date.now()-10000;
  function body(device,content,base,seq,offset,chain=crypto.randomUUID(),operationId=crypto.randomUUID()){
    return {device,id,content,baseContent:base,baseCategoryId:base===null?null:'inbox',categoryId:'inbox',
      revision:seq,editAt:t+offset,createdAt:t,updatedAt:t+offset,operationId,chainId:chain};
  }
  async function submit(body,method='PUT'){
    const response=await store.fetch(new Request('https://mynote.internal/internal/note-v2',{method,body:JSON.stringify(body)}));
    const result=await response.json();assert.equal(response.status,200,JSON.stringify(result));return result;
  }
  function conflicts(){return sql.exec("SELECT content FROM notes WHERE id!=?",id).toArray().map(x=>x.content);}
  return {db,store,a,b,id,t,body,submit,conflicts};
}
test('line merge handles identical, non-overlapping and overlapping edits',()=>{
  assert.deepEqual(mergeNoteText('T\nA\nB','T\nA1\nB','T\nA\nB1',true),{content:'T\nA1\nB1',conflicts:[]});
  assert.deepEqual(mergeNoteText('T\nA','T\nX','T\nX',true),{content:'T\nX',conflicts:[]});
  assert.deepEqual(mergeNoteText('T\nA','T\nX','T\nY',false),{content:'T\nX',conflicts:['Y']});
  assert.deepEqual(mergeNoteText('T\nA\nB','T\nA','T\nA\nB2',true),{content:'T\nA\nB2',conflicts:['[Other edit removed 1 line(s) near line 3]']});
});
test('SQLite: different devices merge, latest edit wins and retries do not duplicate',async()=>{
  const {db,store,a,b,body,submit,conflicts,id}=setup();
  try{
    const initial='Title\nA\nB';
    await submit(body(a,initial,null,1,0));
    await submit(body(a,'Title\nA1\nB',initial,2,10));
    const merged=await submit(body(b,'Title\nA\nB1',initial,2,20));
    assert.equal(merged.note.content,'Title\nA1\nB1');assert.equal(merged.note.originDeviceId,a.deviceId);assert.equal(merged.note.updatedDeviceId,b.deviceId);assert.equal(merged.note.updatedDeviceName,'B');assert.deepEqual(conflicts(),[]);
    const common=merged.note.content;
    await submit(body(b,'Title\nNewest\nB1',common,3,40));
    const delayed=body(a,'Title\nOlder\nB1',common,3,30);
    const result=await submit(delayed);
    assert.equal(result.note.content,'Title\nNewest\nB1');assert.equal(result.note.updatedDeviceId,b.deviceId);
    assert.deepEqual(conflicts(),['[Merge Conflict] Title\nOlder']);
    const retry=await submit(delayed);assert.equal(retry.version,result.version);assert.equal(conflicts().length,1);
    const legacy=await store.fetch(new Request('https://mynote.internal/internal/note',{method:'PUT',body:JSON.stringify({device:a,id,content:'stale legacy',revision:999,categoryId:'inbox'})}));
    assert.equal(legacy.status,409);assert.equal(store.note(id).content,'Title\nNewest\nB1');
  }finally{db.close();}
});
test('SQLite: autosaves in the same edit chain and lost-response retries',async()=>{
  const {db,a,b,body,submit,conflicts}=setup();
  try{
    const chain=crypto.randomUUID(),initial='T\nA';
    const first=body(a,initial,null,1,1,chain);await submit(first);
    await submit(body(a,'T\nAB',null,2,2,chain));
    await submit(body(a,'T\nABC',null,3,3,chain));
    assert.equal((await submit(first)).note.content,'T\nABC');
    assert.deepEqual(conflicts(),[]);
    const common='T\nABC';
    await submit(body(b,'T\nABC\nB',common,4,4));
    const next=await submit(body(a,'T\nABCD',null,4,5,chain));
    assert.equal(next.note.content,'T\nABCD\nB');assert.deepEqual(conflicts(),[]);
  }finally{db.close();}
});
test('SQLite: explicit deletion preserves a concurrent edit and later offline edit, idempotently',async()=>{
  const {db,a,b,body,submit,conflicts}=setup();
  try{
    const initial='Title\nInitial';
    await submit(body(a,initial,null,1,1));
    await submit(body(b,'Title\nRemote',initial,2,2));
    const deletion=body(a,'',initial,2,3);
    const deleted=await submit(deletion,'DELETE');assert.equal(deleted.note,null);
    await submit(deletion,'DELETE');assert.equal(conflicts().length,1);
    const offline=body(b,'Title\nOffline','Title\nRemote',3,4);
    await submit(offline);await submit(offline);
    assert.equal(conflicts().length,2);
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM note_edit_chain').get().n,0);
    assert.ok(conflicts().some(x=>x.includes('Remote')));assert.ok(conflicts().some(x=>x.includes('Offline')));
  }finally{db.close();}
});

test('compact UI date format and unknown legacy edit device',()=>{
  const ui=readFileSync(new URL('../src/ui.js',import.meta.url),'utf8');
  const functions=ui.slice(ui.indexOf('function sameDay('),ui.indexOf('function updateDateLine('));
  const {metaText}=new Function('const WEEK=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];const isDesktop=()=>true;'+functions+';return {metaText};')();
  const createdAt=new Date(new Date().getFullYear(),1,1,6,5).getTime();
  const updatedAt=new Date(new Date().getFullYear(),1,1,12,13).getTime();
  const n={createdAt,updatedAt,originDeviceName:'A',updatedDeviceName:'N'};
  const weekday=new Date(createdAt).getDay();
  assert.equal(metaText(n,false),'2/01 ('+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][weekday]+') 6:05 A; 12:13 N');
  assert.equal(metaText(n,true),'2/1 '+weekday+' 6:5 A; 12:13 N');
  assert.ok(metaText({...n,updatedDeviceName:null},false).endsWith('; 12:13 ?'));
  assert.doesNotMatch(metaText({...n,updatedAt:createdAt+1000},false),/;/);
});

test('login shows optional device ID and safely preserves or restores it',async()=>{
  const ui=readFileSync(new URL('../src/ui.js',import.meta.url),'utf8');
  const form=ui.slice(ui.indexOf('<form id="loginForm"'),ui.indexOf('</form>'));
  assert.match(form,/<label for="recoverDeviceId">Device ID \(optional\)<\/label><input id="recoverDeviceId"/);
  assert.doesNotMatch(form,/<details|class="hidden"/);
  const ids=['12345678-1234-1234-1234-123456789abc','87654321-4321-4321-4321-cba987654321'];
  const nodes=new Map();
  const $=id=>{if(!nodes.has(id))nodes.set(id,{value:'',textContent:'',classList:{add(){},remove(){}}});return nodes.get(id)};
  let cached=null,request;
  const show=ui.slice(ui.indexOf('function showLogin('),ui.indexOf('async function boot('));
  const submit=ui.slice(ui.indexOf("$('loginForm').onsubmit"),ui.indexOf("for(const id of ['quickAdd'"));
  const {showLogin}=new Function('$','localStorage','navigator','setting','api','saveSetting','boot',
    'let db={},device;'+show+submit+';return {showLogin};')($,{getItem:()=>null,setItem(){}},{userAgent:'Windows'},
    async()=>cached,async(path,method,body)=>{request=body;return {deviceId:body.knownDeviceId||ids[0]}},async()=>{},async()=>{});
  const signIn=async()=>{request=null;$('loginCode').value='example';await $('loginForm').onsubmit({preventDefault(){}});return request};
  showLogin();assert.equal($('recoverDeviceId').value,'');assert.equal((await signIn()).knownDeviceId,'');
  cached={deviceId:ids[0]};showLogin(cached);assert.equal($('recoverDeviceId').value,ids[0]);assert.equal((await signIn()).knownDeviceId,ids[0]);
  showLogin(cached);$('recoverDeviceId').value='';assert.equal((await signIn()).knownDeviceId,ids[0]);
  showLogin(cached);$('recoverDeviceId').value=ids[1];assert.equal((await signIn()).knownDeviceId,ids[1]);
  showLogin();$('recoverDeviceId').value='invalid';assert.equal(await signIn(),null);assert.equal($('loginError').textContent,'Enter a valid device ID');
});
