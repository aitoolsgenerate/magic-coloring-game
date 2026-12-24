import { AudioSettings } from '../types';

const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

class MagicAudioEngine {
  private ctx: AudioContext | null = null;
  private musicTimer: number | null = null;
  private musicStep = 0;
  private settings: AudioSettings = {
    musicOn: false,
    sfxOn: true,
    voiceOn: false,
    volume: 0.65,
  };

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public updateSettings(next: AudioSettings) {
    const musicChanged = next.musicOn !== this.settings.musicOn;
    this.settings = next;
    if (musicChanged) {
      if (next.musicOn) {
        this.startMusic();
      } else {
        this.stopMusic();
      }
    }
    if (!next.voiceOn && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainPeak = 0.14,
    startOffset = 0,
    endFreq?: number
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    const peak = Math.max(0.0001, gainPeak * this.settings.volume);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  public startMusic() {
    if (this.musicTimer !== null) return;
    this.ensureContext();
    // Cheerful gentle music-box loop in C major pentatonic
    const melody = [
      523.25, 659.25, 783.99, 659.25,
      880.0, 783.99, 659.25, 587.33,
      523.25, 587.33, 659.25, 783.99,
      1046.5, 880.0, 783.99, 659.25,
    ];
    this.musicTimer = window.setInterval(() => {
      if (!this.settings.musicOn || this.settings.volume <= 0.01) return;
      const note = melody[this.musicStep % melody.length];
      this.playTone(note, 0.55, 'triangle', 0.045, 0);
      if (this.musicStep % 4 === 0) {
        this.playTone(note / 2, 0.9, 'sine', 0.035, 0);
      }
      this.musicStep += 1;
    }, 520);
  }

  public stopMusic() {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public playClick() {
    if (!this.settings.sfxOn) return;
    this.playTone(620, 0.08, 'sine', 0.09, 0, 780);
  }

  public playSelectColor(index = 0) {
    if (!this.settings.sfxOn) return;
    const freq = PENTATONIC[Math.abs(index) % PENTATONIC.length];
    this.playTone(freq, 0.16, 'triangle', 0.12, 0);
    this.playTone(freq * 1.5, 0.14, 'sine', 0.05, 0.04);
  }

  public playBucketFill(isMagic = false) {
    if (!this.settings.sfxOn) return;
    this.playTone(420, 0.16, 'sine', 0.14, 0, 880);
    this.playTone(760, 0.22, 'triangle', 0.08, 0.05);
    if (isMagic) {
      [880, 1046.5, 1318.5, 1568].forEach((f, i) => {
        this.playTone(f, 0.26, 'sine', 0.07, 0.07 + i * 0.05);
      });
    }
  }

  public playBrushTick(isSparkly = false) {
    if (!this.settings.sfxOn) return;
    if (isSparkly) {
      const f = 980 + Math.random() * 880;
      this.playTone(f, 0.12, 'sine', 0.04, 0);
    } else {
      const f = 260 + Math.random() * 140;
      this.playTone(f, 0.055, 'triangle', 0.025, 0, f * 1.2);
    }
  }

  public playErase() {
    if (!this.settings.sfxOn) return;
    this.playTone(320, 0.09, 'sine', 0.06, 0, 180);
  }

  public playUndo() {
    if (!this.settings.sfxOn) return;
    this.playTone(540, 0.1, 'triangle', 0.08, 0, 380);
  }

  public playCelebrate() {
    if (!this.settings.sfxOn) return;
    const fanfare = [
      { f: 523.25, t: 0, d: 0.18 },
      { f: 659.25, t: 0.11, d: 0.18 },
      { f: 783.99, t: 0.22, d: 0.18 },
      { f: 1046.5, t: 0.34, d: 0.55 },
      { f: 783.99, t: 0.34, d: 0.5 },
      { f: 659.25, t: 0.34, d: 0.5 },
      { f: 1318.5, t: 0.52, d: 0.45 },
      { f: 1568.0, t: 0.64, d: 0.55 },
    ];
    fanfare.forEach((n) => this.playTone(n.f, n.d, 'triangle', 0.11, n.t));
  }

  public speak(text: string) {
    if (!this.settings.voiceOn) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.96;
      utter.pitch = 1.18;
      utter.volume = Math.min(1, Math.max(0.1, this.settings.volume));
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en/i.test(v.lang) && /female|samantha|aria|zira|victoria|google us/i.test(v.name)) ||
        voices.find((v) => /en/i.test(v.lang));
      if (preferred) utter.voice = preferred;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore synthesis errors gracefully
    }
  }
}

export const magicAudio = new MagicAudioEngine();
