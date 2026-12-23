# MyNote

A private, local-first notes app for desktop and mobile browsers. The frontend is a PWA served by GitHub Pages; Cloudflare Workers and a SQLite-backed Durable Object provide the authenticated API.

<img src="docs/images/android-archive.webp" alt="MyNote with archived example notes" width="340">

[Open MyNote](https://mynote.christorng.idv.tw/) · [Native Android client](https://github.com/ChrisTorng/My-Note-App)

## Features

- Quick capture, inline mobile editing, resizable three-pane desktop layout, categories, search and archive.
- All authenticated devices can edit notes; device labels preserve the original creator.
- IndexedDB autosave, offline queue, live sync and three-way line merge. Conflicting lines are preserved in a separate `[Merge Conflict]` note.
- Access-code sign-in and 180-day sliding sessions. No note contents or credentials in the static site.

## Desktop shortcuts

Alt+N: new note; Alt+1/2: Current/Archive; Ctrl+K: search; Alt+Up/Down: previous/next; Alt+A: archive/restore; Ctrl+S: sync. Hover controls for more shortcuts.

## Self-hosting

Deploy the Worker and Durable Object from the repository using `wrangler.jsonc`, configure your own `SETUP_CODE_HASH` secret, and deploy the frontend with GitHub Pages. The Worker handles only same-origin `/api/*`. Configure your own DNS, HTTPS and Cloudflare route. Preserve the storage binding and namespace when updating an existing instance.

`node scripts/build-pages.mjs` builds the static site into `dist/`. See [Pages](https://github.com/ChrisTorng/MyNote/actions/workflows/pages.yml) and [Worker](https://github.com/ChrisTorng/MyNote/actions/workflows/worker.yml) workflows.

Do not expose the API or cache authenticated responses. Notes are plaintext on the server; no end-to-end encryption or independent backup. Sync before uninstalling or clearing data.

## License

The original software and documentation authored for this repository are licensed under the [MIT License](LICENSE). Third-party code, dependencies, models, datasets, taxonomic data, images, media, tutorial materials, and other content retain their own licenses and are not relicensed by this notice. User content, private records, credentials and personal data are not included in this license grant.
