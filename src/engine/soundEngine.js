/**
 * Web Audio API Procedural Sound Synthesizer
 * Provides rich, zero-latency sports audio effects without external assets.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.masterVolume = 0.7;

    // Load sound preference from localStorage
    try {
      const savedMute = localStorage.getItem('math_cricket_sound_muted');
      if (savedMute !== null) {
        this.isMuted = JSON.parse(savedMute);
      }
    } catch {
      this.isMuted = false;
    }
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    try {
      localStorage.setItem('math_cricket_sound_muted', JSON.stringify(muted));
    } catch {
      // ignore
    }
  }

  toggleMute() {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  // --- AUDIO SYNTHESIS HELPERS ---

  createMasterGain() {
    if (!this.ctx) return null;
    const gain = this.ctx.createGain();
    gain.gain.value = this.isMuted ? 0 : this.masterVolume;
    gain.connect(this.ctx.destination);
    return gain;
  }

  // 1. Cricket Bat Hit ("Crack!")
  playBatHit() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const master = this.createMasterGain();

    // Sharp initial wooden transient
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, t);
    osc.frequency.exponentialRampToValueAtTime(80, t + 0.08);

    gain.gain.setValueAtTime(0.9, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.12);

    osc.connect(gain);
    gain.connect(master);
    osc.start(t);
    osc.stop(t + 0.14);

    // Noise burst for leather seam contact
    const bufferSize = this.ctx.sampleRate * 0.05;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800;
    filter.Q.value = 3;

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.6, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, t + 0.05);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(master);
    noise.start(t);
  }

  // 2. Stump Shatter / Timber ("Clack-Clatter")
  playStumpCrash() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const master = this.createMasterGain();

    // 3 rapid timber clicks for middle, off, leg stumps
    [0, 0.03, 0.07].forEach((delay, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(520 - idx * 60, t + delay);
      osc.frequency.exponentialRampToValueAtTime(120, t + delay + 0.1);

      gain.gain.setValueAtTime(0.7, t + delay);
      gain.gain.exponentialRampToValueAtTime(0.01, t + delay + 0.12);

      osc.connect(gain);
      gain.connect(master);
      osc.start(t + delay);
      osc.stop(t + delay + 0.15);
    });

    // High pitch chime for flying bails
    const bailOsc = this.ctx.createOscillator();
    const bailGain = this.ctx.createGain();
    bailOsc.type = 'sine';
    bailOsc.frequency.setValueAtTime(1400, t + 0.05);
    bailOsc.frequency.exponentialRampToValueAtTime(800, t + 0.25);
    bailGain.gain.setValueAtTime(0.3, t + 0.05);
    bailGain.gain.exponentialRampToValueAtTime(0.01, t + 0.25);

    bailOsc.connect(bailGain);
    bailGain.connect(master);
    bailOsc.start(t + 0.05);
    bailOsc.stop(t + 0.3);
  }

  // 3. Six Fanfare & Crowd Roar
  playSixFanfare() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    this.playBatHit();
    this.playCrowdCheer(0.8, 1.6);

    const t = this.ctx.currentTime;
    const master = this.createMasterGain();
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;

      const startTime = t + 0.1 + i * 0.12;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.4, startTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.45);

      osc.connect(gain);
      gain.connect(master);
      osc.start(startTime);
      osc.stop(startTime + 0.5);
    });
  }

  // 4. Four Boundary Cheer
  playFourCheer() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    this.playBatHit();
    this.playCrowdCheer(0.55, 1.2);

    const t = this.ctx.currentTime;
    const master = this.createMasterGain();
    const notes = [440, 554.37, 659.25]; // A4, C#5, E5

    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;

      const startTime = t + 0.08 + i * 0.1;
      gain.gain.setValueAtTime(0.3, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.35);

      osc.connect(gain);
      gain.connect(master);
      osc.start(startTime);
      osc.stop(startTime + 0.4);
    });
  }

  // 5. Dot Ball / Swing and Miss Whoosh
  playDotSwoosh() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const master = this.createMasterGain();

    const bufferSize = this.ctx.sampleRate * 0.25;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, t);
    filter.frequency.exponentialRampToValueAtTime(1400, t + 0.12);
    filter.frequency.exponentialRampToValueAtTime(200, t + 0.25);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.25);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    noise.start(t);
  }

  // 6. Wicket Alert & Crowd Groan
  playWicketBuzzer() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    this.playStumpCrash();

    const t = this.ctx.currentTime;
    const master = this.createMasterGain();

    // Dramatic descending brass-like synth
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(260, t + 0.1);
    osc.frequency.linearRampToValueAtTime(130, t + 0.6);

    gain.gain.setValueAtTime(0.45, t + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.65);

    osc.connect(gain);
    gain.connect(master);
    osc.start(t + 0.1);
    osc.stop(t + 0.7);
  }

  // 7. Coin Toss Metallic Spin
  playCoinToss() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const master = this.createMasterGain();

    // Shimmering harmonic tones
    [1200, 1600, 2400].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, t + 0.4);

      gain.gain.setValueAtTime(0.2 / (idx + 1), t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.5);

      osc.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  }

  // 8. Delivery Timer Tick (Pitch shifts up for urgency)
  playTimerTick(isUrgent = false) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const master = this.createMasterGain();

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = isUrgent ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(isUrgent ? 880 : 440, t);
    osc.frequency.exponentialRampToValueAtTime(isUrgent ? 440 : 220, t + 0.04);

    gain.gain.setValueAtTime(isUrgent ? 0.35 : 0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.05);

    osc.connect(gain);
    gain.connect(master);
    osc.start(t);
    osc.stop(t + 0.06);
  }

  // 9. Crowd Roar Generator
  playCrowdCheer(intensity = 0.5, duration = 1.0) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const master = this.createMasterGain();

    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(700, t);
    filter.frequency.exponentialRampToValueAtTime(1100, t + duration * 0.4);
    filter.frequency.exponentialRampToValueAtTime(500, t + duration);
    filter.Q.value = 1.2;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.01, t);
    gain.gain.linearRampToValueAtTime(intensity * 0.5, t + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.01, t + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    noise.start(t);
  }

  // 10. UI Click / Press
  playClick() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const master = this.createMasterGain();

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(750, t);
    osc.frequency.exponentialRampToValueAtTime(300, t + 0.03);

    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.035);

    osc.connect(gain);
    gain.connect(master);
    osc.start(t);
    osc.stop(t + 0.04);
  }

  // 11. Match Victory Fanfare
  playVictory() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    this.playCrowdCheer(0.9, 2.5);

    const t = this.ctx.currentTime;
    const master = this.createMasterGain();
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5]; // C Major Triad Spread

    chord.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;

      const startTime = t + idx * 0.09;
      gain.gain.setValueAtTime(0.25, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 1.2);

      osc.connect(gain);
      gain.connect(master);
      osc.start(startTime);
      osc.stop(startTime + 1.3);
    });
  }
}

export const soundEngine = new SoundEngine();
