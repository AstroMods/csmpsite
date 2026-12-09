# Clearly SMP website

A responsive, multi-page static website built with plain HTML, CSS, and JavaScript.

## Files
- `index.html`, `about.html`, `features.html`, `rules.html`, `join.html`, `staff.html`, `gallery.html`
- Each page has its own matching `.css` and `.js` file.
- `config.js` is the central configuration file for server addresses, Bedrock port, status endpoint, Discord, and social links.
- `assets/clearly-smp-logo.webp` is the supplied Clearly SMP artwork.

## Configure
Edit `config.js`:
- Java: `servers.java.address`
- Bedrock: `servers.bedrock.address` and `servers.bedrock.port`
- Discord: `links.discord`
- Store/map/social links: corresponding fields under `links` and `social`

Configured server endpoints:
- Java: `play.clearlysmp.fun`
- Bedrock: `play.clearlysmp.fun`, port `3419`

## Live status
The home page reads Java status from the mcsrvstat.us API. The display falls back gracefully if the API is unavailable. The API endpoint is editable in `config.js`.

## Deploy
Upload the entire folder to any static host (Cloudflare Pages, GitHub Pages, Netlify, or a regular web server). Keep the folder structure intact. No build step is required.

For local preview, run a simple static server from this folder, for example:
`python -m http.server 8080`
Then open `http://localhost:8080`.

## Before launch
- Replace the placeholder Discord invite in `config.js`.
- Add your actual staff names and screenshots.
- Review and customize the starter rules/features so they accurately describe your server.
- Confirm the Bedrock port and Java/Bedrock compatibility on your server.

The uploaded in-game landscape is included as `assets/clearly-world-background.webp` and is used as the cinematic page background.
