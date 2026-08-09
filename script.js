/* ============ CONFIG: عدّلي هنا ============ */
const TOTAL_STAGES = 6;
const LOVE_MESSAGE = "سنة جديدة سعيدة عليكي 💞 أتمنى تكون مليانة فرح وضحك ونجاح، وتحققي كل حاجة نفسك فيها. وإن شاء الله كل الأيام الجاية تبقى أحلى من اللي فاتت. وتفضلي جميلة ومصرة وقوية زي ما إنتِ دايمًا. بحبك يا سلمى.";
const SITE_PASSWORD = "ziad2009";
const HEART_COUNT = 45; // عدد القلوب في الخلفية
/* ============================================ */

/* ---------- شاشة تسجيل الدخول ---------- */
const loginScreen = document.getElementById('loginScreen');
const loginCard = document.querySelector('.login-card');
const passwordInput = document.getElementById('passwordInput');
const loginBtn = document.getElementById('loginBtn');
const loginError = document.getElementById('loginError');

function tryLogin(){
  if(passwordInput.value === SITE_PASSWORD){
    loginScreen.classList.add('hidden');
  } else {
    loginError.textContent = 'كلمة السر غلط، جربي تاني 🔐';
    loginCard.classList.remove('shake');
    void loginCard.offsetWidth; // restart animation
    loginCard.classList.add('shake');
    passwordInput.value = '';
    passwordInput.focus();
  }
}
loginBtn.addEventListener('click', tryLogin);
passwordInput.addEventListener('keydown', (e) => { if(e.key === 'Enter') tryLogin(); });

/* ---------- توليد القلوب في الخلفية ---------- */
const ambient = document.getElementById('ambient');
const symbols = ['❤','💕','💗','✦'];
for(let i = 0; i < HEART_COUNT; i++){
  const el = document.createElement('span');
  el.className = 'drift';
  el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  el.style.left = (Math.random() * 100) + '%';
  el.style.fontSize = (0.8 + Math.random() * 1.4) + 'rem';
  el.style.setProperty('--drift-x', (Math.random() * 80 - 40) + 'px');
  const duration = 10 + Math.random() * 14;
  el.style.animationDuration = duration + 's';
  el.style.animationDelay = (Math.random() * duration) + 's';
  ambient.appendChild(el);
}

let currentStage = 1;
const stages = document.querySelectorAll('.stage');
const stageNumEl = document.getElementById('stageNum');
const progressFill = document.getElementById('progressFill');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function goToStage(n){
  currentStage = Math.min(Math.max(n, 1), TOTAL_STAGES);
  stages.forEach(s => s.classList.toggle('active', Number(s.dataset.stage) === currentStage));
  stageNumEl.textContent = currentStage;
  progressFill.style.width = (currentStage / TOTAL_STAGES * 100) + '%';
  prevBtn.disabled = currentStage === 1;
  nextBtn.textContent = currentStage === TOTAL_STAGES ? 'خلصنا 🎉' : 'التالي ›';
  nextBtn.disabled = currentStage === TOTAL_STAGES;

  if(currentStage === 5 && !typedOnce){ typeMessage(); }
}

prevBtn.addEventListener('click', () => goToStage(currentStage - 1));
nextBtn.addEventListener('click', () => goToStage(currentStage + 1));

/* ---------- Stage 1: Audio player ---------- */
const audioEl = document.getElementById('audioEl');
const playBtn = document.getElementById('playBtn');
const audioTrack = document.getElementById('audioTrack');
const audioProgress = document.getElementById('audioProgress');
const audioTime = document.getElementById('audioTime');

function formatTime(sec){
  if(!isFinite(sec)) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
}

playBtn.addEventListener('click', () => {
  if(audioEl.paused){
    audioEl.play().catch(() => {});
    playBtn.textContent = '❚❚';
  } else {
    audioEl.pause();
    playBtn.textContent = '▶';
  }
});

audioEl.addEventListener('timeupdate', () => {
  const pct = audioEl.duration ? (audioEl.currentTime / audioEl.duration * 100) : 0;
  audioProgress.style.width = pct + '%';
  audioTime.textContent = `${formatTime(audioEl.currentTime)} / ${formatTime(audioEl.duration)}`;
});

audioEl.addEventListener('ended', () => { playBtn.textContent = '▶'; });

audioTrack.addEventListener('click', (e) => {
  if(!audioEl.duration) return;
  const rect = audioTrack.getBoundingClientRect();
  const ratio = (e.clientX - rect.left) / rect.width;
  audioEl.currentTime = ratio * audioEl.duration;
});

/* ---------- Stage 2: Carousel ---------- */
const slides = document.querySelectorAll('.car-slide');
const photoDots = document.getElementById('photoDots');
let photoIndex = 0;

slides.forEach((_, i) => {
  const dot = document.createElement('span');
  if(i === 0) dot.classList.add('active');
  photoDots.appendChild(dot);
});
const dotEls = photoDots.querySelectorAll('span');

function showPhoto(i){
  photoIndex = (i + slides.length) % slides.length;
  slides.forEach((s, idx) => s.classList.toggle('active', idx === photoIndex));
  dotEls.forEach((d, idx) => d.classList.toggle('active', idx === photoIndex));
}
showPhoto(0);

document.getElementById('prevPhoto').addEventListener('click', () => showPhoto(photoIndex - 1));
document.getElementById('nextPhoto').addEventListener('click', () => showPhoto(photoIndex + 1));

/* ---------- Stage 4: Typed message ---------- */
const typedMessageEl = document.getElementById('typedMessage');
let typedOnce = false;
let typeTimer = null;

function typeMessage(){
  typedOnce = true;
  clearInterval(typeTimer);
  typedMessageEl.textContent = '';
  let i = 0;
  typeTimer = setInterval(() => {
    typedMessageEl.textContent += LOVE_MESSAGE[i];
    i++;
    if(i >= LOVE_MESSAGE.length){ clearInterval(typeTimer); }
  }, 35);
}

document.getElementById('replayBtn').addEventListener('click', typeMessage);
document.getElementById('fullBtn').addEventListener('click', () => {
  clearInterval(typeTimer);
  typedMessageEl.textContent = LOVE_MESSAGE;
});

const wishInput = document.getElementById('wishInput');
const wishSend = document.getElementById('wishSend');
const wishEcho = document.getElementById('wishEcho');
wishSend.addEventListener('click', () => {
  const val = wishInput.value.trim();
  if(!val) return;
  wishEcho.textContent = `اتسجلت أمنيتك 💌 "${val}"`;
  wishInput.value = '';
});
wishInput.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') wishSend.click();
});

/* ---------- Stage 5: Reaction ---------- */
const reactionResult = document.getElementById('reactionResult');
document.getElementById('likeBtn').addEventListener('click', () => {
  reactionResult.textContent = 'يااااه الحمد لله! كل ده اتعمل عشانك بس يا سلمى ❤️';
});
document.getElementById('dislikeBtn').addEventListener('click', () => {
  reactionResult.textContent = 'إيه!! طيب قوليلي أعمل إيه كمان عشان أعجبك أكتر 😅💗';
});

/* ---------- Init ---------- */
goToStage(1);