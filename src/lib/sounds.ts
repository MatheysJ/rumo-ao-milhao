// Sons sintetizados com Web Audio: nenhum arquivo para baixar.
type Note = { freq: number; at: number; duration: number };

let context: AudioContext | null = null;

function getContext() {
  if (!context) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  }
  if (context.state === 'suspended') void context.resume();
  return context;
}

function play(notes: Note[], type: OscillatorType, volume: number) {
  try {
    const ctx = getContext();
    if (!ctx) return;
    const start = ctx.currentTime + 0.03;
    for (const { freq, at, duration } of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = start + at;
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(volume, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + duration + 0.05);
    }
  } catch {
    // Sem suporte a áudio, o jogo segue normalmente.
  }
}

export const playSuccess = () =>
  play(
    [
      { freq: 587.33, at: 0, duration: 0.18 },
      { freq: 739.99, at: 0.12, duration: 0.18 },
      { freq: 1174.66, at: 0.24, duration: 0.5 },
    ],
    'triangle',
    0.3,
  );

export const playError = () =>
  play(
    [
      { freq: 220, at: 0, duration: 0.25 },
      { freq: 155.56, at: 0.22, duration: 0.55 },
    ],
    'sawtooth',
    0.14,
  );

export const playVictory = () =>
  play(
    [440, 554.37, 659.25, 880, 659.25, 880, 1108.73].map((freq, i) => ({
      freq,
      at: i * 0.15,
      duration: i === 6 ? 1.2 : 0.25,
    })),
    'triangle',
    0.3,
  );
