# OMNI AI STUDIO

Arabic-first installable PWA with a small Node.js gateway.

## Current integrations
- FreeLLMAPI: model discovery and OpenAI-compatible chat completions.
- Claude API: optional server-side Messages API route when an Anthropic developer API key is configured.
- BOOK STUDIO: linked from the BOOK GENIUS header; return link is included in OMNI.
- Android and desktop: responsive PWA; install requires HTTPS or localhost.

## Run the Node.js gateway
Requires Node.js 20 or later.

1. Install Node.js from https://nodejs.org/en/download/.
2. Run FreeLLMAPI separately and create a unified API key in its dashboard.
3. Copy `.env.example` to `.env`. Set a long random `OMNI_ACCESS_TOKEN`, plus `FREEAPI_BASE_URL` and `FREEAPI_API_KEY`. Optionally set `ANTHROPIC_API_KEY`.
4. Export the variables in your host environment, then run `npm start`.
5. Open http://127.0.0.1:8787.

This starter intentionally has no dependency on Express or other npm packages.

## Hosting
The folder can be hosted as a static PWA under GitHub Pages at `/omni-ai-studio/`. GitHub Pages does not execute Node.js. For API access from a static host, deploy `server.js` to a Node-capable host and set `CORS_ORIGINS` to the exact Pages origin (for example, `https://OWNER.github.io`). Then enter the backend URL in Settings.

## Security
- Provider credentials are read only from server environment variables and never sent to browser JavaScript.
- All `/api/*` routes require the private `OMNI_ACCESS_TOKEN`; enter the same token in OMNI Settings. The token is stored in the browser's local storage, so use it only on a trusted device.
- Do not expose the Node server directly to the public internet without HTTPS, authentication, and an appropriate reverse proxy. The included per-IP rate limiter is only a basic safeguard.
- Keep the FreeLLMAPI dashboard and unified key private. Do not bind a single-user FreeLLMAPI instance to an untrusted public network.
- The Claude API route uses an Anthropic developer API key. A Claude.ai website login is not an API credential.
- Provider usage may be subject to quotas, paid plans, and terms. This project does not promise unlimited free inference.

## Tests
`npm test`
