# Chromatic Protocol

In 2247 a research complex has gone rogue. Guide an experimental android through ten sectors, restore the relays and take back the reactor. A keyboard platform puzzler built with TypeScript, Phaser 3, Matter.js and Vite. All graphics and audio are generated locally.

## Run

Use Node.js 22 or 24 and a modern desktop browser.

```sh
npm install
npm run dev
```

Open the address printed by Vite. Click **Start mission** to enable the audio engine. No backend, account or API keys are needed. Checkpoints, unlocked sectors and sound preference are stored in localStorage for the current origin.

## Play

Move with A/D or left/right. Jump with Space, W or Up. Press 1–6 to change form at any time. Follow the active node instruction, then enter the green airlock at floor height. A fall or hit resets the current chamber. R restarts the entire sector. Esc opens the pause menu with sound and restart controls.

| Key | Form | Action |
| --- | --- | --- |
| 1 | Yellow · Pulse | Hold E to fire in the direction you face. Time shots through the core shield. |
| 2 | Green · Tether | Hold E in range of an anchor. Steer through the ring, then release E on the upswing. |
| 3 | Red · Breach | Press E close to a cracked barrier. |
| 4 | Blue · Dive | Use WASD or arrows to swim through lit valves. |
| 5 | Violet · Invert | Tap E to flip gravity. Tap again or switch forms to return. |
| 6 | Orange · Flux | Q attracts steel, E repels it. Stay close and follow the block until the plate locks. Jump over it to exit. |

## Verify and publish

Run `npm run build` for strict type checking and a static build. Serve the contents of `dist/` over HTTP. Relative asset paths work at the domain root or under a repository subdirectory.

With the dev server running on its default port, run `npm test` in another terminal. The Playwright campaign uses system Chromium at /usr/bin/chromium or a Playwright Chromium installation (`npx playwright install chromium`). Set URL to a different server address including its trailing slash to test a production build. The test drives keyboard events at fixed simulation steps and checks the ending and saved unlocks.

Choose **GitHub Actions** as the Pages source in repository settings. The Pages workflow builds and deploys dist on pushes to **main**. A push to master does not trigger deployment.
