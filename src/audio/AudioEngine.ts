export interface AudioContextLike {
  readonly currentTime: number;
  readonly sampleRate: number;
  readonly state: AudioContextState;
  readonly destination: AudioDestinationNode;
  resume(): Promise<void>;
  createGain(): GainNode;
  createDynamicsCompressor(): DynamicsCompressorNode;
  createBuffer(numberOfChannels: number, length: number, sampleRate: number): AudioBuffer;
  createBufferSource(): AudioBufferSourceNode;
  createBiquadFilter(): BiquadFilterNode;
  createOscillator(): OscillatorNode;
}

class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private masterVolume = 0.72;

  ensureContext(): AudioContext {
    if (typeof window === 'undefined') {
      throw new Error('Web Audio API indisponível fora do navegador.');
    }

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

      if (!AudioCtx) {
        throw new Error('Este navegador não suporta Web Audio API.');
      }

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.masterVolume;

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-12, this.ctx.currentTime);
      compressor.knee.setValueAtTime(12, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
      compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
      compressor.release.setValueAtTime(0.2, this.ctx.currentTime);

      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  getMasterGain(): GainNode {
    this.ensureContext();
    if (!this.masterGain) {
      throw new Error('Master gain não inicializado.');
    }
    return this.masterGain;
  }

  setMasterVolume(volume: number): void {
    const clamped = Math.min(1, Math.max(0, volume));
    this.masterVolume = clamped;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.015);
    }
  }

  getMasterVolume(): number {
    return this.masterVolume;
  }

  getCurrentTime(): number {
    return this.ensureContext().currentTime;
  }

  isSuspended(): boolean {
    return this.ctx ? this.ctx.state === 'suspended' : true;
  }
}

export const audioEngine = new AudioEngine();
export type { AudioEngine };
