// Original gentle pastel-pink music-box instrumental melody using Web Audio API
// Completely royalty-free, synthesized in real-time in the browser with soft bell harmonics.

class MusicBoxPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.stepIndex = 0;
    this.timerId = null;

    // Original cheerful & sweet lullaby/music-box melody in C Major / A Minor (frequencies in Hz)
    // Each entry: [noteFreq, durationInEighthNotes]
    this.melody = [
      // Phrase 1: Light, tinkling music-box opening
      [523.25, 1], // C5
      [659.25, 1], // E5
      [783.99, 1], // G5
      [1046.50, 2], // C6
      [987.77, 1], // B5
      [783.99, 2], // G5

      // Phrase 2: Warm response
      [698.46, 1], // F5
      [880.00, 1], // A5
      [783.99, 1], // G5
      [659.25, 2], // E5
      [587.33, 1], // D5
      [659.25, 2], // E5

      // Phrase 3: Playful bounce
      [523.25, 1], // C5
      [587.33, 1], // D5
      [659.25, 1], // E5
      [783.99, 1], // G5
      [880.00, 2], // A5
      [783.99, 1], // G5
      [659.25, 1], // E5

      // Phrase 4: Gentle resolution before looping
      [587.33, 1], // D5
      [659.25, 1], // E5
      [587.33, 1], // D5
      [493.88, 1], // B4
      [523.25, 3], // C5 (hold)
      [0, 1]       // Soft breath pause
    ];

    // Gentle accompaniment bass notes paired with phrases
    this.bassNotes = {
      0: 261.63,  // C4
      6: 174.61,  // F3
      12: 220.00, // A3
      20: 196.00, // G3
      24: 261.63  // C4
    };
  }

  initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      // Gentle, comfortable volume
      this.masterGain.gain.value = this.isMuted ? 0 : 0.22;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playBellNote(freq, durationSec, isBass = false) {
    if (!this.ctx || !freq) return;
    const now = this.ctx.currentTime;

    // Primary sine tone (music-box tine)
    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = isBass ? "sine" : "triangle";
    osc.frequency.setValueAtTime(freq, now);

    // Subtle harmonic overtone for music-box sparkle
    const overtone = this.ctx.createOscillator();
    const overtoneGain = this.ctx.createGain();
    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(isBass ? 0.02 : 0.08, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.6);

    // Envelope: soft attack, bell-like decay
    const peak = isBass ? 0.18 : 0.35;
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(peak, now + 0.02);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 1.45);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    noteGain.connect(this.masterGain);
    overtoneGain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec * 1.5);
    overtone.stop(now + durationSec * 1.5);
  }

  scheduleNext() {
    if (!this.isPlaying) return;

    const [freq, beats] = this.melody[this.stepIndex];
    const eighthNoteDuration = 0.32; // Relaxed, cheerful tempo
    const durationSec = beats * eighthNoteDuration;

    if (freq > 0) {
      this.playBellNote(freq, durationSec, false);
    }
    if (this.bassNotes[this.stepIndex]) {
      this.playBellNote(this.bassNotes[this.stepIndex], durationSec * 2.2, true);
    }

    this.stepIndex = (this.stepIndex + 1) % this.melody.length;
    this.timerId = window.setTimeout(() => this.scheduleNext(), durationSec * 1000);
  }

  play() {
    this.initContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.scheduleNext();
  }

  pause() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.22, this.ctx.currentTime, 0.05);
    }
    return this.isMuted;
  }
}

export const musicBox = new MusicBoxPlayer();