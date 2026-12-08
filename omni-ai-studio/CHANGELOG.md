# OMNI AI changelog

## 0.2.0 — 2026-12-08
- Reworked the interface into a simpler Arabic-first personal assistant workspace.
- Added automatic, smart, fast, budget-aware, specific-model and FreeLLMAPI Fusion selection.
- Added local assistant preferences and persisted chat history.
- Added an IndexedDB file vault with quota reporting and text attachment for TXT, MD, CSV and JSON.
- Added safe self-improvement guidance and an integrations directory.
- Added a live FreeLLMAPI release endpoint and scheduled upstream release monitoring every six hours.
- Added monthly automated syntax and test checks.
- Updated the PWA service worker to replace older cached assets after a new deployment.

## Safety and capability notes
- OMNI does not silently edit production code or operate external accounts. GitHub writes, external actions, and deployments require a separate authenticated integration and explicit approval.
- Large file storage depends on the browser's available device quota. PDF and image extraction are not included in this release.
- Tracking a new FreeLLMAPI release updates OMNI's release metadata and triggers the Pages deployment; it does not automatically replace a separately installed FreeLLMAPI server binary.
