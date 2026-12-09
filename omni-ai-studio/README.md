# MEMO

Arabic-first installable PWA and Node.js gateway for a personal multi-model assistant.

## Included
- FreeLLMAPI model catalogue with automatic, smart, fast, cheap, specific-model, and Fusion selection.
- Optional direct Claude Messages API integration. Claude.ai website login is not an API key.
- Personal assistant instructions and local chat history.
- Local IndexedDB file vault. Text files (TXT, MD, CSV, JSON) can be attached as text; PDFs and images are stored locally but need a separate extraction/vision service before their content can be analyzed.
- Safe self-improvement workspace for plans, code suggestions, and test plans. It does not silently modify production code.
- FreeLLMAPI release monitor endpoint. A scheduled GitHub workflow checks for new upstream releases every six hours and refreshes the tracked release metadata; a monthly run also executes the quality checks.
- PWA service worker refreshes static assets when a new deployment is published.

## Run locally
Requires Node.js 20.18+ (use an Active or Maintenance LTS release).
1. Install Node.js: https://nodejs.org/en/download/
2. Run FreeLLMAPI separately and create a unified API key in its dashboard.
3. Copy `.env.example` to `.env`. Set a long random `OMNI_ACCESS_TOKEN`, `FREEAPI_BASE_URL`, and `FREEAPI_API_KEY`. Optionally set `ANTHROPIC_API_KEY`.
4. Run `npm start` in this folder.
5. Open http://127.0.0.1:8787 and enter the server URL and access token in Settings.

## Deploy
GitHub Pages hosts the PWA only; it cannot run Node.js. Deploy `server.js` on a Node-capable host with HTTPS. Set `CORS_ORIGINS` to the exact Pages origin and set the secrets as server environment variables. The API requires `OMNI_ACCESS_TOKEN`.

## Updates
- MEMO PWA updates when GitHub Pages publishes a new build; the service worker refreshes its cached assets.
- The scheduled workflow checks the upstream FreeLLMAPI release feed every six hours and updates `upstream-version.json`; this triggers a Pages deployment.
- This monitor does not silently replace a separately installed FreeLLMAPI server binary/container. Updating that server is a separate deployment operation and should preserve its data volume and configuration.
- FreeLLMAPI's own model catalog and provider routing can update independently according to its upstream configuration.

## Files and privacy
- Local file vault uses browser IndexedDB and is subject to device/browser storage quotas. Large files may exceed available quota; this is not unlimited storage.
- Only text file types listed above are currently injected into chat context.
- Chat history, assistant preferences, and the gateway access token are stored in browser local storage on this device. Do not use a shared/public device for private credentials.
- Provider API keys remain on the Node.js server, never in browser code.
- Never expose the gateway publicly without HTTPS, authentication, and an appropriately configured reverse proxy.

## Integrations
Other apps can be connected only where they provide a supported API, OAuth flow, webhook, or MCP interface and the user grants the required permissions. No application can truthfully promise automatic access to every app.

## Tests
`npm test`
