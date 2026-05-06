/* ============================================================
   BIHU'S WEBSITE — script.js
   ============================================================ */

/* ---- PASSWORD -------------------------------------------- */
const CORRECT_PASSWORD = '08012026';

function checkPassword() {
  const input = document.getElementById('password-input').value.trim();
  const error = document.getElementById('password-error');

  if (input === CORRECT_PASSWORD) {
    const screen = document.getElementById('password-screen');
    screen.style.transition = 'opacity 0.8s ease';
    screen.style.opacity = '0';
    setTimeout(() => {
      screen.style.display = 'none';
      document.getElementById('main-site').classList.remove('hidden');
      startFloatingHearts();
      revealHeroEntry();
    }, 800);
  } else {
    error.textContent = 'Hmm, that\'s not it 😅 Try again.';
    const input = document.getElementById('password-input');
    input.style.animation = 'shake 0.4s ease';
    setTimeout(() => { input.style.animation = ''; error.textContent = ''; }, 2000);
  }
}

document.getElementById('password-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') checkPassword();
});

/* Password screen floating hearts */
(function spawnPasswordHearts() {
  const container = document.querySelector('.password-hearts');
  const hearts = ['❤️','🌸','✨','💕','🩷','💜'];
  setInterval(() => {
    const el = document.createElement('div');
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.cssText = `
      position: absolute;
      left: ${Math.random() * 100}%;
      bottom: -30px;
      font-size: ${0.8 + Math.random() * 1.2}rem;
      animation: floatUp ${5 + Math.random() * 5}s linear forwards;
      pointer-events: none;
      opacity: 0.4;
    `;
    container.appendChild(el);
    setTimeout(() => el.remove(), 10000);
  }, 600);
})();

/* Shake keyframe injected via JS */
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    25% { transform: translateX(-8px); }
    75% { transform: translateX(8px); }
  }
`;
document.head.appendChild(shakeStyle);

/* ---- HERO REVEAL ----------------------------------------- */
function revealHeroEntry() {
  setTimeout(() => {
    const content = document.querySelector('.hero-content');
    if (content) content.style.animationPlayState = 'running';
  }, 100);
}

/* ---- SMOOTH SCROLL --------------------------------------- */
function smoothScroll(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---- BACKGROUND MUSIC ------------------------------------ */
let musicPlaying = false;
const bgMusic   = document.getElementById('bg-music');
const musicIcon = document.getElementById('music-icon');
const musicBtn  = document.getElementById('music-toggle');

function toggleMusic() {
  if (musicPlaying) {
    bgMusic.pause();
    musicIcon.textContent = '🎵';
    musicBtn.classList.remove('playing');
    musicPlaying = false;
  } else {
    bgMusic.volume = 0.25;
    bgMusic.play().catch(() => {});
    musicIcon.textContent = '🔇';
    musicBtn.classList.add('playing');
    musicPlaying = true;
  }
}

/* ---- FLOATING HEARTS (background ambient) ---------------- */
function startFloatingHearts() {
  const container = document.getElementById('floating-hearts');
  const emojis = ['❤️','🌸','✨','💕','🩷','💜','🧡','💛','🌷'];

  setInterval(() => {
    const el = document.createElement('div');
    el.className = 'float-heart';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const size = 0.7 + Math.random() * 1.1;
    const duration = 8 + Math.random() * 8;
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      bottom: -30px;
      font-size: ${size}rem;
      animation-duration: ${duration}s;
      animation-delay: ${Math.random() * 2}s;
    `;
    container.appendChild(el);
    setTimeout(() => el.remove(), (duration + 2) * 1000);
  }, 2200);
}

/* ---- SCROLL-TRIGGERED REVEALS ---------------------------- */
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 120);
      scrollObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function initScrollObserver() {
  document.querySelectorAll('[data-scroll]').forEach(el => {
    scrollObserver.observe(el);
  });
}

/* ---- LOVE LETTERS ---------------------------------------- */
const letters = {
  sad: {
    title: 'For when you\'re feeling sad 🌧️',
    body: `Hey Bihu. If you\'re reading this right now, I just want you to know — it\'s okay. You don\'t have to feel fine all the time. You don\'t have to hold everything together.\n\nWhatever it is that\'s weighing on you today, I hope you know that you\'re still exactly the same wonderful person I think about way too often. Sad days pass. And when this one does, I\'ll be right there.\n\nAlso — you are so much stronger than you realise. I see it, even when you don\'t.`
  },
  miss: {
    title: 'For when you miss me 🌙',
    body: `Bihu. Hi. 👋\n\nIf you\'re missing me right now, good. That means I\'m doing something right.\n\nJust know that wherever I am, I\'m probably thinking about something you said, or how you laugh, or some random memory that keeps popping up at the most inconvenient times. Missing each other is just the price of actually liking someone.\n\nWe\'ll talk soon. Or we won\'t and we\'ll both just pretend we weren\'t thinking about each other. Either way — I miss you too.`
  },
  sleep: {
    title: 'For when you can\'t sleep ✨',
    body: `It\'s late and your brain won\'t quiet down. Same, honestly.\n\nHere\'s something to think about instead of whatever\'s keeping you up: you make really ordinary days feel like something worth remembering. That\'s not a small thing, Bihu.\n\nTry to breathe slowly. Put your phone down after this (yes, I mean it). And if sleep still doesn\'t come — just know that somewhere, there\'s someone who thinks you\'re genuinely one of the good ones.\n\nGoodnight. 🌙`
  }
};

function openLetter(type) {
  const data = letters[type];
  document.getElementById('modal-title').textContent = data.title;
  document.getElementById('modal-body').innerHTML = data.body.replace(/\n/g, '<br/>');
  const modal = document.getElementById('letter-modal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLetter(event) {
  if (event && event.target !== document.getElementById('letter-modal')) return;
  const modal = document.getElementById('letter-modal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('letter-modal').classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ---- POLAROID FLIP --------------------------------------- */
function flipCard(card) {
  card.classList.toggle('flipped');
}

/* ---- INTERACTIVE HEARTS (tap to reveal messages) --------- */
const heartMessages = [
  "I like you a lot, Bihu 🌸",
  "You make my days better ✨",
  "I miss you sometimes more than I say 🌙",
  "Glad you exist, honestly 💕",
  "You're kinda my favourite person 🩷",
  "This made me think of you 🧡",
  "Four months feels short and long at the same time 💜",
  "You're really something, you know that? ❤️",
  "I'd pick today over again just to meet you 🌷",
  "You laugh with your whole face and I love it 😊"
];

let msgIndex = 0;

function spawnMessage(event) {
  const msg = heartMessages[msgIndex % heartMessages.length];
  msgIndex++;

  const el = document.createElement('div');
  el.className = 'heart-msg';
  el.textContent = msg;

  // Position near the tapped element
  const rect = event.currentTarget.getBoundingClientRect();
  const x = Math.min(rect.left + rect.width / 2, window.innerWidth - 280);
  const y = Math.max(rect.top - 20, 60);

  el.style.left = `${Math.max(10, x - 130)}px`;
  el.style.top  = `${y}px`;

  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2800);

  // Bounce the heart
  const heart = event.currentTarget;
  heart.style.transform = 'scale(1.35)';
  setTimeout(() => { heart.style.transform = ''; }, 250);
}

/* ---- INIT ------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  initScrollObserver();

  // Re-observe after main site shown (MutationObserver)
  const mainSite = document.getElementById('main-site');
  const mutObs = new MutationObserver(() => {
    if (!mainSite.classList.contains('hidden')) {
      initScrollObserver();
      mutObs.disconnect();
    }
  });
  mutObs.observe(mainSite, { attributes: true, attributeFilter: ['class'] });
});
