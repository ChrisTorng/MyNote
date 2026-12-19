export const HTML = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#111a27">
<meta name="robots" content="noindex,nofollow,noarchive">
<meta name="referrer" content="no-referrer">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/icon-192.png">
<title>MyNote</title>
<style>
:root{color-scheme:light dark;--bg:#f5f7fa;--paper:#fff;--ink:#202833;--muted:#687585;--line:#e0e5ec;--primary:#2768aa;--tint:#eaf3fe;--danger:#ae3b3b}
@media(prefers-color-scheme:dark){:root{--bg:#10151c;--paper:#1b2531;--ink:#e9eff6;--muted:#a6b2c0;--line:#364453;--primary:#91c4ff;--tint:#233d59;--danger:#fd9292}}
*{box-sizing:border-box}html{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-size:14px}body{margin:0;background:var(--bg);color:var(--ink)}button,input,textarea{font:inherit;color:inherit}button{cursor:pointer}button:disabled{opacity:.45;cursor:default}.hidden{display:none!important}
.app-wrap{max-width:1800px;margin:auto;padding:0 12px}
.app-actions{position:relative}
.app-menu{position:fixed;top:calc(50px + env(safe-area-inset-top,0px));right:max(8px,env(safe-area-inset-right,0px));left:auto;z-index:100;width:min(300px,calc(100vw - 16px));max-height:calc(100dvh - 65px);overflow-y:auto;overflow-x:hidden;background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:10px;box-shadow:0 8px 22px #0002}
.app-menu .btn,.app-menu a{display:block;width:100%;text-align:left;padding:9px 10px;text-decoration:none}
.app-menu p{font-size:11px;color:var(--muted);line-height:1.5;margin:6px 2px 0}
.app-menu a{color:var(--ink)}.app-menu .btn{white-space:normal;overflow-wrap:anywhere}.top{height:46px;display:flex;gap:9px;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line)}
.brand{font-size:17px;font-weight:750;letter-spacing:-.3px}.top-right,.top-left{display:flex;align-items:center;gap:10px}.top-right{gap:6px}.status{font-size:11px;color:var(--muted)}.status.error{color:var(--danger)}
.btn,.chip,.tab,.icon-btn{border:1px solid var(--line);border-radius:8px;background:var(--paper);padding:5px 9px;line-height:1.3}.btn:hover,.chip:hover,.tab:hover,.icon-btn:hover{border-color:var(--primary)}.btn.primary,.chip.selected,.tab.active{background:var(--tint);border-color:var(--primary);color:var(--primary)}
.btn.danger{color:var(--danger)}.btn.flat,.icon-btn.flat{background:transparent;border-color:transparent}.icon-btn{width:27px;height:26px;display:grid;place-items:center;padding:0;font-size:16px}.btn:focus-visible,.chip:focus-visible,.note-head:focus-visible,.icon-btn:focus-visible{outline:2px solid var(--primary)}
.workspace{--left:185px;--right:375px;display:grid;grid-template-columns:var(--left) 5px minmax(190px,1fr) 5px var(--right);height:calc(100dvh - 46px);min-height:400px}
.sidebar,.middle,.detail{min-width:0;min-height:0;overflow-y:auto;scrollbar-width:thin}.sidebar{padding:9px 8px 8px 0}.middle{padding:9px 10px}.detail{padding:9px 0 8px 10px;border-left:1px solid var(--line)}
.splitter{width:5px;cursor:col-resize;position:relative;background:transparent;touch-action:none}.splitter:hover,.splitter.dragging{background:var(--tint)}.splitter:after{content:"";position:absolute;left:2px;top:5px;bottom:5px;width:1px;background:var(--line)}
.cat-header{height:28px;display:flex;align-items:center;justify-content:space-between;gap:4px}.minor-title{font-size:11px;letter-spacing:.04em;color:var(--muted);font-weight:650;text-transform:uppercase}
.cat-actions{display:flex;gap:1px}.categories{display:flex;flex-direction:column;gap:4px;padding:4px 0}.chip{width:100%;display:flex;align-items:center;justify-content:space-between;gap:5px;text-align:left;min-height:30px;font-size:13px}.chip .name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.chip-count{font-size:11px;color:var(--muted);flex-shrink:0}.chip.selected .chip-count{color:var(--primary)}.chip.add{justify-content:center;font-size:17px;border-style:dashed}
.quick-add,.sticky-add{display:none}
.icon-btn svg,.quick-add svg,.editor-close svg,.note-disclosure svg,.chip.add svg{display:block;width:19px;height:19px}
#deleteNoteButton{color:var(--danger)}
.note-disclosure{display:grid;place-items:center;flex:none;color:var(--muted)}
.note.expanded .note-disclosure svg{transform:rotate(180deg)}
.editor-close{display:flex;align-items:center;justify-content:center;gap:4px}
.toolbar{display:flex;align-items:center;gap:5px;justify-content:space-between;margin-bottom:6px}.tabs{display:flex;gap:3px}.tab{display:flex;align-items:center;gap:6px;background:transparent;border-color:transparent;font-size:13px;padding:5px 8px}.tab.active{border-color:var(--line)}.tab-count{font-size:11px;opacity:.8}.tool-right{display:flex;gap:5px}.search-toggle{height:30px;width:30px}
.search-row{height:0;opacity:0;overflow:hidden;transition:height .2s ease,opacity .2s ease;margin-bottom:0}.search-row.open{height:40px;opacity:1;margin-bottom:7px}.search-input{width:100%;border:1px solid var(--line);border-radius:8px;padding:7px 10px;background:var(--paper);outline-color:var(--primary);height:34px}
.notes{display:flex;flex-direction:column;gap:5px}.note{background:var(--paper);border:1px solid var(--line);border-radius:9px;min-width:0;overflow:hidden}.note.expanded{border-color:var(--primary)}.note-head{padding:8px 9px;cursor:pointer;outline:0}.note-line{display:flex;align-items:center;gap:5px;min-width:0}.note-title{font-weight:650;min-width:0;flex:1;white-space:nowrap;overflow:hidden;mask-image:linear-gradient(to right,#000 93%,transparent);-webkit-mask-image:linear-gradient(to right,#000 93%,transparent)}.note-excerpt{margin-top:2px;color:var(--muted);font-size:12px;line-height:17px;height:17px;white-space:nowrap;overflow:hidden;mask-image:linear-gradient(to right,#000 92%,transparent);-webkit-mask-image:linear-gradient(to right,#000 92%,transparent)}.note-meta{display:flex;align-items:center;flex-wrap:wrap;gap:2px 8px;color:var(--muted);font-size:10.5px;margin-top:4px;line-height:14px}.note-meta .origin{white-space:nowrap;max-width:45%;overflow:hidden;text-overflow:ellipsis;color:var(--primary)}.note-tools{display:flex;gap:1px;flex-shrink:0}.note.expanded .note-excerpt{display:none}
.inline-slot{padding:0 9px 9px}.empty{padding:35px 9px;text-align:center;border:1px dashed var(--line);border-radius:9px;color:var(--muted)}.editor{min-width:0;background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:9px}.inline-slot .editor{border:0;border-top:1px solid var(--line);border-radius:0;padding:9px 0 0}
.editor textarea{width:100%;min-height:180px;resize:vertical;line-height:1.5;padding:4px 1px;border:0;outline:none;background:transparent;color:var(--ink);font-size:14px}.editor pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;line-height:1.5;max-height:none;margin:4px 0 10px}.editor-top{display:flex;gap:6px;justify-content:space-between;align-items:center;color:var(--muted);font-size:11px;margin-bottom:5px}.editor-actions{display:flex;justify-content:flex-end;align-items:center;gap:6px;margin-top:7px;padding-top:7px;border-top:1px solid var(--line)}.editor-status{margin-right:auto;color:var(--muted);font-size:11px}
.detail-empty{color:var(--muted);text-align:center;padding:45px 8px;font-size:12px}.new-editor-host{margin-bottom:6px}.desktop-editor-host{min-width:0}
.login-page{display:grid;min-height:100dvh;place-items:center;padding:18px}.login{width:min(100%,360px);padding:21px;background:var(--paper);border:1px solid var(--line);border-radius:12px}.login h1{font-size:24px;margin:0 0 5px}.login p{font-size:12px;color:var(--muted)}.login label{display:block;margin-top:13px;margin-bottom:5px;font-size:12px}.text-input{width:100%;background:var(--bg);border:1px solid var(--line);padding:10px;border-radius:8px}.login .primary{width:100%;padding:10px;margin-top:18px}.error-text{font-size:12px;color:var(--danger);margin-top:8px}
@media(max-width:960px){
 .app-wrap{padding:0 8px}.top{height:42px}.top-right .btn{padding:4px 6px;font-size:11px}.brand{font-size:16px}.status{font-size:10px}
 .workspace{display:block;height:auto;min-height:0}.splitter,.detail{display:none}
 .sidebar{position:sticky;top:-26px;z-index:20;overflow:visible;padding:3px 0;background:var(--bg);border-bottom:1px solid var(--line)}
 .cat-header{height:25px;transition:height .2s ease,opacity .2s ease}.categories{height:38px;flex-direction:row;overflow-x:auto;overflow-y:hidden;gap:5px;white-space:nowrap;padding:3px 0 2px;scrollbar-width:none;transition:padding-right .2s ease}.categories::-webkit-scrollbar{display:none}
 .chip{width:auto;flex-shrink:0;min-height:29px;height:29px;padding:4px 10px;gap:8px}.chip.add{min-width:33px;padding:4px 8px}
 .sidebar.compact .categories{padding-right:44px}.sidebar.compact .chip.add{display:none}
 .quick-add{display:flex;align-items:center;gap:5px;width:100%;margin:0 0 5px;padding:3px 10px;text-align:left;color:var(--primary)}
 .middle:has(>.new-editor-host>.editor:not(.hidden))>.quick-add{display:none}
 .sticky-add{position:absolute;right:0;bottom:5px;width:40px;height:29px}
 .sidebar.compact .sticky-add{display:grid}
 .middle{overflow:visible;padding:6px 0 10px}.toolbar{margin-bottom:5px}.note-head{padding:7px 9px}.editor textarea{min-height:160px;font-size:16px}.search-row.open{height:40px}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important;animation:none!important}}

/* Stable panels: never detach or resize the scrolling sticky container during scroll. */
.cat-row{position:relative;display:flex;min-width:0;align-items:center}
.cat-row>.chip{flex:1;min-width:0}
.cat-item-actions{display:none;position:absolute;right:2px;top:2px;bottom:2px;gap:1px;align-items:center;background:var(--paper);border-radius:6px}
.cat-row:hover .cat-item-actions,.cat-row:focus-within .cat-item-actions{display:flex}
.cat-item-actions .icon-btn{width:24px;height:24px;font-size:14px}
.cat-row:hover .chip-count,.cat-row:focus-within .chip-count{visibility:hidden}
@media(hover:none){.cat-item-actions{display:none!important}}
.detail-bar{height:40px;display:flex;align-items:center;position:sticky;top:-9px;z-index:3;background:var(--bg);padding:3px 0 7px}
.detail-bar>.btn{width:100%;text-align:left}
.desktop-editor-host .editor{margin-top:4px}
.note-head{display:grid;grid-template-columns:minmax(0,1fr) max-content;gap:7px;align-items:center}
.note-main{min-width:0}
.note-dates{min-width:120px;display:flex;flex-direction:column;gap:2px;text-align:right;font-size:10.5px;color:var(--muted);line-height:1.4}
.note-dates>div:empty{display:none}
.note-meta .mobile-times{display:none}
.note.expanded .note-excerpt{display:block}
.note-head:focus-visible{outline-offset:-2px}
.editor pre{overflow-wrap:anywhere;white-space:pre-wrap}
@media(min-width:961px){
 .sidebar .cat-header .cat-actions{display:none}
 .search-row{height:34px;opacity:1;overflow:visible;transition:none;margin-bottom:7px}
 .search-row.open{height:34px}
 .search-toggle{display:none}
 .note-head .note-meta{margin-top:5px}
 .note-head{min-height:55px}
 .detail .editor textarea{min-height:220px}
}
@media(max-width:960px){
 .sidebar .cat-item-actions{display:none!important}
 .sidebar .cat-row{flex-shrink:0}
 .sidebar .cat-row>.chip{flex-shrink:0}
 .note-head{display:block}
 .note-dates{display:none}
 .note-meta .mobile-times{display:inline}
 .note.expanded>.note-head{display:none}
 .note.expanded>.inline-slot{padding:0 9px 8px}
 .note.expanded .inline-slot .editor{border-top:0;padding-top:7px}
 .note.expanded .note-excerpt{display:none}
 .search-row{height:0}
 .search-row.open{height:40px}
}

/* Remove empty preview rows and keep mobile cards dense. */
.note-excerpt:empty{display:none}
@media(max-width:960px){
 .notes{gap:4px}
 .note-head{padding:5px 8px}
 .note-excerpt{margin-top:1px;height:auto;line-height:16px}
 .note-meta{margin-top:3px}
 .inline-slot{padding:0 8px 7px}
}

/* Responsive note preview; controls and device label occupy the right column. */
.note-head{display:grid;grid-template-columns:minmax(0,1fr) max-content;align-items:start;gap:8px}
.note-main{min-width:0}
.note-title{white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden;overflow-wrap:anywhere;mask-image:none;-webkit-mask-image:none;line-height:1.45}
.note-main.has-excerpt .note-title{-webkit-line-clamp:1;line-clamp:1}
.note-excerpt{white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1;line-clamp:1;overflow:hidden;overflow-wrap:anywhere;mask-image:none;-webkit-mask-image:none;height:auto}
.note-excerpt:empty{display:none}
.note-side{display:flex;flex-direction:column;align-items:flex-end;gap:1px;min-width:0}
.note-tools{justify-content:flex-end}
.note-tools .icon-btn{width:34px;height:24px}
.note-tools .delete-note{color:var(--danger)}
.device-name{font-size:11px;color:var(--primary);text-align:right;overflow-wrap:anywhere;max-width:100%}
.note-dates{display:grid;grid-template-columns:max-content 43px;column-gap:6px;row-gap:1px;align-items:baseline;min-width:0;line-height:1.4;margin-top:2px}
.date-row{display:contents}
.date-value{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
.date-label{text-align:left;white-space:nowrap}
.date-label-short{display:none}.date-value-mobile{display:none}
.note-meta{margin-top:3px}
.note a,.editor a{color:var(--primary);text-decoration:underline;text-underline-offset:2px;overflow-wrap:anywhere}
.editor-links{display:flex;flex-wrap:wrap;gap:4px 10px;border-top:1px solid var(--line);padding-top:6px;margin-top:4px;font-size:12px}
.editor-links a{max-width:100%;overflow-wrap:anywhere}
#editorMeta{white-space:pre-line}
@media(max-width:960px){
 .note-head{display:grid;grid-template-columns:minmax(0,1fr) max-content;gap:5px}
 .note-dates{display:grid;grid-template-columns:max-content 40px;font-size:9.5px}
 .note-dates{column-gap:4px}
 .note-meta .mobile-times{display:none}
}

/* Desktop keeps the preview and metadata on the left, actions and dates on the right. */
.note-footer{display:contents}
.note-head>.note-main{grid-column:1;grid-row:1}
.note-head>.note-footer>.note-meta{grid-column:1;grid-row:2;margin-top:3px}
.note-head>.note-footer>.note-meta:empty{display:none}
.note-head>.note-footer>.note-side{grid-column:2;grid-row:1/span 2}
/* Mobile cards: title and excerpt use full width; everything else is in the bottom area. */
@media(max-width:960px){
 .app-menu .btn,.app-menu a{font-size:13px!important;padding:10px 12px!important;line-height:1.45}
 .note-head{display:flex;flex-direction:column;align-items:stretch;gap:0;position:static}
 .note-main{padding-right:0;min-height:0;width:100%}
 .note-footer{display:flex;align-items:center;flex-wrap:nowrap;gap:4px;width:100%;min-width:0;margin-top:4px}
 .note-head>.note-footer>.note-meta{display:flex;align-items:center;order:2;flex:0 0 auto;min-width:0;gap:2px;margin:0;line-height:1.3}
 .note-head>.note-footer>.note-meta:empty{display:none}
 .note-footer>.note-side{display:contents}
 .note-footer .device-name{position:static;order:0;flex:1 1 auto;max-width:none;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left;font-size:10.5px}
 .note-footer .note-dates{order:1;display:block;min-width:0;flex:0 1 auto;overflow:hidden;text-overflow:ellipsis;margin:0;font-size:10.5px;line-height:1.35;white-space:nowrap}
 .note-footer .note-dates .date-row+.date-row:not(:empty){margin-inline-start:5px}
 .note-footer .note-dates .date-row:not(:empty){display:inline}
 .note-footer .note-dates .date-label{margin-inline-start:2px}
 .note-footer .note-dates .date-value{display:none}
 .note-footer .note-dates .date-value-mobile{display:inline;font-variant-numeric:tabular-nums}
 .note-footer .note-dates.has-edited .date-label-full{display:none}
 .note-footer .note-dates.has-edited .date-label-short{display:inline}
 .note-footer .note-meta .note-category{display:none}
 .note-footer .note-tools{order:3;position:static;display:flex;gap:4px;flex:0 0 auto;margin-left:auto;align-self:center}
 .note-footer .note-tools .icon-btn{width:40px;height:26px;background:var(--bg)}
 .note-footer .note-tools .icon-btn:hover{border-color:var(--primary)}
 .editor-tools .icon-btn,.editor-actions .icon-btn,.editor-actions .editor-close,.cat-actions .icon-btn,.search-toggle{min-width:40px;height:28px}
 .note-footer .note-tools svg{width:19px;height:19px;display:block}
}
@media(max-width:380px){
 .note-footer{gap:2px}
 .note-footer .note-dates{font-size:10px}
 .note-footer .note-dates .date-row+.date-row:not(:empty){margin-inline-start:3px}
 .note-footer .note-tools{gap:2px}
 .note-footer .note-tools .icon-btn{width:36px}
}
.editor-top .editor-tools{display:flex;align-items:center;gap:5px;flex-shrink:0}
.editor-top #copyNoteButton{width:36px;height:27px;color:var(--primary)}
.inline-slot:empty,.new-editor-host:not(:has(.editor:not(.hidden))){display:none}
.editor-top #copyNoteButton svg,.note-tools .copy-note svg{display:block}
/* Compact card metadata and matching mobile editor footer. */
.note-dates{display:block;white-space:nowrap;min-width:0;text-align:right;font-size:10.5px;line-height:1.35;margin:0;overflow:hidden;text-overflow:ellipsis}
.note-dates .date-value{display:inline}.note-dates .date-value-mobile{display:none}
.note-side{gap:0;min-width:0;max-width:100%}.note-tools{height:24px}
.note-head{grid-template-columns:minmax(0,1fr) minmax(0,max-content)}
.note-title,.note-excerpt{line-height:1.35}
.editor-collapse{display:none}
@media(min-width:961px){
 .note-disclosure{display:none}.note-head{min-height:0;padding:6px 9px;gap:4px 8px}
 .note-head>.note-footer>.note-meta{grid-row:2;margin:0}
}
@media(max-width:960px){
 .note-footer .note-dates{order:0;flex:1 1 0;text-align:left;min-width:0;margin:0}
 .note-dates .date-value{display:none}.note-dates .date-value-mobile{display:inline}
 .note-footer .note-meta{display:none!important}
 .inline-slot .editor,.new-editor-host .editor{position:relative}
 .editor-collapse{display:grid;position:absolute;right:0;top:4px;width:28px;height:26px;z-index:1}
 .new-editor-host .editor-collapse{right:8px}
 .editor textarea{padding-right:30px;margin:0}
 .editor-actions{margin-top:4px;padding-top:0;border:0;justify-content:space-between;gap:4px}
 .editor-actions #editorMeta{flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--muted);font-size:10.5px}
 .editor-actions .note-tools{display:flex;gap:4px;height:auto}
 .editor-actions .note-tools .icon-btn{width:40px;min-width:0;height:26px;background:var(--bg)}
 .editor-actions #editorStatus,.editor-actions #doneButton{display:none}
}
@media(max-width:380px){
 .editor-actions .note-tools{gap:2px}.editor-actions .note-tools .icon-btn{width:36px}
 .editor-actions #editorMeta{font-size:10px}
}
</style>
</head>
<body>
<section id="loginPage" class="login-page hidden">
<form id="loginForm" class="login">
<h1>MyNote</h1><p>Private notes</p>
<label for="deviceName">Device name</label><input id="deviceName" class="text-input" maxlength="50" placeholder="Android phone" autocomplete="nickname" required>
<label for="loginCode">Access code</label><input id="loginCode" class="text-input" type="password" autocomplete="off" required>
<label for="recoverDeviceId">Device ID (optional)</label><input id="recoverDeviceId" class="text-input" maxlength="36" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Paste an existing device ID" aria-describedby="deviceIdHelp"><p id="deviceIdHelp" style="margin:5px 0 0">Leave blank to reuse this device or register a new one.</p>
<div id="loginError" class="error-text" role="alert"></div><button id="loginButton" class="btn primary" type="submit">Sign in</button>
</form>
</section>
<div id="app" class="app-wrap hidden">
<header class="top">
<div class="top-left"><strong class="brand">MyNote</strong><span id="saveStatus" class="status" aria-live="polite"></span></div>
<div class="top-right"><div class="app-actions"><button id="appMenuButton" class="btn flat" aria-expanded="false" aria-controls="appMenu">App</button><div id="appMenu" class="app-menu hidden"><button id="installAction" class="btn" type="button">Install this app</button><a id="quickAppAction" class="btn" href="/quick-add" target="_blank" rel="noopener">Quick Add app</a><button id="copyViewLink" class="btn" type="button">Copy view link</button><button id="copyDeviceId" class="btn" type="button">Copy device ID</button><p>若無安裝提示，請從瀏覽器選單選擇 Install app／Add to Home screen。</p></div></div><button id="deviceButton" class="btn flat">Device</button><button id="logoutButton" class="btn flat">Sign out</button></div>
</header>
<main class="workspace" id="workspace">
<aside class="sidebar" id="sidebar">
 <div class="cat-header"><span class="minor-title">Categories</span><div class="cat-actions"><button id="renameCategory" class="icon-btn flat" title="Rename category (Alt+R)" aria-label="Rename category"></button><button id="deleteCategory" class="icon-btn flat" title="Delete category (Alt+Delete)" aria-label="Delete category"></button></div></div>
 <nav id="categoryNav" class="categories" aria-label="Categories"></nav>
 <button id="stickyAdd" class="icon-btn primary sticky-add" type="button" title="New note" aria-label="New note"></button>
</aside>
<div id="splitLeft" class="splitter" title="Drag to resize"></div>
<section class="middle">
<div class="toolbar">
<div class="tabs"><button id="activeTab" class="tab active" title="Current notes (Alt+1)">Current <span id="activeCount" class="tab-count">0</span></button><button id="archiveTab" class="tab" title="Archived notes (Alt+2)">Archive <span id="archiveCount" class="tab-count">0</span></button></div>
<div class="tool-right"><button id="searchToggle" class="icon-btn search-toggle" title="Search (Ctrl+K)" aria-label="Search" aria-controls="searchRow" aria-expanded="false"></button></div>
</div>
<div id="searchRow" class="search-row"><input id="searchInput" class="search-input" type="search" placeholder="Search text or date" autocomplete="off"></div>
<button id="quickAdd" class="btn quick-add" type="button" title="New note (Alt+N)">New note</button>
<div id="newEditorHost" class="new-editor-host"></div>
<div id="noteList" class="notes"></div>
</section>
<div id="splitRight" class="splitter" title="Drag to resize"></div>
<aside id="detail" class="detail"><div class="detail-bar"><button id="desktopNew" class="btn primary" title="New note (Alt+N)">+ New note</button></div><div id="desktopEditorHost" class="desktop-editor-host"></div><div id="detailEmpty" class="detail-empty"></div></aside>
</main>
<div id="expandedEditor" class="editor hidden">
<button id="collapseEditorButton" class="icon-btn flat editor-collapse" type="button" title="Collapse note" aria-label="Collapse note"></button>
<textarea id="noteText" placeholder="Type here…"></textarea>
<div id="editorLinks" class="editor-links hidden"></div>
<div class="editor-actions"><span id="editorMeta"></span><span id="editorStatus" class="editor-status"></span><div class="note-tools"><button id="copyNoteButton" class="icon-btn flat hidden" type="button" title="Copy entire note" aria-label="Copy entire note"></button><button id="archiveButton" class="icon-btn flat hidden" type="button" title="Archive note" aria-label="Archive note"></button><button id="deleteNoteButton" class="icon-btn flat danger hidden" type="button" title="Delete note" aria-label="Delete note"></button></div><button id="doneButton" class="btn primary editor-close" title="Close (Esc / Ctrl+Enter)">Close</button></div>
</div>
</div>
<script nonce="__NONCE__">
(function(){
'use strict';
const $=id=>document.getElementById(id);
const isDesktop=()=>window.matchMedia('(min-width:961px)').matches;
const dayMs=86400000;
const iconPaths={
 copy:'M18 8H10a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2ZM4 16V5a2 2 0 0 1 2-2h11',
 archive:'M3 3h18a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM4 8v12h16V8M10 12h4',
 restore:'M3 12a9 9 0 1 0 3-6.7M3 3v6h6',
 delete:'M18 6 6 18M6 6l12 12',
 expand:'m6 9 6 6 6-6',
 collapse:'m6 15 6-6 6 6',
 lock:'M7 10h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM8 10V7a4 4 0 0 1 8 0v3',
 add:'M12 5v14M5 12h14',
 search:'M21 21l-4.35-4.35M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
 rename:'M14 6l4 4M3 21l4.5-1 13-13a2.8 2.8 0 0 0-4-4l-13 13L3 21Z'
};
const icon=name=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+iconPaths[name]+'"/></svg>';
function setArchiveIcon(button,archived){
 const name=archived?'Restore note':'Archive note';
 button.innerHTML=icon(archived?'restore':'archive');
 button.title=name;button.setAttribute('aria-label',name);
}
let db=null,device=null,categories=[{id:'inbox',name:'Inbox'}],notes=new Map(),remoteVersion=0,selected='inbox',archivedView=false,editId=null,editing=false,editingDraft=false,persistChain=Promise.resolve(),syncing=false,pulling=false,socket=null,reconnectTimer,searchOpen=false,ready=false;
let syncTimer, resendNeeded=false, repullNeeded=false, localSaveError=null, editorWasNew=false, editSessionTime=0, installPrompt=null;
const apiOrigin=document.querySelector('meta[name="mynote-api-origin"]')?.content||location.origin;
const appRoot=new URL(document.querySelector('meta[name="mynote-app-root"]')?.content||'/',location.href);
const isQuickApp=/\/quick-add(?:\/|\/index\.html)?$/.test(location.pathname);
const WEEK=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function status(message,error=false){$('saveStatus').textContent=message;$('saveStatus').title=message;$('saveStatus').classList.toggle('error',error);$('editorStatus').textContent=editing&&editId?message:'';}

function viewHash(cat=selected,archive=archivedView){return '#/'+(archive?'archive':'current')+'/'+encodeURIComponent(cat)}
function noteHash(id){return '#/note/'+encodeURIComponent(id)}
function newHash(cat='inbox'){return cat==='inbox'?'#/new':'#/new/'+encodeURIComponent(cat)}
function parseRoute(){
 const parts=(location.hash.startsWith('#/')?location.hash.slice(2):'').split('/');
 let dec=s=>{try{return decodeURIComponent(s||'')}catch{return ''}};
 if(parts[0]==='note'&&parts[1])return {kind:'note',id:dec(parts[1])};
 if(parts[0]==='new')return {kind:'new',cat:dec(parts[1])||'inbox'};
 if(parts[0]==='current'||parts[0]==='archive')return {kind:'view',cat:dec(parts[1])||'inbox',archive:parts[0]==='archive'};
 return {kind:'view',cat:'inbox',archive:false,invalid:true};
}
function knownCategory(id){return categories.some(c=>c.id===id)?id:'inbox'}
function snapshotScroll(){return {y:window.scrollY,middle:document.querySelector('.middle').scrollTop,detail:$('detail').scrollTop,cat:$('categoryNav').scrollLeft}}
function restoreScroll(s){
 if(!s)return;
 requestAnimationFrame(()=>{
  $('categoryNav').scrollLeft=s.cat||0;
  document.querySelector('.middle').scrollTop=s.middle||0;
  $('detail').scrollTop=s.detail||0;
  window.scrollTo(0,s.y||0);
 });
}
function navigate(hash,opts={}){
 if(!ready)return;
 if(location.hash!==hash){
  const before=history.state&&typeof history.state==='object'?history.state:{};
  history.replaceState({...before,scroll:snapshotScroll()},'',location.href);
  const target=location.pathname+location.search+hash;
  if(opts.replace)history.replaceState({scroll:null},'',target);
  else history.pushState({scroll:null},'',target);
 }
 applyRoute(!!opts.focus);
 if(!opts.preserveScroll){
  if(isDesktop())document.querySelector('.middle').scrollTop=0;
  else window.scrollTo(0,0);
 }
}
function applyRoute(focus=false){
 if(!device)return;
 const r=parseRoute();
 if(r.invalid)history.replaceState(history.state,'',location.pathname+location.search+viewHash('inbox',false));
 if(r.kind==='view'){
  if(editing)dismissEditor();
  selected=knownCategory(r.cat);archivedView=r.archive;
  renderCategories();renderList(true);
  if(isDesktop())openEditor(null,false);
 }else if(r.kind==='new'){
  selected=knownCategory(r.cat);archivedView=false;
  if(editing&&editId===null&&editorWasNew){
   renderCategories();renderList();
   if(focus)$('noteText').focus({preventScroll:true});
  }else{
   if(editing)dismissEditor();
   renderCategories();openEditor(null,focus);
  }
 }else if(r.kind==='note'){
  const n=notes.get(r.id);
  if(!n){
   if(editing)dismissEditor();
   renderCategories();renderList(true);
   $('detailEmpty').textContent='Note not available on this device yet';
   return;
  }
  selected=knownCategory(n.categoryId);archivedView=!!n.archivedAt;
  renderCategories();
  if(editing&&editId===r.id){renderList();return}
  if(editing)dismissEditor();
  openEditor(r.id,focus);
 }
}
function pickCategory(id){
 if(selected===id){
  if(parseRoute().kind==='note'&&!editorWasNew)navigate(viewHash(id,archivedView));
  return;
 }
 if(editing&&editorWasNew&&editId){
  const n=notes.get(editId);
  if(n){
   const changed=markEdit(n,{categoryId:id,updatedAt:editorWasNew?n.createdAt:(editSessionTime||(editSessionTime=Date.now()))});
   notes.set(editId,changed);persistNote(changed);
  }
  selected=id;renderCategories();renderList();return;
 }
 if(editing&&editorWasNew&&!editId&&parseRoute().kind==='new'){
  navigate(newHash(id),{focus:true,preserveScroll:true});return;
 }
 navigate(viewHash(id,archivedView));
}

function openDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open('mynote-local-v1',3);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('notes'))d.createObjectStore('notes',{keyPath:'id'});if(!d.objectStoreNames.contains('outbox'))d.createObjectStore('outbox',{keyPath:'id'});if(!d.objectStoreNames.contains('settings'))d.createObjectStore('settings',{keyPath:'key'});if(!d.objectStoreNames.contains('archiveOutbox'))d.createObjectStore('archiveOutbox',{keyPath:'id'});if(!d.objectStoreNames.contains('deleteOutbox'))d.createObjectStore('deleteOutbox',{keyPath:'id'})};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
function req(r){return new Promise((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
function done(t){return new Promise((resolve,reject)=>{t.oncomplete=resolve;t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error||Error('Transaction aborted'))})}
function tx(names,mode='readonly'){try{return db.transaction(names,mode,{durability:'strict'})}catch{return db.transaction(names,mode)}}
async function getAll(name){return req(tx([name]).objectStore(name).getAll())}
async function setting(key){return (await req(tx(['settings']).objectStore('settings').get(key)))?.value}
async function saveSetting(key,value){const t=tx(['settings'],'readwrite');t.objectStore('settings').put({key,value});await done(t)}
async function api(path,method='GET',body){const r=await fetch(apiOrigin+'/api'+path,{method,credentials:'include',headers:body?{'content-type':'application/json'}:{},body:body?JSON.stringify(body):undefined,cache:'no-store'});let j={};try{j=await r.json()}catch{};if(!r.ok){const e=Error(j.error||'Request failed');e.status=r.status;throw e}return j}
function sameDay(a,b){return new Date(a).toDateString()===new Date(b).toDateString()}
function sameMinute(a,b){return Math.floor(a/60000)===Math.floor(b/60000)}
function stamp(ts,withDate=true,numericWeekday=false){
 if(!ts)return '';
 const d=new Date(ts),time=d.getHours()+':'+(numericWeekday?d.getMinutes():String(d.getMinutes()).padStart(2,'0'));
 if(!withDate)return time;
 const year=d.getFullYear()!==new Date().getFullYear()?d.getFullYear()+'/':'';
 return year+(d.getMonth()+1)+'/'+(numericWeekday?d.getDate():String(d.getDate()).padStart(2,'0'))+(numericWeekday?' '+d.getDay():' ('+WEEK[d.getDay()]+')')+' '+time;
}
function metaText(n,mobile=!isDesktop()){
 let s=stamp(n.createdAt,true,mobile)+' '+(n.originDeviceName||'?');
 if(!sameMinute(n.createdAt,n.updatedAt))s+='; '+stamp(n.updatedAt,!sameDay(n.createdAt,n.updatedAt),mobile)+' '+(n.updatedDeviceName||'?');
 return s;
}
function updateDateLine(el,n){
 el.replaceChildren();
 for(const mobile of [false,true]){
  const value=document.createElement('span');value.className=mobile?'date-value-mobile':'date-value';
  value.textContent=metaText(n,mobile);el.append(value);
 }
 el.title=metaText(n,false);
}
function appendLinkified(element,text){
 element.replaceChildren();
 const source=String(text||''),rx=/https?:\/\/[^\s<>"']+/gi;
 let pos=0,match;
 while((match=rx.exec(source))){
  const candidate=match[0],value=candidate.replace(/[.,;:!?)}\]]+$/,'');
  let href=null;
  try{const url=new URL(value);if(['https:','http:'].includes(url.protocol))href=url.href}catch{}
  if(!href)continue;
  if(match.index>pos)element.append(document.createTextNode(source.slice(pos,match.index)));
  const link=document.createElement('a');link.href=href;link.textContent=value;
  link.target='_blank';link.rel='noopener noreferrer';link.referrerPolicy='no-referrer';
  link.onclick=e=>e.stopPropagation();
  element.append(link);
  pos=match.index+value.length;
  if(candidate.length>value.length)rx.lastIndex=pos;
 }
 element.append(document.createTextNode(source.slice(pos)));
}
function updateEditorLinks(content){
 const node=$('editorLinks');node.replaceChildren();
 const rx=/https?:\/\/[^\s<>"']+/gi;
 const found=[...new Set(String(content||'').match(rx)||[])];
 for(const value of found){
  const line=document.createElement('span');appendLinkified(line,value);
  if(line.querySelector('a'))node.append(line);
 }
 node.classList.toggle('hidden',node.childElementCount===0);
}
function dateTokens(ts){
 if(!ts)return '';
 const d=new Date(ts),y=d.getFullYear(),m=d.getMonth()+1,day=d.getDate(),w=WEEK[d.getDay()];
 const mm=String(m).padStart(2,'0'),dd=String(day).padStart(2,'0');
 return [stamp(ts),y+'/'+m+'/'+day,y+'/'+mm+'/'+dd,y+'-'+mm+'-'+dd,m+'/'+day,mm+'/'+dd,m+'/'+dd,mm+'/'+day,m+'-'+day,m+'.'+day,y+'年'+m+'月'+day+'日',w,d.getHours()+':'+d.getMinutes()].join(' ').toLowerCase();
}
function searchMatches(n,q){if(!q)return true;return (n.content+' '+n.originDeviceName+' '+(n.updatedDeviceName||'')+' '+dateTokens(n.createdAt)+' '+dateTokens(n.updatedAt)).toLowerCase().includes(q)}
function counts(){
 const q=$('searchInput').value.trim().toLowerCase();
 const filtered=[...notes.values()].filter(n=>searchMatches(n,q)&&(q||n.categoryId===selected));
 return {current:filtered.filter(n=>!n.archivedAt).length,archive:filtered.filter(n=>!!n.archivedAt).length};
}
function renderCategories(){
 const nav=$('categoryNav');
 const scrollLeft=nav.scrollLeft;
 nav.replaceChildren();
 for(const c of categories){
  const row=document.createElement('div');
  row.className='cat-row';
  const b=document.createElement('button');
  b.type='button';b.className='chip'+(c.id===selected?' selected':'');
  b.title='Select '+c.name;b.setAttribute('aria-label','Category '+c.name);
  const name=document.createElement('span');name.className='name';name.textContent=c.name;
  const count=document.createElement('span');count.className='chip-count';
  count.textContent=[...notes.values()].filter(n=>n.categoryId===c.id&&!n.archivedAt).length;
  b.append(name,count);
  b.onclick=()=>pickCategory(c.id);
  row.append(b);
  const tools=document.createElement('div');tools.className='cat-item-actions';
  const edit=document.createElement('button');edit.type='button';edit.className='icon-btn flat';edit.title='Rename '+c.name+' (Alt+R)';
  edit.innerHTML=icon('rename');
  edit.setAttribute('aria-label','Rename '+c.name);
  edit.onclick=e=>{e.stopPropagation();renameCategory(c.id)};
  const del=document.createElement('button');del.type='button';del.className='icon-btn flat';
  del.title='Delete '+c.name+' (Alt+Delete)';del.setAttribute('aria-label','Delete '+c.name);
  del.innerHTML=icon('delete');del.disabled=c.id==='inbox';
  del.onclick=e=>{e.stopPropagation();deleteCategory(c.id)};
  tools.append(edit,del);row.append(tools);nav.append(row);
 }
 const plus=document.createElement('button');plus.className='chip add';plus.innerHTML=icon('add');
 plus.type='button';plus.title='Add category (Alt+C)';plus.setAttribute('aria-label','Add category');
 plus.onclick=addCategory;nav.append(plus);
 nav.scrollLeft=scrollLeft;
 $('deleteCategory').disabled=selected==='inbox';
 $('renameCategory').disabled=!categories.some(c=>c.id===selected);
}
function previewLines(value){
 const rows=String(value||'').replace(/\r/g,'').split('\n');
 const first=rows.findIndex(x=>x.trim());
 if(first<0)return ['',''];
 return [rows[first],rows.slice(first+1).find(x=>x.trim())||''];
}
function updateNoteArticle(article,n){
 const parts=previewLines(n.content);
 const title=article.querySelector('.note-title'),excerpt=article.querySelector('.note-excerpt');
 appendLinkified(title,parts[0]);appendLinkified(excerpt,parts[1]);
 article.querySelector('.note-main').classList.toggle('has-excerpt',!!parts[1]);
 setArchiveIcon(article.querySelector('.archive-note'),!!n.archivedAt);
 updateDateLine(article.querySelector('.note-dates'),n);
 const metadata=article.querySelector('.note-meta');metadata.replaceChildren();
 if($('searchInput').value.trim()){
  const cat=categories.find(x=>x.id===n.categoryId);
  if(cat){const name=document.createElement('span');name.className='note-category';name.textContent=cat.name;metadata.append(name);}
 }
}

async function copyNoteText(id){
 const n=notes.get(id);if(!n)return;
 try{
  if(!navigator.clipboard?.writeText)throw Error('Clipboard API unavailable');
  await navigator.clipboard.writeText(n.content);
  status('Note copied');
 }catch{
  const temp=document.createElement('textarea');
  temp.value=n.content;temp.setAttribute('readonly','');
  temp.style.cssText='position:fixed;left:-10000px;top:0;opacity:0';
  document.body.append(temp);temp.focus();temp.select();
  let ok=false;try{ok=document.execCommand('copy')}catch{}
  temp.remove();status(ok?'Note copied':'Copy unavailable; select text in the editor',!ok);
 }
}
function makeNoteArticle(n){
 const article=document.createElement('article');
 article.className='note'+(editId===n.id&&editing?' expanded':'');article.dataset.id=n.id;
 const head=document.createElement('div');head.className='note-head';head.tabIndex=0;
 head.setAttribute('role','button');head.setAttribute('aria-expanded',String(editId===n.id&&editing));
 head.title=editId===n.id&&editing?'Close note':'Open note (Enter)';
 head.onclick=()=>{if(editing&&editId===n.id){if(!isDesktop())closeEditor();return;}navigate(noteHash(n.id),{focus:true,preserveScroll:true});};
 head.onkeydown=e=>{if(e.target!==head)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();head.click();}};
 const main=document.createElement('div');main.className='note-main';
 const title=document.createElement('div');title.className='note-title';
 const excerpt=document.createElement('div');excerpt.className='note-excerpt';
 const metadata=document.createElement('div');metadata.className='note-meta';
 const line=document.createElement('div');line.className='note-line';
 const disclosure=document.createElement('span');disclosure.className='note-disclosure';disclosure.innerHTML=icon('expand');
 line.append(title,disclosure);main.append(line,excerpt);
 const side=document.createElement('div');side.className='note-side';
 const tools=document.createElement('div');tools.className='note-tools';
 const archive=document.createElement('button');archive.className='icon-btn flat archive-note';archive.type='button';
 archive.onclick=e=>{e.stopPropagation();archiveNote(n.id)};
 const copy=document.createElement('button');copy.className='icon-btn flat copy-note';copy.type='button';
 copy.title='Copy entire note';copy.setAttribute('aria-label','Copy entire note');
 copy.innerHTML=icon('copy');
 copy.onclick=e=>{e.stopPropagation();copyNoteText(n.id)};
 const del=document.createElement('button');del.className='icon-btn flat delete-note';del.type='button';
 del.innerHTML=icon('delete');del.title='Delete note';del.setAttribute('aria-label','Delete note');
 del.onclick=e=>{e.stopPropagation();deleteNote(n.id)};
 tools.append(copy,archive,del);
 const dates=document.createElement('div');dates.className='note-dates';side.append(tools,dates);
 const footer=document.createElement('div');footer.className='note-footer';footer.append(metadata,side);
 head.append(main,footer);article.append(head);
 const slot=document.createElement('div');slot.className='inline-slot';slot.id='slot-'+n.id;
 article.append(slot);
 updateNoteArticle(article,n);
 return article;
}
function renderList(force=false){
 const q=$('searchInput').value.trim().toLowerCase(),c=counts();
 $('activeCount').textContent=c.current;$('archiveCount').textContent=c.archive;
 $('activeTab').classList.toggle('active',!archivedView);$('archiveTab').classList.toggle('active',archivedView);
 const list=[...notes.values()].filter(n=>n.content?.trim()&&(!!n.archivedAt)===archivedView&&(q?searchMatches(n,q):n.categoryId===selected)).sort((a,b)=>b.updatedAt-a.updatedAt);
 const root=$('noteList');
 if(editing&&!force){
  // Preserve the existing Android textarea and its focus while adding or removing
  // cards received from another device. Do not reparent the active card.
  const want=new Set(list.map(n=>n.id));
  // Remote archive/category changes must not detach a focused mobile editor.
  if(editId&&notes.has(editId))want.add(editId);
  for(const el of [...root.children]){
   if(el.classList.contains('empty')||el.classList.contains('note')&&!want.has(el.dataset.id))el.remove();
  }
  const elements=new Map([...root.children].filter(x=>x.classList.contains('note')).map(x=>[x.dataset.id,x]));
  for(let i=0;i<list.length;i++){
   const n=list[i];
   let el=elements.get(n.id);
   if(!el){
    el=makeNoteArticle(n);
    const next=list.slice(i+1).map(x=>elements.get(x.id)).find(Boolean);
    root.insertBefore(el,next||null);elements.set(n.id,el);
   }else updateNoteArticle(el,n);
  }
  if(!list.length){const empty=document.createElement('div');empty.className='empty';empty.textContent=q?'No results':archivedView?'No archived notes':'No notes';root.append(empty);}
  return;
 }
 if(!isDesktop()&&$('expandedEditor').parentElement?.classList.contains('inline-slot')){
  $('expandedEditor').classList.add('hidden');
  $('newEditorHost').append($('expandedEditor'));
 }
 root.replaceChildren();
 for(const n of list)root.append(makeNoteArticle(n));
 if(!list.length){
  const empty=document.createElement('div');empty.className='empty';
  empty.textContent=q?'No results':archivedView?'No archived notes':'No notes';
  root.append(empty);
 }
 positionEditor();
}
function positionEditor(){
 const editor=$('expandedEditor');
 if(!editing){
  editor.classList.add('hidden');
  $('detailEmpty').classList.remove('hidden');
  return;
 }
 let host;
 if(isDesktop())host=$('desktopEditorHost');
 else if(editId&&!editorWasNew)host=document.getElementById('slot-'+editId)||$('newEditorHost');
 else host=$('newEditorHost');
 // append() on an existing focused textarea can dismiss Android's keyboard.
 if(editor.parentElement!==host)host.append(editor);
 editor.classList.remove('hidden');
 $('detailEmpty').classList.add('hidden');
}
function dismissEditor(autoDeleteBlank=true){
 const previous=editId?notes.get(editId):null;
 const discard=autoDeleteBlank&&previous&&!previous.content.trim();
 editing=false;editId=null;editingDraft=false;editorWasNew=false;editSessionTime=0;
 $('expandedEditor').classList.add('hidden');
 if(!isDesktop()&&$('expandedEditor').parentElement?.classList.contains('inline-slot')){
  $('newEditorHost').append($('expandedEditor'));
 }
 if(discard)deleteNote(previous.id,true);
}
function closeEditor(){
 if(!editing)return;
 const n=editId?notes.get(editId):null;
 const discard=!!n&&!n.content.trim();
 dismissEditor(false);
 navigate(viewHash(),{replace:true,preserveScroll:true});
 if(discard)deleteNote(n.id,true);
 else flush();
}
function openEditor(id=null,focus=true){
 if(editing&&editId===id){
  if(focus&&!$('noteText').classList.contains('hidden'))$('noteText').focus({preventScroll:true});
  return;
 }
 editing=true;editId=id;editingDraft=!id;editorWasNew=!id;editSessionTime=0;
 const n=id?notes.get(id):null;
 $('noteText').value=n?.content||'';
 updateEditorLinks(n?.content||'');
 $('editorMeta').textContent=n?metaText(n):'New note';
 $('copyNoteButton').classList.toggle('hidden',!n);
 $('archiveButton').classList.toggle('hidden',!n);
 $('deleteNoteButton').classList.toggle('hidden',!n);
 setArchiveIcon($('archiveButton'),!!n?.archivedAt);
 $('doneButton').innerHTML=(n?icon('collapse'):'')+'Close';
 $('editorStatus').textContent='Autosave';
 renderList(true);
 if(focus){
  if(!isDesktop()&&!id)$('newEditorHost').scrollIntoView({block:'nearest'});
  $('noteText').focus({preventScroll:true});
 }
}
function updateVisibleNote(n){
 const el=[...document.querySelectorAll('.note')].find(x=>x.dataset.id===n.id);
 if(el)updateNoteArticle(el,n);
}
// Retain the common ancestor of each unsynced autosave chain.
function wireEdit(n){
 if(n.operationId)return n;
 return {...n,baseContent:null,baseCategoryId:null,chainId:'legacy-'+n.id+'-'+n.revision,operationId:'legacy-'+n.id+'-'+n.revision,editAt:n.updatedAt};
}
function markEdit(n,patch){
 const pending=n.operationId;
 return {...n,...patch,updatedDeviceId:device.deviceId,updatedDeviceName:device.name,baseContent:pending?n.baseContent:(n.revision===0?null:n.content),
   baseCategoryId:pending?n.baseCategoryId:(n.revision===0?null:n.categoryId),
   chainId:pending?n.chainId:crypto.randomUUID(),operationId:crypto.randomUUID(),
   editAt:Date.now(),revision:n.revision+1};
}
const localDeletes=new Set();
function refreshOpenEditor(n){
 if(!editing||editId!==n.id)return;
 const field=$('noteText');
 if(field.value!==n.content){
  const start=field.selectionStart,end=field.selectionEnd;
  field.value=n.content;
  field.setSelectionRange(Math.min(start,field.value.length),Math.min(end,field.value.length));
 }
 updateEditorLinks(n.content);$('editorMeta').textContent=metaText(n);
 setArchiveIcon($('archiveButton'),!!n.archivedAt);
}
function persistNote(note,archive=false){
 const snapshot={...note};
 status('Saving locally…');
 persistChain=persistChain.catch(()=>{}).then(async()=>{
  const stores=archive?['notes','archiveOutbox']:['notes','outbox'];
  const t=tx(stores,'readwrite');
  t.objectStore('notes').put(snapshot);
  if(archive)t.objectStore('archiveOutbox').put({id:snapshot.id,archived:!!snapshot.archivedAt});
  else t.objectStore('outbox').put({id:snapshot.id,note:snapshot,revision:snapshot.revision});
  await done(t);localSaveError=null;status(navigator.onLine?'Saved locally · Sync pending':'Saved locally · Offline');scheduleSync();
 }).catch(e=>{localSaveError=e;status('Local save failed: '+e.message,true)});
}
function onText(){
 if(!device||!editing)return;
 const content=$('noteText').value;
 updateEditorLinks(content);
 let n=editId?notes.get(editId):null;
 const isNew=!n;
 if(isNew){
  if(!content.trim())return;
  const now=Date.now();editId=crypto.randomUUID();
  n={id:editId,categoryId:selected,content:'',originDeviceId:device.deviceId,originDeviceName:device.name,createdAt:now,updatedAt:now,archivedAt:null,revision:0};
  editingDraft=false;
 }
 if(n.content===content)return;
 // Every keystroke still syncs. The user-facing timestamp changes once per edit session.
 // A newly created note retains its original Created timestamp until closed.
 const updatedAt=editorWasNew?n.createdAt:(editSessionTime||(editSessionTime=Date.now()));
 n=markEdit(n,{content,updatedAt});
 notes.set(n.id,n);
 persistNote(n);
 $('archiveButton').classList.remove('hidden');
 $('copyNoteButton').classList.remove('hidden');
 $('deleteNoteButton').classList.remove('hidden');
 $('editorMeta').textContent=metaText(n);
 updateVisibleNote(n);
 // Update numbers without recreating the navigation or active editor.
 if(isNew){
  history.replaceState(history.state,'',location.pathname+location.search+noteHash(editId));
  renderCategories();
  const countsNow=counts();$('activeCount').textContent=countsNow.current;$('archiveCount').textContent=countsNow.archive;
 }
}
function scheduleSync(){clearTimeout(syncTimer);syncTimer=setTimeout(flush,500)}
function deleteNote(id,automatic=false){
 const n=notes.get(id);if(!n)return;
 if(!automatic&&!confirm('Permanently delete this note?'))return;
 if(editing&&editId===id){
  dismissEditor(false);
  history.replaceState(history.state,'',location.pathname+location.search+viewHash());
 }
 notes.delete(id);localDeletes.add(id);
 const deletion=markEdit(n,{});
 status('Deleting locally…');
 persistChain=persistChain.catch(()=>{}).then(async()=>{
  const t=tx(['notes','outbox','archiveOutbox','deleteOutbox'],'readwrite');
  t.objectStore('notes').delete(id);t.objectStore('outbox').delete(id);
  t.objectStore('archiveOutbox').delete(id);t.objectStore('deleteOutbox').put({id,operationId:deletion.operationId,chainId:deletion.chainId,revision:deletion.revision,baseContent:deletion.baseContent,baseCategoryId:deletion.baseCategoryId,editAt:deletion.editAt});
  await done(t);
  localSaveError=null;
  status(navigator.onLine?'Saved locally · Sync pending':'Saved locally · Offline');
  scheduleSync();
 }).catch(e=>{localSaveError=e;status('Local delete failed: '+e.message,true)});
 renderCategories();renderList();
}
async function discardDeletedArchive(id){
 // A concurrent deletion is not permission to discard a newer pending edit.
 const t=tx(['archiveOutbox'],'readwrite');
 t.objectStore('archiveOutbox').delete(id);await done(t);
}
async function flush(){
 if(syncing){resendNeeded=true;return;}
  if(pulling){scheduleSync();return;}
 if(!device||!navigator.onLine)return;
 syncing=true;
 try{
  await persistChain;
  if(localSaveError)return;
  const out=await getAll('outbox');
  let changed=false;
  for(const item of out.sort((a,b)=>a.note.updatedAt-b.note.updatedAt)){
   // An empty editor is transient. Closing it queues deletion, not a blank PUT.
   if(!item.note.content.trim())continue;
    const submitted=wireEdit(item.note);
    const result=await api('/note-v2','PUT',submitted);
    if(!Object.hasOwn(result,'note'))throw Error('Invalid sync response');
    const ack=persistChain.catch(()=>{}).then(async()=>{
     const t=tx(['notes','outbox','archiveOutbox'],'readwrite'),os=t.objectStore('outbox');
     const latest=await req(os.get(item.id)),archive=await req(t.objectStore('archiveOutbox').get(item.id));
     const current=notes.get(item.id);
     if(latest&&wireEdit(latest.note).operationId===submitted.operationId&&current&&wireEdit(current).operationId===submitted.operationId&&!localDeletes.has(item.id)){
      os.delete(item.id);
      if(result.note){
       const accepted={...result.note};
       if(archive||current.archivedAt!==submitted.archivedAt)accepted.archivedAt=current.archivedAt;
       t.objectStore('notes').put(accepted);notes.set(item.id,accepted);refreshOpenEditor(accepted);
      }else{
       t.objectStore('notes').delete(item.id);t.objectStore('archiveOutbox').delete(item.id);notes.delete(item.id);
       if(editing&&editId===item.id){dismissEditor(false);history.replaceState(history.state,'',location.pathname+location.search+viewHash());}
      }
     }
     await done(t);
    });
    persistChain=ack;await ack;changed=true;
  }
  const archived=await getAll('archiveOutbox');
  for(const item of archived){
   let result;
   try{result=await api('/archive','PATCH',{id:item.id,archived:item.archived});}
   catch(e){if(e.status===404){await discardDeletedArchive(item.id);changed=true;continue;}throw e;}
   const t=tx(['archiveOutbox','notes'],'readwrite'),os=t.objectStore('archiveOutbox');
   const latest=await req(os.get(item.id));
   if(latest&&latest.archived===item.archived){
    os.delete(item.id);
    const local=await req(t.objectStore('notes').get(item.id));
    if(local&&!!local.archivedAt===item.archived){
     local.archivedAt=result.archivedAt;
     t.objectStore('notes').put(local);
     if(notes.has(item.id))notes.set(item.id,local);
    }
   }
   await done(t);changed=true;
  }
  const deletions=await getAll('deleteOutbox');
  for(const item of deletions){
   await api('/note-v2','DELETE',{...item,operationId:item.operationId||'legacy-delete-'+item.id,revision:item.revision||1});
   const t=tx(['deleteOutbox'],'readwrite');t.objectStore('deleteOutbox').delete(item.id);await done(t);localDeletes.delete(item.id);changed=true;
  }
  if(changed)await pull(true,true);
  const still=(await getAll('outbox')).length+(await getAll('archiveOutbox')).length+(await getAll('deleteOutbox')).length;
  status(still?'Saved locally · Sync pending':'Synced');
 }catch(e){const m=e.status?'Sync '+e.status+': '+e.message:'Sync error: '+e.message;status(m,true);}
 finally{syncing=false;if(resendNeeded){resendNeeded=false;clearTimeout(syncTimer);syncTimer=setTimeout(flush,350);}if(repullNeeded){repullNeeded=false;setTimeout(()=>pull(true),0);}}
}
async function pull(force=false,fromFlush=false){
  if(syncing&&!fromFlush){repullNeeded=true;return;}
  if(pulling){repullNeeded=true;return;}
 if(!device||!navigator.onLine)return;
 pulling=true;
 try{
  const data=await api('/state?version='+(force?0:remoteVersion));
  if(data.unchanged)return;
  await persistChain;
  const contentPending=new Set((await getAll('outbox')).map(x=>x.id));
  const archivePending=new Map((await getAll('archiveOutbox')).map(x=>[x.id,x.archived]));
  const deletePending=new Set((await getAll('deleteOutbox')).map(x=>x.id));
  const deleted=new Set(data.deletedIds||[]);
  const remoteIds=new Set((data.notes||[]).map(n=>n.id));
  categories=data.categories||categories;
  await saveSetting('categories',categories);
  const t=tx(['notes','outbox','archiveOutbox'],'readwrite');
  for(const id of [...notes.keys()]){
   if(deletePending.has(id)||localDeletes.has(id))continue;
    if(!contentPending.has(id)&&!notes.get(id)?.operationId&&(deleted.has(id)||!remoteIds.has(id))){
    notes.delete(id);t.objectStore('notes').delete(id);
    if(deleted.has(id)){t.objectStore('outbox').delete(id);t.objectStore('archiveOutbox').delete(id);}
   }
  }
  for(const remote of data.notes||[]){
   if(deletePending.has(remote.id)||localDeletes.has(remote.id)||deleted.has(remote.id))continue;
   const local=notes.get(remote.id);
   let n=remote;
   if(local&&(contentPending.has(remote.id)||local.operationId))n={...remote,...local,archivedAt:remote.archivedAt};
   if(local&&archivePending.has(remote.id))n={...n,archivedAt:local.archivedAt};
   notes.set(n.id,n);t.objectStore('notes').put(n);
  }
  await done(t);remoteVersion=data.version;
  // Clean up historical blank notes without ever leaving an (Untitled) card.
  for(const n of [...notes.values()])if(!n.content.trim()&&!(editing&&editId===n.id))deleteNote(n.id,true);
  if(editing&&editId&&!notes.has(editId)){
   dismissEditor();history.replaceState(history.state,'',location.pathname+location.search+viewHash());
  }
  renderCategories();
   if(editing&&editId&&!contentPending.has(editId)){
    const n=notes.get(editId);
    if(n&&!n.operationId)refreshOpenEditor(n);
   }
  renderList();
  const route=parseRoute();
  if(route.kind==='note'&&(!editing||editId!==route.id)&&notes.has(route.id))applyRoute(false);
 }catch(e){status(e.status?'Refresh '+e.status+': '+e.message:'Offline',!!e.status)}
 finally{
  pulling=false;
  if(repullNeeded&&!syncing){repullNeeded=false;setTimeout(()=>pull(true),0);}
  }
}
async function archiveNote(id){
 const n=notes.get(id);if(!n)return;
 const next={...n,archivedAt:n.archivedAt?null:Date.now()};
 notes.set(id,next);persistNote(next,true);
 if(editing&&editId===id)closeEditor();
 renderCategories();renderList();
}
async function addCategory(){
 const name=prompt('Category name');if(!name?.trim())return;
 try{await api('/category','POST',{id:crypto.randomUUID(),name:name.trim()});await pull(true);renderList(true)}catch(e){alert(e.message)}
}
async function renameCategory(id=selected){
 const c=categories.find(c=>c.id===id);if(!c)return;
 const name=prompt('Rename category',c.name);if(!name?.trim()||name.trim()===c.name)return;
 try{await api('/category','PATCH',{id:c.id,name:name.trim()});await pull(true);renderList(true)}catch(e){alert(e.message)}
}
async function deleteCategory(id=selected){
 const c=categories.find(c=>c.id===id);if(!c||c.id==='inbox')return;
 if(!confirm('Delete '+c.name+'? Notes will move to Inbox.'))return;
 try{await api('/category','DELETE',{id:c.id});if(selected===c.id){selected='inbox';navigate(viewHash('inbox',archivedView),{replace:true})}await pull(true);renderList(true)}catch(e){alert(e.message)}
}
function connectSocket(){
 if(!device||!navigator.onLine)return;
 if(socket&&[WebSocket.OPEN,WebSocket.CONNECTING].includes(socket.readyState))return;
 try{
  socket=new WebSocket(apiOrigin.replace(/^http/,'ws')+'/api/stream');
  socket.onmessage=()=>pull(true);
  socket.onclose=()=>{socket=null;clearTimeout(reconnectTimer);reconnectTimer=setTimeout(connectSocket,6000)};
  socket.onerror=()=>{try{socket.close()}catch{}};
 }catch{}
}
function setSearchOpen(value){
 if(isDesktop()){searchOpen=true;$('searchRow').classList.add('open');$('searchInput').focus();return}
 searchOpen=value;$('searchRow').classList.toggle('open',searchOpen);
 const toggle=$('searchToggle'),label=searchOpen?'Close search':'Search';
 toggle.innerHTML=icon(searchOpen?'delete':'search');toggle.title=label;
 toggle.setAttribute('aria-expanded',String(searchOpen));toggle.setAttribute('aria-label',label);
 if(searchOpen)$('searchInput').focus();else{$('searchInput').value='';renderList()}
}
function updateSticky(){
 if(isDesktop()){
  $('sidebar').classList.remove('compact');
  return;
 }
 // Hysteresis + constant sidebar dimensions prevent scroll-position oscillation.
 const compact=$('sidebar').classList.contains('compact');
 if(!compact&&window.scrollY>105)$('sidebar').classList.add('compact');
 else if(compact&&window.scrollY<55)$('sidebar').classList.remove('compact');
}
function initSplitter(id,side){
 const el=$(id);let start=0,startVal=0;
 el.addEventListener('pointerdown',e=>{if(!isDesktop())return;e.preventDefault();el.setPointerCapture(e.pointerId);el.classList.add('dragging');start=e.clientX;startVal=parseInt(getComputedStyle($('workspace')).getPropertyValue(side==='left'?'--left':'--right'))|| (side==='left'?185:375);document.body.style.userSelect='none'});
 el.addEventListener('pointermove',e=>{if(!el.hasPointerCapture(e.pointerId))return;const w=$('workspace').clientWidth;const other=parseInt(getComputedStyle($('workspace')).getPropertyValue(side==='left'?'--right':'--left'))|| (side==='left'?375:185);const delta=e.clientX-start;const next=Math.min(Math.max(side==='left'?140:230,startVal+(side==='left'?delta:-delta)),Math.max(side==='left'?140:230,w-other-280));$('workspace').style.setProperty(side==='left'?'--left':'--right',next+'px')});
 function finish(e){if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);el.classList.remove('dragging');document.body.style.userSelect='';const value=getComputedStyle($('workspace')).getPropertyValue(side==='left'?'--left':'--right').trim();if(value)localStorage.setItem('mynote-pane-'+side,value)}
 el.addEventListener('pointerup',finish);el.addEventListener('pointercancel',finish);
}
function restorePanes(){for(const side of ['left','right']){const val=localStorage.getItem('mynote-pane-'+side);if(/^\d{2,4}px$/.test(val||''))$('workspace').style.setProperty('--'+side,val)}}
function showLogin(cachedDevice=null){
 $('app').classList.add('hidden');$('loginPage').classList.remove('hidden');$('deviceName').value=localStorage.getItem('mynote-device-label')||(/Android/i.test(navigator.userAgent)?'Android phone':'Windows PC');
 $('recoverDeviceId').value=cachedDevice?.deviceId||'';
}
async function boot(){
 if('serviceWorker' in navigator)navigator.serviceWorker.register(new URL('sw.js',appRoot)).catch(()=>{});
 if(!db)db=await openDB();
 try{await navigator.storage?.persist?.()}catch{}
 const cached=await setting('device');
 let me;
 try{me=await api('/me')}catch(e){if(!navigator.onLine&&cached)me=cached;else{showLogin(cached);return}}
 device=me;await saveSetting('device',device);
 $('loginPage').classList.add('hidden');$('app').classList.remove('hidden');$('deviceButton').textContent=device.name;
 const savedCategories=await setting('categories');if(savedCategories?.length)categories=savedCategories;
 notes=new Map((await getAll('notes')).map(n=>[n.id,n]));
 for(const item of await getAll('outbox')){const local=notes.get(item.id);if(local)notes.set(item.id,{...local,...wireEdit(item.note),archivedAt:local.archivedAt});}
 localDeletes.clear();for(const item of await getAll('deleteOutbox'))localDeletes.add(item.id);
 ready=true;
 // A previously interrupted empty edit must not become an untitled note.
 for(const n of [...notes.values()])if(!n.content.trim())deleteNote(n.id,true);
 if(!location.hash)history.replaceState({scroll:null},'',location.pathname+location.search+(isQuickApp?'#/new':viewHash('inbox',false)));
 applyRoute(parseRoute().kind==='new');
 status('Local ready');
 await pull(true);await flush();connectSocket();
}
$('loginForm').onsubmit=async e=>{
 e.preventDefault();$('loginButton').disabled=true;$('loginError').textContent='';
 try{
  if(!db)db=await openDB();
  const cached=await setting('device'),name=$('deviceName').value.trim()||'My device';
  const recovery=$('recoverDeviceId').value.trim();
  if(recovery&&!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(recovery))throw Error('Enter a valid device ID');
  const result=await api('/login','POST',{code:$('loginCode').value,name,knownDeviceId:recovery||cached?.deviceId||''});
  $('recoverDeviceId').value='';
  $('loginCode').value='';localStorage.setItem('mynote-device-label',name);
  device=result;await saveSetting('device',result);await boot();
 }catch(e){$('loginError').textContent=e.message}finally{$('loginButton').disabled=false}
};
for(const id of ['quickAdd','stickyAdd','desktopNew']){
 $(id).onclick=()=>navigate(newHash(selected),{focus:true,preserveScroll:true});
}
$('quickAdd').insertAdjacentHTML('afterbegin',icon('add'));
$('stickyAdd').innerHTML=icon('add');
$('copyNoteButton').innerHTML=icon('copy');
$('searchToggle').innerHTML=icon('search');
$('renameCategory').innerHTML=icon('rename');
$('deleteCategory').innerHTML=icon('delete');
$('deleteNoteButton').innerHTML=icon('delete');
$('noteText').addEventListener('input',onText);
$('archiveButton').onclick=()=>{if(editId)archiveNote(editId)};
$('deleteNoteButton').onclick=()=>{if(editId)deleteNote(editId)};
$('copyNoteButton').onclick=()=>{if(editId)copyNoteText(editId)};
$('doneButton').onclick=closeEditor;
$('collapseEditorButton').innerHTML=icon('collapse');
$('collapseEditorButton').onclick=closeEditor;
$('renameCategory').onclick=()=>renameCategory();
$('deleteCategory').onclick=()=>deleteCategory();
$('searchToggle').onclick=()=>setSearchOpen(!searchOpen);
$('searchInput').oninput=()=>{if(editing&&editId){dismissEditor();navigate(viewHash(),{replace:true,preserveScroll:true})}renderList(true)};
$('searchInput').addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();if(isDesktop()){$('searchInput').blur()}else setSearchOpen(false)}});
$('activeTab').onclick=()=>navigate(viewHash(selected,false));
$('archiveTab').onclick=()=>navigate(viewHash(selected,true));
$('deviceButton').onclick=async()=>{
 if(!device)return;
 const name=prompt('Device name',device.name);if(!name?.trim()||name.trim()===device.name)return;
 try{const r=await api('/device','PATCH',{name:name.trim()});device.name=r.name;$('deviceButton').textContent=r.name;await saveSetting('device',device);await pull(true)}catch(e){alert(e.message)}
};
$('logoutButton').onclick=async()=>{if(!confirm('Sign out? Unsynced data stays on this device.'))return;try{await api('/logout','POST')}catch{};try{socket?.close()}catch{};const previousDevice=device;device=null;showLogin(previousDevice)};
function moveNote(delta,activate){
 const heads=[...document.querySelectorAll('.note-head')];
 if(!heads.length)return;
 const ids=heads.map(h=>h.closest('.note')?.dataset.id);
 let index=ids.indexOf(editId);
 if(index<0)index=heads.findIndex(h=>h===document.activeElement);
 const next=index<0?(delta>0?0:heads.length-1):(index+delta+heads.length)%heads.length;
 if(activate)navigate(noteHash(ids[next]),{focus:true,preserveScroll:true});
 else heads[next].focus();
}
document.addEventListener('keydown',e=>{
 if(!ready||!isDesktop()||e.isComposing)return;
 const key=e.key.toLowerCase();
 const target=e.target;
 const isText=target instanceof HTMLElement&&!!target.closest('input,textarea,[contenteditable="true"]');
 if((e.ctrlKey||e.metaKey)&&!e.altKey&&key==='k'){
  e.preventDefault();setSearchOpen(true);return;
 }
 if((e.ctrlKey||e.metaKey)&&!e.altKey&&key==='s'){
  e.preventDefault();flush();return;
 }
 if((e.ctrlKey||e.metaKey)&&key==='enter'&&editing){
  e.preventDefault();closeEditor();return;
 }
 if(e.key==='Escape'){
  if(target===$('searchInput')){$('searchInput').blur();return}
  if(editing){e.preventDefault();closeEditor()}return;
 }
 if(e.altKey&&!e.ctrlKey&&!e.metaKey){
  let handled=true;
  switch(key){
   case 'n':navigate(newHash(selected),{focus:true,preserveScroll:true});break;
   case '1':$('activeTab').click();break;
   case '2':$('archiveTab').click();break;
   case 'c':addCategory();break;
   case 'r':renameCategory();break;
   case 'delete':deleteCategory();break;
   case 'a':if(editId)archiveNote(editId);else handled=false;break;
   case 'arrowdown':moveNote(1,true);break;
   case 'arrowup':moveNote(-1,true);break;
   default:handled=false;
  }
  if(handled){e.preventDefault();return}
 }
 if(!isText&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
  if(key==='/'||key==='f'){e.preventDefault();setSearchOpen(true)}
  if((key==='arrowdown'||key==='arrowup')&&target.classList?.contains('note-head')){
   e.preventDefault();moveNote(key==='arrowdown'?1:-1,false);
  }
 }
});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){flush();pull(false);connectSocket()}else persistChain.then(()=>flush())});
window.addEventListener('online',()=>{status('Connecting…');flush();pull(true);connectSocket()});
window.addEventListener('offline',()=>status('Offline · Saved locally'));
function onHistoryMove(){applyRoute(false);restoreScroll(history.state?.scroll)}
window.addEventListener('popstate',onHistoryMove);
window.addEventListener('hashchange',onHistoryMove);
window.addEventListener('pagehide',()=>{if(ready)history.replaceState({...history.state,scroll:snapshotScroll()},'',location.href)});
$('appMenuButton').onclick=()=>{
 const menu=$('appMenu'),opening=menu.classList.contains('hidden');
 menu.classList.toggle('hidden',!opening);
 $('appMenuButton').setAttribute('aria-expanded',String(opening));
};
$('quickAppAction').href=new URL(isQuickApp?'':'quick-add/',appRoot).href;
$('quickAppAction').textContent=isQuickApp?'Open main MyNote installer':'Open Quick Add installer';
$('copyDeviceId').onclick=async()=>{
 if(!device)return;
 try{await navigator.clipboard.writeText(device.deviceId);status('Device ID copied')}
 catch{status('Unable to copy the device ID',true)}
 $('appMenu').classList.add('hidden');
};
$('copyViewLink').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);status('View link copied')}
 catch{status('Unable to copy the link',true)}
 $('appMenu').classList.add('hidden');
};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
$('installAction').onclick=async()=>{
 if(installPrompt){
  const p=installPrompt;installPrompt=null;
  try{await p.prompt();await p.userChoice}catch{}
 }else if(typeof navigator.install==='function'){
  try{await navigator.install()}catch{status('Use your browser menu to install this app')}
 }else status('Use your browser menu to install this app');
};
window.addEventListener('appinstalled',()=>{installPrompt=null;status('App installed')});
document.addEventListener('click',e=>{if(!$('appMenu').classList.contains('hidden')&&!e.target.closest('.app-actions'))$('appMenu').classList.add('hidden')});
window.addEventListener('scroll',updateSticky,{passive:true});
window.addEventListener('resize',()=>{updateSticky();if(isDesktop()&&!editing)openEditor(null,false);else positionEditor();if(editing&&editId&&notes.has(editId))$('editorMeta').textContent=metaText(notes.get(editId))});
setInterval(()=>{if(document.visibilityState==='visible'){flush();pull(false)}},8000);
restorePanes();initSplitter('splitLeft','left');initSplitter('splitRight','right');updateSticky();
boot().catch(e=>{showLogin();$('loginError').textContent='Initialization failed: '+e.message});
})();
</script>
</body></html>`;
