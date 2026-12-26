// 寶可夢風格背景音樂合成引擎 — 純 JavaScript Web Audio API (無外部音訊依賴)
(function () {
  'use strict';

  // 音階頻率對照表 (MIDI 轉 Hz)
  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  // 簡譜音名轉 MIDI（例如 'C5', 'F#4', 'Bb4', '-' 為休止符）
  const NOTE_BASE = {
    C: 0, 'C#': 1, Db: 1,
    D: 2, 'D#': 3, Eb: 3,
    E: 4,
    F: 5, 'F#': 6, Gb: 6,
    G: 7, 'G#': 8, Ab: 8,
    A: 9, 'A#': 10, Bb: 10,
    B: 11
  };

  function noteToMidi(token) {
    if (!token || token === '-') return null;
    const match = /^([A-G][#b]?)(-?\d)$/.exec(token.trim());
    if (!match) return null;
    const semitone = NOTE_BASE[match[1]];
    const octave = Number(match[2]);
    return (octave + 1) * 12 + semitone;
  }

  // 四首原創寶可夢風格 BGM 樂譜 (以十六分音符或八分音符為每步單位)
  // stepBeats = 0.5 代表每步為八分音符 (1 小節 4/4 拍 = 8 步，32 步 = 4 小節循環)
  const TRACKS = [
    {
      id: 'pallet',
      title: '真新鎮・晨風微光',
      subtitle: '8-bit 城鎮治癒曲風 · 適合圖鑑閱讀',
      sceneRoutes: ['pokedex'],
      bpm: 104,
      stepBeats: 0.5,
      filterHz: 2600,
      leadWave: 'triangle',
      harmonyWave: 'sine',
      bassWave: 'triangle',
      hasPercussion: false,
      // 32 步八分音符 (4 小節 C Major: C -> G/B -> Am -> F/G)
      lead: [
        'G5', '-', 'E5', 'G5', 'A5', '-', 'G5', '-',
        'F5', 'E5', 'D5', 'E5', 'D5', '-', '-', '-',
        'E5', '-', 'C5', 'E5', 'G5', '-', 'E5', '-',
        'D5', 'F5', 'E5', 'D5', 'C5', '-', '-', '-',
        'C6', '-', 'B5', 'A5', 'G5', '-', 'E5', '-',
        'F5', 'G5', 'A5', 'F5', 'D5', '-', 'G5', '-',
        'E5', 'G5', 'C6', 'B5', 'A5', '-', 'F5', '-',
        'G5', 'E5', 'D5', 'B4', 'C5', '-', '-', '-'
      ],
      harmony: [
        'E4', '-', 'G4', '-', 'C5', '-', 'E4', '-',
        'D4', '-', 'G4', '-', 'B4', '-', 'G4', '-',
        'C4', '-', 'E4', '-', 'A4', '-', 'E4', '-',
        'F4', '-', 'A4', '-', 'G4', '-', 'D4', '-',
        'E5', '-', 'D5', 'C5', 'B4', '-', 'G4', '-',
        'A4', '-', 'C5', '-', 'G4', '-', 'B4', '-',
        'G4', '-', 'E5', '-', 'C5', '-', 'A4', '-',
        'B4', '-', 'G4', '-', 'E4', '-', '-', '-'
      ],
      bass: [
        'C3', '-', 'G3', '-', 'C3', '-', 'G3', '-',
        'G2', '-', 'D3', '-', 'G2', '-', 'D3', '-',
        'A2', '-', 'E3', '-', 'A2', '-', 'E3', '-',
        'F2', '-', 'C3', '-', 'G2', '-', 'D3', '-',
        'C3', '-', 'G3', '-', 'E3', '-', 'B3', '-',
        'F2', '-', 'C3', '-', 'G2', '-', 'D3', '-',
        'A2', '-', 'E3', '-', 'F2', '-', 'C3', '-',
        'G2', '-', 'D3', '-', 'C3', '-', 'G2', '-'
      ]
    },
    {
      id: 'viridian',
      title: '常磐之道・生態踏查',
      subtitle: '16-bit 道路冒險曲風 · 適合 GK 鑑賞',
      sceneRoutes: ['gk'],
      bpm: 124,
      stepBeats: 0.5,
      filterHz: 3200,
      leadWave: 'square',
      harmonyWave: 'triangle',
      bassWave: 'triangle',
      hasPercussion: true,
      // 32 步八分音符 (G Major 輕快道路進行曲)
      lead: [
        'D5', 'G5', 'B5', '-', 'A5', 'G5', 'E5', '-',
        'D5', 'E5', 'G5', 'A5', 'B5', '-', 'A5', '-',
        'D5', 'G5', 'B5', 'D6', 'C6', 'B5', 'A5', '-',
        'G5', 'F#5', 'E5', 'F#5', 'G5', '-', '-', '-',
        'E5', 'G5', 'C6', '-', 'B5', 'A5', 'G5', '-',
        'F#5', 'A5', 'D6', '-', 'C6', 'B5', 'A5', '-',
        'B5', 'A5', 'G5', 'E5', 'D5', 'G5', 'B5', 'A5',
        'G5', '-', 'D5', '-', 'G5', '-', '-', '-'
      ],
      harmony: [
        'B4', '-', 'D5', '-', 'C5', '-', 'C5', '-',
        'B4', '-', 'B4', '-', 'D5', '-', 'F#5', '-',
        'B4', '-', 'D5', '-', 'E5', '-', 'C5', '-',
        'B4', '-', 'A4', '-', 'B4', '-', '-', '-',
        'G4', '-', 'E5', '-', 'D5', '-', 'B4', '-',
        'A4', '-', 'F#5', '-', 'D5', '-', 'C5', '-',
        'D5', '-', 'B4', '-', 'G4', '-', 'C5', '-',
        'B4', '-', 'A4', '-', 'B4', '-', '-', '-'
      ],
      bass: [
        'G2', 'G3', 'D3', 'G3', 'C3', 'G3', 'C3', 'G3',
        'G2', 'G3', 'E3', 'B2', 'D3', 'A3', 'D3', 'A2',
        'G2', 'G3', 'B2', 'G3', 'C3', 'G3', 'A2', 'E3',
        'D3', 'A3', 'D2', 'D3', 'G2', 'D3', 'G2', '-',
        'C3', 'G3', 'C3', 'G3', 'G2', 'D3', 'G2', 'D3',
        'D3', 'A3', 'D3', 'A3', 'A2', 'E3', 'D3', 'A2',
        'G2', 'D3', 'E3', 'B2', 'C3', 'G3', 'D3', 'D2',
        'G2', 'D3', 'G2', 'D3', 'G2', '-', '-', '-'
      ]
    },
    {
      id: 'frontier',
      title: '對戰前沿・錦標賽',
      subtitle: 'GBA 熱血競技曲風 · 適合屬性與對戰分析',
      sceneRoutes: ['battle', 'types', 'compare'],
      bpm: 138,
      stepBeats: 0.5,
      filterHz: 3600,
      leadWave: 'sawtooth',
      harmonyWave: 'square',
      bassWave: 'triangle',
      hasPercussion: true,
      // E Minor 熱血道館／錦標賽節奏
      lead: [
        'E5', '-', 'E5', 'G5', 'F#5', 'E5', 'D5', 'B4',
        'E5', '-', 'G5', 'A5', 'B5', '-', 'A5', '-',
        'C6', '-', 'B5', 'A5', 'G5', 'F#5', 'E5', 'D5',
        'E5', 'F#5', 'G5', 'E5', 'B4', '-', '-', '-',
        'E5', 'G5', 'B5', '-', 'A5', 'G5', 'F#5', '-',
        'D5', 'F#5', 'A5', '-', 'G5', 'F#5', 'E5', '-',
        'C5', 'E5', 'G5', 'B5', 'A5', 'G5', 'F#5', 'D#5',
        'E5', '-', 'B4', '-', 'E5', '-', '-', '-'
      ],
      harmony: [
        'B4', '-', 'B4', '-', 'A4', '-', 'F#4', '-',
        'G4', '-', 'B4', '-', 'D5', '-', 'C5', '-',
        'E5', '-', 'D5', '-', 'B4', '-', 'G4', '-',
        'G4', '-', 'B4', '-', 'F#4', '-', '-', '-',
        'G4', '-', 'E5', '-', 'C5', '-', 'A4', '-',
        'F#4', '-', 'D5', '-', 'B4', '-', 'G4', '-',
        'E4', '-', 'C5', '-', 'D5', '-', 'B4', '-',
        'G4', '-', 'F#4', '-', 'G4', '-', '-', '-'
      ],
      bass: [
        'E2', 'E3', 'E2', 'E3', 'D2', 'D3', 'D2', 'D3',
        'C2', 'C3', 'C2', 'C3', 'B2', 'B3', 'B2', 'B3',
        'A2', 'A3', 'G2', 'G3', 'F#2', 'F#3', 'E2', 'E3',
        'C2', 'C3', 'D2', 'D3', 'B1', 'B2', 'B1', 'B2',
        'E2', 'E3', 'E2', 'E3', 'A2', 'A3', 'A2', 'A3',
        'D2', 'D3', 'D2', 'D3', 'G2', 'G3', 'E2', 'E3',
        'C2', 'C3', 'C2', 'C3', 'B1', 'B2', 'B1', 'B2',
        'E2', 'E3', 'B2', 'E3', 'E2', '-', '-', '-'
      ]
    },
    {
      id: 'gallery',
      title: '星夜中心・收藏夜曲',
      subtitle: '夜間鋼琴琉璃音色 · 適合市價與收藏整理',
      sceneRoutes: ['market', 'events', 'favorites'],
      bpm: 84,
      stepBeats: 0.5,
      filterHz: 2100,
      leadWave: 'sine',
      harmonyWave: 'sine',
      bassWave: 'triangle',
      hasPercussion: false,
      // F Major 溫柔夜間鋼琴／寶可夢中心氛圍
      lead: [
        'A5', '-', 'F5', '-', 'C5', '-', 'F5', 'G5',
        'A5', '-', 'G5', 'F5', 'E5', '-', '-', '-',
        'G5', '-', 'E5', '-', 'C5', '-', 'E5', 'F5',
        'G5', '-', 'F5', 'E5', 'F5', '-', '-', '-',
        'Bb5', '-', 'A5', 'G5', 'F5', '-', 'D5', '-',
        'C5', 'F5', 'A5', 'G5', 'E5', '-', '-', '-',
        'D5', 'F5', 'Bb5', 'A5', 'G5', '-', 'E5', '-',
        'F5', '-', 'C5', '-', 'F5', '-', '-', '-'
      ],
      harmony: [
        'C5', '-', 'A4', '-', 'F4', '-', 'A4', '-',
        'C5', '-', 'B4', '-', 'G4', '-', 'C5', '-',
        'Bb4', '-', 'G4', '-', 'E4', '-', 'G4', '-',
        'Bb4', '-', 'A4', '-', 'A4', '-', '-', '-',
        'D5', '-', 'C5', '-', 'A4', '-', 'F4', '-',
        'F4', '-', 'C5', '-', 'G4', '-', 'C5', '-',
        'F4', '-', 'D5', '-', 'Bb4', '-', 'G4', '-',
        'A4', '-', 'F4', '-', 'A4', '-', '-', '-'
      ],
      bass: [
        'F2', '-', 'C3', '-', 'A3', '-', 'C3', '-',
        'F2', '-', 'C3', '-', 'G3', '-', 'C3', '-',
        'C2', '-', 'G2', '-', 'E3', '-', 'G2', '-',
        'C2', '-', 'G2', '-', 'F2', '-', 'C3', '-',
        'Bb2', '-', 'F3', '-', 'D3', '-', 'A3', '-',
        'F2', '-', 'C3', '-', 'C2', '-', 'G2', '-',
        'Bb2', '-', 'F3', '-', 'C3', '-', 'G3', '-',
        'F2', '-', 'C3', '-', 'F2', '-', '-', '-'
      ]
    },
    {
      id: 'hisui',
      title: '洗翠原野・祝慶調查出征',
      subtitle: '和風原野冒險笛音 · 洗翠傳說模式專用',
      sceneRoutes: ['legends'],
      bpm: 116,
      stepBeats: 0.5,
      filterHz: 2950,
      leadWave: 'triangle',
      harmonyWave: 'sine',
      bassWave: 'triangle',
      hasPercussion: true,
      // D Dorian / 五聲和風原野冒險旋律
      lead: [
        'D5', '-', 'F5', 'G5', 'A5', '-', 'C6', '-',
        'A5', 'G5', 'F5', 'D5', 'E5', '-', '-', '-',
        'D5', 'F5', 'A5', '-', 'G5', 'F5', 'E5', 'D5',
        'C5', 'D5', 'F5', 'E5', 'D5', '-', '-', '-',
        'A5', '-', 'D6', 'C6', 'A5', '-', 'G5', '-',
        'F5', 'G5', 'A5', 'F5', 'E5', '-', 'C5', '-',
        'D5', 'F5', 'A5', 'C6', 'A5', 'G5', 'F5', 'E5',
        'D5', '-', 'A4', '-', 'D5', '-', '-', '-'
      ],
      harmony: [
        'A4', '-', 'D5', '-', 'F5', '-', 'A4', '-',
        'F4', '-', 'C5', '-', 'A4', '-', '-', '-',
        'A4', '-', 'D5', '-', 'C5', '-', 'A4', '-',
        'G4', '-', 'A4', '-', 'F4', '-', '-', '-',
        'D5', '-', 'F5', '-', 'E5', '-', 'C5', '-',
        'D5', '-', 'F5', '-', 'A4', '-', 'G4', '-',
        'A4', '-', 'D5', '-', 'C5', '-', 'A4', '-',
        'F4', '-', 'E4', '-', 'F4', '-', '-', '-'
      ],
      bass: [
        'D2', 'D3', 'A2', 'D3', 'D2', 'D3', 'A2', 'D3',
        'C2', 'C3', 'G2', 'C3', 'A2', 'E3', 'A2', 'E3',
        'D2', 'D3', 'A2', 'D3', 'C2', 'C3', 'G2', 'C3',
        'Bb1', 'Bb2', 'C2', 'C3', 'D2', 'A2', 'D2', '-',
        'D2', 'D3', 'A2', 'D3', 'C2', 'C3', 'G2', 'C3',
        'Bb1', 'Bb2', 'F2', 'Bb2', 'A2', 'E3', 'A2', 'E3',
        'G2', 'D3', 'A2', 'E3', 'C2', 'G2', 'A2', 'E3',
        'D2', 'A2', 'D2', 'A2', 'D2', '-', '-', '-'
      ]
    }
  ];

  const STORAGE_KEY = 'pokedex_bgm_prefs';

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function savePrefs(prefs) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
  }

  const saved = loadPrefs();

  const playerState = {
    trackIdx: Math.max(0, TRACKS.findIndex((t) => t.id === (saved.trackId || 'pallet'))),
    isPlaying: false,
    userPaused: saved.userPaused === true,
    isMuted: Boolean(saved.isMuted),
    volume: typeof saved.volume === 'number' ? Math.min(1, Math.max(0, saved.volume)) : 0.42,
    autoScene: typeof saved.autoScene === 'boolean' ? saved.autoScene : true,
    step: 0,
    nextNoteTime: 0,
    timerId: null
  };

  let ctx = null;
  let masterGain = null;
  let filterNode = null;
  let noiseBuffer = null;

  function persistState() {
    savePrefs({
      trackId: TRACKS[playerState.trackIdx].id,
      userPaused: playerState.userPaused,
      isMuted: playerState.isMuted,
      volume: playerState.volume,
      autoScene: playerState.autoScene
    });
  }

  function ensureAudioContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.ratio.value = 3;

      filterNode = ctx.createBiquadFilter();
      filterNode.type = 'lowpass';
      filterNode.frequency.value = TRACKS[playerState.trackIdx].filterHz;
      filterNode.Q.value = 0.7;

      masterGain = ctx.createGain();
      masterGain.gain.value = playerState.isMuted ? 0 : playerState.volume * 0.48;

      // 輕微空間回音讓 8-bit 音色更溫潤不刺耳
      const delay = ctx.createDelay(0.5);
      delay.delayTime.value = 0.24;
      const delayFeedback = ctx.createGain();
      delayFeedback.gain.value = 0.16;
      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1600;
      const wetGain = ctx.createGain();
      wetGain.gain.value = 0.22;

      filterNode.connect(masterGain);
      filterNode.connect(delay);
      delay.connect(delayFilter);
      delayFilter.connect(delayFeedback);
      delayFeedback.connect(delay);
      delayFilter.connect(wetGain);
      wetGain.connect(masterGain);

      masterGain.connect(compressor);
      compressor.connect(ctx.destination);

      // 建立短噪聲緩衝區供輕打擊樂器使用
      const bufSize = Math.floor(ctx.sampleRate * 0.12);
      noiseBuffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function updateMasterGain() {
    if (!ctx || !masterGain) return;
    const target = playerState.isMuted ? 0 : playerState.volume * 0.48;
    masterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.04);
  }

  function scheduleTone(midi, wave, startTime, duration, peakGain) {
    if (midi === null || !ctx || !filterNode) return;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(midiToFreq(midi), startTime);

    const attack = wave === 'sine' ? 0.025 : 0.012;
    const release = Math.min(0.08, duration * 0.35);
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + attack);
    env.gain.setValueAtTime(peakGain * 0.82, Math.max(startTime + attack, startTime + duration - release));
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    env.connect(filterNode);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  function schedulePercussion(stepIndex, startTime) {
    if (!ctx || !filterNode || !noiseBuffer) return;
    const beatPos = stepIndex % 8;
    // Kick on beat 1 & 3 (steps 0, 4)
    if (beatPos === 0 || beatPos === 4) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115, startTime);
      osc.frequency.exponentialRampToValueAtTime(42, startTime + 0.09);
      g.gain.setValueAtTime(0.24, startTime);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.11);
      osc.connect(g);
      g.connect(filterNode);
      osc.start(startTime);
      osc.stop(startTime + 0.12);
    }
    // Soft hi-hat on off-beats
    if (beatPos % 2 === 1) {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 5000;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.045, startTime);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.04);
      src.connect(hp);
      hp.connect(g);
      g.connect(filterNode);
      src.start(startTime);
      src.stop(startTime + 0.05);
    }
  }

  function getNoteHoldSteps(arr, startIdx) {
    let span = 1;
    for (let i = startIdx + 1; i < arr.length; i++) {
      if (arr[i] === '-') span += 1;
      else break;
    }
    return Math.min(span, 3);
  }

  function stepScheduler() {
    if (!playerState.isPlaying || !ctx) return;
    const track = TRACKS[playerState.trackIdx];
    const stepDur = (60 / track.bpm) * track.stepBeats;
    const len = track.lead.length;

    while (playerState.nextNoteTime < ctx.currentTime + 0.16) {
      const s = playerState.step % len;
      const t = playerState.nextNoteTime;

      const leadNote = noteToMidi(track.lead[s]);
      if (leadNote !== null) {
        const span = getNoteHoldSteps(track.lead, s);
        const leadGain = track.leadWave === 'sawtooth' ? 0.15 : track.leadWave === 'square' ? 0.16 : 0.24;
        scheduleTone(leadNote, track.leadWave, t, stepDur * span * 0.92, leadGain);
      }

      const harmNote = noteToMidi(track.harmony[s]);
      if (harmNote !== null) {
        const span = getNoteHoldSteps(track.harmony, s);
        const harmGain = track.harmonyWave === 'square' ? 0.08 : 0.14;
        scheduleTone(harmNote, track.harmonyWave, t, stepDur * span * 0.9, harmGain);
      }

      const bassNote = noteToMidi(track.bass[s]);
      if (bassNote !== null) {
        const span = getNoteHoldSteps(track.bass, s);
        scheduleTone(bassNote, track.bassWave, t, stepDur * span * 0.88, 0.22);
      }

      if (track.hasPercussion) {
        schedulePercussion(s, t);
      }

      playerState.nextNoteTime += stepDur;
      playerState.step = (playerState.step + 1) % len;
    }
  }

  function startPlayback(fromUser = true) {
    if (fromUser) {
      playerState.userPaused = false;
      persistState();
    }
    const audioCtx = ensureAudioContext();
    if (!audioCtx) return;
    if (filterNode) {
      filterNode.frequency.setTargetAtTime(TRACKS[playerState.trackIdx].filterHz, audioCtx.currentTime, 0.05);
    }
    updateMasterGain();

    if (playerState.isPlaying) {
      renderBgmUi();
      return;
    }
    playerState.isPlaying = true;
    playerState.nextNoteTime = audioCtx.currentTime + 0.05;
    playerState.timerId = window.setInterval(stepScheduler, 40);
    renderBgmUi();
  }

  function pausePlayback(fromUser = true) {
    if (fromUser) {
      playerState.userPaused = true;
      persistState();
    }
    playerState.isPlaying = false;
    if (playerState.timerId !== null) {
      clearInterval(playerState.timerId);
      playerState.timerId = null;
    }
    renderBgmUi();
  }

  function selectTrack(idx, autoPlay) {
    const normalized = ((idx % TRACKS.length) + TRACKS.length) % TRACKS.length;
    if (normalized === playerState.trackIdx && !autoPlay) return;
    playerState.trackIdx = normalized;
    playerState.step = 0;
    if (ctx && filterNode) {
      filterNode.frequency.setTargetAtTime(TRACKS[normalized].filterHz, ctx.currentTime, 0.08);
      playerState.nextNoteTime = ctx.currentTime + 0.06;
    }
    persistState();
    if (autoPlay && !playerState.isPlaying) {
      startPlayback(true);
    } else {
      renderBgmUi();
    }
  }

  function syncRouteScene(routeName) {
    if (!playerState.autoScene) return;
    const matchIdx = TRACKS.findIndex((t) => t.sceneRoutes.includes(routeName));
    if (matchIdx >= 0 && matchIdx !== playerState.trackIdx) {
      selectTrack(matchIdx, false);
    }
  }

  function playSfx(type) {
    if (playerState.isMuted) return;
    const audioCtx = ensureAudioContext();
    if (!audioCtx || !masterGain) return;
    const now = audioCtx.currentTime;

    function quickBeep(freqStart, freqEnd, dur, wave, gainAmt, offset) {
      const t0 = now + (offset || 0);
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = wave || 'triangle';
      osc.frequency.setValueAtTime(freqStart, t0);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
      }
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(gainAmt || 0.25, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    }

    if (type === 'throw') {
      quickBeep(420, 880, 0.12, 'sine', 0.22, 0);
    } else if (type === 'dash') {
      quickBeep(260, 140, 0.11, 'triangle', 0.22, 0);
    } else if (type === 'berry') {
      quickBeep(523, 784, 0.1, 'sine', 0.2, 0);
      quickBeep(784, 1046, 0.12, 'sine', 0.18, 0.08);
    } else if (type === 'wobble') {
      quickBeep(290, 350, 0.09, 'triangle', 0.24, 0);
    } else if (type === 'catch') {
      quickBeep(523.25, 523.25, 0.11, 'triangle', 0.28, 0);
      quickBeep(659.25, 659.25, 0.11, 'triangle', 0.28, 0.11);
      quickBeep(783.99, 783.99, 0.12, 'triangle', 0.28, 0.22);
      quickBeep(1046.5, 1046.5, 0.28, 'triangle', 0.32, 0.34);
    } else if (type === 'escape') {
      quickBeep(440, 190, 0.18, 'sawtooth', 0.18, 0);
    } else if (type === 'hit') {
      quickBeep(180, 75, 0.16, 'sawtooth', 0.26, 0);
    } else if (type === 'agile') {
      quickBeep(660, 990, 0.09, 'triangle', 0.24, 0);
      quickBeep(990, 1320, 0.12, 'sine', 0.22, 0.08);
    } else if (type === 'strong') {
      quickBeep(196, 146, 0.14, 'sawtooth', 0.24, 0);
      quickBeep(392, 294, 0.18, 'triangle', 0.26, 0.06);
    }
  }

  // UI 綁定與渲染
  const dom = {
    dock: document.getElementById('bgm-dock'),
    panel: document.getElementById('bgm-panel'),
    playBtn: document.getElementById('bgm-play-btn'),
    nextBtn: document.getElementById('bgm-next-btn'),
    expandBtn: document.getElementById('bgm-expand-btn'),
    nowTitle: document.getElementById('bgm-now-title'),
    nowSub: document.getElementById('bgm-now-sub'),
    trackList: document.getElementById('bgm-track-list'),
    volumeInput: document.getElementById('bgm-volume-input'),
    volumeText: document.getElementById('bgm-volume-text'),
    muteBtn: document.getElementById('bgm-mute-btn'),
    autoSceneBtn: document.getElementById('bgm-auto-scene-btn')
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderBgmUi() {
    if (!dom.dock) return;
    const track = TRACKS[playerState.trackIdx];

    dom.dock.classList.toggle('is-playing', playerState.isPlaying);
    dom.playBtn.setAttribute('aria-pressed', String(playerState.isPlaying));
    dom.playBtn.setAttribute('aria-label', playerState.isPlaying ? '暫停背景音樂' : '播放背景音樂');
    dom.playBtn.innerHTML = playerState.isPlaying
      ? '<span class="bgm-eq" aria-hidden="true"><i></i><i></i><i></i></span><span>暫停</span>'
      : '<span>▶ 播放 BGM</span>';

    dom.nowTitle.textContent = track.title;
    if (dom.nowSub) {
      dom.nowSub.textContent = `${track.subtitle} · ${track.bpm} BPM`;
    }

    if (dom.volumeInput) {
      const pct = Math.round(playerState.volume * 100);
      dom.volumeInput.value = String(pct);
      if (dom.volumeText) dom.volumeText.textContent = playerState.isMuted ? '靜音' : `${pct}%`;
    }

    if (dom.muteBtn) {
      dom.muteBtn.textContent = playerState.isMuted ? '取消靜音' : '靜音';
      dom.muteBtn.setAttribute('aria-pressed', String(playerState.isMuted));
    }

    if (dom.autoSceneBtn) {
      dom.autoSceneBtn.textContent = playerState.autoScene ? '依頁面自動切換：開' : '依頁面自動切換：關';
      dom.autoSceneBtn.classList.toggle('is-active', playerState.autoScene);
      dom.autoSceneBtn.setAttribute('aria-pressed', String(playerState.autoScene));
    }

    if (dom.trackList) {
      dom.trackList.innerHTML = TRACKS.map((t, idx) => {
        const active = idx === playerState.trackIdx;
        return `
          <button type="button" class="bgm-track-item ${active ? 'is-active' : ''}" data-bgm-track="${idx}">
            <div class="bgm-track-main">
              <span class="bgm-track-name">${active && playerState.isPlaying ? '♫ ' : ''}${escapeHtml(t.title)}</span>
              <span class="bgm-track-sub">${escapeHtml(t.subtitle)}</span>
            </div>
            <span class="bgm-track-bpm">${t.bpm} BPM</span>
          </button>
        `;
      }).join('');
    }
  }

  function bindBgmEvents() {
    if (!dom.dock) return;

    dom.playBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (playerState.isPlaying) pausePlayback(true);
      else startPlayback(true);
    });

    dom.nextBtn.addEventListener('click', () => {
      selectTrack(playerState.trackIdx + 1, true);
    });

    dom.expandBtn.addEventListener('click', () => {
      const isHidden = dom.panel.classList.toggle('hidden');
      dom.expandBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    dom.nowTitle.addEventListener('click', () => {
      const isHidden = dom.panel.classList.toggle('hidden');
      dom.expandBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    dom.trackList.addEventListener('click', (e) => {
      const item = e.target.closest('[data-bgm-track]');
      if (!item) return;
      const idx = Number(item.dataset.bgmTrack);
      selectTrack(idx, true);
    });

    dom.volumeInput.addEventListener('input', (e) => {
      playerState.volume = Number(e.target.value) / 100;
      if (playerState.volume > 0 && playerState.isMuted) {
        playerState.isMuted = false;
      }
      updateMasterGain();
      persistState();
      renderBgmUi();
    });

    dom.muteBtn.addEventListener('click', () => {
      playerState.isMuted = !playerState.isMuted;
      updateMasterGain();
      persistState();
      renderBgmUi();
    });

    dom.autoSceneBtn.addEventListener('click', () => {
      playerState.autoScene = !playerState.autoScene;
      persistState();
      renderBgmUi();
      if (playerState.autoScene) {
        const hashHead = (window.location.hash || '#/pokedex').replace(/^#\/?/, '').split('/')[0] || 'pokedex';
        syncRouteScene(hashHead);
      }
    });

    // 點擊頁面外部時收合展開的曲目清單
    document.addEventListener('click', (e) => {
      if (!dom.panel.classList.contains('hidden') && !dom.dock.contains(e.target)) {
        dom.panel.classList.add('hidden');
        dom.expandBtn.setAttribute('aria-expanded', 'false');
      }
    });

    window.addEventListener('hashchange', () => {
      const hashHead = (window.location.hash || '#/pokedex').replace(/^#\/?/, '').split('/')[0] || 'pokedex';
      syncRouteScene(hashHead);
    });
  }

  function setupAutoPlay() {
    if (playerState.userPaused) return;
    const hashHead = (window.location.hash || '#/pokedex').replace(/^#\/?/, '').split('/')[0] || 'pokedex';
    syncRouteScene(hashHead);

    // 嘗試立即自動播放（若瀏覽器尚未允許音訊，於首次滑鼠／觸控／鍵盤互動時自動解鎖）
    const audioCtx = ensureAudioContext();
    if (audioCtx && audioCtx.state === 'running') {
      startPlayback(false);
      return;
    }

    const unlockHandler = (e) => {
      if (e.target && e.target.closest && e.target.closest('#bgm-play-btn')) {
        cleanupUnlock();
        return;
      }
      if (!playerState.userPaused && !playerState.isPlaying) {
        startPlayback(false);
      }
      cleanupUnlock();
    };

    function cleanupUnlock() {
      document.removeEventListener('pointerdown', unlockHandler, true);
      document.removeEventListener('keydown', unlockHandler, true);
      document.removeEventListener('touchstart', unlockHandler, true);
    }

    document.addEventListener('pointerdown', unlockHandler, true);
    document.addEventListener('keydown', unlockHandler, true);
    document.addEventListener('touchstart', unlockHandler, true);
  }

  window.PokemonBgm = {
    syncRouteScene,
    startPlayback,
    pausePlayback,
    playSfx
  };

  renderBgmUi();
  bindBgmEvents();
  setupAutoPlay();
})();
