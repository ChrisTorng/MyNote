import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HTML } from '../src/ui.js';
import { PNG_BASE64 } from '../src/icon-data.js';
import { mainManifest, quickManifest, svgIcon } from '../src/web.js';

const output = resolve(fileURLToPath(new URL('../dist/', import.meta.url)));
const api = new URL(process.env.MYNOTE_API_ORIGIN || 'https://mynote.christorng.idv.tw');
if (api.protocol !== 'https:' || api.href !== api.origin + '/' || api.username || api.password) {
  throw new Error('MYNOTE_API_ORIGIN must be an HTTPS origin');
}

const inlineScript = /<script nonce="__NONCE__">([\s\S]*?)<\/script>/;
const app = HTML.match(inlineScript)?.[1];
if (!app) throw new Error('Could not find the MyNote browser script');
const digest = value => createHash('sha256').update(value).digest('hex').slice(0, 16);
const scriptFile = 'app-' + digest(app) + '.js';
const assets = new Map([[scriptFile, app], ['.nojekyll', '']]);

for (const quick of [false, true]) {
  const prefix = quick ? '../' : './';
  const manifestFile = quick ? 'quick.webmanifest' : 'manifest.webmanifest';
  const iconFile = quick ? 'quick-icon.svg' : 'icon.svg';
  const pngPrefix = quick ? 'quick' : 'icon';
  const policy = [
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'unsafe-inline'",
    "img-src 'self' data:",
    "worker-src 'self'",
    "manifest-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
    "connect-src 'self' " + api.origin + ' wss://' + api.host
  ].join('; ');
  let html = HTML.replace('<head>', `<head>
<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="mynote-api-origin" content="${process.env.MYNOTE_API_ORIGIN ? api.origin : ''}">
<meta name="mynote-app-root" content="${prefix}">`)
    .replace(inlineScript, '<script src="' + prefix + scriptFile + '"></script>')
    .replace('href="/manifest.webmanifest"', 'href="' + prefix + manifestFile + '"')
    .replace('href="/icon.svg"', 'href="' + prefix + iconFile + '"')
    .replace('href="/icon-192.png"', 'href="' + prefix + pngPrefix + '-192.png"')
    .replace('href="/quick-add"', 'href="' + prefix + 'quick-add/"');
  if (quick) html = html.replace('<title>MyNote</title>', '<title>MyNote - Quick Add</title>');
  assets.set(quick ? 'quick-add/index.html' : 'index.html', html);
  assets.set(iconFile, svgIcon(quick));

  const manifest = JSON.parse(quick ? quickManifest : mainManifest);
  manifest.id = quick ? './quick-add/' : './';
  manifest.scope = manifest.id;
  manifest.start_url = quick ? './quick-add/#/new' : './';
  for (const icon of manifest.icons) icon.src = '.' + icon.src;
  for (const shortcut of manifest.shortcuts || []) {
    shortcut.url = '.' + shortcut.url;
    for (const icon of shortcut.icons) icon.src = '.' + icon.src;
  }
  assets.set(manifestFile, JSON.stringify(manifest));
  for (const size of [192, 512]) {
    assets.set(pngPrefix + '-' + size + '.png', Buffer.from(PNG_BASE64[(quick ? 'quick' : 'main') + '-' + size], 'base64'));
  }
}

const entries = [...assets].filter(([path]) => path !== '.nojekyll');
const version = digest(entries.map(([path, contents]) => path + ':' + digest(contents)).join('\n'));
const paths = entries.map(([path]) => path.replace(/(?:^|\/)index\.html$/, match => match.startsWith('/') ? '/' : ''));
assets.set('sw.js', `
const scope = self.registration.scope;
const prefix = 'mynote-pages:' + scope + ':';
const cacheName = prefix + '${version}';
const files = ${JSON.stringify(paths)}.map(path => new URL(path, scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  if (event.request.mode === 'navigate') {
    url.pathname = url.pathname.replace(/\\/index\\.html$/, '/');
    if (url.pathname.endsWith('/quick-add')) url.pathname += '/';
    if (!files.includes(url.href)) return;
    event.respondWith(fetch(event.request).catch(async () => (await caches.open(cacheName)).match(url.href)));
  } else if (files.includes(event.request.url)) {
    event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(event.request)) || fetch(event.request)));
  }
});
`);

for (const [path, contents] of assets) {
  const destination = resolve(output, path);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, contents);
}
