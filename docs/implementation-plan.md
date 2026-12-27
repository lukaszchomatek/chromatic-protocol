# Chromatic Protocol

SPECIFICATION.md governs the game. Use a static Vite bundle, a Phaser Matter scene, authored room sequences with checkpoint boundaries, HTML menus and synthesized audio.

- [x] 1. Install TypeScript, Phaser and Vite. Verify dependency tree and browser availability.
- [x] 2. Implement six forms, physics and room mechanisms. Verify types and browser interactions.
- [x] 3. Compose ten levels, security and core encounter. Verify full campaign with browser input.
- [x] 4. Verify menus, tutorial, progress, audiovisual effects and restart.
- [x] 5. Document controls, configure main Pages deployment and verify production under a subpath.

## Verification record

1. Node 24, npm ci, npm ls and system Chromium verified.
2. Chromium cleared standalone mechanisms. Adjusted laser spacing and retested both jumps.
3. Playwright drove all 27 checkpoints using keyboard events, including both magnetic directions and the shielded AI.
4. Checked screenshots of the menu and first chamber, pause, sound toggle, movement after resume and restart. A separate real-time Chromium run resumed Cargo Depot after reload. Audio was not subjectively evaluated.
5. npm run build passed. Chromium completed the static build under /chromatic-protocol/ and asserted the victory screen, ten unlocks and no page errors. Live Pages deployment awaits a push to main with Actions enabled as the Pages source.
