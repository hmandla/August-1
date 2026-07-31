const PASSCODE = '0811';
const lockScreen = document.getElementById('lockScreen');
const experience = document.getElementById('experience');
const pinForm = document.getElementById('pinForm');
const pin = document.getElementById('pin');
const pinMessage = document.getElementById('pinMessage');
const song = document.getElementById('song');
const musicBtn = document.getElementById('musicBtn');
const musicStatus = document.getElementById('musicStatus');

pinForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (pin.value === PASSCODE) {
    lockScreen.style.animation = 'fadeOut .6s forwards';
    setTimeout(() => {
      lockScreen.hidden = true;
      experience.hidden = false;
      document.body.style.overflow = 'auto';
      observeReveals();
      burstHearts(20);
    }, 500);
  } else {
    pinMessage.textContent = 'Not quite, Anu papa. Try the date once more ♡';
    pin.value = '';
    pin.focus();
  }
});

musicBtn.addEventListener('click', async () => {
  try {
    if (song.paused) {
      await song.play();
      musicBtn.textContent = '❚❚ Pause our song';
      musicStatus.textContent = 'Playing: Perfect — Ed Sheeran';
    } else {
      song.pause();
      musicBtn.textContent = '♫ Play our song';
      musicStatus.textContent = 'Paused';
    }
  } catch {
    musicStatus.innerHTML = 'To enable the song, place your legally obtained MP3 at <strong>assets/perfect.mp3</strong>.';
  }
});

function observeReveals() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, {threshold: .12});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

const messages = [
  'I love you, Anu papa. More than yesterday, less than tomorrow. ♡',
  'You are my favorite notification, favorite voice, and favorite person.',
  'No distance can make you feel far from my heart.',
  'Anu bangaram, you make my life feel warmer just by being in it.'
];
let messageIndex = 0;
document.getElementById('heartBtn').addEventListener('click', () => {
  document.getElementById('heartText').textContent = messages[messageIndex++ % messages.length];
  burstHearts(26);
});

function burstHearts(count = 18) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    p.textContent = Math.random() > .45 ? '♡' : '🌸';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.fontSize = (12 + Math.random() * 18) + 'px';
    p.style.animationDuration = (5 + Math.random() * 5) + 's';
    p.style.setProperty('--drift', (-100 + Math.random() * 200) + 'px');
    document.getElementById('petals').appendChild(p);
    setTimeout(() => p.remove(), 11000);
  }
}

const style = document.createElement('style');
style.textContent = '@keyframes fadeOut{to{opacity:0;transform:scale(.98)}}';
document.head.appendChild(style);
