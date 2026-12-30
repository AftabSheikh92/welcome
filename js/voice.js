/**
 * ============================================================================
 * FEMALE AI VOICE ENGINE & SOUND-WAVE VISUALIZER
 * ============================================================================
 * - Uses browser SpeechSynthesis API with intelligent female voice selection.
 * - Optional support for a custom pre-generated audio asset (assets/audio/intro.mp3)
 *   with Web Audio API AnalyserNode frequency visualization.
 * - Never auto-plays without user interaction.
 * - Automatically stops speech when the visitor leaves the page.
 */
(function initVoiceExperience() {
  const cfg = window.PORTFOLIO_CONFIG || {};
  const SCRIPT =
    cfg.VOICE_SCRIPT ||
    "Hey there! Welcome to Aftab's GitHub! I'm excited to have you here. Aftab is an Artificial Intelligence and Machine Learning enthusiast, passionate about software development, building intelligent applications, and exploring innovative technologies. Feel free to explore his projects, check out his repositories, and see what he's building. Thanks for visiting, and have an amazing day!";

  // DOM Elements
  const listenHeroBtn = document.getElementById("listen-intro-btn");
  const playBtn = document.getElementById("voice-play-btn");
  const pauseBtn = document.getElementById("voice-pause-btn");
  const resumeBtn = document.getElementById("voice-resume-btn");
  const replayBtn = document.getElementById("voice-replay-btn");
  const stopBtn = document.getElementById("voice-stop-btn");
  const muteBtn = document.getElementById("voice-mute-btn");
  const iconVolOn = document.getElementById("icon-volume-on");
  const iconVolOff = document.getElementById("icon-volume-off");

  const statusPill = document.getElementById("voice-status-pill");
  const statusBadge = document.getElementById("voice-status-badge");
  const statusText = document.getElementById("voice-status-text");
  const engineLabel = document.getElementById("voice-engine-label");
  const progressFill = document.getElementById("voice-progress-fill");
  const canvas = document.getElementById("voice-visualizer");

  if (!playBtn || !canvas) return;

  const ctx = canvas.getContext("2d");
  const supportsSpeech = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  // State
  let mode = cfg.USE_CUSTOM_AUDIO ? "audio" : "speech";
  let playbackState = "idle"; // idle | playing | paused | completed | unsupported
  let isMuted = false;
  let selectedVoice = null;

  // Sentence-chunked SpeechSynthesis state (prevents Chrome 15s stall & sounds natural)
  const sentences = SCRIPT.match(/[^.!?]+[.!?]+/g) || [SCRIPT];
  let sentenceIndex = 0;
  let speechSessionId = 0;
  let activeUtterance = null;
  let speechPulse = 0;

  // Optional HTML5 Audio + Web Audio API state
  let audioEl = null;
  let audioCtx = null;
  let analyser = null;
  let freqData = null;

  // --------------------------------------------------------------------------
  // 1. FEMALE VOICE SELECTION
  // --------------------------------------------------------------------------
  const FEMALE_PRIORITY = [
    "microsoft aria online",
    "microsoft jenny online",
    "microsoft ana online",
    "ava (enhanced)",
    "ava",
    "samantha (enhanced)",
    "samantha",
    "allison",
    "google uk english female",
    "google us english",
    "victoria",
    "karen",
    "moira",
    "tessa",
    "serena",
    "kate",
    "nicky",
    "microsoft zira",
    "zira",
    "female",
  ];

  const MALE_BLOCKLIST = [
    "alex",
    "daniel",
    "david",
    "mark",
    "fred",
    "aaron",
    "arthur",
    "rishi",
    "thomas",
    "oliver",
    "google uk english male",
    "male",
  ];

  function scoreVoice(voice) {
    const name = (voice.name || "").toLowerCase();
    const lang = (voice.lang || "").toLowerCase();

    if (!lang.startsWith("en")) return -100;
    if (MALE_BLOCKLIST.some((m) => name.includes(m))) return -50;

    let score = 0;
    if (lang === "en-us" || lang === "en-gb") score += 20;
    if (voice.localService === false) score += 10; // Often higher-quality neural/cloud voices

    for (let i = 0; i < FEMALE_PRIORITY.length; i++) {
      if (name.includes(FEMALE_PRIORITY[i])) {
        score += 100 - i * 3;
        break;
      }
    }
    return score;
  }

  function pickFemaleVoice() {
    if (!supportsSpeech) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return null;

    let best = null;
    let bestScore = -Infinity;
    for (const v of voices) {
      const s = scoreVoice(v);
      if (s > bestScore) {
        bestScore = s;
        best = v;
      }
    }
    selectedVoice = best || voices.find((v) => v.lang && v.lang.startsWith("en")) || voices[0];
    if (selectedVoice && engineLabel && mode === "speech") {
      engineLabel.textContent = `Female AI Voice • ${selectedVoice.name.replace(/Microsoft |Google /g, "")}`;
    }
    return selectedVoice;
  }

  if (supportsSpeech) {
    pickFemaleVoice();
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", pickFemaleVoice);
    } else {
      window.speechSynthesis.onvoiceschanged = pickFemaleVoice;
    }
  }

  // --------------------------------------------------------------------------
  // 2. UI STATE SYNCHRONIZATION
  // --------------------------------------------------------------------------
  function updateUI(state, customMsg) {
    playbackState = state;
    const pillState = isMuted && state === "playing" ? "muted" : state;
    statusPill.setAttribute("data-state", pillState);

    if (listenHeroBtn) {
      listenHeroBtn.classList.toggle("is-speaking", state === "playing");
    }

    switch (state) {
      case "playing":
        statusBadge.textContent = isMuted ? "Muted" : "Speaking";
        statusText.innerHTML =
          customMsg || "<strong>Aftab is introducing himself...</strong>";
        playBtn.disabled = true;
        pauseBtn.disabled = false;
        pauseBtn.hidden = false;
        resumeBtn.hidden = true;
        stopBtn.disabled = false;
        break;

      case "paused":
        statusBadge.textContent = "Paused";
        statusText.textContent = "Introduction paused. Click Resume to continue.";
        playBtn.disabled = true;
        pauseBtn.hidden = true;
        resumeBtn.hidden = false;
        resumeBtn.disabled = false;
        stopBtn.disabled = false;
        break;

      case "completed":
        statusBadge.textContent = "Finished";
        statusText.textContent =
          "Introduction complete! Feel free to replay or explore Aftab's repositories.";
        playBtn.disabled = false;
        pauseBtn.disabled = true;
        pauseBtn.hidden = false;
        resumeBtn.hidden = true;
        stopBtn.disabled = true;
        progressFill.style.width = "100%";
        break;

      case "unsupported":
        statusBadge.textContent = "Unavailable";
        statusText.textContent =
          "Voice synthesis is not supported in this browser. You can read the introduction script below.";
        playBtn.disabled = true;
        pauseBtn.disabled = true;
        stopBtn.disabled = true;
        break;

      default: // idle
        statusBadge.textContent = "Ready";
        statusText.innerHTML =
          'Click <strong>"🎙️ Listen to My Introduction"</strong> or Play below to start.';
        playBtn.disabled = false;
        pauseBtn.disabled = true;
        pauseBtn.hidden = false;
        resumeBtn.hidden = true;
        stopBtn.disabled = true;
        progressFill.style.width = "0%";
        break;
    }

    // Mute icon state
    muteBtn.setAttribute("aria-pressed", String(isMuted));
    muteBtn.setAttribute("aria-label", isMuted ? "Unmute voice" : "Mute voice");
    if (iconVolOn && iconVolOff) {
      iconVolOn.hidden = isMuted;
      iconVolOff.hidden = !isMuted;
    }
  }

  // --------------------------------------------------------------------------
  // 3. OPTIONAL CUSTOM AUDIO ENGINE (WITH FALLBACK TO SPEECH SYNTHESIS)
  // --------------------------------------------------------------------------
  function setupCustomAudio() {
    if (!cfg.USE_CUSTOM_AUDIO || !cfg.CUSTOM_AUDIO_PATH) return false;
    audioEl = new Audio(cfg.CUSTOM_AUDIO_PATH);
    audioEl.preload = "none";

    audioEl.addEventListener("timeupdate", () => {
      if (audioEl.duration) {
        progressFill.style.width = `${(audioEl.currentTime / audioEl.duration) * 100}%`;
      }
    });

    audioEl.addEventListener("ended", () => {
      updateUI("completed");
    });

    audioEl.addEventListener("error", () => {
      // Gracefully fall back to Web Speech API if custom file isn't present
      mode = "speech";
      audioEl = null;
      if (supportsSpeech) {
        pickFemaleVoice();
        playSpeechFrom(0);
      } else {
        updateUI("unsupported");
      }
    });

    if (engineLabel) {
      engineLabel.textContent = "Studio Female Voice Audio";
    }
    return true;
  }

  function ensureAudioAnalyser() {
    if (!audioEl || audioCtx) return;
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return;
    audioCtx = new AudioContextCtor();
    const src = audioCtx.createMediaElementSource(audioEl);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    freqData = new Uint8Array(analyser.frequencyBinCount);
    src.connect(analyser);
    analyser.connect(audioCtx.destination);
  }

  // --------------------------------------------------------------------------
  // 4. WEB SPEECH API ENGINE (SENTENCE-CHUNKED)
  // --------------------------------------------------------------------------
  function speakNextSentence(sessionId) {
    if (sessionId !== speechSessionId) return;
    if (sentenceIndex >= sentences.length) {
      activeUtterance = null;
      updateUI("completed");
      return;
    }

    const text = sentences[sentenceIndex].trim();
    const utterance = new SpeechSynthesisUtterance(text);
    activeUtterance = utterance;

    const voice = selectedVoice || pickFemaleVoice();
    if (voice) utterance.voice = voice;
    utterance.lang = (voice && voice.lang) || "en-US";
    utterance.rate = 0.98;
    utterance.pitch = 1.07;
    utterance.volume = isMuted ? 0 : 1;

    utterance.onstart = () => {
      if (sessionId !== speechSessionId) return;
      speechPulse = 1;
      progressFill.style.width = `${(sentenceIndex / sentences.length) * 100}%`;
    };

    utterance.onboundary = () => {
      speechPulse = 1;
    };

    utterance.onend = () => {
      if (sessionId !== speechSessionId) return;
      sentenceIndex += 1;
      progressFill.style.width = `${(sentenceIndex / sentences.length) * 100}%`;
      speakNextSentence(sessionId);
    };

    utterance.onerror = (event) => {
      if (sessionId !== speechSessionId) return;
      if (event.error === "interrupted" || event.error === "canceled") return;
      sentenceIndex += 1;
      speakNextSentence(sessionId);
    };

    window.speechSynthesis.speak(utterance);
  }

  function playSpeechFrom(index) {
    if (!supportsSpeech) {
      updateUI("unsupported");
      return;
    }
    speechSessionId += 1;
    const currentSession = speechSessionId;
    window.speechSynthesis.cancel();
    sentenceIndex = index;
    updateUI("playing");
    speakNextSentence(currentSession);
  }

  // --------------------------------------------------------------------------
  // 5. PUBLIC PLAYBACK CONTROLS
  // --------------------------------------------------------------------------
  function startOrReplay() {
    if (mode === "audio") {
      if (!audioEl && !setupCustomAudio()) {
        mode = "speech";
        playSpeechFrom(0);
        return;
      }
      ensureAudioAnalyser();
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      audioEl.muted = isMuted;
      audioEl.currentTime = 0;
      audioEl
        .play()
        .then(() => updateUI("playing"))
        .catch(() => {
          mode = "speech";
          playSpeechFrom(0);
        });
    } else {
      playSpeechFrom(0);
    }
  }

  function pausePlayback() {
    if (playbackState !== "playing") return;
    if (mode === "audio" && audioEl) {
      audioEl.pause();
      updateUI("paused");
    } else if (supportsSpeech) {
      window.speechSynthesis.pause();
      updateUI("paused");
    }
  }

  function resumePlayback() {
    if (playbackState !== "paused") return;
    if (mode === "audio" && audioEl) {
      audioEl.play().then(() => updateUI("playing"));
    } else if (supportsSpeech) {
      window.speechSynthesis.resume();
      updateUI("playing");
    }
  }

  function stopPlayback() {
    speechSessionId += 1;
    activeUtterance = null;
    sentenceIndex = 0;
    if (mode === "audio" && audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
    }
    if (supportsSpeech) {
      window.speechSynthesis.cancel();
    }
    updateUI("idle");
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (mode === "audio" && audioEl) {
      audioEl.muted = isMuted;
    } else if (supportsSpeech && playbackState === "playing") {
      // SpeechSynthesisUtterance.volume is immutable mid-utterance; restart current sentence seamlessly
      playSpeechFrom(sentenceIndex);
      return;
    }
    updateUI(playbackState);
  }

  // Event Listeners
  if (listenHeroBtn) {
    listenHeroBtn.addEventListener("click", () => {
      if (playbackState === "paused") {
        resumePlayback();
      } else {
        startOrReplay();
      }
    });
  }

  playBtn.addEventListener("click", startOrReplay);
  pauseBtn.addEventListener("click", pausePlayback);
  resumeBtn.addEventListener("click", resumePlayback);
  replayBtn.addEventListener("click", startOrReplay);
  stopBtn.addEventListener("click", stopPlayback);
  muteBtn.addEventListener("click", toggleMute);

  // Stop speech automatically when visitor leaves the page
  window.addEventListener("pagehide", stopPlayback);
  window.addEventListener("beforeunload", stopPlayback);

  // --------------------------------------------------------------------------
  // 6. REAL-TIME ANIMATED SOUND-WAVE VISUALIZER
  // --------------------------------------------------------------------------
  let phase = 0;

  function renderVisualizer() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(rect.width, 280);
    const h = Math.max(rect.height, 90);

    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const barCount = 42;
    const gap = 4;
    const barWidth = Math.max(2, (w - gap * (barCount - 1)) / barCount);
    const centerY = h / 2;

    const isSpeaking = playbackState === "playing" && !isMuted;
    speechPulse *= 0.94;

    if (analyser && freqData && isSpeaking && mode === "audio") {
      analyser.getByteFrequencyData(freqData);
    }

    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, "#22d3ee");
    grad.addColorStop(0.5, "#3b82f6");
    grad.addColorStop(1, "#8b5cf6");
    ctx.fillStyle = grad;

    for (let i = 0; i < barCount; i++) {
      let amplitude = 4;

      if (isSpeaking) {
        if (analyser && freqData && mode === "audio") {
          const bin = Math.floor((i / barCount) * (freqData.length * 0.75));
          amplitude = Math.max(6, (freqData[bin] / 255) * (h * 0.82));
        } else {
          // Organic multi-harmonic speech wave envelope
          const norm = i / barCount;
          const envelope = Math.sin(norm * Math.PI);
          const wave1 = Math.sin(phase * 3.2 + i * 0.45);
          const wave2 = Math.cos(phase * 5.1 - i * 0.28);
          const boost = 0.55 + speechPulse * 0.45;
          amplitude = Math.max(6, Math.abs(wave1 * 0.6 + wave2 * 0.4) * (h * 0.74) * envelope * boost);
        }
      } else if (playbackState === "idle" || playbackState === "completed") {
        // Gentle idle breathing wave
        amplitude = 4 + Math.sin(phase * 1.4 + i * 0.32) * 3.5;
      } else {
        amplitude = 3;
      }

      const x = i * (barWidth + gap);
      const y = centerY - amplitude / 2;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") {
        ctx.roundRect(x, y, barWidth, amplitude, 3);
      } else {
        ctx.rect(x, y, barWidth, amplitude);
      }
      ctx.fill();
    }

    phase += isSpeaking ? 0.085 : 0.03;
    window.requestAnimationFrame(renderVisualizer);
  }

  // Initialize
  if (!supportsSpeech && !cfg.USE_CUSTOM_AUDIO) {
    updateUI("unsupported");
  } else {
    updateUI("idle");
  }
  window.requestAnimationFrame(renderVisualizer);
})();
