# MyNote

Fast, private, plain-text notes for Android Edge and desktop browsers.

This repository contains a self-hosted personal notes app. GitHub Pages serves the browser interface, and a Cloudflare Worker provides the authenticated API and SQLite-backed Durable Object. The static frontend contains no notes.

Keep deployment credentials, access codes, the `SETUP_CODE_HASH` binding, and note contents outside Git.

## Features

- Mobile: New note opens inline below Current / Archive. The sticky category strip offers a quick-add button on scroll.
- Inline mobile editor; read-only notes expand to show full text once.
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

### Web frontend

1. In **Settings → Pages**, set the publishing source to **GitHub Actions**.
2. Set a custom domain of the form `mynote.example.com`. Add a DNS-only CNAME to your GitHub Pages host and enable HTTPS.
3. Assign the sibling hostname `mynote-api.example.com` as a Custom Domain of the existing Worker. The API hostname only serves API routes and allows browser requests from its corresponding `mynote.example.com` origin. Both use the same registrable domain so the session cookie remains `HttpOnly; Secure; SameSite=Strict`.
4. For a fork, set the desired API origin in the Pages workflow as `MYNOTE_API_ORIGIN`. Run the Pages workflow. Changes to the frontend on `main` trigger future builds.

Run `node scripts/build-pages.mjs` to generate the Pages files in `dist/`. The Cloudflare Worker only needs to be deployed when its API or compatibility routes change. When deploying it, retain the existing bindings and Durable Object namespace.

### Existing browsers and installed PWAs

On the old MyNote address, wait for **Synced**, then copy the device ID from **App → Copy device ID**. Open the new frontend and enter that ID under **Keep an existing device** along with the access code. This retains editing rights for notes originally created on that browser. Install the main and Quick Add PWAs again from the new address. The existing Worker address continues to support installed clients and any local notes still waiting to sync.

**Limitations:** No end-to-end encryption or independent backup. Server-side note content is plaintext. Live Android/Windows interaction tests have not been completed.
