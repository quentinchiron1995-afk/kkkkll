// PAGES
const pages = {
    sound: document.getElementById('page-sound'),
    home: document.getElementById('page-home'),
    rules: document.getElementById('page-rules'),
    menu: document.getElementById('page-menu'),
    game: document.getElementById('page-game')
};

// ELEMENTS
const btnActivateSound = document.getElementById('btn-activate-sound');
const btnToggleSound = document.getElementById('btn-toggle-sound');
const btnPlay = document.getElementById('btn-play');
const btnRules = document.getElementById('btn-rules');
const btnEndGame = document.getElementById('btn-end-game');
const chronoEl = document.getElementById('chrono');
const diffs = document.querySelectorAll('.diff');
const btnBacks = document.querySelectorAll('.btn-back');

// AUDIO — musique principale EN HTML5
const bgMusic = document.getElementById("music");
bgMusic.volume = 1;

// AUDIO coups
let coupsAudio = new Audio("coups.mp3");
coupsAudio.preload = "auto";
coupsAudio.volume = 0; // on le précharge silencieux

let musicMuted = false;
let timerInterval = null;
let timeLeft = 0;

// ---------------------------
// FONCTIONS PAGES
// ---------------------------
function showPage(page){
    Object.values(pages).forEach(p=>p.classList.remove('active'));
    page.classList.add('active');
    bgMusic.volume = (page === pages.home) ? 1 : 0.003;
}

// ---------------------------
// FONCTION MUTE
// ---------------------------
function toggleMute(){
    musicMuted = !musicMuted;
    bgMusic.muted = musicMuted;
    btnToggleSound.textContent = musicMuted ? "🔇" : "🔊";
}

// ---------------------------
// CHRONO
// ---------------------------
function startTimer(duration){
    clearInterval(timerInterval);
    timeLeft = duration;
    updateChrono();
    btnEndGame.style.display = 'none';

    timerInterval = setInterval(()=>{
        timeLeft--;
        updateChrono();

        if(timeLeft <= 0){
            clearInterval(timerInterval);
            chronoEl.textContent = '00:00';
            btnEndGame.style.display = 'block';

            // 🔥 On monte le volume et on joue le son
            coupsAudio.volume = 1;
            coupsAudio.currentTime = 0;
            coupsAudio.play().catch(e=>console.log("Erreur sons coups :", e));
        }
    },1000);
}

function updateChrono(){
    const m = Math.floor(timeLeft/60);
    const s = timeLeft%60;
    chronoEl.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function clearTimer(){
    if(timerInterval){ clearInterval(timerInterval); timerInterval=null; }
}

// ---------------------------
// EVENTS
// ---------------------------
btnActivateSound.addEventListener('click', async () => {
    // 🔹 Débloquer la musique mobile
    try { await bgMusic.play(); }
    catch(e){ console.log("Erreur musique :", e); }

    // 🔹 Précharger coups.mp3 à volume 0
    coupsAudio.volume = 0;
    coupsAudio.currentTime = 0;
    try { await coupsAudio.play(); } catch(e){ console.log("Erreur preload coups :", e); }
    coupsAudio.pause();
    coupsAudio.currentTime = 0;
    coupsAudio.volume = 0;

    // Afficher la home
    showPage(pages.home);
});

btnToggleSound.addEventListener('click', toggleMute);
btnPlay.addEventListener('click', ()=>showPage(pages.menu));
btnRules.addEventListener('click', ()=>showPage(pages.rules));

btnBacks.forEach(b=>b.addEventListener('click', ()=>{
    clearTimer();
    btnEndGame.style.display = 'none';
    showPage(pages.home);
}));

diffs.forEach(d=>{
    d.addEventListener('click', ()=>{
        const sec = parseInt(d.dataset.sec);
        startTimer(sec);
        showPage(pages.game);
    });
});

btnEndGame.addEventListener('click', ()=>{
    showPage(pages.menu);
    btnEndGame.style.display='none';
});
