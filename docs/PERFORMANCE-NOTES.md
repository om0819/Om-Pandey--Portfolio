# Portfolio performance update

## Changes
- Reworked `LookAt.jsx` so the 240-frame avatar sequence is no longer downloaded all at once.
- The center frame is requested at high priority, with adjacent frames loaded immediately for a stable initial pose.
- The remaining center-pose frames are warmed gradually during browser idle time.
- Other directional frames are loaded on demand as the pointer moves, including a small neighboring-frame buffer.
- Canvas rendering reuses its 2D context, caps device-pixel ratio at 1.5, and handles resize without continuously reallocating the backing store.
- Added cleanup for event listeners, idle callbacks, GSAP ticker, and image handlers.
- Updated the intro loader to wait only for critical assets and to avoid remaining stuck indefinitely if an asset fails.

## Validation
- All 20 JavaScript/JSX source files passed TypeScript transpile syntax validation.
- All 240 referenced JPG hero frames are present.
- Full Vite production build could not be run in this environment because dependency installation timed out; the extracted archive's pre-existing `node_modules` was not portable to this Linux runtime. Run `npm ci` and `npm run build` locally before deployment.

## Run locally
```bash
npm ci
npm run dev
```
