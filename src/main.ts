import Phaser from "phaser";
const colors = [0xffdc50, 0x68ff91, 0xff5066, 0x45bcff, 0xd18aff, 0xff913c];
const forms = ["PULSE", "TETHER", "BREACH", "DIVE", "INVERT", "FLUX"];
const cyan = 0x5fffe2,
  danger = 0xff375f;
const hints: Record<string, string> = {
  A: "6   Hold Q to pull steel onto the left plate, then E to push it back",
  U: "4   Dive to the lower valve on the right",
  S: "1   Hold E to shoot the relay   •   Space jumps over crates",
  B: "3   Stand by the cracked bulkhead and press E",
  R: "2   Hold E near the gap and swing right through the ring",
  W: "4   Swim with WASD through the submerged valve",
  G: "5   Tap E to reverse gravity and touch the ceiling pad",
  M: "6   Hold E to repel steel onto the plate   •   Q attracts",
  P: "Ride the shuttle across the shaft   •   Jump to board",
  D: "1   Shoot the sentry before it reaches you",
  L: "Jump the security beams",
  C: "AI ONLINE   /   Shoot the exposed eye between shield cycles",
};
import { levels } from "./levels";
let level = 0,
  room = 0,
  form = 0,
  playing = false;
import { sound, enabled, toggle, startAudio } from "./audio";
import { facility, glow } from "./backdrop";
let finished = false;
function advance() {
  if (++room === levels[level][1].length) {
    room = 0;
    if (level === levels.length - 1) {
      finished = true;
      playing = false;
      unlocked = 10;
      localStorage.setItem("cp.unlocked", "10");
      victory();
      return;
    }
    level++;
  }
  unlocked = Math.max(unlocked, level);
  localStorage.setItem("cp.unlocked", String(unlocked));
  localStorage.setItem("cp.save", JSON.stringify([level, room]));
}
const panel = document.querySelector("section")!;
let unlocked = Math.min(10, Number(localStorage.getItem("cp.unlocked")) || 0);
function show(
  title: string,
  copy: string,
  items: [string, () => void, boolean?][],
  grid = false,
) {
  panel.hidden = false;
  panel.innerHTML =
    "<small>◈ &nbsp; AURORA RESEARCH &nbsp; / &nbsp; 2247</small><h1>" +
    title +
    "</h1><p>" +
    copy +
    "</p>";
  const actions = document.createElement("div");
  if (grid) actions.id = "levels";
  for (const [name, fn, locked] of items) {
    const button = document.createElement("button");
    button.textContent = name;
    button.disabled = !!locked;
    button.onclick = () => {
      startAudio();
      fn();
    };
    actions.append(button);
  }
  panel.append(actions);
}
function launch(i: number, checkpoint = 0) {
  level = i;
  room = checkpoint;
  form = 0;
  playing = true;
  finished = false;
  panel.hidden = true;
  game.scene.scenes[0].scene.restart();
}
function audioButton(back: () => void): [string, () => void] {
  return [
    "Sound " + (enabled ? "ON" : "OFF"),
    () => {
      toggle();
      back();
    },
  ];
}
function menu() {
  show(
    "CHROMATIC<br><b>PROTOCOL</b>",
    "The facility AI has seized control. You are the last adaptive android. Master six forms and reclaim the central reactor.<br><br>WASD / arrows · Space jump · 1–6 form<br>E ability · Q attract · R restart · Esc pause",
    [
      [
        localStorage.getItem("cp.save") && unlocked < 10
          ? "Continue"
          : "Start mission",
        () => {
          const [i, j] = JSON.parse(localStorage.getItem("cp.save") || "[0,0]");
          launch(unlocked === 10 ? 0 : i, unlocked === 10 ? 0 : j);
        },
      ],
      ["Levels", select],
      audioButton(menu),
    ],
  );
}
function select() {
  const choices: [string, () => void, boolean?][] = levels.map(([title], i) => [
    (i > unlocked ? "× " : "") + String(i + 1).padStart(2, "0") + "   " + title,
    () => launch(i),
    i > unlocked,
  ]);
  choices.push(["← Main menu", menu]);
  show("SECTORS", "", choices, true);
}
function pause() {
  playing = false;
  const scene = game.scene.scenes[0];
  scene.scene.pause();
  show("PAUSED", levels[level][0] + " / Checkpoint " + (room + 1), [
    [
      "Resume",
      () => {
        scene.scene.resume();
        playing = true;
        panel.hidden = true;
      },
    ],
    [
      "Restart level",
      () => {
        scene.scene.resume();
        launch(level);
      },
    ],
    audioButton(pause),
    [
      "Main menu",
      () => {
        scene.scene.resume();
        scene.scene.restart();
        menu();
      },
    ],
  ]);
}
function victory() {
  show(
    "CONTROL<br><b>RESTORED</b>",
    "AI containment complete. All ten sectors are back online. The reactor is stable.",
    [
      ["Replay", () => launch(0)],
      ["Levels", select],
      ["Main menu", menu],
    ],
  );
}

class Chamber extends Phaser.Scene {
  hero!: Phaser.Physics.Matter.Image;
  box?: Phaser.Physics.Matter.Image;
  wall?: MatterJS.BodyType;
  platform?: MatterJS.BodyType;
  rope?: MatterJS.ConstraintType;
  art!: Phaser.GameObjects.Graphics;
  hud!: Phaser.GameObjects.Text;
  keys!: Record<string, Phaser.Input.Keyboard.Key>;
  sequence = "";
  stage = 0;
  mode = "";
  solved = false;
  flipped = false;
  face = 1;
  age = 0;
  hp = 3;
  cooldown = 0;
  shots: { x: number; y: number; v: number }[] = [];
  create() {
    this.sequence = levels[level][1][room];
    this.stage = 0;
    this.mode = this.sequence[0];
    this.box = this.wall = this.platform = this.rope = undefined;
    this.solved = this.flipped = false;
    this.age = this.cooldown = 0;
    this.face = 1;
    this.hp = level === 9 ? 5 : 3;
    this.shots = [];
    this.keys = this.input.keyboard!.addKeys(
      "A,D,W,S,LEFT,RIGHT,UP,DOWN,SPACE,E,Q,R,ESC,ONE,TWO,THREE,FOUR,FIVE,SIX",
    ) as typeof this.keys;
    this.art = this.add.graphics();
    this.add
      .text(
        40,
        506,
        forms.map((name, i) => i + 1 + " " + name.padEnd(14)).join(""),
        { fontFamily: "monospace", fontSize: "16px" },
      )
      .setVisible(playing);
    this.hud = this.add.text(28, 22, "", {
      fontFamily: "monospace",
      fontSize: "16px",
      color: "#dcffff",
      lineSpacing: 7,
    });
    const solid = (x: number, y: number, w: number, h: number) =>
      this.matter.add.rectangle(x, y, w, h, { isStatic: true, friction: 0 });
    solid(0, 250, 30, 520);
    solid(960, 250, 30, 520);
    solid(480, 63, 960, 14);
    if ("RP".includes(this.mode)) {
      solid(145, 490, 290, 100);
      solid(818, 490, 284, 100);
      if (this.mode === "P") this.platform = solid(480, 395, 164, 18);
    } else solid(480, 490, 960, 100);
    if (this.mode === "B") this.wall = solid(480, 255, 52, 370);
    if (this.mode === "S") solid(480, 413, 74, 54);
    if (this.sequence.includes("M"))
      this.box = this.matter.add
        .image(this.sequence.includes("A") ? 715 : 400, 418, "__WHITE")
        .setRectangle(44, 44)
        .setFixedRotation()
        .setFriction(0.18)
        .setVisible(false);
    this.hero = this.matter.add
      .image(82, 415, "__WHITE")
      .setRectangle(24, 50)
      .setFixedRotation()
      .setFriction(0)
      .setVisible(false);
    this.matter.world.enabled = playing;
  }
  release() {
    if (this.rope) this.matter.world.removeConstraint(this.rope);
    this.rope = undefined;
  }
  restart() {
    this.scene.restart();
  }
  solve(x: number, y: number) {
    if (this.solved) return;
    sound(880);
    this.burst(x, y, cyan);
    if (this.stage + 1 < this.sequence.length) {
      this.mode = this.sequence[++this.stage];
      this.shots = [];
    } else this.solved = true;
  }
  burst(x: number, y: number, color: number) {
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8,
        p = this.add.rectangle(x, y, 5, 3, color);
      this.tweens.add({
        targets: p,
        x: x + 52 * Math.cos(a),
        y: y + 52 * Math.sin(a),
        alpha: 0,
        duration: 420,
        onComplete: () => p.destroy(),
      });
    }
  }
  update(_: number, dt: number) {
    const k = this.keys,
      tap = Phaser.Input.Keyboard.JustDown;
    if (!playing) {
      this.hud.setVisible(false);
      facility(this.art.clear(), 0, _ / 1000, finished ? 9 : 0, true);
      return;
    }
    if (tap(k.ESC)) {
      pause();
      return;
    }
    if (tap(k.R)) {
      room = 0;
      localStorage.setItem("cp.save", JSON.stringify([level, room]));
      this.restart();
      return;
    }
    this.age += dt;
    const t = this.age / 1000,
      m = this.mode,
      p = this.hero,
      { x, y } = p;
    const dx =
      Number(k.RIGHT.isDown || k.D.isDown) -
      Number(k.LEFT.isDown || k.A.isDown);
    const dy =
      Number(k.DOWN.isDown || k.S.isDown) - Number(k.UP.isDown || k.W.isDown);
    if (dx) this.face = dx;
    ["ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX"].forEach((key, i) => {
      if (k[key].isDown && form !== i) {
        form = i;
        this.release();
        this.flipped = false;
        this.burst(x, y, colors[i]);
        sound(320 + i * 50);
      }
    });
    const use = k.E.isDown,
      pressed = tap(k.E);
    const wet = "WU".includes(m) && x > 205 && x < 756;
    const swim = wet && form === 3;
    if (form === 4 && pressed && !wet) this.flipped = !this.flipped;
    if (wet) this.flipped = false;
    p.setIgnoreGravity(this.flipped || swim);
    if (this.flipped) p.setVelocityY(Math.max(-9, p.body!.velocity.y - 0.55));
    if (swim) p.setVelocityY(dy * 4);
    if (
      form === 1 &&
      use &&
      m === "R" &&
      !this.rope &&
      Math.hypot(x - 480, y - 110) < 400
    ) {
      this.rope = this.matter.add.worldConstraint(
        p.body as MatterJS.BodyType,
        245,
        0.14,
        { pointA: { x: 480, y: 110 } },
      );
      sound(510);
    }
    if (!use) this.release();
    if (this.rope)
      p.setVelocityX(Phaser.Math.Clamp(p.body!.velocity.x + dx * 0.32, -7, 7));
    else p.setVelocityX(dx * (wet && !swim ? 1.6 : 4.7));
    const shuttle = 480 - 190 * Math.cos(t * 1.6);
    if (this.platform) {
      const ride =
        Math.abs(x - this.platform.position.x) < 92 && Math.abs(y - 361) < 4;
      if (ride) p.setX(x + shuttle - this.platform.position.x);
      this.matter.body.setPosition(this.platform, { x: shuttle, y: 395 });
    }
    const grounded =
      Math.abs(p.body!.velocity.y) < 0.8 &&
      (y > 413 ||
        y < 97 ||
        (this.platform && Math.abs(y - 361) < 4) ||
        (m === "S" && Math.abs(y - 361) < 4));
    if ((tap(k.SPACE) || tap(k.W) || tap(k.UP)) && grounded && !wet) {
      p.setVelocityY(this.flipped ? 12 : -12);
      sound(270);
    }
    if (
      m === "B" &&
      this.wall &&
      form === 2 &&
      use &&
      Math.abs(x - 480) < 106
    ) {
      this.matter.world.remove(this.wall);
      this.wall = undefined;
      this.solve(480, y);
      this.burst(480, y, colors[2]);
    }
    if (this.box && "AM".includes(m)) {
      const b = this.box;
      if (form === 5 && (use || k.Q.isDown) && Math.abs(b.x - x) < 370) {
        b.setVelocityX(Math.sign(b.x - x) * (use ? 6 : -6));
      }
      if (m === "A" && form === 5 && k.Q.isDown && Math.abs(b.x - 505) < 34)
        this.solve(505, 420);
      if (m === "M" && form === 5 && Math.abs(b.x - 690) < 40) {
        this.solve(690, 420);
        b.setStatic(true);
      }
    }
    if (m === "U" && swim && Math.hypot(x - 674, y - 365) < 40)
      this.solve(674, 365);
    if (m === "W" && swim && Math.hypot(x - 490, y - 180) < 48)
      this.solve(490, 180);
    if (
      m === "G" &&
      this.flipped &&
      y < 108 &&
      Math.abs(x - (this.sequence.startsWith("RG") ? 740 : 480)) < 62
    )
      this.solve(480, 85);
    if (
      m === "R" &&
      this.rope &&
      Math.abs(x - 480) < 55 &&
      Math.abs(y - 355) < 55
    )
      this.solve(480, 355);
    if (m === "P" && x > 675 && y < 440) this.solve(x, y);
    if (m === "L") {
      if ([270, 710].some((a) => Math.abs(x - a) < 24 && y > 361)) {
        this.restart();
        return;
      }
      if (x > 740 && y > 350) this.solve(x, y);
    }
    const target =
      m === "D"
        ? this.sequence.startsWith("BD")
          ? 720 + 90 * Math.sin(t * 2)
          : 610 - 250 * Math.sin(t * 0.95)
        : 744;
    const shield = m === "C" && t % 2.6 < 1.25;
    if (form === 0 && use && this.age > this.cooldown) {
      this.shots.push({ x, y, v: this.face * 11 });
      this.cooldown = this.age + 270;
      sound(640);
    }
    this.shots = this.shots.filter((s) => {
      s.x += (s.v * dt) / 16.67;
      if (
        !this.solved &&
        "SDC".includes(m) &&
        Math.abs(s.x - target) < 32 &&
        Math.abs(s.y - 410) < 32
      ) {
        if (!shield && (m !== "C" || --this.hp === 0)) this.solve(target, 410);
        this.burst(s.x, s.y, colors[0]);
        return false;
      }
      return s.x > 0 && s.x < 940 && !(this.wall && Math.abs(s.x - 480) < 28);
    });
    if (!this.solved && "DC".includes(m)) {
      if (
        (Math.abs(x - target) < 45 && y > 350) ||
        (m === "C" && Math.abs(x - (740 - (t % 2.6) * 290)) < 20 && y > 370)
      ) {
        this.restart();
        return;
      }
    }
    if (y > 540) {
      this.restart();
      return;
    }
    if (x > 890 && y > 350 && this.solved) {
      advance();
      this.restart();
      return;
    }
    this.paint(x, y, t, target, shield, shuttle);
  }
  paint(
    x: number,
    y: number,
    t: number,
    target: number,
    shield: boolean,
    shuttle: number,
  ) {
    const g = this.art.clear(),
      m = this.mode,
      c = colors[form];
    const rect = (
      x: number,
      y: number,
      w: number,
      h: number,
      col: number,
      a = 1,
    ) => g.fillStyle(col, a).fillRect(x, y, w, h);
    const line = (
      x: number,
      y: number,
      u: number,
      v: number,
      col: number,
      w = 3,
    ) => g.lineStyle(w, col).lineBetween(x, y, u, v);
    const ring = (x: number, y: number, r: number, col: number) =>
      g.lineStyle(3, col).strokeCircle(x, y, r);
    facility(g, x, t, level, false);
    if ("RP".includes(this.sequence[0])) {
      rect(0, 440, 290, 100, 0x235067);
      rect(676, 440, 284, 100, 0x235067);
    } else rect(0, 440, 960, 100, 0x235067);
    for (let i = 0; i < 960; i += 48) {
      if ("RP".includes(this.sequence[0]) && i >= 288 && i < 672) continue;
      rect(i, 440, 48, 100, 0x0b182c);
      rect(i, 440, 47, 5, 0x8bc4d1);
      rect(i + 2, 450, 44, 24, 0x233d53);
      rect(i + 6, 457, 22, 3, cyan, 0.52);
      line(i, 478, i + 45, 515, 0x253750, 6);
    }
    rect(0, 488, 960, 52, 0x050e1d);
    for (let i = 0; i < 6; i++) {
      rect(25 + i * 154, 498, 143, 32, colors[i], i === form ? 0.27 : 0.06);
      rect(25 + i * 154, 498, 4, 32, colors[i]);
    }
    if (this.platform) rect(shuttle - 82, 386, 164, 18, cyan);
    if (this.wall) {
      rect(454, 70, 52, 370, 0x73223b);
      for (let i = 90; i < 440; i += 45) line(460, i, 500, i + 26, danger);
    }
    if (this.sequence[0] === "S") rect(443, 386, 74, 54, 0x538396);
    if ("WU".includes(m)) {
      rect(205, 90, 551, 350, colors[3], 0.24);
      for (let i = 0; i < 55; i++)
        rect(
          205 + i * 10,
          90 + Math.sin(i * 0.4 + t * 3) * 3,
          10,
          3,
          colors[3],
        );
      for (let i = 0; i < 24; i++)
        ring(213 + i * 22, 418 - ((i * 79 + t * 33) % 310), 2, 0x459ad3);
      ring(
        m === "U" ? 674 : 490,
        m === "U" ? 365 : 180,
        35,
        this.solved ? cyan : colors[3],
      );
    }
    if (this.sequence.startsWith("R")) {
      ring(480, 110, 12, colors[1]);
      ring(480, 355, 44, colors[1]);
    }
    if (this.rope) line(x, y, 480, 110, c);
    if (m === "G")
      rect(
        this.sequence.startsWith("RG") ? 680 : 420,
        70,
        120,
        15,
        this.solved ? cyan : colors[4],
      );
    if (this.box) {
      rect(m === "A" ? 465 : 650, 432, 80, 8, colors[5]);
      rect(this.box.x - 22, this.box.y - 22, 44, 44, 0xbfd2de);
      ring(this.box.x, this.box.y, 14, colors[5]);
      if (form === 5 && (this.keys.E.isDown || this.keys.Q.isDown))
        line(x, y, this.box.x, this.box.y, c);
    }
    if (m === "L") for (const a of [270, 710]) rect(a - 5, 390, 10, 50, danger);
    if ("SDC".includes(m) && !this.solved) {
      ring(target, 410, 24, m === "S" ? colors[0] : danger);
      rect(target - 10, 405, 20, 10, danger);
      if (m === "D") {
        for (const d of [-1, 1]) {
          line(target + d * 20, 410, target + d * 39, 391, 0xbdcae1, 6);
          rect(target + d * 39 - 14, 389, 28, 5, danger);
          rect(
            target + d * 39 - 4,
            395,
            8,
            10 + Math.sin(t * 35) * 5,
            colors[5],
          );
        }
      }
      if (m === "C") {
        for (let i = 0; i < 8; i++) {
          const a = t + (i * Math.PI) / 4;
          line(
            target + Math.cos(a) * 32,
            410 + Math.sin(a) * 32,
            target + Math.cos(a) * 43,
            410 + Math.sin(a) * 43,
            danger,
            6,
          );
        }
        glow(g, target, 410, 70, danger);
        if (shield) ring(target, 410, 35, cyan);
        rect(740 - (t % 2.6) * 290, 403, 12, 37, danger);
        rect(704, 360, this.hp * 16, 6, danger);
      }
    }
    for (const s of this.shots) rect(s.x - 9, s.y, 18, 5, colors[0]);
    rect(874, 334, 70, 106, this.solved ? cyan : danger, 0.25);
    rect(874, 334, 70, 6, this.solved ? cyan : danger);
    glow(g, x, y, 58, c);
    glow(g, 910, 405, 85, this.solved ? cyan : danger);
    for (const s of this.shots) glow(g, s.x, s.y, 30, colors[0]);
    if (form === 1) ring(x - 9, y, 6, c);
    if (form === 2) rect(x + this.face * 10 - 6, y - 4, 12, 12, c);
    if (form === 3)
      for (let i = 0; i < 3; i++)
        ring(x - 16 - i * 5, y - ((t * 32 + i * 12) % 38), 2, c);
    if (form === 4)
      g.lineStyle(2, c).strokeEllipse(x, y - 31, 20 + 6 * Math.sin(t * 7), 6);
    if (form === 5)
      for (const d of [-1, 1]) ring(x + d * 20, y + Math.sin(t * 4) * 6, 4, c);
    if (form === 0) rect(x + this.face * 13 - 7, y - 3, 14, 5, c);
    for (const a of [874, 936]) {
      rect(a, 340, 8, 100, 0x466379);
      rect(a + 2, 358, 4, 50, this.solved ? cyan : danger);
    }
    for (let i = 0; i < 3; i++) {
      const u = 892 + i * 11;
      line(u, 378, u + 7, 387, this.solved ? cyan : danger);
      line(u + 7, 387, u, 396, this.solved ? cyan : danger);
    }
    const f = this.flipped ? -1 : 1,
      step =
        Math.sin(t * (14 + form)) *
        Math.min(10, Math.abs(this.hero.body!.velocity.x) * 2);
    g.fillStyle(c).fillCircle(x, y - 16 * f, 10);
    rect(x + this.face * 4 - 5, y - 18 * f, 10, 4, 0x071429);
    line(x, y - 7 * f, x, y + 6 * f, c, 6);
    for (const d of [-1, 1]) {
      line(x, y + 5 * f, x + d * (7 + step), y + 23 * f, c, 4);
      line(
        x,
        y - 4 * f,
        x + d * 12,
        y + (form === 0 || this.rope ? 0 : 7 - step * d) * f,
        c,
        4,
      );
    }
    this.hud.setText([
      String(level + 1).padStart(2, "0") +
        "  /  " +
        levels[level][0] +
        "    " +
        (room + 1) +
        "/" +
        levels[level][1].length +
        "      " +
        (form + 1) +
        " " +
        forms[form] +
        "        " +
        "Node " +
        (this.stage + 1) +
        "/" +
        this.sequence.length +
        "       ESC  Pause",
      this.solved ? "Relay online   →   Enter the green airlock" : hints[m],
    ]);
  }
}
const game = new Phaser.Game({
  parent: "main",
  type: Phaser.CANVAS,
  width: 960,
  height: 540,
  physics: { default: "matter", matter: { gravity: { x: 0, y: 1 } } },
  scene: Chamber,
});
if (location.search === "?test")
  Object.assign(window, { game, complete: () => finished });

menu();
