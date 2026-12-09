# MEMO Security Policy

## Secrets
- Never commit API keys, access tokens, passwords, cookies, or private credentials.
- Keep provider keys in server-side environment variables only.
- Use `.env.example` only for empty placeholders and documentation.
- Rotate any credential that may have been exposed.

## Deployment
- Serve the Node.js gateway over HTTPS.
- Set a strong `OMNI_ACCESS_TOKEN` on the server and keep it out of source control.
- Configure `CORS_ORIGINS` to exact trusted origins.
- Do not expose the gateway without authentication and rate limiting.
- Do not cache `/api/` responses in the service worker.

## Files and privacy
- Obtain explicit user consent before sending uploaded files to external providers.
- Validate file type and size before processing.
- Do not log file contents, tokens, or provider credentials.
- Provide clear deletion and export controls for user data.

## Reporting
Report security concerns privately to the repository owner. Do not publish credentials or exploit details in public issues.
