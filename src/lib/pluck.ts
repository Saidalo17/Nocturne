let context: AudioContext | null = null;
const cache = new Map<number, AudioBuffer>();

/**
 * Щипок струны по алгоритму Карплуса — Стронга: короткий шум,
 * который по кругу сглаживается и затухает, как настоящая струна.
 */
function stringBuffer(audio: AudioContext, frequency: number): AudioBuffer {
  const cached = cache.get(frequency);
  if (cached) return cached;

  const length = Math.floor(audio.sampleRate * 2.2);
  const period = Math.round(audio.sampleRate / frequency);
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);

  let previous = 0;
  for (let i = 0; i < period; i++) {
    // Сглаженный шум даёт мягкий «пальцевый» звук, а не металлический.
    previous = (previous + (Math.random() * 2 - 1)) / 2;
    data[i] = previous * 1.8;
  }
  for (let i = period; i < length; i++) {
    data[i] = 0.498 * (data[i - period] + data[i - period + 1]);
  }

  cache.set(frequency, buffer);
  return buffer;
}

/**
 * Играет ноту. Возвращает false, если браузер ещё не разрешил звук:
 * для этого посетитель должен хотя бы раз кликнуть по странице.
 */
export function playString(frequency: number): boolean {
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) {
    return false;
  }
  context ??= new AudioContext();
  void context.resume();

  const source = context.createBufferSource();
  source.buffer = stringBuffer(context, frequency);
  const gain = context.createGain();
  gain.gain.value = 0.6;
  source.connect(gain).connect(context.destination);
  source.start();
  return true;
}
