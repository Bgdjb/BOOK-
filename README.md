# BOOK GENIUS 📚

Arabic-first PWA for creating and editing study books and keeping source references locally.

## Version 0.4 — Pro Editor
- Independent page frames: none, simple, double, classic, modern, and ornate; blank frame-only pages.
- Per-page watermark text with opacity, angle, size, color, and an apply-to-all-pages option.
- A4, A5, Letter, and square page presets.
- Extended formatting: font family, text highlight, alignment, line spacing, and rich-text commands.
- Insert text boxes, shapes, tables, and images; select objects to resize, rotate, round corners, reorder, or delete.
- Print/PDF export carries each page's frame, watermark, and page size.

## Version 0.2
- Arabic RTL responsive workspace for Android and desktop.
- Installable PWA shell with offline app caching.
- IndexedDB local storage for projects, notes, and original reference files.
- Multi-page rich-text editor with three page themes and print-to-PDF export.
- Reference library stores original PDF, image, and text files. The file picker accepts files up to 3 GB, but actual IndexedDB capacity depends on browser quota and available device storage.
- PDF text extraction using PDF.js (loaded on demand).
- Arabic/English image OCR using Tesseract.js (loaded on demand; requires internet for first library download).
- Extracted text can be previewed and inserted into the book editor.

## Current limitations
- OCR quality depends on image clarity and language data; scanned PDFs that contain only images may need OCR per page in a later iteration.
- There is not yet an AI model learning design rules or generating layouts. The library currently stores source files and extracted text for later retrieval.
- Full Photoshop-level pixel editing, advanced crop tools, arbitrary layer panels, cloud sync, robust backup/restore, and AI provider integrations remain on the roadmap.
- PDF/image extraction downloads open-source processing libraries from public CDNs; the user's documents remain in browser storage and are not uploaded by this app.

## Deploy
The GitHub Actions workflow publishes the static site to the `gh-pages` branch. In the repository, open **Settings → Pages**, select **Deploy from a branch**, choose `gh-pages` and `/ (root)`, then Save. The Pages site URL will appear in that settings panel.

## Run locally
Serve this folder over HTTPS or localhost. PWA installation and service workers require a secure context.

## Privacy and storage
Files and projects are stored in the browser's IndexedDB on the current device. Clearing browser site data can delete them. Export/backup is not yet implemented; do not use this early version as the only copy of important documents.
