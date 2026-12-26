/**
 * PokéDex Studio OST Engine (Pure JavaScript / Web Audio API)
 * Original multi-layer orchestral, rock-synthwave, jazz-hop & ambient compositions.
 * Features:
 * - Algorithmic stereo hall ConvolverNode reverb + ping-pong dotted-8th delay + DynamicsCompressor
 * - Multi-oscillator detuned brass/pads, FM Rhodes electric piano, plucked harp, vibrato flute, full drums
 * - Auto-play on load with seamless first-interaction unlock when browser blocks autoplay
 * - Zero external audio dependencies — 100% offline & GitHub Pages ready
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'pokedex_studio_bgm_v2';
  const NOTE_HZ_CACHE = new Map();

  function midiToFreq(midi) {
    if (!NOTE_HZ_CACHE.has(midi)) {
      NOTE_HZ_CACHE.set(midi, 440 * Math.pow(2, (midi - 69) / 12));
    }
    return NOTE_HZ_CACHE.get(midi);
  }

  function loadPrefs() {
    try {
      const raw = global.localStorage?.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          volume: typeof parsed.volume === 'number' ? Math.max(0, Math.min(1, parsed.volume)) : 0.62,
          muted: Boolean(parsed.muted),
          userPaused: Boolean(parsed.userPaused),
          scene: typeof parsed.scene === 'string' ? parsed.scene : 'explore',
        };
      }
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
    return { volume: 0.62, muted: false, userPaused: false, scene: 'explore' };
  }

  function savePrefs() {
    try {
      global.localStorage?.setItem(
        STORAGE_KEY,
        JSON.stringify({
          volume: state.volume,
          muted: state.muted,
          userPaused: state.userPaused,
          scene: state.scene,
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
  }

  // ---------------------------------------------------------------------------
  // 4 Original Mature OST Tracks (Zero Nursery-Rhyme Melodies!)
  // ---------------------------------------------------------------------------
  // Each chord entry lasts 1 bar (8 eighth-notes or 16 sixteenth-notes).
  // Use null/0 for rests; positive MIDI numbers for pitched notes.
  const TRACKS = {
    explore: {
      id: 'explore',
      shortLabel: '暮光旅路',
      label: '暮光旅路・抒情鋼琴弦樂',
      style: 'Ballad / Orchestral',
      bpm: 88,
      subdivision: 2, // 8th notes per beat -> 8 steps per bar
      swing: 0.0,
      bars: 8,
      reverbWet: 0.44,
      delayWet: 0.22,
      // Bittersweet anime/Sinnoh-inspired progression:
      // Bm9 -> Gmaj9 -> Dmaj7 -> A6sus4 -> Em9 -> Gmaj9 -> F#m7 -> A9sus4
      chords: [
        [59, 62, 66, 69, 73],
        [55, 59, 62, 66, 69],
        [50, 54, 57, 61, 66],
        [57, 62, 64, 66, 69],
        [52, 55, 59, 62, 66],
        [55, 59, 62, 66, 69],
        [54, 57, 61, 64, 69],
        [57, 62, 64, 67, 71],
      ],
      bass: [
        // 8 bars x 8 steps
        47, 0, 0, 47, 0, 0, 42, 0,
        43, 0, 0, 43, 0, 0, 50, 0,
        50, 0, 0, 50, 0, 0, 45, 0,
        45, 0, 0, 45, 0, 0, 49, 0,
        40, 0, 0, 40, 0, 0, 47, 0,
        43, 0, 0, 43, 0, 0, 50, 0,
        42, 0, 0, 42, 0, 0, 49, 0,
        45, 0, 0, 45, 52, 0, 49, 0,
      ],
      // Expressive lyrical flute/string melody (64 eighth-note steps)
      // Format: [midi, durationInSteps, velocity]
      melody: {
        0: [73, 3, 0.78], 3: [74, 1, 0.72], 4: [78, 3, 0.85], 7: [76, 1, 0.70],
        8: [74, 4, 0.82], 12: [71, 2, 0.72], 14: [74, 2, 0.76],
        16: [73, 3, 0.80], 19: [69, 1, 0.68], 20: [71, 2, 0.74], 22: [73, 2, 0.78],
        24: [76, 5, 0.86], 30: [74, 2, 0.72],
        32: [71, 3, 0.82], 35: [74, 1, 0.74], 36: [79, 3, 0.90], 39: [78, 1, 0.76],
        40: [74, 3, 0.82], 43: [71, 1, 0.70], 44: [69, 2, 0.74], 46: [71, 2, 0.76],
        48: [73, 4, 0.84], 52: [76, 2, 0.78], 54: [78, 2, 0.86],
        56: [76, 4, 0.82], 60: [73, 2, 0.72], 62: [74, 2, 0.75],
      },
      // Delicate secondary piano counter-arpeggio notes (chord index pattern)
      arpPattern: [0, 2, 4, 3, 1, 3, 4, 2],
      drumMode: 'ballad',
    },

    battle: {
      id: 'battle',
      shortLabel: '冠軍之殿',
      label: '冠軍之殿・交響搖滾電子',
      style: 'Symphonic Rock / VGC',
      bpm: 146,
      subdivision: 4, // 16th notes per beat -> 16 steps per bar
      swing: 0.0,
      bars: 4,
      reverbWet: 0.28,
      delayWet: 0.16,
      // Urgent heroic F# minor progression:
      // F#m -> Dmaj7 -> E6 -> C#7(#9 feel)
      chords: [
        [54, 57, 61, 66],
        [50, 54, 57, 61, 66],
        [52, 56, 59, 64, 68],
        [49, 53, 56, 59, 64],
      ],
      // Driving octave bass (4 bars x 16 steps = 64)
      bass: [
        42, 42, 54, 42, 42, 54, 42, 42, 42, 42, 54, 42, 45, 42, 49, 42,
        38, 38, 50, 38, 38, 50, 38, 38, 38, 38, 50, 38, 42, 38, 45, 38,
        40, 40, 52, 40, 40, 52, 40, 40, 40, 40, 52, 40, 44, 40, 47, 40,
        37, 37, 49, 37, 37, 49, 37, 37, 37, 40, 44, 49, 53, 49, 44, 41,
      ],
      // Heroic brass/synth-lead hook (pass 0 = dramatic main theme, pass 1 = higher climax)
      melody: {
        0: [73, 3, 0.88], 3: [74, 1, 0.78], 4: [76, 4, 0.92], 8: [73, 2, 0.82], 10: [71, 2, 0.80], 12: [69, 4, 0.86],
        16: [74, 3, 0.88], 19: [73, 1, 0.76], 20: [71, 2, 0.82], 22: [69, 2, 0.80], 24: [73, 4, 0.90], 28: [76, 4, 0.94],
        32: [76, 3, 0.92], 35: [78, 1, 0.80], 36: [80, 4, 0.96], 40: [78, 2, 0.86], 42: [76, 2, 0.84], 44: [73, 4, 0.88],
        48: [77, 4, 0.92], 52: [76, 2, 0.84], 54: [73, 2, 0.82], 56: [71, 2, 0.82], 58: [73, 2, 0.84], 60: [76, 4, 0.94],
      },
      // Alternate upper-octave counter-lead every odd loop
      melodyAlt: {
        0: [78, 2, 0.92], 2: [76, 2, 0.84], 4: [78, 2, 0.90], 6: [81, 2, 0.96], 8: [80, 4, 0.92], 12: [76, 4, 0.88],
        16: [78, 2, 0.90], 18: [74, 2, 0.84], 20: [76, 2, 0.86], 22: [78, 2, 0.92], 24: [81, 4, 0.96], 28: [80, 2, 0.88], 30: [78, 2, 0.84],
        32: [80, 2, 0.94], 34: [76, 2, 0.86], 36: [83, 4, 0.98], 40: [81, 2, 0.90], 42: [80, 2, 0.88], 44: [78, 4, 0.90],
        48: [81, 3, 0.95], 51: [80, 1, 0.86], 52: [77, 4, 0.92], 56: [80, 2, 0.88], 58: [81, 2, 0.92], 60: [85, 4, 1.00],
      },
      arpPattern: [0, 1, 2, 3, 2, 1, 3, 2, 0, 2, 3, 1, 2, 3, 1, 0],
      drumMode: 'rock',
    },

    market: {
      id: 'market',
      shortLabel: '玉虹霓虹',
      label: '玉虹霓虹・City-Pop 爵士律動',
      style: 'City-Pop / Jazz-Hop',
      bpm: 98,
      subdivision: 2, // 8th notes with silky swing
      swing: 0.14,
      bars: 8,
      reverbWet: 0.34,
      delayWet: 0.28,
      // Smooth Neo-Soul / City-Pop progression in Eb major:
      // Ebmaj9 -> Cm9 -> Fm9 -> Bb13 -> Gm7 -> C9 -> Fm9 -> Bb11
      chords: [
        [51, 58, 62, 65, 67],
        [48, 55, 58, 62, 63],
        [53, 56, 60, 63, 67],
        [46, 56, 62, 65, 67],
        [55, 58, 62, 65],
        [48, 52, 58, 62, 64],
        [53, 56, 60, 63, 67],
        [46, 56, 60, 63, 65],
      ],
      bass: [
        39, 0, 0, 46, 0, 41, 43, 0,
        36, 0, 0, 43, 0, 39, 41, 0,
        41, 0, 0, 48, 0, 43, 44, 0,
        34, 0, 0, 41, 44, 0, 46, 0,
        43, 0, 0, 46, 50, 0, 43, 0,
        36, 0, 0, 43, 46, 0, 40, 0,
        41, 0, 0, 48, 0, 44, 43, 0,
        34, 0, 41, 0, 46, 0, 44, 0,
      ],
      // Silky Rhodes-bell neo-soul motif
      melody: {
        1: [74, 2, 0.72], 3: [75, 1, 0.68], 4: [79, 3, 0.80],
        8: [75, 2, 0.74], 11: [74, 1, 0.66], 12: [70, 3, 0.74], 15: [72, 1, 0.64],
        16: [75, 3, 0.78], 19: [77, 1, 0.70], 20: [79, 2, 0.80], 22: [77, 2, 0.74],
        24: [74, 4, 0.78], 29: [72, 2, 0.68],
        32: [74, 2, 0.76], 34: [77, 2, 0.78], 36: [79, 3, 0.82],
        40: [76, 3, 0.78], 43: [74, 1, 0.68], 44: [70, 3, 0.72],
        48: [72, 2, 0.72], 50: [75, 2, 0.76], 52: [79, 2, 0.82], 54: [77, 2, 0.76],
        56: [75, 3, 0.76], 59: [74, 1, 0.68], 60: [72, 4, 0.74],
      },
      arpPattern: [0, 3, 2, 4, 1, 3, 4, 2],
      drumMode: 'lofi',
    },

    center: {
      id: 'center',
      shortLabel: '星夜觀星台',
      label: '星夜觀星台・豎琴氛圍冥想',
      style: 'Ambient / Celestial Harp',
      bpm: 66,
      subdivision: 2,
      swing: 0.0,
      bars: 8,
      reverbWet: 0.62,
      delayWet: 0.34,
      // Ethereal A major 9ths progression:
      // Amaj9 -> F#m9 -> Dmaj9 -> E6sus4 -> C#m9 -> Dmaj7 -> Bm9 -> E9sus4
      chords: [
        [57, 61, 64, 68, 71],
        [54, 57, 61, 64, 68],
        [50, 54, 57, 61, 64],
        [52, 57, 59, 61, 64],
        [49, 52, 56, 59, 63],
        [50, 54, 57, 61, 66],
        [47, 50, 54, 57, 61],
        [52, 57, 59, 62, 66],
      ],
      bass: [
        45, 0, 0, 0, 0, 0, 0, 0,
        42, 0, 0, 0, 0, 0, 0, 0,
        38, 0, 0, 0, 0, 0, 0, 0,
        40, 0, 0, 0, 0, 0, 0, 0,
        49, 0, 0, 0, 0, 0, 0, 0,
        38, 0, 0, 0, 0, 0, 0, 0,
        47, 0, 0, 0, 0, 0, 0, 0,
        40, 0, 0, 0, 0, 0, 0, 0,
      ],
      // Floating celesta / starlight droplets
      melody: {
        0: [76, 4, 0.68], 4: [80, 4, 0.72],
        8: [73, 4, 0.66], 12: [76, 4, 0.70],
        16: [78, 4, 0.72], 20: [76, 2, 0.66], 22: [73, 2, 0.64],
        24: [71, 6, 0.68],
        32: [75, 4, 0.68], 36: [80, 4, 0.74],
        40: [81, 4, 0.76], 44: [76, 4, 0.68],
        48: [74, 4, 0.68], 52: [73, 2, 0.64], 54: [71, 2, 0.62],
        56: [71, 6, 0.70],
      },
      arpPattern: [0, 1, 2, 3, 4, 3, 2, 4],
      drumMode: 'ambient',
    },
  };

  // ---------------------------------------------------------------------------
  // Runtime State
  // ---------------------------------------------------------------------------
  const prefs = loadPrefs();
  const state = {
    ctx: null,
    mixBus: null,
    masterGain: null,
    reverbSend: null,
    delaySend: null,
    noiseBuffer: null,
    compressor: null,
    playing: false,
    userPaused: prefs.userPaused,
    volume: prefs.volume,
    muted: prefs.muted,
    scene: TRACKS[prefs.scene] ? prefs.scene : 'explore',
    step: 0,
    loopCount: 0,
    nextNoteTime: 0,
    schedulerTimer: null,
    needsUnlock: false,
    unlockAttached: false,
    lastHintScene: null,
  };

  // ---------------------------------------------------------------------------
  // DSP Setup (Reverb Impulse Response, Stereo Delay, Master Bus)
  // ---------------------------------------------------------------------------
  function createNoiseBuffer(ctx) {
    const length = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function createHallReverbBuffer(ctx, duration = 2.6, decay = 2.8) {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / length;
        // Soft early-reflection build + smooth exponential decay
        const env = Math.min(1, i / (rate * 0.018)) * Math.pow(1 - t, decay);
        const white = Math.random() * 2 - 1;
        // Slightly darken later tail using simple 1-pole feel
        data[i] = white * env * (ch === 0 ? 1 : 0.96);
      }
    }
    return impulse;
  }

  function ensureAudio() {
    if (state.ctx) return state.ctx;
    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    state.ctx = ctx;
    state.noiseBuffer = createNoiseBuffer(ctx);

    const mixBus = ctx.createGain();
    mixBus.gain.value = 0.85;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 3.5;
    compressor.attack.value = 0.008;
    compressor.release.value = 0.18;

    const masterGain = ctx.createGain();
    masterGain.gain.value = state.muted ? 0.0001 : state.volume * 0.82;

    // Hall Reverb Send
    const reverbSend = ctx.createGain();
    reverbSend.gain.value = 0.42;
    const convolver = ctx.createConvolver();
    convolver.buffer = createHallReverbBuffer(ctx, 2.7, 2.9);
    const reverbFilter = ctx.createBiquadFilter();
    reverbFilter.type = 'lowpass';
    reverbFilter.frequency.value = 4800;

    // Stereo Ping-Pong Delay Send
    const delaySend = ctx.createGain();
    delaySend.gain.value = 0.2;
    const delayL = ctx.createDelay(1.0);
    const delayR = ctx.createDelay(1.0);
    delayL.delayTime.value = 0.34;
    delayR.delayTime.value = 0.49;
    const fbL = ctx.createGain();
    const fbR = ctx.createGain();
    fbL.gain.value = 0.28;
    fbR.gain.value = 0.25;
    const delayLP = ctx.createBiquadFilter();
    delayLP.type = 'lowpass';
    delayLP.frequency.value = 2800;
    const panL = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const panR = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (panL && panR) {
      panL.pan.value = -0.55;
      panR.pan.value = 0.55;
    }

    // Wire Dry Path
    mixBus.connect(compressor);
    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Wire Reverb Path
    reverbSend.connect(convolver);
    convolver.connect(reverbFilter);
    reverbFilter.connect(masterGain);

    // Wire Delay Path
    delaySend.connect(delayL);
    delayL.connect(fbL);
    fbL.connect(delayR);
    delayR.connect(fbR);
    fbR.connect(delayL);
    if (panL && panR) {
      delayL.connect(panL);
      delayR.connect(panR);
      panL.connect(delayLP);
      panR.connect(delayLP);
    } else {
      delayL.connect(delayLP);
      delayR.connect(delayLP);
    }
    delayLP.connect(masterGain);

    state.mixBus = mixBus;
    state.compressor = compressor;
    state.masterGain = masterGain;
    state.reverbSend = reverbSend;
    state.delaySend = delaySend;
    return ctx;
  }

  function applyMasterGain() {
    if (!state.ctx || !state.masterGain) return;
    const target = state.muted ? 0.0001 : Math.max(0.0001, state.volume * 0.82);
    state.masterGain.gain.cancelScheduledValues(state.ctx.currentTime);
    state.masterGain.gain.setTargetAtTime(target, state.ctx.currentTime, 0.045);
  }

  function routeOut(node, panVal = 0, revAmt = 0.25, delAmt = 0.0) {
    const ctx = state.ctx;
    let out = node;
    if (ctx.createStereoPanner && panVal !== 0) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, panVal));
      node.connect(p);
      out = p;
    }
    out.connect(state.mixBus);
    if (revAmt > 0.001) {
      const rs = ctx.createGain();
      rs.gain.value = revAmt;
      out.connect(rs);
      rs.connect(state.reverbSend);
    }
    if (delAmt > 0.001) {
      const ds = ctx.createGain();
      ds.gain.value = delAmt;
      out.connect(ds);
      ds.connect(state.delaySend);
    }
  }

  // ---------------------------------------------------------------------------
  // Studio Instrument Synthesizers
  // ---------------------------------------------------------------------------
  function playPadChord(midiNotes, time, duration, gainLevel = 0.08, cutoff = 1200) {
    const ctx = state.ctx;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 1.0;
    filter.frequency.setValueAtTime(Math.max(320, cutoff * 0.55), time);
    filter.frequency.linearRampToValueAtTime(cutoff * 1.15, time + duration * 0.35);
    filter.frequency.exponentialRampToValueAtTime(Math.max(360, cutoff * 0.65), time + duration);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainLevel / Math.max(1, midiNotes.length * 0.65), time + Math.min(0.45, duration * 0.25));
    env.gain.setValueAtTime(gainLevel / Math.max(1, midiNotes.length * 0.68), time + duration * 0.72);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.35);

    filter.connect(env);
    routeOut(env, 0, 0.55, 0.08);

    midiNotes.forEach((m, idx) => {
      const freq = midiToFreq(m);
      const detunes = [-7, 7];
      detunes.forEach((cents) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(freq, time);
        osc.detune.setValueAtTime(cents + (idx - 2) * 1.5, time);
        osc.connect(filter);
        osc.start(time);
        osc.stop(time + duration + 0.42);
      });
    });
  }

  function playRhodes(midiNotes, time, duration, velocity = 0.5, panBase = 0) {
    const ctx = state.ctx;
    midiNotes.forEach((m, idx) => {
      const t = time + idx * 0.018; // Subtle pianist roll
      const freq = midiToFreq(m);

      const carrier = ctx.createOscillator();
      carrier.type = 'sine';
      carrier.frequency.setValueAtTime(freq, t);

      const mod = ctx.createOscillator();
      mod.type = 'sine';
      mod.frequency.setValueAtTime(freq * 2.0, t);

      const modGain = ctx.createGain();
      modGain.gain.setValueAtTime(freq * 1.25 * velocity, t);
      modGain.gain.exponentialRampToValueAtTime(0.01, t + 0.42);

      const env = ctx.createGain();
      const peak = (0.09 * velocity) / Math.sqrt(Math.max(1, midiNotes.length * 0.8));
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(peak, t + 0.012);
      env.gain.exponentialRampToValueAtTime(peak * 0.36, t + 0.35);
      env.gain.exponentialRampToValueAtTime(0.0001, t + duration + 0.25);

      mod.connect(modGain);
      modGain.connect(carrier.frequency);
      carrier.connect(env);

      const pan = panBase + (idx - midiNotes.length / 2) * 0.14;
      routeOut(env, pan, 0.36, 0.16);

      carrier.start(t);
      mod.start(t);
      carrier.stop(t + duration + 0.32);
      mod.stop(t + duration + 0.32);
    });
  }

  function playHarp(midi, time, duration, velocity = 0.55, pan = 0, bright = true) {
    const ctx = state.ctx;
    const freq = midiToFreq(midi);

    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, time);

    const g2 = ctx.createGain();
    g2.gain.value = bright ? 0.28 : 0.14;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(bright ? 4200 : 2400, time);
    filter.frequency.exponentialRampToValueAtTime(750, time + duration);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.11 * velocity, time + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.28);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(env);
    routeOut(env, pan, 0.52, 0.28);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration + 0.35);
    osc2.stop(time + duration + 0.35);
  }

  function playLead(midi, time, duration, velocity = 0.8, voice = 'flute') {
    const ctx = state.ctx;
    const freq = midiToFreq(midi);
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';

    // Delayed gentle vibrato for emotional human phrasing
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = voice === 'brass' ? 5.6 : 5.1;
    lfoGain.gain.setValueAtTime(0.0001, time);
    lfoGain.gain.linearRampToValueAtTime(voice === 'brass' ? freq * 0.009 : freq * 0.007, time + Math.min(0.28, duration * 0.45));
    lfo.connect(lfoGain);

    const oscs = [];
    if (voice === 'flute') {
      const o1 = ctx.createOscillator();
      o1.type = 'sine';
      o1.frequency.setValueAtTime(freq, time);
      const o2 = ctx.createOscillator();
      o2.type = 'triangle';
      o2.frequency.setValueAtTime(freq, time);
      o2.detune.value = 3;
      const g2 = ctx.createGain();
      g2.gain.value = 0.32;
      lfoGain.connect(o1.frequency);
      lfoGain.connect(o2.frequency);
      o1.connect(filter);
      o2.connect(g2);
      g2.connect(filter);
      oscs.push(o1, o2);

      filter.frequency.setValueAtTime(1600, time);
      filter.frequency.linearRampToValueAtTime(3400, time + duration * 0.25);
      filter.frequency.exponentialRampToValueAtTime(1800, time + duration);

      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.145 * velocity, time + 0.045);
      env.gain.setValueAtTime(0.115 * velocity, time + Math.max(0.05, duration * 0.72));
      env.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.18);
      routeOut(env, 0.08, 0.48, 0.24);
    } else if (voice === 'brass') {
      // Heroic VGC / symphonic saw lead
      [-9, 0, 9].forEach((det) => {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(freq, time);
        o.detune.value = det;
        lfoGain.connect(o.frequency);
        o.connect(filter);
        oscs.push(o);
      });
      filter.Q.value = 1.6;
      filter.frequency.setValueAtTime(850, time);
      filter.frequency.exponentialRampToValueAtTime(4200, time + 0.06);
      filter.frequency.exponentialRampToValueAtTime(2000, time + duration);

      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.072 * velocity, time + 0.018);
      env.gain.setValueAtTime(0.058 * velocity, time + Math.max(0.03, duration * 0.78));
      env.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.12);
      routeOut(env, 0, 0.3, 0.18);
    } else if (voice === 'bell') {
      // Silky FM bell / electric lead for City-Pop market
      const car = ctx.createOscillator();
      car.type = 'sine';
      car.frequency.setValueAtTime(freq, time);
      const mod = ctx.createOscillator();
      mod.type = 'sine';
      mod.frequency.setValueAtTime(freq * 3.0, time);
      const modG = ctx.createGain();
      modG.gain.setValueAtTime(freq * 1.15 * velocity, time);
      modG.gain.exponentialRampToValueAtTime(0.01, time + 0.32);
      lfoGain.connect(car.frequency);
      mod.connect(modG);
      modG.connect(car.frequency);
      car.connect(filter);
      oscs.push(car, mod);

      filter.frequency.setValueAtTime(4600, time);
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.115 * velocity, time + 0.01);
      env.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.3);
      routeOut(env, 0.12, 0.42, 0.32);
    } else {
      // Celesta for Observatory ambient
      const car = ctx.createOscillator();
      car.type = 'sine';
      car.frequency.setValueAtTime(freq, time);
      const ovt = ctx.createOscillator();
      ovt.type = 'triangle';
      ovt.frequency.setValueAtTime(freq * 2, time);
      const ovtG = ctx.createGain();
      ovtG.gain.value = 0.24;
      car.connect(filter);
      ovt.connect(ovtG);
      ovtG.connect(filter);
      oscs.push(car, ovt);

      filter.frequency.setValueAtTime(4800, time);
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(0.105 * velocity, time + 0.014);
      env.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.9);
      routeOut(env, Math.sin(time) * 0.35, 0.72, 0.42);
    }

    filter.connect(env);
    lfo.start(time);
    lfo.stop(time + duration + 0.4);
    oscs.forEach((o) => {
      o.start(time);
      o.stop(time + duration + (voice === 'celesta' ? 0.98 : 0.38));
    });
  }

  function playBass(midi, time, duration, mode = 'warm') {
    const ctx = state.ctx;
    const freq = midiToFreq(midi);

    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(freq, time);

    const body = ctx.createOscillator();
    body.type = mode === 'rock' ? 'sawtooth' : 'triangle';
    body.frequency.setValueAtTime(freq, time);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    if (mode === 'rock') {
      filter.frequency.setValueAtTime(1100, time);
      filter.frequency.exponentialRampToValueAtTime(280, time + duration);
    } else {
      filter.frequency.setValueAtTime(460, time);
    }

    const bodyG = ctx.createGain();
    bodyG.gain.value = mode === 'rock' ? 0.58 : 0.32;

    const env = ctx.createGain();
    const peak = mode === 'rock' ? 0.24 : 0.19;
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peak, time + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration + (mode === 'ambient' ? 0.4 : 0.08));

    sub.connect(env);
    body.connect(bodyG);
    bodyG.connect(filter);
    filter.connect(env);
    routeOut(env, 0, mode === 'ambient' ? 0.18 : 0.04, 0);

    sub.start(time);
    body.start(time);
    const stopAt = time + duration + (mode === 'ambient' ? 0.46 : 0.12);
    sub.stop(stopAt);
    body.stop(stopAt);
  }

  // Drum Kit
  function playKick(time, gain = 0.38, punch = 145) {
    const ctx = state.ctx;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(punch, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.13);
    env.gain.setValueAtTime(gain, time);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.24);
    osc.connect(env);
    routeOut(env, 0, 0.05, 0);
    osc.start(time);
    osc.stop(time + 0.26);
  }

  function playSnare(time, gain = 0.22, crisp = true) {
    const ctx = state.ctx;
    const src = ctx.createBufferSource();
    src.buffer = state.noiseBuffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.value = crisp ? 2200 : 1400;
    hp.Q.value = 0.9;

    const nEnv = ctx.createGain();
    nEnv.gain.setValueAtTime(gain, time);
    nEnv.gain.exponentialRampToValueAtTime(0.0001, time + (crisp ? 0.18 : 0.11));
    src.connect(hp);
    hp.connect(nEnv);
    routeOut(nEnv, 0, crisp ? 0.24 : 0.16, 0);
    src.start(time);
    src.stop(time + 0.2);

    const body = ctx.createOscillator();
    const bEnv = ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(195, time);
    body.frequency.exponentialRampToValueAtTime(98, time + 0.08);
    bEnv.gain.setValueAtTime(gain * 0.6, time);
    bEnv.gain.exponentialRampToValueAtTime(0.0001, time + 0.09);
    body.connect(bEnv);
    routeOut(bEnv, 0, 0.08, 0);
    body.start(time);
    body.stop(time + 0.1);
  }

  function playHat(time, gain = 0.065, open = false, pan = 0.18) {
    const ctx = state.ctx;
    const src = ctx.createBufferSource();
    src.buffer = state.noiseBuffer;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = open ? 6800 : 8200;
    const env = ctx.createGain();
    env.gain.setValueAtTime(gain, time);
    env.gain.exponentialRampToValueAtTime(0.0001, time + (open ? 0.22 : 0.045));
    src.connect(hp);
    hp.connect(env);
    routeOut(env, pan, 0.08, 0);
    src.start(time);
    src.stop(time + (open ? 0.25 : 0.06));
  }

  function playCrash(time, gain = 0.14) {
    const ctx = state.ctx;
    const src = ctx.createBufferSource();
    src.buffer = state.noiseBuffer;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 5400;
    const env = ctx.createGain();
    env.gain.setValueAtTime(gain, time);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 1.35);
    src.connect(hp);
    hp.connect(env);
    routeOut(env, 0.1, 0.4, 0);
    src.start(time);
    src.stop(time + 1.4);
  }

  // ---------------------------------------------------------------------------
  // Step Scheduler (Sample-Accurate Lookahead)
  // ---------------------------------------------------------------------------
  function scheduleStep(step, baseTime) {
    const track = TRACKS[state.scene];
    const stepSec = 60 / track.bpm / track.subdivision;
    const stepsPerBar = 4 * track.subdivision;
    const totalSteps = track.bars * stepsPerBar;
    const pos = step % totalSteps;
    const barIdx = Math.floor(pos / stepsPerBar);
    const beatStep = pos % stepsPerBar;
    const chord = track.chords[barIdx % track.chords.length];

    // Subtle swing on odd eighth/sixteenth steps
    const swingOffset = pos % 2 === 1 && track.swing > 0 ? stepSec * track.swing : 0;
    const t = baseTime + swingOffset;

    // 1. Chord Pads / Rhodes per bar
    if (beatStep === 0) {
      const barDur = stepsPerBar * stepSec;
      if (track.id === 'explore') {
        playPadChord(chord, t, barDur, 0.095, 1300);
        playRhodes(chord.slice(0, 4), t, barDur * 0.92, 0.48, -0.15);
      } else if (track.id === 'battle') {
        playPadChord(chord, t, barDur * 0.95, 0.09, 2400);
        if (barIdx === 0) playCrash(t, state.loopCount % 2 === 0 ? 0.13 : 0.16);
      } else if (track.id === 'market') {
        playRhodes(chord, t, barDur * 0.85, 0.56, -0.18);
        playPadChord(chord.slice(1), t, barDur, 0.055, 1100);
      } else if (track.id === 'center') {
        playPadChord(chord, t, barDur * 1.05, 0.09, 980);
      }
    }

    // Extra jazz comping stab on market offbeat
    if (track.id === 'market' && beatStep === 5) {
      playRhodes(chord.slice(1, 5), t, stepSec * 2.4, 0.34, 0.2);
    }
    // Battle rhythmic power chord stabs
    if (track.id === 'battle' && (beatStep === 6 || beatStep === 12)) {
      playPadChord(chord.slice(0, 3), t, stepSec * 2.2, 0.075, 2900);
    }

    // 2. Arpeggiated Harp / Synth Shimmer
    if (track.arpPattern && chord.length) {
      const arpIdx = track.arpPattern[beatStep % track.arpPattern.length] % chord.length;
      const arpNote = chord[arpIdx] + (track.id === 'center' ? 12 : track.id === 'battle' ? 12 : 0);
      const pan = Math.sin(pos * 0.7) * 0.42;
      if (track.id === 'explore') {
        if (beatStep % 2 === 1 || beatStep === 4) {
          playHarp(arpNote, t, stepSec * 2.6, 0.36, pan, true);
        }
      } else if (track.id === 'battle') {
        playHarp(arpNote, t, stepSec * 1.2, 0.25, pan, true);
      } else if (track.id === 'center') {
        if (beatStep % 1 === 0) {
          playHarp(arpNote, t, stepSec * 4.2, 0.42, pan, false);
        }
      }
    }

    // 3. Bassline
    const bassNote = track.bass[pos % track.bass.length];
    if (bassNote > 0) {
      const bassDur =
        track.id === 'battle'
          ? stepSec * 0.92
          : track.id === 'center'
          ? stepSec * 7.5
          : stepSec * 2.2;
      playBass(bassNote, t, bassDur, track.id === 'battle' ? 'rock' : track.id === 'center' ? 'ambient' : 'warm');
    }

    // 4. Expressive Melody
    const useAlt = track.melodyAlt && state.loopCount % 2 === 1;
    const melEntry = (useAlt ? track.melodyAlt : track.melody)[pos];
    if (melEntry) {
      const [midi, durSteps, vel] = melEntry;
      const voice =
        track.id === 'battle'
          ? 'brass'
          : track.id === 'market'
          ? 'bell'
          : track.id === 'center'
          ? 'celesta'
          : 'flute';
      playLead(midi, t, durSteps * stepSec, vel, voice);
    }

    // 5. Drums & Groove
    if (track.drumMode === 'ballad') {
      if (beatStep === 0) playKick(t, 0.24, 118);
      if (beatStep === 4) playSnare(t, 0.08, false);
      if (beatStep % 2 === 0) playHat(t, 0.025, false, 0.2);
      else playHat(t, 0.015, false, -0.2);
    } else if (track.drumMode === 'rock') {
      if (beatStep === 0 || beatStep === 6 || beatStep === 8 || beatStep === 14) {
        playKick(t, beatStep === 0 || beatStep === 8 ? 0.42 : 0.31, 152);
      }
      if (beatStep === 4 || beatStep === 12) playSnare(t, 0.28, true);
      if (beatStep % 2 === 0) playHat(t, 0.055, beatStep === 14, 0.24);
      else playHat(t, 0.028, false, -0.18);
    } else if (track.drumMode === 'lofi') {
      if (beatStep === 0 || beatStep === 5) playKick(t, 0.32, 128);
      if (beatStep === 2 || beatStep === 6) playSnare(t, 0.13, false);
      playHat(t, beatStep % 2 === 0 ? 0.042 : 0.024, beatStep === 7, 0.22);
    }
    // ambient has no percussion — pure concert-hall serenity

    if (pos === totalSteps - 1) {
      state.loopCount++;
    }
  }

  function schedulerTick() {
    if (!state.playing || !state.ctx) return;
    const track = TRACKS[state.scene];
    const stepSec = 60 / track.bpm / track.subdivision;
    const lookAhead = 0.14;

    if (state.nextNoteTime < state.ctx.currentTime - 0.05) {
      state.nextNoteTime = state.ctx.currentTime + 0.03;
    }

    while (state.nextNoteTime < state.ctx.currentTime + lookAhead) {
      scheduleStep(state.step, state.nextNoteTime);
      state.nextNoteTime += stepSec;
      state.step++;
    }
  }

  function startScheduler() {
    stopScheduler();
    const ctx = ensureAudio();
    if (!ctx) return;
    const track = TRACKS[state.scene];
    state.reverbSend.gain.setTargetAtTime(track.reverbWet, ctx.currentTime, 0.15);
    state.delaySend.gain.setTargetAtTime(track.delayWet, ctx.currentTime, 0.15);
    state.playing = true;
    state.nextNoteTime = ctx.currentTime + 0.04;
    state.schedulerTimer = global.setInterval(schedulerTick, 25);
    applyMasterGain();
    updateUI();
  }

  function stopScheduler() {
    if (state.schedulerTimer) {
      global.clearInterval(state.schedulerTimer);
      state.schedulerTimer = null;
    }
    state.playing = false;
    updateUI();
  }

  // ---------------------------------------------------------------------------
  // UI Sync
  // ---------------------------------------------------------------------------
  function updateUI() {
    const dock = document.querySelector('.bgm-dock');
    const toggleBtn = document.getElementById('bgmToggleBtn');
    const nowTitle = document.getElementById('bgmNowTitle');
    const muteBtn = document.getElementById('bgmMuteBtn');
    const volSlider = document.getElementById('bgmVolumeSlider');
    const track = TRACKS[state.scene];

    if (dock) {
      dock.classList.toggle('is-playing', state.playing && !state.muted);
      dock.classList.toggle('needs-unlock', state.needsUnlock && !state.userPaused);
    }

    if (toggleBtn) {
      if (state.playing && !state.needsUnlock) {
        toggleBtn.innerHTML = '<span class="bgm-eq" aria-hidden="true"><i></i><i></i><i></i></span> 暫停';
      } else if (state.needsUnlock && !state.userPaused) {
        toggleBtn.innerHTML = '▶ 點此播放配樂';
      } else {
        toggleBtn.innerHTML = '▶ 播放配樂';
      }
    }

    if (nowTitle && track) {
      nowTitle.textContent = `${track.shortLabel} · ${track.style}`;
    }

    if (muteBtn) {
      muteBtn.textContent = state.muted || state.volume === 0 ? '🔇' : state.volume < 0.45 ? '🔉' : '🔊';
      muteBtn.setAttribute('aria-label', state.muted ? '取消靜音' : '靜音');
    }

    if (volSlider) {
      volSlider.value = String(Math.round((state.muted ? 0 : state.volume) * 100));
    }

    document.querySelectorAll('.bgm-p').forEach((btn) => {
      btn.classList.toggle('active', btn.id === 'bgm-' + state.scene);
    });
  }

  function toast(msg) {
    if (typeof global.showToast === 'function') {
      global.showToast(msg);
    }
  }

  // ---------------------------------------------------------------------------
  // Autoplay Unlock & Public Controls
  // ---------------------------------------------------------------------------
  function attemptResumeAndPlay(isUserGesture = false) {
    const ctx = ensureAudio();
    if (!ctx) return;

    const finishPlay = () => {
      state.needsUnlock = false;
      detachUnlockListeners();
      if (!state.playing) startScheduler();
      else updateUI();
    };

    if (ctx.state === 'running') {
      finishPlay();
      return;
    }

    ctx
      .resume()
      .then(() => {
        if (ctx.state === 'running') {
          finishPlay();
        } else if (!isUserGesture) {
          state.needsUnlock = true;
          attachUnlockListeners();
          updateUI();
        }
      })
      .catch(() => {
        if (!isUserGesture) {
          state.needsUnlock = true;
          attachUnlockListeners();
          updateUI();
        }
      });

    // Some browsers silently stay suspended even before promise resolves
    if (!isUserGesture) {
      global.setTimeout(() => {
        if (ctx.state !== 'running' && !state.userPaused) {
          state.needsUnlock = true;
          attachUnlockListeners();
          updateUI();
        }
      }, 260);
    }
  }

  function handleFirstGesture() {
    if (state.userPaused) {
      detachUnlockListeners();
      return;
    }
    attemptResumeAndPlay(true);
  }

  function attachUnlockListeners() {
    if (state.unlockAttached) return;
    state.unlockAttached = true;
    ['pointerdown', 'touchstart', 'keydown'].forEach((evt) => {
      document.addEventListener(evt, handleFirstGesture, { passive: true, capture: true });
    });
  }

  function detachUnlockListeners() {
    if (!state.unlockAttached) return;
    state.unlockAttached = false;
    ['pointerdown', 'touchstart', 'keydown'].forEach((evt) => {
      document.removeEventListener(evt, handleFirstGesture, { capture: true });
    });
  }

  function toggleBGM() {
    const ctx = ensureAudio();
    if (!ctx) return;

    if (state.playing && !state.needsUnlock) {
      state.userPaused = true;
      stopScheduler();
      savePrefs();
      toast('🔇 已暫停配樂');
    } else {
      state.userPaused = false;
      state.needsUnlock = false;
      savePrefs();
      attemptResumeAndPlay(true);
      toast('🎶 播放中：' + TRACKS[state.scene].label);
    }
  }

  function switchMusicScene(sc, force = false) {
    if (!TRACKS[sc]) return;
    const changed = state.scene !== sc;
    state.scene = sc;
    savePrefs();

    if (force && (!state.playing || state.needsUnlock)) {
      state.userPaused = false;
      state.step = 0;
      state.loopCount = 0;
      savePrefs();
      attemptResumeAndPlay(true);
      toast('🎶 播放中：' + TRACKS[sc].label);
      return;
    }

    if (changed) {
      state.step = 0;
      state.loopCount = 0;
      if (state.ctx) {
        const track = TRACKS[sc];
        state.reverbSend.gain.setTargetAtTime(track.reverbWet, state.ctx.currentTime, 0.25);
        state.delaySend.gain.setTargetAtTime(track.delayWet, state.ctx.currentTime, 0.25);
        if (state.playing) {
          state.nextNoteTime = state.ctx.currentTime + 0.05;
        }
      }
      if (state.playing && !state.needsUnlock) {
        toast('🎶 切換配樂：' + TRACKS[sc].label);
      }
    }
    updateUI();
  }

  function autoSceneHint(sc) {
    const autoBox = document.getElementById('autoBgmSwitch');
    if (!autoBox?.checked) return;
    if (state.scene === sc) return;
    const now = Date.now();
    if (now - (state.lastSwitchAt || 0) < 400) return;
    if (state.playing && !state.needsUnlock) {
      state.lastSwitchAt = now;
      switchMusicScene(sc, false);
    }
  }

  function setBGMVolume(val) {
    const num = Math.max(0, Math.min(1, Number(val) / 100));
    state.volume = num;
    if (num > 0 && state.muted) state.muted = false;
    applyMasterGain();
    savePrefs();
    updateUI();
  }

  function toggleBGMMute() {
    state.muted = !state.muted;
    applyMasterGain();
    savePrefs();
    updateUI();
    toast(state.muted ? '🔇 配樂已靜音' : '🔊 已恢復配樂音量');
  }

  function init() {
    updateUI();
    if (!state.userPaused) {
      // Try instant autoplay; fall back seamlessly to first gesture unlock if blocked
      attemptResumeAndPlay(false);
    }
  }

  // Expose hooks used by inline HTML attributes
  global.toggleBGM = toggleBGM;
  global.switchMusicScene = switchMusicScene;
  global.autoSceneHint = autoSceneHint;
  global.setBGMVolume = setBGMVolume;
  global.toggleBGMMute = toggleBGMMute;
  global.BGM_STUDIO_TRACKS = TRACKS;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
