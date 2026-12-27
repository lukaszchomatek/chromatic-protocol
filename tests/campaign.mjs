import assert from "node:assert/strict";
import { chromium } from "playwright";
import { existsSync } from "node:fs";
const browser = await chromium.launch({
  executablePath: existsSync("/usr/bin/chromium")
    ? "/usr/bin/chromium"
    : undefined,
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "log") console.log(m.text());
  });
  await page.goto((process.env.URL || "http://localhost:5173/") + "?test");
  await page.waitForFunction(() => window.game?.scene.scenes[0]?.hero);
  await page.getByText("Start mission").click();
  await page.waitForFunction(() => window.game.scene.scenes[0].age > 0);
  await page.evaluate(() => {
    const scene = game.scene.scenes[0];
    game.loop.sleep();
    let now = performance.now();
    const run = setInterval(() => {
      for (let i = 0; i < 20 && !window.done; i++)
        game.step((now += 1000 / 60), 1000 / 60);
      if (window.done) clearInterval(run);
    }, 10);
    let held = [],
      last = "",
      time = 0;
    function input(keys) {
      for (const key of new Set([...held, ...keys])) {
        if (held.includes(key) === keys.includes(key)) continue;
        window.dispatchEvent(
          new KeyboardEvent(keys.includes(key) ? "keydown" : "keyup", {
            keyCode: key.charCodeAt(0),
          }),
        );
      }
      held = keys;
    }
    game.events.on("poststep", () => {
      const {
        mode: m,
        hero: { x, y },
        solved,
        age,
        rope,
        platform,
      } = scene;
      const id = scene.hud.text.split("\n")[0].split("      ")[0];
      if (last !== id) {
        console.log(id, m);
        last = id;
        time = 0;
        input("");
        return;
      }
      if (time++ % 120 === 0)
        console.log(m, Math.round(x), Math.round(y), solved, !!rope);
      if (window.complete()) {
        window.done = true;
        return;
      }
      if (age < 100) return input("");
      let keys = "D";
      if (!solved)
        switch (m) {
          case "C":
            keys = "1E" + (age % 2600 > 1750 && age % 2600 < 1950 ? " " : "");
            break;
          case "S":
          case "D":
            keys = "1E" + (scene.face < 0 ? "D" : "");
            break;
          case "B":
            keys = "3DE";
            break;
          case "R":
            keys = "2D" + (x > 180 ? "E" : "");
            break;
          case "A":
            keys = "6Q" + (x < 375 ? "D" : "");
            break;
          case "U":
            keys = "4" + (x < 670 ? "D" : "") + (y < 365 ? "S" : "");
            break;
          case "M":
            keys = "6ED";
            break;
          case "W":
            keys = "4" + (x < 475 ? "D" : "") + (y > 180 ? "W" : "S");
            break;
          case "G":
            if (rope && x < 604) keys = "2DE";
            else if (rope || (!scene.flipped && held.includes("E")))
              keys = "5D";
            else
              keys =
                "5" +
                (scene.flipped ? "" : "E") +
                (x < (scene.sequence.startsWith("RG") ? 740 : 480) ? "D" : "");
            break;
          case "L":
            if ((x > 155 && x < 190) || (x > 590 && x < 630)) keys += " ";
            break;
          case "P":
            if (x > 220 && x < 290)
              keys = platform.position.x < 360 ? "D " : "";
            else if (x >= 290 && x < 600)
              keys = platform.position.x > 565 ? "D " : "";
            break;
        }
      if (m === "M" && x > 530 && x < 580) keys += " ";
      if (scene.sequence === "S" && x > 330 && x < 380) keys += " ";
      if (m === "G" && solved) keys += "1";
      if (m === "W" && solved) keys += "S";
      if (m === "R" && solved && x < 604) keys += "E";
      input(keys);
    });
  });
  await page.waitForFunction(() => window.done, null, { timeout: 180000 });
  assert.equal(
    await page.evaluate(() => localStorage.getItem("cp.unlocked")),
    "10",
  );
  assert.match(await page.locator("section").innerText(), /RESTORED/);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
