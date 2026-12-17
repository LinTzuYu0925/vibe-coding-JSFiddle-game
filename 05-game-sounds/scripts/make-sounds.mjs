// Makes the teacher's sound pack for class 05: short original sounds, synthesized here, so there is no licence
// question (they are the teacher's own). 22 050 Hz, 16-bit, mono WAV, every file under 1 MB.
//   sound-pack/*.wav       → upload to the example repo (LinTzuYu0925/space_shooter) folder sounds/  (see NOTES.md)
//   public/audio/*.wav     → the same files, so the slides can play them (SoundPad)
// Run (repo root): npm run sounds -w 05-game-sounds
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const RATE = 22050

// ---------- building blocks ----------
const mtof = m => 440 * 2 ** ((m - 69) / 12)
const wave = {
  sine: p => Math.sin(2 * Math.PI * p),
  square: p => (p % 1 < 0.5 ? 1 : -1),
  pulse: p => (p % 1 < 0.25 ? 1 : -1),
  tri: p => 1 - 4 * Math.abs((p % 1) - 0.5),
  saw: p => 2 * (p % 1) - 1,
}
let seed = 7
const noise = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1

function buffer(sec) { return new Float32Array(Math.ceil(sec * RATE)) }

// one note: frequency can glide (f0 → f1), simple attack / release envelope, optional vibrato
function tone(buf, t0, dur, { f0, f1 = f0, type = 'square', vol = 0.3, att = 0.005, rel = 0.05, vib = 0, vibRate = 6 }) {
  const s0 = Math.floor(t0 * RATE), n = Math.floor(dur * RATE)
  let phase = 0
  for (let i = 0; i < n && s0 + i < buf.length; i++) {
    const t = i / RATE
    const f = (f0 * (f1 / f0) ** (t / dur)) * (1 + vib * Math.sin(2 * Math.PI * vibRate * t))
    phase += f / RATE
    const env = Math.min(1, t / att) * Math.min(1, (dur - t) / rel)
    buf[s0 + i] += wave[type](phase) * vol * Math.max(0, env)
  }
}

// noise burst with a one-pole low-pass (lp 0..1, smaller = darker), envelope shape fn(t/dur)
function hiss(buf, t0, dur, { vol = 0.3, lp = 0.3, shape = x => 1 - x }) {
  const s0 = Math.floor(t0 * RATE), n = Math.floor(dur * RATE)
  let y = 0
  for (let i = 0; i < n && s0 + i < buf.length; i++) {
    y += lp * (noise() - y)
    buf[s0 + i] += y * vol * shape(i / n)
  }
}

function writeWav(name, buf) {
  let peak = 0
  for (const v of buf) peak = Math.max(peak, Math.abs(v))
  const gain = peak > 0 ? 0.85 / peak : 1
  const data = Buffer.alloc(buf.length * 2)
  buf.forEach((v, i) => data.writeInt16LE(Math.round(Math.tanh(v * gain) * 32767), i * 2))
  const h = Buffer.alloc(44)
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVE', 8)
  h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22)
  h.writeUInt32LE(RATE, 24); h.writeUInt32LE(RATE * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34)
  h.write('data', 36); h.writeUInt32LE(data.length, 40)
  const file = Buffer.concat([h, data])
  if (file.length > 1024 * 1024) throw new Error(`${name} is over 1 MB`)
  for (const dir of ['sound-pack', 'public/audio']) {
    fs.mkdirSync(path.join(root, dir), { recursive: true })
    fs.writeFileSync(path.join(root, dir, name), file)
  }
  console.log(`${name}: ${(buf.length / RATE).toFixed(1)} s, ${Math.round(file.length / 1024)} KB`)
}

// ---------- background music: loops cleanly (length = whole bars, notes end before the loop point) ----------
function song({ bpm, melody, bass, lead = 'pulse', drums = true }) {
  const beat = 60 / bpm, bars = melody.length
  const buf = buffer(bars * 4 * beat)
  melody.forEach((bar, b) => bar.forEach(([m, start, len]) => {
    if (m) tone(buf, (b * 4 + start) * beat, len * beat * 0.95, { f0: mtof(m), type: lead, vol: 0.16, rel: 0.04 })
  }))
  bass.forEach((root, b) => {
    for (let k = 0; k < 4; k++) tone(buf, (b * 4 + k) * beat, beat * 0.9, { f0: mtof(root + (k % 2 ? 7 : 0)), type: 'tri', vol: 0.3, rel: 0.03 })
  })
  if (drums) for (let k = 0; k < bars * 4; k++) {
    tone(buf, k * beat, 0.09, { f0: 120, f1: 45, type: 'sine', vol: k % 2 ? 0.15 : 0.35, rel: 0.06 })
    hiss(buf, (k + 0.5) * beat, 0.04, { vol: 0.06, lp: 0.9 })
  }
  return buf
}
// melody notes: [midi note, start beat in bar, length in beats]
const C = 72, D = 74, E = 76, F = 77, G = 79, A = 81, B = 83, C2 = 84
const bgm1 = song({
  bpm: 150,
  melody: [
    [[C, 0, 1], [E, 1, 1], [G, 2, 1], [E, 3, 1]], [[F, 0, 1], [A, 1, 1], [C2, 2, 1.5], [A, 3.5, 0.5]],
    [[G, 0, 1], [E, 1, 0.5], [G, 1.5, 0.5], [C2, 2, 1], [G, 3, 1]], [[D, 0, 1], [F, 1, 1], [G, 2, 2]],
    [[E, 0, 0.5], [G, 0.5, 0.5], [C2, 1, 1], [B, 2, 1], [G, 3, 1]], [[A, 0, 1], [F, 1, 1], [A, 2, 1], [C2, 3, 1]],
    [[G, 0, 1], [E, 1, 1], [D, 2, 1], [E, 3, 1]], [[C, 0, 2], [G, 2, 1], [C, 3, 0.8]],
  ],
  bass: [48, 53, 48, 55, 48, 53, 55, 48],
})
const a = 69, b4 = 71, c = 72, d = 74, e = 76, f = 77, g = 79, a5 = 81
const bgm2 = song({
  bpm: 132, lead: 'square',
  melody: [
    [[e, 0, 1.5], [d, 1.5, 0.5], [c, 2, 1], [b4, 3, 1]], [[c, 0, 1], [d, 1, 1], [e, 2, 2]],
    [[a5, 0, 1.5], [g, 1.5, 0.5], [f, 2, 1], [e, 3, 1]], [[d, 0, 1], [e, 1, 1], [f, 2, 2]],
    [[e, 0, 1], [a5, 1, 1], [g, 2, 1], [e, 3, 1]], [[f, 0, 1], [e, 1, 1], [d, 2, 1], [c, 3, 1]],
    [[b4, 0, 1], [c, 1, 1], [d, 2, 1], [b4, 3, 1]], [[a, 0, 3], [0, 3, 1]],
  ],
  bass: [45, 41, 43, 50, 45, 41, 40, 45],
})

// ---------- effects ----------
function kick1() { const s = buffer(0.25); tone(s, 0, 0.22, { f0: 170, f1: 45, type: 'sine', vol: 0.9, rel: 0.12 }); hiss(s, 0, 0.03, { vol: 0.5, lp: 0.6 }); return s }
function kick2() { const s = buffer(0.2); tone(s, 0, 0.12, { f0: 600, f1: 180, type: 'tri', vol: 0.6, rel: 0.08 }); hiss(s, 0, 0.06, { vol: 0.4, lp: 0.5 }); return s }
function win1() {
  const s = buffer(1.7)
  ;[60, 64, 67, 72].forEach((m, i) => tone(s, i * 0.12, 0.12, { f0: mtof(m + 12), type: 'square', vol: 0.25 }))
  ;[72, 76, 79].forEach(m => tone(s, 0.5, 1.1, { f0: mtof(m), type: 'pulse', vol: 0.18, rel: 0.5, vib: 0.006 }))
  return s
}
function win2() {
  const s = buffer(1.4)
  ;[0, 4, 7, 12, 16, 19, 24].forEach((k, i) => tone(s, i * 0.07, 0.09, { f0: mtof(67 + k), type: 'square', vol: 0.2 }))
  tone(s, 0.55, 0.8, { f0: mtof(91), type: 'tri', vol: 0.35, rel: 0.5, vib: 0.01 })
  return s
}
function lose1() {
  const s = buffer(2.0)
  ;[67, 66, 65].forEach((m, i) => tone(s, i * 0.35, 0.33, { f0: mtof(m - 12), type: 'saw', vol: 0.3, rel: 0.1 }))
  tone(s, 1.05, 0.9, { f0: mtof(52), f1: mtof(50), type: 'saw', vol: 0.3, rel: 0.4, vib: 0.03, vibRate: 5 })
  return s
}
function lose2() { const s = buffer(1.2); tone(s, 0, 1.1, { f0: 520, f1: 70, type: 'square', vol: 0.25, rel: 0.3 }); return s }
function goal1() {
  const s = buffer(2.2)
  hiss(s, 0, 2.2, { vol: 0.5, lp: 0.15, shape: x => Math.min(1, x * 4) * (1 - x) })
  ;[72, 76, 79, 84].forEach((m, i) => tone(s, 0.15 + i * 0.1, 0.18, { f0: mtof(m), type: 'square', vol: 0.18 }))
  return s
}
function saved1() { const s = buffer(0.7); tone(s, 0, 0.6, { f0: 240, f1: 90, type: 'tri', vol: 0.6, rel: 0.25, vib: 0.04, vibRate: 9 }); return s }

writeWav('bgm-1.wav', bgm1)
writeWav('bgm-2.wav', bgm2)
writeWav('kick-1.wav', kick1())
writeWav('kick-2.wav', kick2())
writeWav('win-1.wav', win1())
writeWav('win-2.wav', win2())
writeWav('lose-1.wav', lose1())
writeWav('lose-2.wav', lose2())
writeWav('goal-1.wav', goal1())
writeWav('saved-1.wav', saved1())
