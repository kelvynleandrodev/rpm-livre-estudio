/* ============================================================================
 * Kelvyn Leandro / @RPM_LIVRE — Estúdio de Narração Automatizado
 * Captação USB/Headset em WAV 16-bit 44.1 kHz + Teleprompter + Upload Google Drive
 * ============================================================================ */

const TARGET_FOLDER_ID = '12GUI1vIl0WHWoVNlROVeTTcHz__CL8nX';
const DRIVE_URL_KEY = 'rpm_livre_drive_apps_script_url';
const CUSTOM_SCRIPT_KEY = 'rpm_livre_custom_script_v1';
const DB_NAME = 'rpm_livre_estudio_db';
const DB_STORE = 'takes';

const GAS_CODE_TEMPLATE = `const TARGET_FOLDER_ID = '${TARGET_FOLDER_ID}';

function doGet() {
  const folder = DriveApp.getFolderById(TARGET_FOLDER_ID);
  return jsonOut({ ok: true, service: 'RPM Livre Audio Uploader', folderName: folder.getName(), folderId: TARGET_FOLDER_ID });
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const folder = DriveApp.getFolderById(TARGET_FOLDER_ID);
    if (body.action === 'ping') {
      return jsonOut({ ok: true, folderName: folder.getName(), folderId: TARGET_FOLDER_ID });
    }
    const wavName = (body.wavName || ('narracao_rpm_livre_' + Date.now() + '.wav')).replace(/[^a-zA-Z0-9._-]/g, '_');
    const wavBytes = Utilities.base64Decode(body.wavBase64);
    const wavFile = folder.createFile(Utilities.newBlob(wavBytes, 'audio/wav', wavName));

    let markersFileId = null, markersUrl = null;
    if (body.markers) {
      const jsonName = wavName.replace(/\\.wav$/i, '') + '_markers.json';
      const jf = folder.createFile(Utilities.newBlob(JSON.stringify(body.markers, null, 2), 'application/json', jsonName));
      markersFileId = jf.getId();
      markersUrl = jf.getUrl();
    }
    return jsonOut({ ok: true, fileId: wavFile.getId(), fileName: wavFile.getName(), url: wavFile.getUrl(), sizeBytes: wavBytes.length, markersFileId, markersUrl });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}`;

const DEFAULT_ENDURANCE_SCRIPT = [
  { id: 's01', code: '01', chapter: 'Cap. 1 · Abertura 16:9', cue: 'Cena: Hipercarros na chuva de madrugada em Le Mans · Tom envolvente', text: 'Correr 24 horas seguidas — de dia, de madrugada e debaixo de chuva — dividindo a pista com carros bem mais lentos.' },
  { id: 's02', code: '02', chapter: 'Cap. 1 · Abertura 16:9', cue: 'Cena: Hipercarros na chuva · Tom firme criando tensão', text: 'Durante décadas, o automobilismo de resistência foi um dos terrenos mais perigosos do esporte a motor.' },
  { id: 's03', code: '03', chapter: 'Cap. 1 · Abertura 16:9', cue: 'Cena: Hipercarros na chuva · Tom de promessa/gancho', text: 'Veja agora como cada susto histórico transformou esses carros em verdadeiras fortalezas sobre rodas.' },

  { id: 's04', code: '04', chapter: 'Cap. 2 · 1955 Marco Zero', cue: 'Cena: Boxes antigos de 1955 sem muro · Tom sério e respeitoso', text: 'Tudo mudou em 11 de junho de 1955, na maior tragédia das 24 Horas de Le Mans.' },
  { id: 's05', code: '05', chapter: 'Cap. 2 · 1955 Marco Zero', cue: 'Cena: Destaque nos boxes de 1955 · Tom grave', text: 'Naquele dia, um acidente gravíssimo junto aos boxes vitimou o piloto francês e mais de 80 espectadores.' },
  { id: 's06', code: '06', chapter: 'Cap. 2 · Reforma das Pistas', cue: 'Cena: Barreira TecPro + pneus modernos · Tom de virada técnica', text: 'A partir dali, os boxes foram recuados e reconstruídos, a reta ficou mais larga, nasceu o limite de 14 horas por piloto e começou a era dos muros e barreiras modernas.' },

  { id: 's07', code: '07', chapter: 'Cap. 3 · 1969 Jacky Ickx', cue: 'Cena: Largada correndo em Le Mans · Tom narrativo curioso', text: 'Na tradicional largada correndo de Le Mans, os pilotos atravessavam a pista a pé e já aceleravam sem nem afivelar o cinto.' },
  { id: 's08', code: '08', chapter: 'Cap. 3 · 1969 Jacky Ickx', cue: 'Cena: Destaque em Jacky Ickx caminhando tranquilo · Tom admirado', pronounce: 'Pronúncia: Jacky Ickx → "Jéqui Íx"', text: 'Em 1969, o piloto belga Jacky Ickx caminhou tranquilamente em protesto, colocou o cinto com calma, largou em último e ainda venceu a corrida.' },
  { id: 's09', code: '09', chapter: 'Cap. 3 · Fim em 1970', cue: 'Cena: Close no cinto de 6 pontos no cockpit · Tom grave/decisivo', text: 'Naquela mesma primeira volta, um competidor morreu por estar sem o cinto preso — e no ano seguinte, a largada correndo foi proibida para sempre.' },

  { id: 's10', code: '10', chapter: 'Cap. 4 · 405 km/h (16:9 + Short)', cue: 'Cena: WM-Peugeot na reta de Mulsanne · Tom impressionado', pronounce: 'Pronúncia: Mulsanne → "Mulsâne"', text: 'Nos anos 80, a famosa reta de Mulsanne tinha quase 6 quilômetros seguidos sem nenhuma curva.' },
  { id: 's11', code: '11', chapter: 'Cap. 4 · 405 km/h (16:9 + Short)', cue: 'Cena: Velocímetro subindo até 405 km/h · Ênfase nos 405 km/h', pronounce: 'Pronúncia: Peugeot → "Pejô"', text: 'Em 88, um protótipo com motor Peugeot cravou o recorde oficial de 405 quilômetros por hora, fechando as tomadas de ar com fita.' },
  { id: 's12', code: '12', chapter: 'Cap. 4 · Chicanes 1990 (16:9 + Short)', cue: 'Cena: Vista aérea das 2 chicanes na Mulsanne · Tom conclusivo', text: 'Como passar dos 400 virou risco extremo, em 90 a pista ganhou duas chicanes obrigatórias que seguem lá até hoje.' },

  { id: 's13', code: '13', chapter: 'Cap. 5 · 1999 Carros Voando (16:9 + Short)', cue: 'Cena: Mercedes CLR decolando no ar · Tom dramático', text: 'Em 1999, o ar preso embaixo do assoalho fez os protótipos da Mercedes decolarem três vezes em Le Mans.' },
  { id: 's14', code: '14', chapter: 'Cap. 5 · 1999 Carros Voando (16:9 + Short)', cue: 'Cena: Destaque no ar sob o assoalho · Alívio na frase final', text: 'Um deles voou ao vivo por cima das árvores a quase 300 quilômetros por hora — mas o piloto sobreviveu graças à célula de fibra de carbono.' },
  { id: 's15', code: '15', chapter: 'Cap. 5 · Engenharia Anti-Voo (16:9 + Short)', cue: 'Cena: Túnel de vento (barbatana + aberturas para-lama) · Tom técnico claro', text: 'A resposta da engenharia está em todo protótipo atual: a barbatana dorsal e as aberturas nos para-lamas, que drenam a pressão das caixas de roda e impedem o carro de levantar voo.' },

  { id: 's16', code: '16', chapter: 'Cap. 6 · 2011 Cabine Fechada', cue: 'Cena: Foto real Audi R18 TDI · Tom impressionado', text: 'Em 2011, um protótipo fechado da Audi se desintegrou contra a barreira de pneus em Le Mans, mas o piloto saiu andando ileso de dentro da cabine de carbono.' },
  { id: 's17', code: '17', chapter: 'Cap. 6 · Teto Obrigatório', cue: 'Cena: Foto real cockpit Audi R18 (2014 LMP1 / 2017 LMP2)', text: 'Pouco depois, o teto fechado virou regra obrigatória em todas as classes de protótipos, encerrando de vez a era dos carros abertos.' },
  { id: 's18', code: '18', chapter: 'Cap. 6 · Slow Zones 80 km/h', cue: 'Cena: Foto real Safety Car em Le Mans · Tom informativo', text: 'Junto com isso, nasceram as zonas lentas de 80 por hora, que reduzem a velocidade só no trecho do acidente para proteger os fiscais na pista.' },

  { id: 's19', code: '19', chapter: 'Cap. 7 · Era Hipercarros', cue: 'Cena: Foto real Ferrari 499P · Tom moderno', pronounce: 'Pronúncia: Kevlar → "Quévlar"', text: 'Hoje, os hipercarros usam célula de carbono e Kevlar nível Fórmula 1, escotilha de resgate no teto, cabos de aço nas rodas e luzes que indicam se o sistema elétrico está seguro.' },
  { id: 's20', code: '20', chapter: 'Cap. 7 · Interlagos SP', cue: 'Cena: Hipercarros em Interlagos + LED verde · Tom empolgado', text: 'Uma engenharia de ponta que hoje a gente acompanha acelerando de perto até aqui no Brasil, em Interlagos.' },

  { id: 's21', code: '21', chapter: 'Cap. 8 · Debate 1 / 2 / 3', cue: 'Cena: Cards de votação 1, 2 e 3 · Tom convidativo', text: 'E para você, qual mudança mais salvou vidas: número 1, a cabine fechada; número 2, a aerodinâmica anti-voo; ou número 3, as chicanes e zonas lentas? Comenta aí!' },
  { id: 's22', code: '22', chapter: 'Cap. 8 · Portal & End-Screen', cue: 'Cena: Portal kelvynleandro.com.br + botão @RPM_LIVRE · Tom amigável', text: 'E para acompanhar eventos em São Paulo, corridas de resistência e miniaturas, acessa kelvynleandro.com.br e se inscreve aqui no RPM Livre!' },

  { id: 'sh01', code: 'SH1', isShort: true, chapter: 'EXTRA SHORT 9:16 · Abertura', cue: 'Gancho viral do Short (os blocos 10–15 serão reaproveitados!)', text: 'Você sabe por que os carros de Le Mans literalmente levantavam voo — e por que isso nunca mais aconteceu?' },
  { id: 'sh02', code: 'SH2', isShort: true, chapter: 'EXTRA SHORT 9:16 · Encerramento', cue: 'CTA final do Short puxando para o vídeo 16:9 e seu portal', text: 'O vídeo completo da evolução da segurança nas corridas de resistência já está no canal RPM Livre — e confere eventos e miniaturas em kelvynleandro.com.br!' },
];

// ==================== APPLICATION STATE ====================
let scriptBlocks = loadSavedScript();
let currentIdx = 0;
let completedSet = new Set();

let mediaStream = null;
let audioCtx = null;
let analyser = null;
let sourceNode = null;
let processorNode = null;
let monitorLoopId = null;

let isTestingMic = false;
let isRecording = false;
let isRoomTone = false;
let roomToneTimer = null;
let recStartWallMs = 0;
let recSampleRate = 48000;
let pcmChunks = [];
let totalSamples = 0;
let recMarkers = [];
let activeMarker = null;

let latestTake = null; // { id, name, wavBlob, wavUrl, durationSec, sizeBytes, markers, createdAt, uploadedUrl }
let rotorAngle = 0;

// ==================== DOM REFS ====================
const $ = (id) => document.getElementById(id);
const els = {
  ambientGlow: $('ambientGlow'),
  rotorStage: $('rotorStage'),
  rotorSpinGroup: $('rotorSpinGroup'),
  rotorSlots: $('rotorSlots'),
  rotorProgressRing: $('rotorProgressRing'),
  caliperLed: $('caliperLed'),
  hubKicker: $('hubKicker'),
  hubBig: $('hubBig'),
  hubSub: $('hubSub'),
  hubDetail: $('hubDetail'),

  micSelect: $('micSelect'),
  btnDetectMic: $('btnDetectMic'),
  rawAudioToggle: $('rawAudioToggle'),
  roomToneToggle: $('roomToneToggle'),
  vuFill: $('vuFill'),
  vuDb: $('vuDb'),

  idleControls: $('idleControls'),
  liveControls: $('liveControls'),
  btnStartRec: $('btnStartRec'),
  btnTestMic: $('btnTestMic'),
  btnNextBlock: $('btnNextBlock'),
  btnRedoBlock: $('btnRedoBlock'),
  btnStopRec: $('btnStopRec'),

  prompterCard: $('prompterCard'),
  blockCode: $('blockCode'),
  chapterTag: $('chapterTag'),
  cueLine: $('cueLine'),
  prompterText: $('prompterText'),
  pronounceHint: $('pronounceHint'),
  scriptProgressFill: $('scriptProgressFill'),
  scriptProgressLabel: $('scriptProgressLabel'),
  btnPrevPreview: $('btnPrevPreview'),
  btnNextPreview: $('btnNextPreview'),
  blocksGrid: $('blocksGrid'),
  recordedBlocksStat: $('recordedBlocksStat'),

  reviewCard: $('reviewCard'),
  reviewMeta: $('reviewMeta'),
  waveCanvas: $('waveCanvas'),
  reviewPlayer: $('reviewPlayer'),
  btnUploadDrive: $('btnUploadDrive'),
  btnDownloadWav: $('btnDownloadWav'),
  btnDiscardTake: $('btnDiscardTake'),
  uploadStatus: $('uploadStatus'),

  scriptProjectName: $('scriptProjectName'),
  rawScriptArea: $('rawScriptArea'),
  btnResetEndurance: $('btnResetEndurance'),
  btnApplyScript: $('btnApplyScript'),

  takesList: $('takesList'),
  takesCountBadge: $('takesCountBadge'),

  driveEndpointInput: $('driveEndpointInput'),
  btnSaveDriveUrl: $('btnSaveDriveUrl'),
  driveStatusDot: $('driveStatusDot'),
  driveTestMsg: $('driveTestMsg'),
  gasCodeBlock: $('gasCodeBlock'),
  btnCopyGasCode: $('btnCopyGasCode'),

  toast: $('toast'),
};

// ==================== INIT ====================
function init() {
  buildRotorSlots();
  els.gasCodeBlock.textContent = GAS_CODE_TEMPLATE;
  syncScriptEditorFromBlocks();
  renderPrompter();
  renderBlocksGrid();
  setupTabs();
  setupEvents();
  restoreDriveUrl();
  refreshTakesList();
  trySilentDeviceList();
}

function buildRotorSlots() {
  const ns = 'http://www.w3.org/2000/svg';
  const g = els.rotorSlots;
  g.innerHTML = '';
  // Concentric drilled/slotted brake disc holes matching kelvynleandro.com.br
  const rings = [
    { r: 242, count: 22, len: 18, w: 6.5, offset: 0 },
    { r: 215, count: 18, len: 16, w: 6.0, offset: 10 },
    { r: 188, count: 16, len: 14, w: 5.5, offset: 4 },
  ];
  rings.forEach((ring) => {
    for (let i = 0; i < ring.count; i++) {
      const deg = (i * 360) / ring.count + ring.offset;
      const rad = (deg * Math.PI) / 180;
      const cx = 300 + Math.cos(rad) * ring.r;
      const cy = 300 + Math.sin(rad) * ring.r;
      const rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', (cx - ring.len / 2).toFixed(1));
      rect.setAttribute('y', (cy - ring.w / 2).toFixed(1));
      rect.setAttribute('width', ring.len);
      rect.setAttribute('height', ring.w);
      rect.setAttribute('rx', (ring.w / 2).toFixed(1));
      rect.setAttribute('fill', '#190602');
      rect.setAttribute('fill-opacity', '0.86');
      rect.setAttribute('transform', `rotate(${(deg + 74).toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})`);
      g.appendChild(rect);
    }
  });
}

function loadSavedScript() {
  try {
    const raw = localStorage.getItem(CUSTOM_SCRIPT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_) {}
  return DEFAULT_ENDURANCE_SCRIPT.map((b) => ({ ...b }));
}

function showToast(msg, duration = 3200) {
  els.toast.textContent = msg;
  els.toast.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { els.toast.hidden = true; }, duration);
}

// ==================== TABS ====================
function setupTabs() {
  document.querySelectorAll('.nav-item[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
}

function switchTab(tabName) {
  document.querySelectorAll('.nav-item[data-tab]').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `panel-${tabName}`);
  });
  if (tabName === 'takes') refreshTakesList();
}

// ==================== TELEPROMPTER RENDERING ====================
function renderPrompter() {
  const b = scriptBlocks[currentIdx] || scriptBlocks[0];
  if (!b) return;
  els.blockCode.textContent = `BLOCO ${b.code} · ${currentIdx + 1}/${scriptBlocks.length}`;
  els.chapterTag.textContent = b.chapter || 'Roteiro';
  els.cueLine.textContent = b.cue || 'Leia de forma natural e clara';
  els.prompterText.textContent = b.text;

  if (b.pronounce) {
    els.pronounceHint.textContent = b.pronounce;
    els.pronounceHint.hidden = false;
  } else {
    els.pronounceHint.hidden = true;
  }

  const pct = ((currentIdx + 1) / scriptBlocks.length) * 100;
  els.scriptProgressFill.style.width = `${pct.toFixed(1)}%`;
  els.scriptProgressLabel.textContent = `${currentIdx + 1} de ${scriptBlocks.length} blocos`;

  if (isRecording && !isRoomTone) {
    els.hubDetail.textContent = `Bloco ${b.code} (${currentIdx + 1}/${scriptBlocks.length})`;
  }
  renderBlocksGrid();
}

function renderBlocksGrid() {
  els.blocksGrid.innerHTML = '';
  scriptBlocks.forEach((b, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'block-chip';
    if (b.isShort) btn.classList.add('short-chip');
    if (idx === currentIdx) btn.classList.add('current');
    else if (completedSet.has(idx)) btn.classList.add('done');
    btn.textContent = b.code;
    btn.title = `${b.chapter}: ${b.text.slice(0, 60)}...`;
    btn.addEventListener('click', () => {
      if (isRecording && !isRoomTone) {
        jumpToBlockWhileRecording(idx);
      } else {
        currentIdx = idx;
        renderPrompter();
      }
    });
    els.blocksGrid.appendChild(btn);
  });
  els.recordedBlocksStat.textContent = `${completedSet.size} / ${scriptBlocks.length} gravados`;
}

// ==================== HARDWARE MICROPHONE DETECTION ====================
async function trySilentDeviceList() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
  try {
    const devs = await navigator.mediaDevices.enumerateDevices();
    const inputs = devs.filter((d) => d.kind === 'audioinput' && d.label);
    if (inputs.length > 0) populateMicSelect(inputs);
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
    // Auto-prefer external USB / Headset / Gamer microphone over built-in laptop array
    const usbOpt = [...els.micSelect.options].find((o) => /usb|hyperx|fifine|redragon|headset|blue|yeti|shure|rode|razer|logitech|condenser|gamer/i.test(o.textContent));
    if (usbOpt) els.micSelect.value = usbOpt.value;
  }
}

async function detectMicrophones(openStream = false) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('Navegador sem suporte a microfone ou página fora de HTTPS.', 5000);
    return false;
  }
  try {
    const raw = els.rawAudioToggle.checked;
    const selectedId = els.micSelect.value;
    const constraints = {
      audio: {
        deviceId: selectedId ? { exact: selectedId } : undefined,
        channelCount: 1,
        sampleRate: 48000,
        echoCancellation: !raw,
        noiseSuppression: !raw,
        autoGainControl: !raw,
      },
    };
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    const devs = await navigator.mediaDevices.enumerateDevices();
    const inputs = devs.filter((d) => d.kind === 'audioinput');
    populateMicSelect(inputs);
    if (openStream) {
      closeAudioGraph();
      mediaStream = stream;
      return true;
    } else {
      stream.getTracks().forEach((t) => t.stop());
      showToast(`${inputs.length} microfone(s) detectado(s) e liberado(s)!`);
      return true;
    }
  } catch (err) {
    console.error(err);
    showToast('Permissão do microfone bloqueada. Abra via HTTPS (GitHub Pages) e clique em Permitir.', 6000);
    return false;
  }
}

// ==================== AUDIO ENGINE (PCM 16-BIT 44.1 KHZ WAV) ====================
function closeAudioGraph() {
  cancelAnimationFrame(monitorLoopId);
  monitorLoopId = null;
  if (processorNode) {
    try { processorNode.disconnect(); } catch (_) {}
    processorNode = null;
  }
  if (sourceNode) {
    try { sourceNode.disconnect(); } catch (_) {}
    sourceNode = null;
  }
  if (audioCtx) {
    try { audioCtx.close(); } catch (_) {}
    audioCtx = null;
  }
  if (mediaStream) {
    mediaStream.getTracks().forEach((t) => t.stop());
    mediaStream = null;
  }
  analyser = null;
  els.vuFill.style.width = '0%';
  els.vuDb.textContent = '-- dB';
  els.ambientGlow.style.opacity = '1';
  els.caliperLed.setAttribute('fill', '#3A1510');
}

async function toggleMicTest() {
  if (isRecording) return;
  if (isTestingMic) {
    isTestingMic = false;
    closeAudioGraph();
    els.btnTestMic.textContent = 'Testar Microfone';
    els.hubKicker.textContent = 'Estúdio Pronto';
    els.hubSub.textContent = 'WAV 44.1 kHz';
    return;
  }
  const ok = await detectMicrophones(true);
  if (!ok) return;
  isTestingMic = true;
  els.btnTestMic.textContent = 'Parar Teste';
  els.hubKicker.textContent = 'Testando Microfone';
  setupAnalyserAndLoop(false);
}

function setupAnalyserAndLoop(capturePcm) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  audioCtx = new Ctx();
  recSampleRate = audioCtx.sampleRate;
  sourceNode = audioCtx.createMediaStreamSource(mediaStream);
  analyser = audioCtx.createAnalyser();
  analyser.fftSize = 1024;
  sourceNode.connect(analyser);

  if (capturePcm) {
    processorNode = audioCtx.createScriptProcessor(4096, 1, 1);
    const silentGain = audioCtx.createGain();
    silentGain.gain.value = 0;
    sourceNode.connect(processorNode);
    processorNode.connect(silentGain);
    silentGain.connect(audioCtx.destination);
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
  const ringCirc = 904.78;

  const tick = () => {
    if (!analyser) return;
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
    const norm = Math.max(0, Math.min(1, (db + 54) / 50));

    els.vuFill.style.width = `${(norm * 100).toFixed(1)}%`;
    els.vuDb.textContent = db < -55 ? '-∞ dB' : `${db.toFixed(0)} dB`;

    // Drive signature glowing brake rotor heat & spin directly from mic input
    const glowPx = 36 + norm * 42;
    els.rotorStage.style.filter = `drop-shadow(0 0 ${glowPx.toFixed(0)}px rgba(255, ${Math.round(84 + norm * 56)}, 16, ${(0.28 + norm * 0.48).toFixed(2)}))`;
    els.ambientGlow.style.opacity = (0.85 + norm * 0.55).toFixed(2);

    if (isRecording) {
      rotorAngle = (rotorAngle + 0.16 + norm * 0.9) % 360;
      els.rotorSpinGroup.style.transform = `rotate(${rotorAngle.toFixed(2)}deg)`;
      const elapsedSec = totalSamples / Math.max(1, recSampleRate);

      if (!isRoomTone) {
        els.hubBig.textContent = formatClock(elapsedSec);
        els.hubSub.textContent = peak > 0.96 ? 'CLIPPING! Afaste um pouco' : `${db < -50 ? '-∞' : db.toFixed(0)} dB · Nível OK`;
        els.caliperLed.setAttribute('fill', peak > 0.96 ? '#FF2D20' : '#FF7A18');
        const scriptFrac = Math.min(1, (currentIdx + 1) / scriptBlocks.length);
        els.rotorProgressRing.style.strokeDashoffset = (ringCirc * (1 - scriptFrac)).toFixed(1);
      } else {
        els.caliperLed.setAttribute('fill', '#F5B700');
      }
    } else if (isTestingMic) {
      els.hubSub.textContent = peak > 0.96 ? 'ALTO DEMAIS (CLIP)' : `${db < -50 ? '-∞' : db.toFixed(0)} dB · ${recSampleRate / 1000} kHz`;
      els.rotorProgressRing.style.strokeDashoffset = (ringCirc * (1 - norm)).toFixed(1);
      els.caliperLed.setAttribute('fill', '#1FD16C');
    }

    monitorLoopId = requestAnimationFrame(tick);
  };
  monitorLoopId = requestAnimationFrame(tick);
}

// ==================== RECORDING FLOW (5s ROOM TONE + MARKER SYNC) ====================
async function startRecording() {
  if (isRecording) return;
  if (isTestingMic) {
    isTestingMic = false;
    els.btnTestMic.textContent = 'Testar Microfone';
  }
  const ok = await detectMicrophones(true);
  if (!ok) return;

  pcmChunks = [];
  totalSamples = 0;
  recMarkers = [];
  activeMarker = null;
  completedSet = new Set();
  currentIdx = 0;
  els.reviewCard.hidden = true;
  els.uploadStatus.hidden = true;

  isRecording = true;
  recStartWallMs = Date.now();
  els.idleControls.hidden = true;
  els.liveControls.hidden = false;
  els.prompterCard.classList.add('is-recording');

  setupAnalyserAndLoop(true);

  if (els.roomToneToggle.checked) {
    runRoomTonePhase(5);
  } else {
    beginBlockCapture(0);
  }
}

function runRoomTonePhase(seconds) {
  isRoomTone = true;
  let rem = seconds;
  const ringCirc = 904.78;
  els.prompterCard.classList.add('is-roomtone');
  els.btnNextBlock.disabled = true;
  els.btnRedoBlock.disabled = true;

  const paintCountdown = () => {
    els.hubKicker.textContent = 'Silêncio Anti-Ruído';
    els.hubBig.textContent = String(rem);
    els.hubSub.textContent = 'NÃO FALE AINDA';
    els.hubDetail.textContent = 'Capturando perfil de ruído do quarto...';
    els.blockCode.textContent = `ANTI-RUÍDO · ${rem}s`;
    els.chapterTag.textContent = 'Preparando captação limpa';
    els.cueLine.textContent = 'Fique em silêncio absoluto — isso permite remover 99% do ruído de fundo depois.';
    els.prompterText.textContent = `Aguarde ${rem} segundo${rem > 1 ? 's' : ''} em silêncio...`;
    els.pronounceHint.hidden = true;
    els.rotorProgressRing.style.strokeDashoffset = (ringCirc * (rem / seconds)).toFixed(1);
  };

  paintCountdown();
  roomToneTimer = setInterval(() => {
    rem -= 1;
    if (rem <= 0) {
      clearInterval(roomToneTimer);
      roomToneTimer = null;
      isRoomTone = false;
      els.prompterCard.classList.remove('is-roomtone');
      els.btnNextBlock.disabled = false;
      els.btnRedoBlock.disabled = false;
      beginBlockCapture(0);
    } else {
      paintCountdown();
    }
  }, 1000);
}

function currentRecSec() {
  return Number((totalSamples / Math.max(1, recSampleRate)).toFixed(3));
}

function beginBlockCapture(idx) {
  currentIdx = idx;
  const b = scriptBlocks[idx];
  const nowSec = currentRecSec();
  if (activeMarker && activeMarker.endSec === null) {
    activeMarker.endSec = nowSec;
  }
  activeMarker = {
    blockIndex: idx,
    id: b.id,
    code: b.code,
    isShort: Boolean(b.isShort),
    text: b.text,
    startSec: nowSec,
    endSec: null,
    status: 'active',
  };
  recMarkers.push(activeMarker);
  els.hubKicker.textContent = '● GRAVANDO';
  renderPrompter();
}

function nextBlockWhileRecording() {
  if (!isRecording || isRoomTone) return;
  completedSet.add(currentIdx);
  if (activeMarker) activeMarker.endSec = currentRecSec();
  if (currentIdx + 1 < scriptBlocks.length) {
    beginBlockCapture(currentIdx + 1);
  } else {
    showToast('Último bloco concluído! Finalizando gravação...');
    stopRecording();
  }
}

function redoBlockWhileRecording() {
  if (!isRecording || isRoomTone) return;
  const nowSec = currentRecSec();
  if (activeMarker) {
    activeMarker.endSec = nowSec;
    activeMarker.status = 'discarded';
  }
  showToast(`Bloco ${scriptBlocks[currentIdx].code} marcado para refazer — pode ler de novo!`);
  beginBlockCapture(currentIdx);
}

function jumpToBlockWhileRecording(targetIdx) {
  if (activeMarker) activeMarker.endSec = currentRecSec();
  completedSet.add(currentIdx);
  beginBlockCapture(targetIdx);
}

async function stopRecording() {
  if (!isRecording) return;
  if (roomToneTimer) {
    clearInterval(roomToneTimer);
    roomToneTimer = null;
  }
  isRecording = false;
  isRoomTone = false;

  const endSec = currentRecSec();
  if (activeMarker && activeMarker.endSec === null) {
    activeMarker.endSec = endSec;
    completedSet.add(currentIdx);
  }

  closeAudioGraph();
  els.idleControls.hidden = false;
  els.liveControls.hidden = true;
  els.prompterCard.classList.remove('is-recording', 'is-roomtone');
  els.btnNextBlock.disabled = false;
  els.btnRedoBlock.disabled = false;

  if (totalSamples < recSampleRate * 0.4) {
    showToast('Gravação muito curta, descartada.');
    els.hubKicker.textContent = 'Estúdio Pronto';
    els.hubBig.textContent = '00:00';
    return;
  }

  els.hubKicker.textContent = 'Processando WAV...';
  const merged = mergeFloat32(pcmChunks, totalSamples);
  const targetSr = 44100;
  const resampled = resampleLinear(merged, recSampleRate, targetSr);
  const durationSec = resampled.length / targetSr;

  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const baseName = (els.scriptProjectName.value.trim() || 'RPM_LIVRE_Narracao').replace(/[^a-zA-Z0-9_-]/g, '_');
  const wavName = `${baseName}_${stamp}.wav`;

  const markersPayload = {
    project: baseName,
    createdAt: new Date().toISOString(),
    sampleRate: targetSr,
    channels: 1,
    bitDepth: 16,
    durationSec: Number(durationSec.toFixed(3)),
    roomToneSec: els.roomToneToggle.checked ? 5.0 : 0.0,
    micLabel: els.micSelect.selectedOptions[0]?.textContent || 'Desconhecido',
    rawAudioMode: els.rawAudioToggle.checked,
    markers: recMarkers,
  };

  const wavBlob = encodeMonoWav16(resampled, targetSr, markersPayload);

  if (latestTake?.wavUrl) URL.revokeObjectURL(latestTake.wavUrl);
  latestTake = {
    id: `take_${Date.now()}`,
    name: wavName,
    wavBlob,
    wavUrl: URL.createObjectURL(wavBlob),
    durationSec,
    sizeBytes: wavBlob.size,
    markers: markersPayload,
    createdAt: new Date().toISOString(),
    uploadedUrl: null,
  };

  await saveTakeToDb(latestTake);
  refreshTakesList();
  showReviewDrawer(resampled);
}

function showReviewDrawer(samples) {
  els.hubKicker.textContent = 'Gravação Pronta';
  els.hubBig.textContent = formatClock(latestTake.durationSec);
  els.hubSub.textContent = `${(latestTake.sizeBytes / 1e6).toFixed(2)} MB · WAV 16-bit`;
  els.hubDetail.textContent = 'Baixe o WAV único e envie no Drive ou chat';
  els.rotorProgressRing.style.strokeDashoffset = '0';
  els.caliperLed.setAttribute('fill', '#1FD16C');

  els.reviewMeta.textContent = `${latestTake.name} · ${formatClock(latestTake.durationSec)} · ${(latestTake.sizeBytes / 1e6).toFixed(2)} MB (WAV 44.1 kHz + marcadores embutidos)`;
  els.reviewPlayer.src = latestTake.wavUrl;
  els.btnUploadDrive.hidden = !(localStorage.getItem(DRIVE_URL_KEY) || '').trim();
  els.reviewCard.hidden = false;
  drawWaveform(els.waveCanvas, samples);
  renderBlocksGrid();
  els.reviewCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ==================== WAV ENCODER & RESAMPLER (WITH EMBEDDED RIFF RPMM MARKERS CHUNK) ====================
function mergeFloat32(chunks, totalLen) {
  const out = new Float32Array(totalLen);
  let off = 0;
  for (const c of chunks) {
    out.set(c, off);
    off += c.length;
  }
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
    const frac = pos - i0;
    out[i] = input[i0] * (1 - frac) + input[i1] * frac;
  }
  return out;
}

function encodeMonoWav16(samples, sampleRate, markersPayload = null) {
  const pcmBytes = samples.length * 2;
  let metaBytes = null;
  let paddedMetaLen = 0;
  if (markersPayload) {
    metaBytes = new TextEncoder().encode(JSON.stringify(markersPayload));
    paddedMetaLen = metaBytes.length + (metaBytes.length % 2); // RIFF word-alignment
  }
  const extraChunkLen = metaBytes ? 8 + paddedMetaLen : 0;
  const buf = new ArrayBuffer(44 + pcmBytes + extraChunkLen);
  const view = new DataView(buf);
  const u8 = new Uint8Array(buf);
  const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + pcmBytes + extraChunkLen, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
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
    if (paddedMetaLen > metaBytes.length) {
      u8[offset + 8 + metaBytes.length] = 0x20; // space pad for valid JSON & RIFF even size
    }
  }
  return new Blob([buf], { type: 'audio/wav' });
}

function drawWaveform(canvas, samples) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#0d0e12';
  ctx.fillRect(0, 0, w, h);

  const step = Math.max(1, Math.floor(samples.length / w));
  const mid = h / 2;
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, '#FF9D42');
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

// ==================== GOOGLE DRIVE AUTOMATED UPLOAD (OPTIONAL) ====================
function restoreDriveUrl() {
  const saved = localStorage.getItem(DRIVE_URL_KEY) || '';
  els.driveEndpointInput.value = saved;
  els.driveStatusDot.classList.toggle('connected', Boolean(saved));
  els.btnUploadDrive.hidden = !saved;
}

async function saveAndTestDriveUrl() {
  const url = els.driveEndpointInput.value.trim();
  if (!url) {
    localStorage.removeItem(DRIVE_URL_KEY);
    els.driveStatusDot.classList.remove('connected');
    els.btnUploadDrive.hidden = true;
    els.driveTestMsg.textContent = 'URL removida. Os áudios continuarão salvos localmente.';
    return;
  }
  localStorage.setItem(DRIVE_URL_KEY, url);
  els.driveTestMsg.textContent = 'Testando conexão com seu Google Drive...';
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'ping' }),
    });
    const data = await res.json();
    if (data.ok) {
      els.driveStatusDot.classList.add('connected');
      els.btnUploadDrive.hidden = false;
      els.driveTestMsg.innerHTML = `Conectado com sucesso à pasta <strong>${data.folderName}</strong> (<code>${data.folderId}</code>)!`;
      showToast('Google Drive conectado automaticamente!');
    } else {
      throw new Error(data.error || 'Resposta inválida');
    }
  } catch (err) {
    els.driveStatusDot.classList.remove('connected');
    els.driveTestMsg.textContent = `Não foi possível testar agora (${err.message}). Confira se implantou como "Qualquer pessoa" e copiou a URL /exec.`;
  }
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const s = String(reader.result || '');
      resolve(s.includes(',') ? s.split(',')[1] : s);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function uploadTakeToDrive(take, statusTargetEl = els.uploadStatus) {
  const endpoint = (localStorage.getItem(DRIVE_URL_KEY) || '').trim();
  if (!endpoint) {
    showToast('Sem Apps Script configurado — clique em "Baixar Áudio Pronto (.WAV)" e arraste na pasta do Drive!', 4500);
    return;
  }

  if (statusTargetEl) {
    statusTargetEl.hidden = false;
    statusTargetEl.className = 'upload-status';
    statusTargetEl.textContent = `Enviando ${(take.sizeBytes / 1e6).toFixed(2)} MB (WAV + marcadores) para o Google Drive...`;
  }
  els.btnUploadDrive.disabled = true;

  try {
    const wavBase64 = await blobToBase64(take.wavBlob);
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'upload',
        wavName: take.name,
        wavBase64,
        markers: take.markers,
      }),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Erro desconhecido no Drive');

    take.uploadedUrl = data.url;
    await saveTakeToDb(take);
    refreshTakesList();

    if (statusTargetEl) {
      statusTargetEl.className = 'upload-status ok';
      statusTargetEl.innerHTML = `
        <strong>Salvo no Google Drive com sucesso!</strong><br />
        Arquivo: <a href="${data.url}" target="_blank" rel="noopener">${data.fileName}</a> (ID: <code>${data.fileId}</code>)<br />
        Agora basta me avisar no chat: <em>"Subi a narração no Drive!"</em> que eu limpo o ruído e monto o 16:9 e o Short 9:16!
      `;
    }
    showToast('Áudio enviado automaticamente para o Google Drive!');
  } catch (err) {
    if (statusTargetEl) {
      statusTargetEl.className = 'upload-status err';
      statusTargetEl.textContent = `Falha no envio automático: ${err.message}. Clique em "1. Baixar Áudio Pronto (.WAV)" e arraste na pasta do Drive.`;
    }
  } finally {
    els.btnUploadDrive.disabled = false;
  }
}

function downloadTakeBundle(take) {
  const a1 = document.createElement('a');
  a1.href = URL.createObjectURL(take.wavBlob);
  a1.download = take.name;
  a1.click();
  showToast('Áudio WAV (com marcadores embutidos) baixado! Agora arraste no chat ou na pasta do Drive.');
}

// ==================== INDEXEDDB LOCAL STORAGE ====================
function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) {
        db.createObjectStore(DB_STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveTakeToDb(take) {
  try {
    const db = await openDb();
    const tx = db.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).put({
      id: take.id,
      name: take.name,
      wavBlob: take.wavBlob,
      durationSec: take.durationSec,
      sizeBytes: take.sizeBytes,
      markers: take.markers,
      createdAt: take.createdAt,
      uploadedUrl: take.uploadedUrl || null,
    });
  } catch (_) {}
}

async function listTakesFromDb() {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readonly');
      const req = tx.objectStore(DB_STORE).getAll();
      req.onsuccess = () => resolve((req.result || []).sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')));
      req.onerror = () => reject(req.error);
    });
  } catch (_) {
    return [];
  }
}

async function deleteTakeFromDb(id) {
  const db = await openDb();
  const tx = db.transaction(DB_STORE, 'readwrite');
  tx.objectStore(DB_STORE).delete(id);
}

async function refreshTakesList() {
  const takes = await listTakesFromDb();
  els.takesCountBadge.textContent = String(takes.length);
  els.takesCountBadge.hidden = takes.length === 0;

  if (!takes.length) {
    els.takesList.innerHTML = '<div class="empty-state">Nenhuma gravação feita ainda. Vá na aba <strong>Estúdio</strong> e clique em <strong>Iniciar Gravação</strong>.</div>';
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
        <span>${formatClock(t.durationSec)} · ${(t.sizeBytes / 1e6).toFixed(2)} MB · ${t.uploadedUrl ? 'Enviado ao Drive ✓' : 'Salvo localmente'}</span>
      </div>
      <div class="take-controls">
        <audio controls src="${url}" style="height:36px;max-width:240px;"></audio>
        <button class="btn-primary btn-sm" data-act="upload" type="button">Drive</button>
        <button class="btn-secondary btn-sm" data-act="dl" type="button">Baixar</button>
        <button class="btn-ghost" data-act="del" type="button">Excluir</button>
      </div>
    `;
    row.querySelector('[data-act="upload"]').addEventListener('click', () => uploadTakeToDrive(t, null));
    row.querySelector('[data-act="dl"]').addEventListener('click', () => downloadTakeBundle(t));
    row.querySelector('[data-act="del"]').addEventListener('click', async () => {
      await deleteTakeFromDb(t.id);
      refreshTakesList();
      showToast('Gravação removida do navegador.');
    });
    els.takesList.appendChild(row);
  });
}

// ==================== SCRIPT EDITOR ====================
function syncScriptEditorFromBlocks() {
  els.rawScriptArea.value = scriptBlocks.map((b) => b.text).join('\n\n');
}

function applyCustomScript() {
  const parts = els.rawScriptArea.value
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (!parts.length) {
    showToast('Cole pelo menos um bloco de roteiro.');
    return;
  }
  scriptBlocks = parts.map((text, i) => ({
    id: `b${String(i + 1).padStart(2, '0')}`,
    code: String(i + 1).padStart(2, '0'),
    chapter: `Bloco ${i + 1} de ${parts.length}`,
    cue: 'Leia com naturalidade e pressione Espaço ao terminar o bloco',
    text,
  }));
  localStorage.setItem(CUSTOM_SCRIPT_KEY, JSON.stringify(scriptBlocks));
  currentIdx = 0;
  completedSet = new Set();
  renderPrompter();
  switchTab('studio');
  showToast(`${scriptBlocks.length} blocos carregados no Teleprompter!`);
}

function resetEnduranceScript() {
  localStorage.removeItem(CUSTOM_SCRIPT_KEY);
  scriptBlocks = DEFAULT_ENDURANCE_SCRIPT.map((b) => ({ ...b }));
  els.scriptProjectName.value = 'RPM_LIVRE_Endurance_Voz_Kelvyn';
  syncScriptEditorFromBlocks();
  currentIdx = 0;
  completedSet = new Set();
  renderPrompter();
  showToast('Roteiro oficial de Endurance (24 blocos) restaurado!');
}

// ==================== UTILS & EVENTS ====================
function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function setupEvents() {
  els.btnDetectMic.addEventListener('click', () => detectMicrophones(false));
  els.btnTestMic.addEventListener('click', toggleMicTest);
  els.btnStartRec.addEventListener('click', startRecording);
  els.btnNextBlock.addEventListener('click', nextBlockWhileRecording);
  els.btnRedoBlock.addEventListener('click', redoBlockWhileRecording);
  els.btnStopRec.addEventListener('click', stopRecording);

  els.btnPrevPreview.addEventListener('click', () => {
    if (currentIdx > 0) {
      if (isRecording && !isRoomTone) jumpToBlockWhileRecording(currentIdx - 1);
      else { currentIdx -= 1; renderPrompter(); }
    }
  });
  els.btnNextPreview.addEventListener('click', () => {
    if (currentIdx + 1 < scriptBlocks.length) {
      if (isRecording && !isRoomTone) nextBlockWhileRecording();
      else { currentIdx += 1; renderPrompter(); }
    }
  });

  els.btnUploadDrive.addEventListener('click', () => { if (latestTake) uploadTakeToDrive(latestTake); });
  els.btnDownloadWav.addEventListener('click', () => { if (latestTake) downloadTakeBundle(latestTake); });
  els.btnDiscardTake.addEventListener('click', () => {
    els.reviewCard.hidden = true;
    currentIdx = 0;
    completedSet = new Set();
    renderPrompter();
    els.hubKicker.textContent = 'Estúdio Pronto';
    els.hubBig.textContent = '00:00';
    els.hubSub.textContent = 'WAV 44.1 kHz';
    els.rotorProgressRing.style.strokeDashoffset = '904.78';
  });

  els.btnApplyScript.addEventListener('click', applyCustomScript);
  els.btnResetEndurance.addEventListener('click', resetEnduranceScript);
  els.btnSaveDriveUrl.addEventListener('click', saveAndTestDriveUrl);
  els.btnCopyGasCode.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(GAS_CODE_TEMPLATE);
      showToast('Código do Google Apps Script copiado!');
    } catch (_) {
      showToast('Selecione e copie o código manualmente.');
    }
  });

  // Keyboard shortcuts during live recording (Space = Next Block, R = Redo Block)
  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (!isRecording || isRoomTone) return;
    if (e.code === 'Space') {
      e.preventDefault();
      nextBlockWhileRecording();
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      redoBlockWhileRecording();
    }
  });
}

init();
