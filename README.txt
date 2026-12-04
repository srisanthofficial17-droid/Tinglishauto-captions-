TINGLISH STUDIO V3 — ANIMATED EDITION

FILES
- index.html: app layout and styling
- app.js: Whisper transcription, Telugu-to-Latin transliteration, timed preview, 25 templates, animation controls, SRT and WebM export
- manifest.webmanifest, sw.js, icon.svg: PWA support

DEPLOY ON GITHUB PAGES
1. Back up your current repository files.
2. Upload and replace index.html, app.js, manifest.webmanifest, sw.js and icon.svg in the repository root.
3. Commit changes and wait for GitHub Pages to rebuild.
4. Open the site in Chrome and refresh. If old code appears, clear the site's cached data or wait for the service worker update.

IMPORTANT LIMITATIONS
- Whisper small downloads model files from a public CDN on first use; it can be a large download and may be slow on phones.
- Telugu-to-Tinglish is phonetic transliteration with a small common-word dictionary, not a perfect understanding of slang, names or dialect. Proofread and edit the SRT.
- The live preview synchronizes SRT cues to video playback.
- WebM export depends on MediaRecorder, canvas capture and video captureStream support. Some mobile browsers may export without audio or may not support export. SRT download is the reliable fallback.
- The export currently uses a clean highlighted caption treatment; preview templates include additional styles and CSS animations. Browser CSS animation is not fully reproduced in the exported file.
- No paid API is used. Model downloads come from the public CDN.
