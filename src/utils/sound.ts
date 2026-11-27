let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  startOffset = 0,
  gainPeak = 0.08
): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const startTime = ctx.currentTime + startOffset;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startTime);

    gainNode.gain.setValueAtTime(0.001, startTime);
    gainNode.gain.exponentialRampToValueAtTime(gainPeak, startTime + 0.015);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.02);
  } catch {
    // Gracefully ignore audio playback errors if blocked by browser policy
  }
}

export function playCorrectSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 'triangle', 0, 0.08); // C5
  playTone(659.25, 0.22, 'triangle', 0.09, 0.09); // E5
}

export function playWrongSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(260, 0.14, 'sine', 0, 0.07);
  playTone(215, 0.2, 'sine', 0.1, 0.06);
}

export function playStepSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(440, 0.08, 'sine', 0, 0.045);
}

export function playVictorySound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 'triangle', 0, 0.07);
  playTone(659.25, 0.14, 'triangle', 0.1, 0.07);
  playTone(783.99, 0.16, 'triangle', 0.2, 0.08);
  playTone(1046.5, 0.34, 'triangle', 0.3, 0.09);
}
