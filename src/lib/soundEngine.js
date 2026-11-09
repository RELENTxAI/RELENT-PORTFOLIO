/**
 * Cybernetic Web Audio API Sound Synthesizer
 * Generates lightweight, pristine micro-sounds with zero external audio assets.
 * Handles modern browser autoplay policies and AudioContext lifecycles.
 */

let audioCtx = null;

/**
 * Initializes and unlocks AudioContext within a user interaction handler.
 */
export const initAudio = async () => {
  if (typeof window === 'undefined') return null;

  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        console.warn('[SoundEngine] Web Audio API not supported in this browser.');
        return null;
      }
      audioCtx = new AudioContextClass();
    }

    if (audioCtx.state === 'suspended') {
      await audioCtx.resume();
    }

    return audioCtx;
  } catch (err) {
    console.error('[SoundEngine] Failed to initialize AudioContext:', err);
    return null;
  }
};

/**
 * Play a synthesized sound effect.
 * @param {'click' | 'hover' | 'switch' | 'transition'} type
 */
export const playSound = async (type = 'click') => {
  try {
    const ctx = await initAudio();
    if (!ctx || ctx.state !== 'running') {
      // If still suspended or uninitialized, try immediate resume
      if (ctx && ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (!ctx || ctx.state !== 'running') return;
    }

    const now = ctx.currentTime;

    switch (type) {
      case 'switch':
      case 'test': {
        // Crisp, affirmative two-tone futuristic HUD chime (clearly audible)
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        const gain2 = ctx.createGain();

        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(659.25, now); // E5

        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(987.77, now + 0.05); // B5

        // Envelope for Tone 1
        gain1.gain.setValueAtTime(0.001, now);
        gain1.gain.linearRampToValueAtTime(0.24, now + 0.01);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

        // Envelope for Tone 2
        gain2.gain.setValueAtTime(0.001, now + 0.05);
        gain2.gain.linearRampToValueAtTime(0.26, now + 0.06);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

        osc1.connect(gain1);
        gain1.connect(ctx.destination);

        osc2.connect(gain2);
        gain2.connect(ctx.destination);

        osc1.start(now);
        osc1.stop(now + 0.08);

        osc2.start(now + 0.05);
        osc2.stop(now + 0.18);
        break;
      }

      case 'click': {
        // High-tech mechanical tactile snap (clearly audible, short)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1200, now);
        osc.frequency.exponentialRampToValueAtTime(380, now + 0.035);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.045);
        break;
      }

      case 'hover': {
        // Subtle cybernetic blip
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(680, now);
        osc.frequency.exponentialRampToValueAtTime(820, now + 0.022);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.09, now + 0.003);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.03);
        break;
      }

      case 'transition': {
        // Smooth low-frequency HUD section sweep
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(260, now + 0.07);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.14, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.085);
        break;
      }

      default:
        break;
    }
  } catch (err) {
    console.warn('[SoundEngine] Audio playback error:', err);
  }
};
