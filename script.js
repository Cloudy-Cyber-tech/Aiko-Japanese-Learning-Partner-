const $ = (selector) => document.querySelector(selector);
const random = (min, max) => Math.random() * (max - min) + min;

const state = { fireworksOn: false, musicStarted: false };
const fireCanvas = $('#fireworks');
const ctx = fireCanvas.getContext('2d');
let fireworks = [];
let particles = [];

function resizeCanvas() {
  fireCanvas.width = innerWidth * devicePixelRatio;
  fireCanvas.height = innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function createStars() {
  const layer = $('#particles');
  for (let i = 0; i < 115; i++) {
    const star = document.createElement('span');
    star.className = 'particle';
    star.style.left = `${random(0, 100)}%`;
    star.style.top = `${random(0, 100)}%`;
    star.style.animationDelay = `${random(0, 3)}s`;
    layer.appendChild(star);
  }
}

function createBalloons() {
  const colors = ['#B22222', '#0033A0', '#FFD700', '#ff9fbd', '#ffffff', '#8b5cf6'];
  const layer = $('#balloons');
  for (let i = 0; i < 36; i++) {
    const balloon = document.createElement('span');
    balloon.className = 'balloon';
    balloon.style.left = `${random(-5, 100)}%`;
    balloon.style.background = `radial-gradient(circle at 30% 25%, #fff, ${colors[i % colors.length]} 30%, ${colors[i % colors.length]})`;
    balloon.style.animationDuration = `${random(14, 28)}s`;
    balloon.style.animationDelay = `${random(0, 18)}s`;
    balloon.style.setProperty('--drift', `${random(-90, 90)}px`);
    layer.appendChild(balloon);
    setInterval(() => {
      if (Math.random() > 0.78) {
        balloon.classList.add('pop');
        setTimeout(() => balloon.classList.remove('pop'), 700);
      }
    }, random(9000, 17000));
  }
}

function launchConfetti(amount = 150) {
  const layer = $('#confetti');
  const palette = ['#B22222', '#0033A0', '#FFD700', '#ff9fbd', '#fff'];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${random(0, 100)}vw`;
    piece.style.width = `${random(6, 14)}px`;
    piece.style.height = `${random(8, 18)}px`;
    piece.style.borderRadius = Math.random() > 0.6 ? '50%' : '2px';
    piece.style.background = palette[Math.floor(random(0, palette.length))];
    piece.style.animationDuration = `${random(3, 7)}s`;
    piece.style.animationDelay = `${random(0, 1)}s`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 8000);
  }
}

function rainHearts(amount = 80) {
  const layer = $('#heartRain');
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement('span');
    heart.className = 'heart-drop';
    heart.textContent = Math.random() > 0.45 ? '❤️' : '♡';
    heart.style.left = `${random(0, 100)}vw`;
    heart.style.animationDuration = `${random(4, 8)}s`;
    heart.style.animationDelay = `${random(0, 2)}s`;
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
  }
}

function addFirework(x = random(100, innerWidth - 100), y = random(80, innerHeight * 0.55)) {
  const hue = random(0, 360);
  for (let i = 0; i < 75; i++) {
    const angle = (Math.PI * 2 * i) / 75;
    const speed = random(1.5, 6.5);
    particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 80, color: `hsl(${hue + random(-35, 35)}, 100%, 65%)`, size: random(1.2, 3.2) });
  }
  fireworks.push({ x, y, ring: 0, color: `hsl(${hue}, 100%, 70%)` });
}

function animateFireworks() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  fireworks = fireworks.filter((fw) => {
    ctx.beginPath();
    ctx.arc(fw.x, fw.y, fw.ring, 0, Math.PI * 2);
    ctx.strokeStyle = fw.color;
    ctx.globalAlpha = Math.max(0, 1 - fw.ring / 120);
    ctx.lineWidth = 2;
    ctx.stroke();
    fw.ring += 2.5;
    return fw.ring < 120;
  });
  particles = particles.filter((p) => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.035; p.life -= 1;
    ctx.globalAlpha = Math.max(0, p.life / 80);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    return p.life > 0;
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateFireworks);
}

function startFireworks(duration = 9000) {
  state.fireworksOn = true;
  const interval = setInterval(() => addFirework(), 550);
  setTimeout(() => { clearInterval(interval); state.fireworksOn = false; }, duration);
}

function playBirthdaySong() {
  if (state.musicStarted) return;
  state.musicStarted = true;
  const audio = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_2b4d3e5f69.mp3?filename=happy-birthday-to-you-piano-version-13976.mp3');
  audio.volume = 0.35;
  audio.play().catch(() => {});
}

function typeLetter() {
  const text = 'My love, today the universe celebrates you. Your beauty is soft like dawn, your spirit is royal like Armenia’s mountains, and your smile turns ordinary moments into forever memories. I hope this birthday wraps you in warmth, wonder, and the certainty that you are deeply, endlessly loved.';
  const target = $('#typedLetter');
  target.textContent = '';
  [...text].forEach((char, index) => setTimeout(() => { target.textContent += char; }, index * 34));
}

function bindInteractions() {
  $('#giftBox').addEventListener('click', () => {
    $('#giftBox').classList.add('open');
    $('#giftMessage').classList.add('show');
    launchConfetti(190); rainHearts(35); startFireworks(10000);
  });
  $('#blowCandles').addEventListener('click', () => {
    $('.cake').classList.add('blown');
    $('#smoke').classList.add('active');
    playBirthdaySong(); launchConfetti(90); startFireworks(7000);
  });
  $('#envelope').addEventListener('click', () => {
    $('#envelope').classList.add('open');
    typeLetter();
  });
  $('#lastSurprise').addEventListener('click', () => {
    document.body.classList.add('surprise-mode');
    $('#finalMessage').classList.add('show');
    launchConfetti(260); rainHearts(160); startFireworks(15000);
    scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  });
  addEventListener('mousemove', (event) => {
    $('#cursor').style.left = `${event.clientX}px`;
    $('#cursor').style.top = `${event.clientY}px`;
    const spark = document.createElement('span');
    spark.className = 'spark';
    spark.style.left = `${event.clientX}px`;
    spark.style.top = `${event.clientY}px`;
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 800);
  });
  addEventListener('scroll', () => {
    document.querySelector('.hero-glow').style.transform = `translateY(${scrollY * 0.18}px)`;
  }, { passive: true });
}

window.addEventListener('load', () => setTimeout(() => $('#loader').classList.add('hidden'), 950));
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
createStars();
createBalloons();
bindInteractions();
animateFireworks();
setInterval(() => { if (!state.fireworksOn && Math.random() > 0.58) addFirework(); }, 2600);
