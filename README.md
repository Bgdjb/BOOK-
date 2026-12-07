# BOOK GENIUS 📚

Arabic-first PWA for creating and editing study books and keeping source references locally.

## Version 0.2
- Arabic RTL responsive workspace for Android and desktop.
- Installable PWA shell with offline app caching.
- IndexedDB local storage for projects, notes, and original reference files.
- Multi-page rich-text editor with three page themes and print-to-PDF export.
- Reference library stores original PDF, image, and text files (35 MB per-file guard).
- PDF text extraction using PDF.js (loaded on demand).
- Arabic/English image OCR using Tesseract.js (loaded on demand; requires internet for first library download).
- Extracted text can be previewed and inserted into the book editor.

## Current limitations
- OCR quality depends on image clarity and language data; scanned PDFs that contain only images may need OCR per page in a later iteration.
- There is not yet an AI model learning design rules or generating layouts. The library currently stores source files and extracted text for later retrieval.
- Cloud sync, automatic design-pattern learning, advanced page layout (columns, images, shapes), robust backup/restore, and AI provider integrations remain on the roadmap.
- PDF/image extraction downloads open-source processing libraries from public CDNs; the user's documents remain in browser storage and are not uploaded by this app.

## Deploy
The GitHub Actions workflow publishes the static site to the `gh-pages` branch. In the repository, open **Settings → Pages**, select **Deploy from a branch**, choose `gh-pages` and `/ (root)`, then Save. The Pages site URL will appear in that settings panel.

## Run locally
Serve this folder over HTTPS or localhost. PWA installation and service workers require a secure context.

## Privacy and storage
Files and projects are stored in the browser's IndexedDB on the current device. Clearing browser site data can delete them. Export/backup is not yet implemented; do not use this early version as the only copy of important documents.
