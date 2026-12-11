// Музыка сайта: одна песня. Все кнопки управляют одним и тем же плеером,
// поэтому показывают общее состояние.

export const SONG = {
  title: "Spill Your Time",
  artist: "KatzPascale",
  file: "/music/spill-your-time.mp3",
};

let audio: HTMLAudioElement | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribeRadio(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function isRadioPlaying(): boolean {
  return audio !== null && !audio.paused;
}

export function toggleRadio(): void {
  // Файл загружается только после первого нажатия.
  if (!audio) {
    audio = new Audio(SONG.file);
    audio.loop = true;
    audio.addEventListener("play", notify);
    audio.addEventListener("pause", notify);
  }
  if (audio.paused) {
    // Если файл не загрузился, кнопка возвращается в исходное состояние.
    audio.play().catch(notify);
  } else {
    audio.pause();
  }
}
