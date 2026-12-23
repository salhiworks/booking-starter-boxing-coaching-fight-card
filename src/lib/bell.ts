/**
 * The bell, made by the browser (no sound file). Nothing here runs until the visitor switches the sound on, so the
 * page is silent by default and no audio is ever loaded.
 */
let audio: AudioContext | null = null;

/** Call from a click: browsers only allow sound after one. False when this browser has no Web Audio. */
export function wakeBell(): boolean {
  if (typeof AudioContext === 'undefined') return false;
  audio ??= new AudioContext();
  void audio.resume();
  return true;
}

function tone(at: number, frequency: number, volume: number, seconds: number, type: OscillatorType = 'sine') {
  if (!audio) return;
  const [osc, gain] = [audio.createOscillator(), audio.createGain()];
  osc.type = type;
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
  osc.connect(gain).connect(audio.destination);
  osc.start(at);
  osc.stop(at + seconds + 0.05);
}

/** A struck ringside bell: the partials of a small brass dome, the high ones dying first. */
export function ringBell(times = 1): void {
  if (!audio) return;
  for (let i = 0; i < times; i++) {
    const at = audio.currentTime + 0.02 + i * 0.34;
    [[1, 0.2, 1.9], [2.02, 0.12, 1.3], [2.76, 0.1, 0.9], [4.1, 0.06, 0.5], [5.43, 0.04, 0.28]].forEach(([ratio, volume, seconds]) => tone(at, 620 * ratio, volume, seconds));
  }
}

/** Ten seconds to go: two blocks of wood knocked together, as at ringside. */
export function knock(): void {
  if (!audio) return;
  for (const delay of [0, 0.16, 0.32]) {
    const at = audio.currentTime + 0.02 + delay;
    tone(at, 1150, 0.22, 0.05, 'triangle');
    tone(at, 1720, 0.1, 0.03, 'square');
  }
}
