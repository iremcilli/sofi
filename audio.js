/* =========================================================
   SOFI — Rich Studio Web Audio Engine (v3)
   10 Realistic Layered Ambient Sounds + 4-Station Lo-Fi Radio
   Works 100% offline & over file:// with clear, speaker-friendly levels
   ========================================================= */

class SofiAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.compressor = null;
    this.isPlaying = false;
    this.layers = {};
    this.levels = {
      rain: 0, forest: 0, waves: 0, night: 0,
      library: 0, cafe: 0, fireplace: 0, train: 0,
      cat: 0, sketch: 0
    };
    this.lofiEnabled = false;
    this.lofiStationIndex = 0;
    this.lofiGain = null;
    this.lofiVinylGain = null;
    this.lofiInterval = null;
    this.lofiBeatInterval = null;
    this.lofiStep = 0;
    this.lofiBeatStep = 0;
    this.eventInterval = null;
    this.tactileEnabled = true;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      // Gentle master limiter/compressor so multi-layer blends stay warm, clear & never clip
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -14;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 4;
      this.compressor.attack.value = 0.01;
      this.compressor.release.value = 0.2;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.92;

      this.masterGain.connect(this.compressor);
      this.compressor.connect(this.ctx.destination);

      this._buildAmbientGraph();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().then(() => {
        if (this.isPlaying) {
          this._applyGains();
          this._syncLofiLoop();
        }
      }).catch(() => {});
    }
    return this.ctx;
  }

  _normalizeBuffer(buffer, targetPeak = 0.85) {
    let peak = 0;
    for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
      const data = buffer.getChannelData(ch);
      for (let i = 0; i < data.length; i++) {
        const a = Math.abs(data[i]);
        if (a > peak) peak = a;
      }
    }
    if (peak > 0.0001) {
      const scale = targetPeak / peak;
      for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
        const data = buffer.getChannelData(ch);
        for (let i = 0; i < data.length; i++) data[i] *= scale;
      }
    }
    return buffer;
  }

  _createNoiseBuffer(type = 'pink', durationSec = 6) {
    const sr = this.ctx.sampleRate;
    const len = Math.floor(sr * durationSec);
    const buffer = this.ctx.createBuffer(2, len, sr);

    for (let ch = 0; ch < 2; ch++) {
      const out = buffer.getChannelData(ch);

      if (type === 'brown') {
        let last = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          last = (last + 0.025 * w) / 1.025;
          out[i] = last;
        }
      } else if (type === 'rain') {
        // Stereo pink rain curtain + micro water droplet bursts
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        let dropEnv = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + w * 0.0555179;
          b1 = 0.99332 * b1 + w * 0.0750759;
          b2 = 0.96900 * b2 + w * 0.1538520;
          b3 = 0.86650 * b3 + w * 0.3104856;
          b4 = 0.55000 * b4 + w * 0.5329522;
          b5 = -0.7616 * b5 - w * 0.0168980;
          const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.08;
          b6 = w * 0.115926;

          // Subtle raindrop patter modulation
          if (Math.random() < 0.0009) dropEnv = 0.65 + Math.random() * 0.35;
          dropEnv *= 0.992;
          out[i] = pink + w * dropEnv * 0.22;
        }
      } else if (type === 'crackle') {
        // Warm hearth fire bed + distinct crisp wood snaps and pops
        let last = 0;
        let popEnv = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          last = (last + 0.03 * w) / 1.03;
          if (Math.random() < 0.00055) {
            popEnv = 0.8 + Math.random() * 0.6;
          }
          popEnv *= 0.975;
          const snap = popEnv > 0.02 ? (Math.random() * 2 - 1) * popEnv * 0.95 : 0;
          out[i] = last * 3.2 + snap;
        }
      } else if (type === 'train') {
        // Warm rolling carriage noise + authentic rhythmic rail-joint "ta-dum... ta-dum" clacks
        let last = 0;
        const cycleSec = 1.45;
        for (let i = 0; i < len; i++) {
          const t = (i / sr) % cycleSec;
          const w = Math.random() * 2 - 1;
          last = (last + 0.04 * w) / 1.04;
          // Double clack at t=0.08 and t=0.26
          const c1 = Math.exp(-Math.pow((t - 0.08) / 0.018, 2));
          const c2 = Math.exp(-Math.pow((t - 0.26) / 0.020, 2));
          const clack = (c1 + 0.85 * c2) * (w * 0.55 + Math.sin(t * 620) * 0.25);
          out[i] = last * 2.8 + clack;
        }
      } else if (type === 'sketch') {
        // Crisp realistic pencil-on-paper shading strokes with natural pauses
        let lastW = 0;
        for (let i = 0; i < len; i++) {
          const t = i / sr;
          const w = Math.random() * 2 - 1;
          const hp = w - lastW * 0.82;
          lastW = w;
          // Rhythmic back-and-forth pencil stroke envelope (~3 strokes/sec with brief lifts)
          const phrase = Math.sin(t * 0.95) > -0.25 ? 1 : 0.12;
          const stroke = Math.pow(Math.abs(Math.sin(t * 7.8 + ch * 0.2)), 1.6);
          out[i] = hp * stroke * phrase;
        }
      } else if (type === 'vinyl') {
        // Subtle warm vinyl dust pops for Sofi Radio
        for (let i = 0; i < len; i++) {
          const dust = Math.random() < 0.00035 ? (Math.random() * 2 - 1) * 0.5 : 0;
          out[i] = (Math.random() * 2 - 1) * 0.018 + dust;
        }
      } else {
        // Standard lush stereo pink noise
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + w * 0.0555179;
          b1 = 0.99332 * b1 + w * 0.0750759;
          b2 = 0.96900 * b2 + w * 0.1538520;
          b3 = 0.86650 * b3 + w * 0.3104856;
          b4 = 0.55000 * b4 + w * 0.5329522;
          b5 = -0.7616 * b5 - w * 0.0168980;
          out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.09;
          b6 = w * 0.115926;
        }
      }

      // Smooth crossfade at loop seam (first/last 120ms) so looping is completely seamless
      const fadeSamples = Math.min(Math.floor(sr * 0.12), Math.floor(len / 4));
      for (let i = 0; i < fadeSamples; i++) {
        const g = i / fadeSamples;
        out[i] = out[i] * g + out[len - fadeSamples + i] * (1 - g);
      }
    }

    return this._normalizeBuffer(buffer, 0.82);
  }

  _buildAmbientGraph() {
    const pinkBuf = this._createNoiseBuffer('pink', 6);
    const brownBuf = this._createNoiseBuffer('brown', 6);
    const rainBuf = this._createNoiseBuffer('rain', 6);
    const crackleBuf = this._createNoiseBuffer('crackle', 6);
    const trainBuf = this._createNoiseBuffer('train', 5.8);
    const sketchBuf = this._createNoiseBuffer('sketch', 6);
    const vinylBuf = this._createNoiseBuffer('vinyl', 5);

    // 1. RAIN (Yağmur): Clear cozy rainfall on window
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = rainBuf;
    rainSrc.loop = true;
    const rainHP = this.ctx.createBiquadFilter();
    rainHP.type = 'highpass';
    rainHP.frequency.value = 340;
    const rainLP = this.ctx.createBiquadFilter();
    rainLP.type = 'lowpass';
    rainLP.frequency.value = 3600;
    const rainGain = this.ctx.createGain();
    rainGain.gain.value = 0;
    rainSrc.connect(rainHP).connect(rainLP).connect(rainGain).connect(this.masterGain);
    rainSrc.start();
    this.layers.rain = { gain: rainGain, maxVol: 0.42 };

    // 2. FOREST BREEZE (Orman & Esinti): Sweeping leaf wind gusts
    const forestSrc = this.ctx.createBufferSource();
    forestSrc.buffer = pinkBuf;
    forestSrc.loop = true;
    const forestBP = this.ctx.createBiquadFilter();
    forestBP.type = 'bandpass';
    forestBP.frequency.value = 780;
    forestBP.Q.value = 1.25;
    const forestLfo = this.ctx.createOscillator();
    forestLfo.frequency.value = 0.16;
    const forestDepth = this.ctx.createGain();
    forestDepth.gain.value = 360;
    forestLfo.connect(forestDepth).connect(forestBP.frequency);
    forestLfo.start();
    const forestGain = this.ctx.createGain();
    forestGain.gain.value = 0;
    forestSrc.connect(forestBP).connect(forestGain).connect(this.masterGain);
    forestSrc.start();
    this.layers.forest = { gain: forestGain, maxVol: 0.46 };

    // 3. OCEAN WAVES (Deniz Dalgaları): Rolling surf swell & shore wash
    const waveSrc = this.ctx.createBufferSource();
    waveSrc.buffer = pinkBuf;
    waveSrc.loop = true;
    const waveLP = this.ctx.createBiquadFilter();
    waveLP.type = 'lowpass';
    waveLP.frequency.value = 720;
    const waveFilterLfo = this.ctx.createOscillator();
    waveFilterLfo.frequency.value = 0.13; // ~7.7s wave cycle
    const waveFilterDepth = this.ctx.createGain();
    waveFilterDepth.gain.value = 460;
    waveFilterLfo.connect(waveFilterDepth).connect(waveLP.frequency);
    waveFilterLfo.start();

    const waveMod = this.ctx.createGain();
    waveMod.gain.value = 0.62;
    const waveAmpLfo = this.ctx.createOscillator();
    waveAmpLfo.frequency.value = 0.13;
    const waveAmpDepth = this.ctx.createGain();
    waveAmpDepth.gain.value = 0.36;
    waveAmpLfo.connect(waveAmpDepth).connect(waveMod.gain);
    waveAmpLfo.start();

    const waveGain = this.ctx.createGain();
    waveGain.gain.value = 0;
    waveSrc.connect(waveLP).connect(waveMod).connect(waveGain).connect(this.masterGain);
    waveSrc.start();
    this.layers.waves = { gain: waveGain, maxVol: 0.44 };

    // 4. NIGHT GARDEN (Gece Bahçesi): Dusk breeze bed + scheduled realistic cricket chirps
    const nightAirSrc = this.ctx.createBufferSource();
    nightAirSrc.buffer = pinkBuf;
    nightAirSrc.loop = true;
    const nightAirBP = this.ctx.createBiquadFilter();
    nightAirBP.type = 'bandpass';
    nightAirBP.frequency.value = 440;
    nightAirBP.Q.value = 0.8;
    const nightGain = this.ctx.createGain();
    nightGain.gain.value = 0;
    nightAirSrc.connect(nightAirBP).connect(nightGain).connect(this.masterGain);
    nightAirSrc.start();
    this.layers.night = { gain: nightGain, maxVol: 0.24 };

    // 5. LIBRARY (Kütüphane): Warm hall presence + occasional page turns
    const libSrc = this.ctx.createBufferSource();
    libSrc.buffer = brownBuf;
    libSrc.loop = true;
    const libLP = this.ctx.createBiquadFilter();
    libLP.type = 'lowpass';
    libLP.frequency.value = 620;
    const libHP = this.ctx.createBiquadFilter();
    libHP.type = 'highpass';
    libHP.frequency.value = 110;
    const libGain = this.ctx.createGain();
    libGain.gain.value = 0;
    libSrc.connect(libHP).connect(libLP).connect(libGain).connect(this.masterGain);
    libSrc.start();
    this.layers.library = { gain: libGain, maxVol: 0.38 };

    // 6. CAFE HUM (Kafe Uğultusu): Multi-band warm coffeehouse voice murmur + cup clinks
    const cafeSrc = this.ctx.createBufferSource();
    cafeSrc.buffer = pinkBuf;
    cafeSrc.loop = true;
    const cafeBP1 = this.ctx.createBiquadFilter();
    cafeBP1.type = 'bandpass';
    cafeBP1.frequency.value = 460;
    cafeBP1.Q.value = 1.4;
    const cafeBP2 = this.ctx.createBiquadFilter();
    cafeBP2.type = 'bandpass';
    cafeBP2.frequency.value = 980;
    cafeBP2.Q.value = 1.6;
    const cafeLfo = this.ctx.createOscillator();
    cafeLfo.frequency.value = 0.28;
    const cafeDepth = this.ctx.createGain();
    cafeDepth.gain.value = 160;
    cafeLfo.connect(cafeDepth).connect(cafeBP2.frequency);
    cafeLfo.start();
    const cafeGain = this.ctx.createGain();
    cafeGain.gain.value = 0;
    cafeSrc.connect(cafeBP1).connect(cafeGain);
    cafeSrc.connect(cafeBP2).connect(cafeGain);
    cafeGain.connect(this.masterGain);
    cafeSrc.start();
    this.layers.cafe = { gain: cafeGain, maxVol: 0.44 };

    // 7. FIREPLACE (Şömine Çıtırtısı): Warm crackling wood fire
    const fireSrc = this.ctx.createBufferSource();
    fireSrc.buffer = crackleBuf;
    fireSrc.loop = true;
    const fireHP = this.ctx.createBiquadFilter();
    fireHP.type = 'highpass';
    fireHP.frequency.value = 90;
    const fireLP = this.ctx.createBiquadFilter();
    fireLP.type = 'lowpass';
    fireLP.frequency.value = 3400;
    const fireGain = this.ctx.createGain();
    fireGain.gain.value = 0;
    fireSrc.connect(fireHP).connect(fireLP).connect(fireGain).connect(this.masterGain);
    fireSrc.start();
    this.layers.fireplace = { gain: fireGain, maxVol: 0.50 };

    // 8. NIGHT TRAIN (Gece Treni): Rhythmic rail clacks + warm rolling bogie hum
    const trainSrc = this.ctx.createBufferSource();
    trainSrc.buffer = trainBuf;
    trainSrc.loop = true;
    const trainLP = this.ctx.createBiquadFilter();
    trainLP.type = 'lowpass';
    trainLP.frequency.value = 780;
    const trainHP = this.ctx.createBiquadFilter();
    trainHP.type = 'highpass';
    trainHP.frequency.value = 85;
    const trainGain = this.ctx.createGain();
    trainGain.gain.value = 0;
    trainSrc.connect(trainHP).connect(trainLP).connect(trainGain).connect(this.masterGain);
    trainSrc.start();
    this.layers.train = { gain: trainGain, maxVol: 0.46 };

    // 9. CAT PURR (Kedi Mırıltısı): Speaker-audible warm fluttered purring with slow breath cycle
    const purrOsc1 = this.ctx.createOscillator();
    purrOsc1.type = 'sawtooth';
    purrOsc1.frequency.value = 72;
    const purrOsc2 = this.ctx.createOscillator();
    purrOsc2.type = 'triangle';
    purrOsc2.frequency.value = 144;
    const purrFilter = this.ctx.createBiquadFilter();
    purrFilter.type = 'bandpass';
    purrFilter.frequency.value = 175;
    purrFilter.Q.value = 1.8;

    // 26 Hz purr rumble flutter
    const flutterMod = this.ctx.createGain();
    flutterMod.gain.value = 0.65;
    const flutterLfo = this.ctx.createOscillator();
    flutterLfo.type = 'sine';
    flutterLfo.frequency.value = 26;
    const flutterDepth = this.ctx.createGain();
    flutterDepth.gain.value = 0.35;
    flutterLfo.connect(flutterDepth).connect(flutterMod.gain);
    flutterLfo.start();

    // Slow calm inhale/exhale breathing modulation (~0.38 Hz)
    const breathMod = this.ctx.createGain();
    breathMod.gain.value = 0.58;
    const breathLfo = this.ctx.createOscillator();
    breathLfo.type = 'sine';
    breathLfo.frequency.value = 0.38;
    const breathDepth = this.ctx.createGain();
    breathDepth.gain.value = 0.38;
    breathLfo.connect(breathDepth).connect(breathMod.gain);
    breathLfo.start();

    const purrGain = this.ctx.createGain();
    purrGain.gain.value = 0;
    purrOsc1.connect(purrFilter);
    purrOsc2.connect(purrFilter);
    purrFilter.connect(flutterMod).connect(breathMod).connect(purrGain).connect(this.masterGain);
    purrOsc1.start();
    purrOsc2.start();
    this.layers.cat = { gain: purrGain, maxVol: 0.52 };

    // 10. SKETCH DESK (Eskiz Masası): Crisp pencil-on-paper texture
    const sketchSrc = this.ctx.createBufferSource();
    sketchSrc.buffer = sketchBuf;
    sketchSrc.loop = true;
    const sketchBP = this.ctx.createBiquadFilter();
    sketchBP.type = 'bandpass';
    sketchBP.frequency.value = 2300;
    sketchBP.Q.value = 1.1;
    const sketchGain = this.ctx.createGain();
    sketchGain.gain.value = 0;
    sketchSrc.connect(sketchBP).connect(sketchGain).connect(this.masterGain);
    sketchSrc.start();
    this.layers.sketch = { gain: sketchGain, maxVol: 0.36 };

    // SOFI LO-FI RADIO BUS + WARM VINYL BED
    this.lofiGain = this.ctx.createGain();
    this.lofiGain.gain.value = 0;
    const lofiWarmFilter = this.ctx.createBiquadFilter();
    lofiWarmFilter.type = 'lowpass';
    lofiWarmFilter.frequency.value = 2100;
    this.lofiGain.connect(lofiWarmFilter).connect(this.masterGain);

    const vinylSrc = this.ctx.createBufferSource();
    vinylSrc.buffer = vinylBuf;
    vinylSrc.loop = true;
    const vinylHP = this.ctx.createBiquadFilter();
    vinylHP.type = 'highpass';
    vinylHP.frequency.value = 1200;
    this.lofiVinylGain = this.ctx.createGain();
    this.lofiVinylGain.gain.value = 0;
    vinylSrc.connect(vinylHP).connect(this.lofiVinylGain).connect(this.masterGain);
    vinylSrc.start();
  }

  /* =========================================================
     ORGANIC SPARSE ACCENT EVENTS (Crickets, Birds, Droplets, Pages, Cups)
     ========================================================= */
  _startOrganicEvents() {
    if (this.eventInterval) return;
    this.eventInterval = setInterval(() => {
      if (!this.ctx || !this.isPlaying || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;

      // Cricket rhythmic double-chirp for Night Garden
      if ((this.levels.night || 0) > 5 && Math.random() < 0.72) {
        this._triggerCricketChirp(now, (this.levels.night / 100));
      }
      // Subtle raindrop plink for Rain
      if ((this.levels.rain || 0) > 10 && Math.random() < 0.55) {
        this._triggerRaindrop(now, (this.levels.rain / 100));
      }
      // Distant soft bird tweet for Forest
      if ((this.levels.forest || 0) > 10 && Math.random() < 0.32) {
        this._triggerBirdChirp(now, (this.levels.forest / 100));
      }
      // Soft page turn rustle for Library
      if ((this.levels.library || 0) > 10 && Math.random() < 0.28) {
        this._triggerPageTurn(now, (this.levels.library / 100));
      }
      // Soft porcelain cup clink for Café
      if ((this.levels.cafe || 0) > 10 && Math.random() < 0.25) {
        this._triggerCupClink(now, (this.levels.cafe / 100));
      }
    }, 950);
  }

  _stopOrganicEvents() {
    if (this.eventInterval) {
      clearInterval(this.eventInterval);
      this.eventInterval = null;
    }
  }

  _triggerCricketChirp(now, intensity) {
    const baseFreq = 4150 + Math.random() * 320;
    const pulses = 3 + Math.floor(Math.random() * 2);
    for (let i = 0; i < pulses; i++) {
      const t = now + i * 0.062;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.055 * intensity, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.048);
      osc.connect(g).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.055);
    }
  }

  _triggerRaindrop(now, intensity) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const f = 1400 + Math.random() * 1400;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, now);
    osc.frequency.exponentialRampToValueAtTime(f * 0.58, now + 0.045);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.038 * intensity, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(g).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  _triggerBirdChirp(now, intensity) {
    const f0 = 2400 + Math.random() * 900;
    for (let i = 0; i < 2; i++) {
      const t = now + i * 0.14;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f0, t);
      osc.frequency.exponentialRampToValueAtTime(f0 * (i === 0 ? 1.28 : 0.86), t + 0.09);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.042 * intensity, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      osc.connect(g).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.12);
    }
  }

  _triggerPageTurn(now, intensity) {
    const dur = 0.22;
    const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const env = Math.sin((i / data.length) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1900;
    bp.Q.value = 1.4;
    const g = this.ctx.createGain();
    g.gain.value = 0.08 * intensity;
    src.connect(bp).connect(g).connect(this.masterGain);
    src.start(now);
  }

  _triggerCupClink(now, intensity) {
    [2250, 3480].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq + (Math.random() - 0.5) * 80;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime((idx === 0 ? 0.032 : 0.018) * intensity, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(g).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.18);
    });
  }

  /* =========================================================
     PUBLIC TRANSPORT & LEVEL CONTROLS
     ========================================================= */
  setLevels(levels, lofiEnabled, stationIndex) {
    this.levels = { ...this.levels, ...levels };
    if (typeof lofiEnabled === 'boolean') this.lofiEnabled = lofiEnabled;
    if (typeof stationIndex === 'number') this.lofiStationIndex = stationIndex;

    if (this.isPlaying) {
      this._applyGains();
      this._syncLofiLoop();
    }
  }

  start() {
    this.ensureContext();
    if (!this.ctx) return;
    this.isPlaying = true;
    this._applyGains();
    this._syncLofiLoop();
    this._startOrganicEvents();
  }

  stop() {
    this.isPlaying = false;
    if (this.ctx) {
      const now = this.ctx.currentTime;
      Object.values(this.layers).forEach((layer) => {
        layer.gain.gain.cancelScheduledValues(now);
        layer.gain.gain.setValueAtTime(layer.gain.gain.value, now);
        layer.gain.gain.linearRampToValueAtTime(0, now + 0.18);
      });
      if (this.lofiGain) {
        this.lofiGain.gain.cancelScheduledValues(now);
        this.lofiGain.gain.setValueAtTime(this.lofiGain.gain.value, now);
        this.lofiGain.gain.linearRampToValueAtTime(0, now + 0.18);
      }
      if (this.lofiVinylGain) {
        this.lofiVinylGain.gain.cancelScheduledValues(now);
        this.lofiVinylGain.gain.setValueAtTime(this.lofiVinylGain.gain.value, now);
        this.lofiVinylGain.gain.linearRampToValueAtTime(0, now + 0.18);
      }
    }
    this._stopLofiLoop();
    this._stopOrganicEvents();
  }

  _applyGains() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    Object.keys(this.layers).forEach((key) => {
      const pct = Math.max(0, Math.min(100, this.levels[key] || 0)) / 100;
      // Smooth perceptual curve (audible & pleasant even at 25-50%!)
      const target = pct > 0 ? Math.pow(pct, 1.25) * this.layers[key].maxVol : 0;
      const gParam = this.layers[key].gain.gain;
      gParam.cancelScheduledValues(now);
      gParam.setValueAtTime(gParam.value, now);
      gParam.linearRampToValueAtTime(target, now + 0.15);
    });

    if (this.lofiGain) {
      const g = this.lofiGain.gain;
      g.cancelScheduledValues(now);
      g.setValueAtTime(g.value, now);
      g.linearRampToValueAtTime(this.lofiEnabled ? 0.42 : 0, now + 0.18);
    }
    if (this.lofiVinylGain) {
      const vg = this.lofiVinylGain.gain;
      vg.cancelScheduledValues(now);
      vg.setValueAtTime(vg.value, now);
      vg.linearRampToValueAtTime(this.lofiEnabled ? 0.08 : 0, now + 0.18);
    }
  }

  /* =========================================================
     BUILT-IN SOFI LO-FI RADIO (4 Warm Rhodes + Mellow Beat Stations)
     ========================================================= */
  _syncLofiLoop() {
    if (this.isPlaying && this.lofiEnabled) {
      if (!this.lofiInterval) {
        this._playLofiChord();
        this.lofiInterval = setInterval(() => this._playLofiChord(), 2600);
      }
      if (!this.lofiBeatInterval) {
        this._playLofiBeatStep();
        this.lofiBeatInterval = setInterval(() => this._playLofiBeatStep(), 433);
      }
    } else {
      this._stopLofiLoop();
    }
  }

  _stopLofiLoop() {
    if (this.lofiInterval) {
      clearInterval(this.lofiInterval);
      this.lofiInterval = null;
    }
    if (this.lofiBeatInterval) {
      clearInterval(this.lofiBeatInterval);
      this.lofiBeatInterval = null;
    }
  }

  _playLofiChord() {
    if (!this.ctx || !this.isPlaying || !this.lofiEnabled || this.ctx.state !== 'running') return;
    const progressions = [
      // Night Studio (Dm9 - G13 - Cmaj9 - Am9)
      [[146.83, 293.66, 349.23, 440.0, 523.25], [196.0, 293.66, 349.23, 440.0, 493.88], [130.81, 261.63, 329.63, 392.0, 493.88], [110.0, 220.0, 329.63, 392.0, 493.88]],
      // Rainy Sketchbook (Fmaj7 - Em7 - Dm7 - Cmaj7)
      [[174.61, 220.0, 261.63, 329.63, 392.0], [164.81, 196.0, 246.94, 293.66, 392.0], [146.83, 174.61, 220.0, 261.63, 329.63], [130.81, 196.0, 246.94, 293.66, 329.63]],
      // Morning Coffee (Cmaj7 - Am7 - Fmaj7 - G6)
      [[130.81, 261.63, 329.63, 392.0, 493.88], [110.0, 220.0, 261.63, 329.63, 392.0], [174.61, 220.0, 261.63, 329.63, 440.0], [196.0, 246.94, 293.66, 329.63, 392.0]],
      // Warm Cassette (EbMaj7 - Cm9 - Fm9 - Bb13)
      [[155.56, 233.08, 293.66, 349.23, 392.0], [130.81, 233.08, 293.66, 311.13, 392.0], [174.61, 207.65, 261.63, 311.13, 392.0], [116.54, 207.65, 261.63, 293.66, 349.23]]
    ];

    const prog = progressions[this.lofiStationIndex % progressions.length];
    const chord = prog[this.lofiStep % prog.length];
    this.lofiStep++;

    const now = this.ctx.currentTime;
    chord.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq + (Math.random() - 0.5) * 0.7;

      const start = now + idx * 0.048;
      const peak = idx === 0 ? 0.34 : 0.16;
      noteGain.gain.setValueAtTime(0.0001, start);
      noteGain.gain.linearRampToValueAtTime(peak, start + 0.09);
      noteGain.gain.exponentialRampToValueAtTime(0.001, start + 2.45);

      osc.connect(noteGain).connect(this.lofiGain);
      osc.start(start);
      osc.stop(start + 2.55);
    });
  }

  _playLofiBeatStep() {
    if (!this.ctx || !this.isPlaying || !this.lofiEnabled || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const step = this.lofiBeatStep % 8;
    this.lofiBeatStep++;

    // Soft mellow kick on beats 0 and 5
    if (step === 0 || step === 5) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(118, now);
      osc.frequency.exponentialRampToValueAtTime(44, now + 0.12);
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(g).connect(this.lofiGain);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    // Soft brushed lo-fi snare on beats 2 and 6
    if (step === 2 || step === 6) {
      const dur = 0.09;
      const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length * 0.35));
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1450;
      const g = this.ctx.createGain();
      g.gain.value = 0.14;
      src.connect(bp).connect(g).connect(this.lofiGain);
      src.start(now);
    }
  }

  /* =========================================================
     UI FEEDBACK CHIMES (Tactile Tick, Start Bell, Complete Chime)
     ========================================================= */
  playTactileTick() {
    if (!this.tactileEnabled) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.025);
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
      osc.connect(g).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.035);
    } catch (_) {}
  }

  playStartChime() {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [392.0, 587.33].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const t = now + i * 0.11;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.14, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
        osc.connect(g).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 1.2);
      });
    } catch (_) {}
  }

  playCompletionChime() {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [392.0, 493.88, 587.33, 783.99];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const t = now + i * 0.14;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.18, t + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);
        osc.connect(g).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 2.2);
      });
    } catch (_) {}
  }
}

window.sofiAudio = new SofiAudioEngine();
