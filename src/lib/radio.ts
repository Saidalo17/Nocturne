// Радио без аудиофайлов: джаз собирается на ходу через Web Audio.
// Оборот ii–V–I–VI в до мажоре, шагающий бас, аккорды и щётки по тарелке.

type Bar = { bass: number[]; chord: number[] };

// Ноты в формате MIDI: 60 — это до первой октавы.
const bars: Bar[] = [
  { bass: [38, 41, 45, 44], chord: [53, 57, 60, 64] }, // Dm9
  { bass: [43, 47, 50, 49], chord: [53, 57, 59, 64] }, // G13
  { bass: [36, 40, 43, 44], chord: [52, 55, 59, 62] }, // Cmaj9
  { bass: [45, 43, 40, 39], chord: [55, 58, 61, 65] }, // A7
];

const melody = [62, 64, 65, 67, 69, 72, 74, 76];

const TEMPO = 108;
const BEAT = 60 / TEMPO;
const BAR_LENGTH = BEAT * 4;

let audio: AudioContext | null = null;
let master: GainNode | null = null;
let noise: AudioBuffer | null = null;
let timer: number | null = null;
let nextBarAt = 0;
let barIndex = 0;
const listeners = new Set<() => void>();

const pitch = (note: number) => 440 * 2 ** ((note - 69) / 12);

function tone(
  note: number,
  at: number,
  length: number,
  volume: number,
  type: OscillatorType,
) {
  if (!audio || !master) return;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = type;
  oscillator.frequency.value = pitch(note);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  oscillator.connect(gain).connect(master);
  oscillator.start(at);
  oscillator.stop(at + length + 0.05);
}

function brush(at: number, volume: number) {
  if (!audio || !master || !noise) return;
  const source = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const gain = audio.createGain();
  source.buffer = noise;
  filter.type = "highpass";
  filter.frequency.value = 6000;
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.18);
  source.connect(filter).connect(gain).connect(master);
  source.start(at);
  source.stop(at + 0.2);
}

function scheduleBar(at: number) {
  const bar = bars[barIndex % bars.length];
  barIndex += 1;

  bar.bass.forEach((note, beat) => {
    tone(note, at + beat * BEAT, BEAT * 0.95, 0.32, "triangle");
  });
  // Аккорды на «раз» и перед третьей долей, чтобы качало.
  for (const offset of [0, BEAT * 1.66]) {
    bar.chord.forEach((note) =>
      tone(note, at + offset, BEAT * 1.3, 0.045, "sine"),
    );
  }
  // Свинговая тарелка: четверти и «затакт» на 2 и 4.
  for (let beat = 0; beat < 4; beat++) {
    brush(at + beat * BEAT, 0.07);
    if (beat % 2 === 1) brush(at + (beat + 0.66) * BEAT, 0.04);
  }
  // Редкая импровизация сверху.
  for (let beat = 0; beat < 4; beat++) {
    if (Math.random() < 0.4) {
      const note = melody[Math.floor(Math.random() * melody.length)];
      tone(note, at + (beat + 0.66) * BEAT, BEAT * 0.8, 0.06, "triangle");
    }
  }
}

function tick() {
  if (!audio) return;
  while (nextBarAt < audio.currentTime + 1.5) {
    scheduleBar(nextBarAt);
    nextBarAt += BAR_LENGTH;
  }
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribeRadio(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function isRadioPlaying(): boolean {
  return timer !== null;
}

export function toggleRadio(): void {
  if (timer !== null) {
    window.clearInterval(timer);
    timer = null;
    void audio?.close();
    audio = null;
    notify();
    return;
  }

  audio = new AudioContext();
  master = audio.createGain();
  master.gain.value = 0.7;
  master.connect(audio.destination);

  noise = audio.createBuffer(1, audio.sampleRate / 4, audio.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  barIndex = 0;
  nextBarAt = audio.currentTime + 0.1;
  tick();
  timer = window.setInterval(tick, 400);
  notify();
}
