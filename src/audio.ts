let context: AudioContext | undefined,
  beat = 0;
export let enabled = localStorage.getItem("cp.audio") !== "off";
function tone(
  f: number,
  length: number,
  gain: number,
  type: OscillatorType,
  end = f,
) {
  if (!context || !enabled) return;
  const o = context.createOscillator(),
    v = context.createGain(),
    t = context.currentTime;
  o.type = type;
  o.frequency.value = f;
  o.frequency.exponentialRampToValueAtTime(end, t + length);
  v.gain.setValueAtTime(0.0001, t);
  v.gain.exponentialRampToValueAtTime(gain, t + 0.012);
  v.gain.exponentialRampToValueAtTime(0.0001, t + length);
  o.connect(v).connect(context.destination);
  o.start();
  o.stop(t + length);
}
export function sound(f: number) {
  tone(f, 0.18, 0.065, "triangle", f * 1.7);
}
export function startAudio() {
  if (!context) {
    context = new AudioContext();
    setInterval(() => {
      const i = beat++ % 64,
        base = [55, 65.406, 49, 41.203][i >> 4];
      if (i % 4 === 0) tone(120, 0.23, 0.09, "sine", 32);
      if (i % 8 === 0) tone(base, 2.1, 0.08, "triangle");
      const n = [
        12, 19, 26, 15, 22, 19, 31, 26, 12, 24, 19, 27, 22, 15, 26, 19,
      ][i % 16];
      if (i % 3 !== 1) tone(base * 2 ** (n / 12), 0.65, 0.029, "sine");
    }, 175);
  }
  if (enabled) void context.resume();
  else void context.suspend();
}
export function toggle() {
  enabled = !enabled;
  localStorage.setItem("cp.audio", enabled ? "on" : "off");
  startAudio();
}
