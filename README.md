# MyNote

Fast, private, plain-text notes for Android Edge and desktop browsers.

This repository contains a self-hosted personal notes app. GitHub Pages serves the browser interface, and a Cloudflare Worker provides the authenticated API and SQLite-backed Durable Object. The static frontend contains no notes.

Keep deployment credentials, access codes, the `SETUP_CODE_HASH` binding, and note contents outside Git.

## Android screenshot

<img src="docs/images/android-archive.webp" alt="MyNote for Android showing an archived example note, with search and restore controls." width="340">

## Features

- Mobile: New note opens inline below Current / Archive. The sticky category strip offers a quick-add button on scroll.
- Inline mobile editor; every authenticated device may edit every note. Device names still identify the original creator.
- Offline-safe three-way line merge: independent edits are combined, identical changes deduplicated, overlapping edits prefer the latest edit time. Only unresolved lines are saved in a new `[Merge Conflict]` note. Repeated submissions are idempotent. Versioned `/api/note-v2` protects writes while old clients upgrade.
- Desktop: resizable three-pane layout, persistent pane widths, new-note action at the top of the detail pane.
- Hover over desktop categories to rename or delete.
- Archive/restore on any signed-in device; only the origin device can edit note text.
- Local IndexedDB autosave, offline queue, and live updates.
- Compact timestamps with weekdays; hide redundant edit dates/times.
- Search note content, device names, and dates.
- Per-category current counts and Current/Archive totals.

## Desktop shortcuts

| Shortcut | Action |
| --- | --- |
| Alt+N | New note |
| Alt+1 / Alt+2 | Current / Archive |
| Ctrl+K or / | Search |
| Alt+Up / Alt+Down | Previous / next note |
| Up / Down | Move between focused note rows |
| Enter | Open a focused note |
| Alt+A | Archive or restore selected note |
| Alt+C | Add category |
| Alt+R | Rename selected category |
| Alt+Delete | Delete selected category |
| Ctrl+S | Sync now |
| Esc or Ctrl+Enter | Close the editor |

Hover a control for its shortcut.

## Stack

- Frontend: HTML, CSS, JavaScript PWA (`src/ui.js`)
- Backend: Cloudflare Worker (`src/worker.js`)
- Storage: SQLite-backed Durable Object, plus IndexedDB for offline changes
- Login: access code and per-device session (180-day sliding expiry)

## Deployment

Worker: `mynote`; Durable Object: `STORE` / `MyNoteStore`; login hash binding: `SETUP_CODE_HASH`.

### Production deployment (one-time setup)

Production frontend: `https://mynote.christorng.idv.tw`  
Production API: `https://mynote.christorng.idv.tw/api/`

1. [GitHub Settings → Pages](https://github.com/ChrisTorng/MyNote/settings/pages): select **GitHub Actions** as the source and save the custom domain `mynote.christorng.idv.tw`.
2. In Cloudflare DNS, add a proxied CNAME: `mynote` → `christorng.github.io`. Enable **Enforce HTTPS** in GitHub Pages after DNS and certificate validation. Do not publish the DNS record before claiming the custom domain in GitHub.
3. In the existing Cloudflare Worker `mynote`, add Worker Route `mynote.christorng.idv.tw/api/*` under **Settings → Domains & Routes → Add → Route**. All other paths pass through Cloudflare to GitHub Pages. Use Full (strict) TLS. Do not create a new Worker or Durable Object.
4. Configure [Actions Secrets](https://github.com/ChrisTorng/MyNote/settings/secrets/actions): `CLOUDFLARE_API_TOKEN` (Workers Scripts Edit for the existing account); configure [Actions Variables](https://github.com/ChrisTorng/MyNote/settings/variables/actions): `CLOUDFLARE_ACCOUNT_ID`. Do not rotate or replace the existing access-code hash or storage binding.
5. Run [Deploy MyNote Worker](https://github.com/ChrisTorng/MyNote/actions/workflows/worker.yml), then [Deploy MyNote web to GitHub Pages](https://github.com/ChrisTorng/MyNote/actions/workflows/pages.yml). Subsequent relevant changes on `main` trigger deployment.
6. Verify `GET /api/me` on the API hostname returns 401 when unauthenticated; the frontend root must return the GitHub Pages HTML. Test sign-in, live sync, offline queue, archive/restore, and device recovery before switching installed PWAs. The default github.io site is not a supported signed-in origin.

The frontend and API use the same origin. The production session cookie is `HttpOnly; Secure; SameSite=Strict; Path=/api/` to avoid forwarding it to the static origin. Existing browser data and PWA installation stay on the same origin; the first sign-in after the API hostname change may require the access code again, and the cached device ID is reused. For a fork with a different API origin, set `MYNOTE_API_ORIGIN` and configure backend CORS accordingly.

Run `node scripts/build-pages.mjs` locally to generate the Pages files in `dist/`. Worker deployment updates existing code only; retain existing bindings and Durable Object namespace. The legacy Worker no longer serves the browser UI. The original `mynote.christorng.workers.dev` and `mynote-api.christorng.idv.tw` endpoints were disabled on 2026-12-07 after the Android client successfully synchronized on the same-origin API. Keep the workers.dev and preview URLs disabled and do not recreate the old API custom domain.

### Existing browsers and installed PWAs

Use the production frontend at `https://mynote.christorng.idv.tw/`. If reauthentication is needed, the cached device ID is reused; a previously copied device ID may also be entered in the visible **Device ID (optional)** field. Existing PWAs on the production origin do not need to be reinstalled. Upgrade older Android installations in place to v0.3.4 or later; the old API hostnames no longer accept requests. Do not uninstall or clear local app data before synchronizing.

**Limitations:** No end-to-end encryption or independent backup. Server-side note content is plaintext. Live Android/Windows interaction tests have not been completed.

## License

The original software and documentation authored for this repository are licensed under the [MIT License](LICENSE). Third-party code, dependencies, models, datasets, taxonomic data, images, media, tutorial materials, and other content retain their own licenses and are not relicensed by this notice. User content, private records, credentials and personal data are not included in this license grant.
