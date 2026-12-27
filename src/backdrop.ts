import type Phaser from "phaser";
type Graphics = Phaser.GameObjects.Graphics;
export function glow(g: Graphics, x: number, y: number, r: number, c: number) {
  for (let i = 8; i; i--) g.fillStyle(c, 0.045).fillCircle(x, y, (r * i) / 8);
}
export function facility(
  g: Graphics,
  x: number,
  t: number,
  level: number,
  menu: boolean,
) {
  const light = [
    0x35e7ee, 0xff9457, 0x71ffa2, 0x309fff, 0xc578ff, 0xffaf42, 0xff485c,
    0x74ffce, 0xbd87ff, 0xff3654,
  ][level];
  const rect = (x: number, y: number, w: number, h: number, c: number, a = 1) =>
    g.fillStyle(c, a).fillRect(x, y, w, h);
  rect(0, 0, 960, 540, 0x081326);
  const cx = menu ? 715 : 612 - x * 0.065,
    cy = menu ? 250 : 235,
    r = menu ? 146 : 94;
  glow(g, cx, cy, 420, light);
  for (let i = 0; i < 22; i++) {
    const a = i * 53 - ((x * 0.09) % 53),
      b = 120 + ((i * 137) % 258);
    rect(a, b, 42, 420, 0x0b1c31, 0.7);
    rect(a + 6, b - 30, 4, 36, 0x14293a);
    for (let k = 0; k < 6; k++)
      rect(a + 8, b + k * 12 + 10, 20, 2, light, 0.23);
  }
  g.fillStyle(0x081627).fillCircle(cx, cy, r);
  for (let i = 0; i < 5; i++) {
    const radius = r - i * r * 0.16;
    g.lineStyle(i === 1 ? 10 : 2, light, 0.22).strokeCircle(cx, cy, radius);
    for (let j = 0; j < 6; j++) {
      const a = (j * Math.PI) / 3 + t * (i % 2 ? 0.14 : -0.09) + i;
      g.lineStyle(i === 2 ? 7 : 2, light, 0.78)
        .beginPath()
        .arc(cx, cy, radius, a, a + 0.72)
        .strokePath();
    }
  }
  for (let i = 0; i < 60; i++) {
    const a = (i * Math.PI) / 30;
    g.lineStyle(2, light, 0.55).lineBetween(
      cx + Math.cos(a) * r,
      cy + Math.sin(a) * r,
      cx + Math.cos(a) * (r + 9),
      cy + Math.sin(a) * (r + 9),
    );
  }
  glow(g, cx, cy, r * 0.7, light);
  g.fillStyle(light).fillCircle(cx, cy, r * 0.21 + Math.sin(t * 3) * 3);
  rect(cx - r * 1.5, cy - 1, r * 3, 2, light, 0.34);
  for (let i = 0; i < 6; i++) {
    const a = i * 295 - 160 - x * 0.24;
    rect(a, 0, 38, 540, 0x061021, 0.84);
    rect(a + 36, 0, 2, 540, light, 0.25);
    for (let j = 0; j < 5; j++) rect(a + 6, 115 + j * 72, 5, 28, light, 0.4);
    g.lineStyle(4, 0x091428)
      .beginPath()
      .arc(a + 157, 12, 155, 0, Math.PI)
      .strokePath();
  }
  for (let i = 0; i < 64; i++)
    rect(
      (i * 179 + t * 9) % 960,
      480 - ((i * 71 + t * ((i % 8) + 4)) % 480),
      2,
      2,
      light,
      0.55,
    );
  if (!menu) rect(0, 0, 960, 70, 0x040d1b, 0.94);
}
