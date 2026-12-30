/* ============================================================================
 * Kelvyn Leandro / @RPM_LIVRE — Estúdio de Narração Fluido (v2)
 * Teleprompter contínuo com rolagem automática + Telemetria Vocal + WAV 44.1 kHz
 * ============================================================================ */

const CUSTOM_SCRIPT_KEY = 'rpm_livre_fluid_script_v2';
const DB_NAME = 'rpm_livre_estudio_db';
const DB_STORE = 'takes';

const DEFAULT_ENDURANCE_CHAPTERS = [
  {
    id: 'cap01',
    num: '01',
    title: 'Abertura · 24 Horas no Limite',
    cue: 'Hipercarros na chuva de madrugada em Le Mans · Tom envolvente',
    paragraphs: [
      'Correr 24 horas seguidas — de dia, de madrugada e debaixo de chuva — dividindo a pista com carros bem mais lentos.',
      'Durante décadas, o automobilismo de resistência foi um dos terrenos mais perigosos do esporte a motor. Veja agora como cada susto histórico transformou esses carros em verdadeiras fortalezas sobre rodas.',
    ],
  },
  {
    id: 'cap02',
    num: '02',
    title: '1955 · O Marco Zero e a Reforma das Pistas',
    cue: 'Boxes antigos sem muro → Barreira TecPro moderna · Tom sério e firme',
    paragraphs: [
      'Tudo mudou em 11 de junho de 1955, na maior tragédia das 24 Horas de Le Mans. Naquele dia, um acidente gravíssimo junto aos boxes vitimou o piloto francês e mais de 80 espectadores.',
      'A partir dali, os boxes foram recuados e reconstruídos, a reta ficou mais larga, nasceu o limite de 14 horas por piloto e começou a era dos muros e barreiras modernas.',
    ],
  },
  {
    id: 'cap03',
    num: '03',
    title: '1969 · O Protesto de Jacky Ickx',
    cue: 'Largada correndo → Jacky Ickx caminhando → Cinto de 6 pontos',
    paragraphs: [
      'Na tradicional largada correndo de Le Mans, os pilotos atravessavam a pista a pé e já aceleravam sem nem afivelar o cinto.',
      'Em 1969, o piloto belga Jacky Ickx [Jéqui Íx] caminhou tranquilamente em protesto, colocou o cinto com calma, largou em último e ainda venceu a corrida.',
      'Naquela mesma primeira volta, um competidor morreu por estar sem o cinto preso — e no ano seguinte, a largada correndo foi proibida para sempre.',
    ],
  },
  {
    id: 'cap04',
    num: '04',
    title: '1988–1990 · 405 km/h na Mulsanne e as Chicanes',
    cue: 'Velocímetro subindo até 405 km/h → 2 chicanes (também entra no Short!)',
    paragraphs: [
      'Nos anos 80, a famosa reta de Mulsanne [Mulsâne] tinha quase 6 quilômetros seguidos sem nenhuma curva.',
      'Em 88, um protótipo com motor Peugeot [Pejô] cravou o recorde oficial de 405 quilômetros por hora, fechando as tomadas de ar com fita.',
      'Como passar dos 400 virou risco extremo, em 90 a pista ganhou duas chicanes obrigatórias que seguem lá até hoje.',
    ],
  },
  {
    id: 'cap05',
    num: '05',
    title: '1999–2012 · Os Carros que Voavam e a Engenharia Anti-Voo',
    cue: 'Mercedes CLR no ar → Túnel de vento (também entra no Short!)',
    paragraphs: [
      'Em 1999, o ar preso embaixo do assoalho fez os protótipos da Mercedes decolarem três vezes em Le Mans. Um deles voou ao vivo por cima das árvores a quase 300 quilômetros por hora — mas o piloto sobreviveu graças à célula de fibra de carbono.',
      'A resposta da engenharia está em todo protótipo atual: a barbatana dorsal e as aberturas nos para-lamas, que drenam a pressão das caixas de roda e impedem o carro de levantar voo.',
    ],
  },
  {
    id: 'cap06',
    num: '06',
    title: '2011–2017 · Cabine Fechada e Slow Zones',
    cue: 'Fotos reais Audi R18 TDI, cockpit de carbono e Safety Car em Le Mans',
    paragraphs: [
      'Em 2011, um protótipo fechado da Audi se desintegrou contra a barreira de pneus em Le Mans, mas o piloto saiu andando ileso de dentro da cabine de carbono.',
      'Pouco depois, o teto fechado virou regra obrigatória em todas as classes de protótipos, encerrando de vez a era dos carros abertos.',
      'Junto com isso, nasceram as zonas lentas de 80 por hora, que reduzem a velocidade só no trecho do acidente para proteger os fiscais na pista.',
    ],
  },
  {
    id: 'cap07',
    num: '07',
    title: 'Era Hipercarros · Tecnologia de F1 em Interlagos',
    cue: 'Foto real Ferrari 499P → Hipercarros acelerando em Interlagos',
    paragraphs: [
      'Hoje, os hipercarros usam célula de carbono e Kevlar [Quévlar] nível Fórmula 1, escotilha de resgate no teto, cabos de aço nas rodas e luzes que indicam se o sistema elétrico está seguro.',
      'Uma engenharia de ponta que hoje a gente acompanha acelerando de perto até aqui no Brasil, em Interlagos.',
    ],
  },
  {
    id: 'cap08',
    num: '08',
    title: 'Debate & Tela Final (kelvynleandro.com.br)',
    cue: 'Cards 1, 2 e 3 → Portal kelvynleandro.com.br e @RPM_LIVRE',
    paragraphs: [
      'E para você, qual mudança mais salvou vidas: número 1, a cabine fechada; número 2, a aerodinâmica anti-voo; ou número 3, as chicanes e zonas lentas? Comenta aí!',
      'E para acompanhar eventos em São Paulo, corridas de resistência e miniaturas, acessa kelvynleandro.com.br e se inscreve aqui no RPM Livre!',
    ],
  },
  {
    id: 'short_extra',
    num: 'SH',
    isShort: true,
    title: 'Extra do Short 9:16 (só 2 frases — dê 2s de pausa antes)',
    cue: 'Eu reutilizo os Capítulos 04 e 05 automaticamente no Short!',
    paragraphs: [
      'Você sabe por que os carros de Le Mans literalmente levantavam voo — e por que isso nunca mais aconteceu?',
      'O vídeo completo da evolução da segurança nas corridas de resistência já está no canal RPM Livre — e confere eventos e miniaturas em kelvynleandro.com.br!',
    ],
  },
];

// ==================== STATE ====================
let chapters = loadSavedChapters();
let fontSizePx = 28;
let scrollSpeed = 36; // px per second
let scrollPaused = false;
let isPreviewScrolling = false;
let previewScrollRaf = null;
let lastScrollTs = 0;

let mediaStream = null;
let audioCtx = null;
let analyser = null;
let sourceNode = null;
let processorNode = null;
let rafId = null;

let isTestingMic = false;
let isRecording = false;
let isRoomTone = false;
let roomToneTimer = null;
let recSampleRate = 48000;
let pcmChunks = [];
let totalSamples = 0;
let chapterTimestamps = [];
let latestTake = null;

const $ = (id) => document.getElementById(id);
const els = {
  ambientGlow: $('ambientGlow'),
  micSelect: $('micSelect'),
  btnDetectMic: $('btnDetectMic'),
  btnTestMic: $('btnTestMic'),
  btnStartRec: $('btnStartRec'),
  btnStopRec: $('btnStopRec'),
  btnFocusMode: $('btnFocusMode'),

  prompterShell: $('prompterShell'),
  prompterViewport: $('prompterViewport'),
  prompterFlow: $('prompterFlow'),
  autoScrollToggle: $('autoScrollToggle'),
  scrollSpeedRange: $('scrollSpeedRange'),
  scrollSpeedVal: $('scrollSpeedVal'),
  btnPreviewScroll: $('btnPreviewScroll'),
  btnPauseScroll: $('btnPauseScroll'),
  btnFontDown: $('btnFontDown'),
  btnFontUp: $('btnFontUp'),
  fontSizeVal: $('fontSizeVal'),
  btnScrollTop: $('btnScrollTop'),
  scrollPctLabel: $('scrollPctLabel'),

  statusBanner: $('statusBanner'),
  bannerText: $('bannerText'),
  bannerTimer: $('bannerTimer'),

  liveStatePill: $('liveStatePill'),
  clockReadout: $('clockReadout'),
  shiftLights: $('shiftLights'),
  vuDbLive: $('vuDbLive'),
  scopeCanvas: $('scopeCanvas'),
  envDiagLabel: $('envDiagLabel'),
  sampleRateTag: $('sampleRateTag'),
  rawAudioToggle: $('rawAudioToggle'),
  roomToneToggle: $('roomToneToggle'),
  chapterList: $('chapterList'),

  reviewCard: $('reviewCard'),
  reviewMeta: $('reviewMeta'),
  waveCanvas: $('waveCanvas'),
  reviewPlayer: $('reviewPlayer'),
  btnDownloadWav: $('btnDownloadWav'),
  btnDiscardTake: $('btnDiscardTake'),

  scriptProjectName: $('scriptProjectName'),
  rawScriptArea: $('rawScriptArea'),
  btnResetEndurance: $('btnResetEndurance'),
  btnApplyScript: $('btnApplyScript'),

  takesList: $('takesList'),
  takesCountBadge: $('takesCountBadge'),
  toast: $('toast'),
};

let ledEls = [];

// ==================== INIT ====================
function init() {
  buildShiftLights();
  drawIdleScope();
  renderTeleprompter();
  syncEditorFromChapters();
  setupTabs();
  setupEvents();
  refreshTakesList();
  trySilentDeviceList();
  updateActiveParagraphHighlight();
}

function buildShiftLights() {
  els.shiftLights.innerHTML = '';
  ledEls = [];
  for (let i = 0; i < 16; i++) {
    const d = document.createElement('div');
    d.className = 'led-seg';
    els.shiftLights.appendChild(d);
    ledEls.push(d);
  }
}

function drawIdleScope() {
  const ctx = els.scopeCanvas.getContext('2d');
  const w = els.scopeCanvas.width;
  const h = els.scopeCanvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, h / 2);
  ctx.lineTo(w, h / 2);
  ctx.stroke();
}

function showToast(msg, duration = 3200) {
  els.toast.textContent = msg;
  els.toast.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { els.toast.hidden = true; }, duration);
}

// ==================== CONTINUOUS TELEPROMPTER RENDERING ====================
function formatPronunciation(text) {
  // Turn [Pronúncia] hints into subtle unobtrusive tags inline
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\[([^\]]+)\]/g, '<span class="pron">$1</span>');
}

function renderTeleprompter() {
  els.prompterFlow.innerHTML = '';
  els.chapterList.innerHTML = '';
  els.prompterViewport.style.setProperty('--prompter-font-size', `${fontSizePx}px`);

  chapters.forEach((chap, cIdx) => {
    const sec = document.createElement('article');
    sec.className = 'chapter-block' + (chap.isShort ? ' is-short-part' : '');
    sec.dataset.chapterId = chap.id;

    const head = document.createElement('div');
    head.className = 'chapter-label-row';
    head.innerHTML = `
      <span class="chapter-pill">${chap.isShort ? 'EXTRA SHORT 9:16' : `CAP. ${chap.num}`} · ${chap.title}</span>
      ${chap.cue ? `<span class="chapter-cue">${chap.cue}</span>` : ''}
    `;
    sec.appendChild(head);

    chap.paragraphs.forEach((txt, pIdx) => {
      const p = document.createElement('p');
      p.className = 'script-para';
      p.dataset.chapterIdx = String(cIdx);
      p.dataset.paraIdx = String(pIdx);
      p.innerHTML = formatPronunciation(txt);
      // Clicking any paragraph smoothly positions it at the eye-level guide
      p.addEventListener('click', () => {
        const vp = els.prompterViewport;
        const targetTop = p.offsetTop - vp.clientHeight * 0.25;
        vp.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      });
      sec.appendChild(p);
    });

    els.prompterFlow.appendChild(sec);

    // Chapter sidebar quick jump button
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chapter-jump-btn' + (chap.isShort ? ' is-short' : '');
    btn.dataset.chapterId = chap.id;
    btn.innerHTML = `<span>${chap.title}</span><span class="chap-num">${chap.num}</span>`;
    btn.addEventListener('click', () => {
      const target = els.prompterFlow.querySelector(`[data-chapter-id="${chap.id}"]`);
      if (target) {
        els.prompterViewport.scrollTo({ top: Math.max(0, target.offsetTop - 24), behavior: 'smooth' });
      }
    });
    els.chapterList.appendChild(btn);
  });

  updateActiveParagraphHighlight();
}

function updateActiveParagraphHighlight() {
  const vp = els.prompterViewport;
  const guideY = vp.scrollTop + vp.clientHeight * 0.28;
  const paras = els.prompterFlow.querySelectorAll('.script-para');
  let activeChapIdx = 0;

  paras.forEach((p) => {
    const top = p.offsetTop;
    const bot = top + p.offsetHeight;
    if (bot < guideY - 12) {
      p.classList.add('is-past');
      p.classList.remove('in-focus');
    } else if (top <= guideY + 60 && bot >= guideY - 12) {
      p.classList.add('in-focus');
      p.classList.remove('is-past');
      activeChapIdx = Number(p.dataset.chapterIdx || 0);
    } else {
      p.classList.remove('in-focus', 'is-past');
    }
  });

  const chapButtons = els.chapterList.querySelectorAll('.chapter-jump-btn');
  chapButtons.forEach((b, i) => b.classList.toggle('active', i === activeChapIdx));

  const maxScroll = Math.max(1, vp.scrollHeight - vp.clientHeight);
  const pct = Math.min(100, Math.max(0, Math.round((vp.scrollTop / maxScroll) * 100)));
  els.scrollPctLabel.textContent = `${pct}%`;

  // Record passive chapter entry timestamps while recording for helpful alignment hints
  if (isRecording && !isRoomTone) {
    const chap = chapters[activeChapIdx];
    if (chap && (!chapterTimestamps.length || chapterTimestamps[chapterTimestamps.length - 1].id !== chap.id)) {
      chapterTimestamps.push({
        id: chap.id,
        title: chap.title,
        approxSec: Number((totalSamples / Math.max(1, recSampleRate)).toFixed(2)),
      });
    }
  }
}

// ==================== HARDWARE MICROPHONE ====================
async function trySilentDeviceList() {
  if (!navigator.mediaDevices?.enumerateDevices) return;
  try {
    const devs = await navigator.mediaDevices.enumerateDevices();
    const inputs = devs.filter((d) => d.kind === 'audioinput' && d.label);
    if (inputs.length) populateMicSelect(inputs);
  } catch (_) {}
}

function populateMicSelect(inputs) {
  const prev = els.micSelect.value;
  els.micSelect.innerHTML = '';
  inputs.forEach((d, i) => {
    const opt = document.createElement('option');
    opt.value = d.deviceId;
    opt.textContent = d.label || `Microfone ${i + 1}`;
    els.micSelect.appendChild(opt);
  });
  if (prev && [...els.micSelect.options].some((o) => o.value === prev)) {
    els.micSelect.value = prev;
  } else {
    const usbOpt = [...els.micSelect.options].find((o) => /usb|hyperx|fifine|redragon|headset|blue|yeti|shure|rode|razer|logitech|condenser|gamer/i.test(o.textContent));
    if (usbOpt) els.micSelect.value = usbOpt.value;
  }
}

async function detectMicrophones(openStream = false) {
  if (!navigator.mediaDevices?.getUserMedia) {
    showToast('Navegador sem suporte a microfone ou página fora de HTTPS.', 5000);
    return false;
  }
  try {
    const raw = els.rawAudioToggle.checked;
    const selectedId = els.micSelect.value;
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        deviceId: selectedId ? { exact: selectedId } : undefined,
        channelCount: 1,
        sampleRate: 48000,
        echoCancellation: !raw,
        noiseSuppression: !raw,
        autoGainControl: !raw,
      },
    });
    const devs = await navigator.mediaDevices.enumerateDevices();
    const inputs = devs.filter((d) => d.kind === 'audioinput');
    populateMicSelect(inputs);
    if (openStream) {
      closeAudioGraph();
      mediaStream = stream;
      return true;
    }
    stream.getTracks().forEach((t) => t.stop());
    showToast(`${inputs.length} microfone(s) detectado(s)!`);
    return true;
  } catch (err) {
    console.error(err);
    showToast('Permissão do microfone bloqueada. Clique no cadeado ao lado da URL e permita o microfone.', 6000);
    return false;
  }
}

// ==================== AUDIO TELEMETRY + WAV CAPTURE LOOP ====================
function closeAudioGraph() {
  cancelAnimationFrame(rafId);
  rafId = null;
  if (processorNode) { try { processorNode.disconnect(); } catch (_) {} processorNode = null; }
  if (sourceNode) { try { sourceNode.disconnect(); } catch (_) {} sourceNode = null; }
  if (audioCtx) { try { audioCtx.close(); } catch (_) {} audioCtx = null; }
  if (mediaStream) { mediaStream.getTracks().forEach((t) => t.stop()); mediaStream = null; }
  analyser = null;
  ledEls.forEach((el) => { el.className = 'led-seg'; });
  els.vuDbLive.textContent = '-- dB';
  els.envDiagLabel.textContent = 'Ambiente: microfone em standby';
  drawIdleScope();
}

async function toggleMicTest() {
  if (isRecording) return;
  if (isTestingMic) {
    isTestingMic = false;
    closeAudioGraph();
    els.btnTestMic.textContent = 'Testar';
    els.liveStatePill.className = 'live-pill';
    els.liveStatePill.textContent = 'STANDBY';
    return;
  }
  const ok = await detectMicrophones(true);
  if (!ok) return;
  isTestingMic = true;
  els.btnTestMic.textContent = 'Parar Teste';
  els.liveStatePill.className = 'live-pill test';
  els.liveStatePill.textContent = 'TESTE MIC';
  startAudioLoop(false);
}

function startAudioLoop(capturePcm) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  audioCtx = new Ctx();
  recSampleRate = audioCtx.sampleRate;
  els.sampleRateTag.textContent = `${(recSampleRate / 1000).toFixed(1)} kHz → 44.1 WAV`;
  sourceNode = audioCtx.createMediaStreamSource(mediaStream);
  analyser = audioCtx.createAnalyser();
  analyser.fftSize = 1024;
  sourceNode.connect(analyser);

  if (capturePcm) {
    processorNode = audioCtx.createScriptProcessor(4096, 1, 1);
    const silent = audioCtx.createGain();
    silent.gain.value = 0;
    sourceNode.connect(processorNode);
    processorNode.connect(silent);
    silent.connect(audioCtx.destination);
    processorNode.onaudioprocess = (ev) => {
      if (!isRecording) return;
      const ch = ev.inputBuffer.getChannelData(0);
      const copy = new Float32Array(ch.length);
      copy.set(ch);
      pcmChunks.push(copy);
      totalSamples += copy.length;
    };
  }

  const timeBuf = new Float32Array(analyser.fftSize);
  const scopeCtx = els.scopeCanvas.getContext('2d');
  lastScrollTs = performance.now();

  const frame = (now) => {
    if (!analyser) return;
    const dtSec = Math.min(0.1, (now - lastScrollTs) / 1000);
    lastScrollTs = now;

    analyser.getFloatTimeDomainData(timeBuf);
    let sumSq = 0;
    let peak = 0;
    for (let i = 0; i < timeBuf.length; i++) {
      const v = Math.abs(timeBuf[i]);
      sumSq += v * v;
      if (v > peak) peak = v;
    }
    const rms = Math.sqrt(sumSq / timeBuf.length);
    const db = 20 * Math.log10(rms + 1e-6);
    const norm = Math.max(0, Math.min(1, (db + 52) / 48));

    // Update Hypercar Shift-Light LEDs (16 segments)
    const lit = Math.round(norm * 16);
    for (let i = 0; i < 16; i++) {
      if (i < lit) {
        if (i < 7) ledEls[i].className = 'led-seg on-green';
        else if (i < 11) ledEls[i].className = 'led-seg on-amber';
        else if (i < 14) ledEls[i].className = 'led-seg on-orange';
        else ledEls[i].className = 'led-seg on-red';
      } else {
        ledEls[i].className = 'led-seg';
      }
    }

    els.vuDbLive.textContent = db < -54 ? '-∞ dB' : `${db.toFixed(0)} dB`;
    if (peak > 0.96) {
      els.envDiagLabel.textContent = 'CLIPPING! Afaste 3cm do microfone';
      els.envDiagLabel.style.color = '#ff5e57';
    } else if (db > -24 && db <= -6) {
      els.envDiagLabel.textContent = 'Captação vocal na zona ideal ✓';
      els.envDiagLabel.style.color = '#6df0a4';
    } else if (db <= -38) {
      els.envDiagLabel.textContent = 'Fundo limpo e silencioso ✓';
      els.envDiagLabel.style.color = '#98a0ad';
    } else {
      els.envDiagLabel.textContent = 'Sinal ativo · ótimo nível';
      els.envDiagLabel.style.color = '#ffb870';
    }

    // Draw live glowing orange oscilloscope waveform
    const sw = els.scopeCanvas.width;
    const sh = els.scopeCanvas.height;
    scopeCtx.fillStyle = '#0c0d11';
    scopeCtx.fillRect(0, 0, sw, sh);
    scopeCtx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    scopeCtx.lineWidth = 1;
    scopeCtx.beginPath();
    scopeCtx.moveTo(0, sh / 2);
    scopeCtx.lineTo(sw, sh / 2);
    scopeCtx.stroke();

    const grad = scopeCtx.createLinearGradient(0, 0, sw, 0);
    grad.addColorStop(0, '#FF9E42');
    grad.addColorStop(0.5, '#FF6219');
    grad.addColorStop(1, '#FF9E42');
    scopeCtx.strokeStyle = peak > 0.96 ? '#ff3b30' : grad;
    scopeCtx.lineWidth = 2.2;
    scopeCtx.beginPath();
    const step = timeBuf.length / sw;
    for (let x = 0; x < sw; x++) {
      const sample = timeBuf[Math.floor(x * step)] || 0;
      const y = sh / 2 + Math.max(-1, Math.min(1, sample * 2.4)) * (sh * 0.44);
      if (x === 0) scopeCtx.moveTo(x, y);
      else scopeCtx.lineTo(x, y);
    }
    scopeCtx.stroke();

    // Update recording clock + smooth auto-scroll teleprompter
    if (isRecording) {
      const elapsedSec = totalSamples / Math.max(1, recSampleRate);
      const clockHtml = formatClockHtml(elapsedSec);
      els.clockReadout.innerHTML = clockHtml;
      els.bannerTimer.textContent = formatClock(elapsedSec);

      if (!isRoomTone && els.autoScrollToggle.checked && !scrollPaused) {
        const vp = els.prompterViewport;
        const maxScroll = vp.scrollHeight - vp.clientHeight;
        if (vp.scrollTop < maxScroll) {
          vp.scrollTop += scrollSpeed * dtSec;
          updateActiveParagraphHighlight();
        }
      }
    }

    rafId = requestAnimationFrame(frame);
  };
  rafId = requestAnimationFrame(frame);
}

// ==================== FLUID RECORDING LIFECYCLE ====================
async function startRecording() {
  if (isRecording) return;
  if (isTestingMic) {
    isTestingMic = false;
    els.btnTestMic.textContent = 'Testar';
  }
  const ok = await detectMicrophones(true);
  if (!ok) return;

  pcmChunks = [];
  totalSamples = 0;
  chapterTimestamps = [];
  scrollPaused = false;
  els.reviewCard.hidden = true;
  els.prompterViewport.scrollTop = 0;
  updateActiveParagraphHighlight();

  isRecording = true;
  els.btnStartRec.hidden = true;
  els.btnStopRec.hidden = false;
  els.btnPreviewScroll.hidden = true;
  els.btnPauseScroll.hidden = false;
  els.btnPauseScroll.innerHTML = 'Pausar Rolagem <kbd>Espaço</kbd>';
  els.prompterShell.classList.add('is-recording');

  startAudioLoop(true);

  if (els.roomToneToggle.checked) {
    beginRoomToneCountdown(5);
  } else {
    enterOnAirState();
  }
}

function beginRoomToneCountdown(seconds) {
  isRoomTone = true;
  let rem = seconds;
  els.liveStatePill.className = 'live-pill room';
  els.liveStatePill.textContent = `SILÊNCIO ${rem}s`;
  els.statusBanner.hidden = false;
  els.statusBanner.classList.remove('on-air');
  els.bannerText.textContent = `Silêncio anti-ruído (${rem}s) — fique quietinho e já vá lendo a primeira frase com os olhos...`;

  roomToneTimer = setInterval(() => {
    rem -= 1;
    if (rem <= 0) {
      clearInterval(roomToneTimer);
      roomToneTimer = null;
      isRoomTone = false;
      enterOnAirState();
    } else {
      els.liveStatePill.textContent = `SILÊNCIO ${rem}s`;
      els.bannerText.textContent = `Silêncio anti-ruído (${rem}s) — fique quietinho e já vá lendo a primeira frase com os olhos...`;
    }
  }, 1000);
}

function enterOnAirState() {
  els.liveStatePill.className = 'live-pill rec';
  els.liveStatePill.textContent = '● GRAVANDO';
  els.statusBanner.hidden = false;
  els.statusBanner.classList.add('on-air');
  els.bannerText.textContent = 'NO AR — Pode falar de forma natural e fluida! (Use a roda do mouse ou Espaço só se quiser pausar a rolagem)';
}

async function stopRecording() {
  if (!isRecording) return;
  if (roomToneTimer) { clearInterval(roomToneTimer); roomToneTimer = null; }
  isRecording = false;
  isRoomTone = false;
  closeAudioGraph();

  els.btnStartRec.hidden = false;
  els.btnStopRec.hidden = true;
  els.btnPreviewScroll.hidden = false;
  els.btnPauseScroll.hidden = true;
  els.statusBanner.hidden = true;
  els.prompterShell.classList.remove('is-recording');
  els.liveStatePill.className = 'live-pill';
  els.liveStatePill.textContent = 'PROCESSANDO';

  if (totalSamples < recSampleRate * 0.5) {
    els.liveStatePill.textContent = 'STANDBY';
    els.clockReadout.innerHTML = '00:00<span class="clock-ms">.0</span>';
    showToast('Gravação muito curta, descartada.');
    return;
  }

  const merged = mergeFloat32(pcmChunks, totalSamples);
  const targetSr = 44100;
  const resampled = resampleLinear(merged, recSampleRate, targetSr);
  const durationSec = resampled.length / targetSr;

  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const baseName = (els.scriptProjectName.value.trim() || 'RPM_LIVRE_Endurance_Voz_Kelvyn').replace(/[^a-zA-Z0-9_-]/g, '_');
  const wavName = `${baseName}_${stamp}.wav`;

  const metadata = {
    project: baseName,
    mode: 'continuous_fluid',
    createdAt: new Date().toISOString(),
    sampleRate: targetSr,
    channels: 1,
    bitDepth: 16,
    durationSec: Number(durationSec.toFixed(3)),
    roomToneSec: els.roomToneToggle.checked ? 5.0 : 0.0,
    micLabel: els.micSelect.selectedOptions[0]?.textContent || 'Desconhecido',
    rawAudioMode: els.rawAudioToggle.checked,
    chapterHints: chapterTimestamps,
  };

  const wavBlob = encodeMonoWav16(resampled, targetSr, metadata);
  if (latestTake?.wavUrl) URL.revokeObjectURL(latestTake.wavUrl);
  latestTake = {
    id: `take_${Date.now()}`,
    name: wavName,
    wavBlob,
    wavUrl: URL.createObjectURL(wavBlob),
    durationSec,
    sizeBytes: wavBlob.size,
    createdAt: new Date().toISOString(),
  };

  await saveTakeToDb(latestTake);
  refreshTakesList();

  els.liveStatePill.className = 'live-pill test';
  els.liveStatePill.textContent = 'PRONTO ✓';
  els.reviewMeta.textContent = `${wavName} · ${formatClock(durationSec)} · ${(wavBlob.size / 1e6).toFixed(2)} MB (WAV 16-bit 44.1 kHz sem compressão)`;
  els.reviewPlayer.src = latestTake.wavUrl;
  els.reviewCard.hidden = false;
  drawWaveform(els.waveCanvas, resampled);
  document.body.classList.remove('focus-mode');
  els.btnFocusMode.textContent = 'Tela Cheia';
  els.reviewCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  showToast('Áudio pronto! Clique em "1. Baixar Áudio (.WAV)" e envie no Drive ou chat.');
}

// ==================== WAV ENCODER (PCM 16-BIT + RIFF METADATA) ====================
function mergeFloat32(chunks, totalLen) {
  const out = new Float32Array(totalLen);
  let off = 0;
  for (const c of chunks) { out.set(c, off); off += c.length; }
  return out;
}

function resampleLinear(input, srcSr, dstSr) {
  if (srcSr === dstSr) return input;
  const ratio = srcSr / dstSr;
  const newLen = Math.round(input.length / ratio);
  const out = new Float32Array(newLen);
  for (let i = 0; i < newLen; i++) {
    const pos = i * ratio;
    const i0 = Math.floor(pos);
    const i1 = Math.min(input.length - 1, i0 + 1);
    const f = pos - i0;
    out[i] = input[i0] * (1 - f) + input[i1] * f;
  }
  return out;
}

function encodeMonoWav16(samples, sampleRate, metaObj = null) {
  const pcmBytes = samples.length * 2;
  let metaBytes = null;
  let paddedMetaLen = 0;
  if (metaObj) {
    metaBytes = new TextEncoder().encode(JSON.stringify(metaObj));
    paddedMetaLen = metaBytes.length + (metaBytes.length % 2);
  }
  const extraLen = metaBytes ? 8 + paddedMetaLen : 0;
  const buf = new ArrayBuffer(44 + pcmBytes + extraLen);
  const view = new DataView(buf);
  const u8 = new Uint8Array(buf);
  const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + pcmBytes + extraLen, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, pcmBytes, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++, offset += 2) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  if (metaBytes) {
    writeStr(offset, 'RPMM');
    view.setUint32(offset + 4, paddedMetaLen, true);
    u8.set(metaBytes, offset + 8);
    if (paddedMetaLen > metaBytes.length) u8[offset + 8 + metaBytes.length] = 0x20;
  }
  return new Blob([buf], { type: 'audio/wav' });
}

function drawWaveform(canvas, samples) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = '#0c0d11';
  ctx.fillRect(0, 0, w, h);
  const step = Math.max(1, Math.floor(samples.length / w));
  const mid = h / 2;
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, '#FF9E42');
  grad.addColorStop(1, '#FF4D00');
  ctx.fillStyle = grad;
  for (let x = 0; x < w; x++) {
    let min = 1, max = -1;
    const base = x * step;
    for (let j = 0; j < step && base + j < samples.length; j++) {
      const v = samples[base + j];
      if (v < min) min = v;
      if (v > max) max = v;
    }
    const barH = Math.max(2, (max - min) * mid * 0.92);
    ctx.fillRect(x, mid - barH / 2, 1.5, barH);
  }
}

function downloadTake(take) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(take.wavBlob);
  a.download = take.name;
  a.click();
  showToast('Áudio WAV baixado! Agora arraste no chat ou na pasta do Drive.');
}

// ==================== INDEXEDDB TAKES ====================
function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(DB_STORE)) req.result.createObjectStore(DB_STORE, { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveTakeToDb(take) {
  try {
    const db = await openDb();
    db.transaction(DB_STORE, 'readwrite').objectStore(DB_STORE).put({
      id: take.id, name: take.name, wavBlob: take.wavBlob,
      durationSec: take.durationSec, sizeBytes: take.sizeBytes, createdAt: take.createdAt,
    });
  } catch (_) {}
}

async function listTakesFromDb() {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const req = db.transaction(DB_STORE, 'readonly').objectStore(DB_STORE).getAll();
      req.onsuccess = () => resolve((req.result || []).sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')));
      req.onerror = () => reject(req.error);
    });
  } catch (_) { return []; }
}

async function refreshTakesList() {
  const takes = await listTakesFromDb();
  els.takesCountBadge.textContent = String(takes.length);
  els.takesCountBadge.hidden = takes.length === 0;
  if (!takes.length) {
    els.takesList.innerHTML = '<div class="empty-state">Nenhuma gravação salva ainda. Volte na aba <strong>Estúdio</strong> e clique em <strong>Iniciar Gravação</strong>.</div>';
    return;
  }
  els.takesList.innerHTML = '';
  takes.forEach((t) => {
    const row = document.createElement('div');
    row.className = 'take-row';
    const url = URL.createObjectURL(t.wavBlob);
    row.innerHTML = `
      <div class="take-info">
        <strong>${t.name}</strong>
        <span>${formatClock(t.durationSec)} · ${(t.sizeBytes / 1e6).toFixed(2)} MB · WAV 44.1 kHz</span>
      </div>
      <div class="take-controls">
        <audio controls src="${url}" style="height:36px;max-width:250px;"></audio>
        <button class="btn-primary btn-sm" data-act="dl" type="button">Baixar WAV</button>
        <button class="btn-ghost btn-sm" data-act="del" type="button">Excluir</button>
      </div>
    `;
    row.querySelector('[data-act="dl"]').onclick = () => downloadTake(t);
    row.querySelector('[data-act="del"]').onclick = async () => {
      const db = await openDb();
      db.transaction(DB_STORE, 'readwrite').objectStore(DB_STORE).delete(t.id);
      refreshTakesList();
      showToast('Gravação excluída.');
    };
    els.takesList.appendChild(row);
  });
}

// ==================== SCRIPT EDITOR ====================
function loadSavedChapters() {
  try {
    const raw = localStorage.getItem(CUSTOM_SCRIPT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (_) {}
  return DEFAULT_ENDURANCE_CHAPTERS.map((c) => ({ ...c, paragraphs: [...c.paragraphs] }));
}

function syncEditorFromChapters() {
  els.rawScriptArea.value = chapters
    .map((c) => `## ${c.title}\n${c.paragraphs.join('\n\n')}`)
    .join('\n\n');
}

function applyCustomScript() {
  const lines = els.rawScriptArea.value.split('\n');
  const parsed = [];
  let cur = null;
  let buf = [];
  const flushPara = () => {
    const t = buf.join(' ').trim();
    if (t) {
      if (!cur) {
        cur = { id: 'cap01', num: '01', title: 'Roteiro Principal', cue: '', paragraphs: [] };
        parsed.push(cur);
      }
      cur.paragraphs.push(t);
    }
    buf = [];
  };
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('##')) {
      flushPara();
      const idx = parsed.length + 1;
      const title = trimmed.replace(/^#+\s*/, '').trim() || `Capítulo ${idx}`;
      cur = {
        id: `cap_${idx}`,
        num: String(idx).padStart(2, '0'),
        isShort: /short/i.test(title),
        title,
        cue: '',
        paragraphs: [],
      };
      parsed.push(cur);
    } else if (!trimmed) {
      flushPara();
    } else {
      buf.push(trimmed);
    }
  }
  flushPara();
  const valid = parsed.filter((c) => c.paragraphs.length > 0);
  if (!valid.length) { showToast('Cole algum texto antes de aplicar.'); return; }
  chapters = valid;
  localStorage.setItem(CUSTOM_SCRIPT_KEY, JSON.stringify(chapters));
  renderTeleprompter();
  switchTab('studio');
  els.prompterViewport.scrollTop = 0;
  showToast('Roteiro atualizado no Teleprompter!');
}

// ==================== TABS, EVENTS & SHORTCUTS ====================
function setupTabs() {
  document.querySelectorAll('.nav-item[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
}

function switchTab(name) {
  document.querySelectorAll('.nav-item[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `panel-${name}`));
  if (name === 'takes') refreshTakesList();
}

function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function formatClockHtml(sec) {
  const tenths = Math.floor((sec % 1) * 10);
  return `${formatClock(sec)}<span class="clock-ms">.${tenths}</span>`;
}

function stopPreviewScroll() {
  if (!isPreviewScrolling) return;
  isPreviewScrolling = false;
  cancelAnimationFrame(previewScrollRaf);
  previewScrollRaf = null;
  els.btnPreviewScroll.textContent = 'Testar Rolagem';
}

function togglePreviewScroll() {
  if (isRecording) return;
  if (isPreviewScrolling) {
    stopPreviewScroll();
    return;
  }
  isPreviewScrolling = true;
  els.btnPreviewScroll.textContent = 'Parar Rolagem';
  let prev = performance.now();
  const step = (now) => {
    if (!isPreviewScrolling) return;
    const dt = Math.min(0.1, (now - prev) / 1000);
    prev = now;
    const vp = els.prompterViewport;
    const maxS = vp.scrollHeight - vp.clientHeight;
    if (vp.scrollTop < maxS) {
      vp.scrollTop += scrollSpeed * dt;
      updateActiveParagraphHighlight();
      previewScrollRaf = requestAnimationFrame(step);
    } else {
      stopPreviewScroll();
    }
  };
  previewScrollRaf = requestAnimationFrame(step);
}

function toggleScrollPause() {
  scrollPaused = !scrollPaused;
  els.btnPauseScroll.innerHTML = scrollPaused
    ? 'Retomar Rolagem <kbd>Espaço</kbd>'
    : 'Pausar Rolagem <kbd>Espaço</kbd>';
}

function setupEvents() {
  els.btnDetectMic.onclick = () => detectMicrophones(false);
  els.btnTestMic.onclick = toggleMicTest;
  els.btnStartRec.onclick = () => { stopPreviewScroll(); startRecording(); };
  els.btnStopRec.onclick = stopRecording;
  els.btnPreviewScroll.onclick = togglePreviewScroll;
  els.btnPauseScroll.onclick = toggleScrollPause;

  els.btnFocusMode.onclick = () => {
    const active = document.body.classList.toggle('focus-mode');
    els.btnFocusMode.textContent = active ? 'Sair Tela Cheia' : 'Tela Cheia';
  };

  els.scrollSpeedRange.oninput = () => {
    scrollSpeed = Number(els.scrollSpeedRange.value);
    els.scrollSpeedVal.textContent = `${scrollSpeed} px/s`;
  };

  els.btnFontDown.onclick = () => {
    fontSizePx = Math.max(18, fontSizePx - 2);
    els.fontSizeVal.textContent = `${fontSizePx}px`;
    els.prompterViewport.style.setProperty('--prompter-font-size', `${fontSizePx}px`);
  };

  els.btnFontUp.onclick = () => {
    fontSizePx = Math.min(44, fontSizePx + 2);
    els.fontSizeVal.textContent = `${fontSizePx}px`;
    els.prompterViewport.style.setProperty('--prompter-font-size', `${fontSizePx}px`);
  };

  els.btnScrollTop.onclick = () => {
    els.prompterViewport.scrollTo({ top: 0, behavior: 'smooth' });
  };

  els.prompterViewport.addEventListener('scroll', updateActiveParagraphHighlight, { passive: true });

  els.btnDownloadWav.onclick = () => { if (latestTake) downloadTake(latestTake); };
  els.btnDiscardTake.onclick = () => {
    els.reviewCard.hidden = true;
    els.prompterViewport.scrollTop = 0;
    els.clockReadout.innerHTML = '00:00<span class="clock-ms">.0</span>';
    els.liveStatePill.className = 'live-pill';
    els.liveStatePill.textContent = 'STANDBY';
  };

  els.btnApplyScript.onclick = applyCustomScript;
  els.btnResetEndurance.onclick = () => {
    localStorage.removeItem(CUSTOM_SCRIPT_KEY);
    chapters = DEFAULT_ENDURANCE_CHAPTERS.map((c) => ({ ...c, paragraphs: [...c.paragraphs] }));
    els.scriptProjectName.value = 'RPM_LIVRE_Endurance_Voz_Kelvyn';
    syncEditorFromChapters();
    renderTeleprompter();
    showToast('Roteiro Endurance restaurado!');
  };

  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.code === 'Space' && isRecording && !isRoomTone) {
      e.preventDefault();
      toggleScrollPause();
    } else if (e.key === 'Escape' && document.body.classList.contains('focus-mode')) {
      document.body.classList.remove('focus-mode');
      els.btnFocusMode.textContent = 'Tela Cheia';
    }
  });
}

init();
