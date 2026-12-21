# SHADOW CLASH

A mobile-friendly installable PWA starter for looking up public Clash of Clans player profiles through the official Supercell API.

## Run locally
1. Install Node.js 18+.
2. Run `npm install`.
3. Set `SUPERCELL_API_TOKEN` as a server environment variable (never put it in browser code).
4. Run `npm start`.

## Deploy
Deploy this Node/Express project to a hosting provider that supports Node.js. Set `SUPERCELL_API_TOKEN` in the provider's server-side environment/secrets settings. Configure the matching outbound server IP in the Supercell developer portal if required.

## Install on Android
After deploying over HTTPS, open the site in Chrome and choose **Install app** or **Add to Home screen**.

The API token is intentionally not included. Do not share it in chat, screenshots, source code, or public repositories.
This project is an unofficial community tool and is not affiliated with Supercell.
