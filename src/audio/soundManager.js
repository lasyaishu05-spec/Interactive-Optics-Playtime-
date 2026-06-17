class SoundManager {
  constructor() {
    this.audioContext = null;
    this.muted = localStorage.getItem('lab_muted') === 'true';
    this.buffers = {};
    
    // Fallback oscillators settings if files are not loaded
    this.fallbacks = {
      'pour': () => this.playNoise(0.5),
      'click': () => this.playTone(800, 'sine', 0.05),
      'success': () => {
        this.playTone(523.25, 'sine', 0.1); // C5
        setTimeout(() => this.playTone(659.25, 'sine', 0.2), 100); // E5
        setTimeout(() => this.playTone(783.99, 'sine', 0.4), 200); // G5
      },
      'error': () => {
        this.playTone(200, 'sawtooth', 0.2);
        setTimeout(() => this.playTone(180, 'sawtooth', 0.3), 150);
      },
      'triumphant': () => {
        this.playTone(523.25, 'sine', 0.1); // C5
        setTimeout(() => this.playTone(659.25, 'sine', 0.1), 100); // E5
        setTimeout(() => this.playTone(783.99, 'sine', 0.1), 200); // G5
        setTimeout(() => this.playTone(1046.50, 'sine', 0.4), 300); // C6
      }
    };
  }

  init() {
    if (!this.audioContext) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new AudioContext();
    }
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('lab_muted', this.muted);
    return this.muted;
  }

  isMuted() {
    return this.muted;
  }

  // Pre-load logic for when real audio files are placed in /public/sounds/
  async loadSound(name, url) {
    if (!this.audioContext) return;
    try {
      const response = await fetch(url);
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);
      this.buffers[name] = audioBuffer;
    } catch (e) {
      console.warn(`Could not load sound ${name} from ${url}. Using fallback.`);
    }
  }

  playSound(name) {
    if (this.muted) return;
    this.init(); // Ensure context is running

    if (this.buffers[name]) {
      const source = this.audioContext.createBufferSource();
      source.buffer = this.buffers[name];
      source.connect(this.audioContext.destination);
      source.start();
    } else if (this.fallbacks[name]) {
      this.fallbacks[name]();
    } else {
      console.warn(`Sound ${name} not found and no fallback exists.`);
    }
  }

  playTone(freq, type, duration) {
    if (!this.audioContext) return;
    const osc = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.audioContext.currentTime);
    
    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
    
    osc.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    osc.start();
    osc.stop(this.audioContext.currentTime + duration);
  }

  playNoise(duration) {
    if (!this.audioContext) return;
    const bufferSize = this.audioContext.sampleRate * duration;
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.audioContext.createBufferSource();
    noise.buffer = buffer;
    
    const gainNode = this.audioContext.createGain();
    gainNode.gain.setValueAtTime(0.05, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
    
    noise.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    noise.start();
  }
}

export const soundManager = new SoundManager();
