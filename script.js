// VALHALLA — DinoWeb interactive experience
const intro = document.getElementById('intro');
const enterSite = document.getElementById('enterSite');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');

enterSite.addEventListener('click', () => {
  enterSite.classList.add('launched');
  document.body.classList.remove('locked');
  intro.classList.add('hide');
  window.setTimeout(() => intro.remove(), 1100);
});
document.body.classList.add('locked');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuToggle.classList.toggle('active');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

// Reveal content as it enters the viewport.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.13 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Reading progress.
const progress = document.getElementById('progress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}, { passive: true });

// Interactive gallery lightbox.
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
}
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    lightboxImage.src = item.dataset.image;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
  });
});
document.getElementById('closeLightbox').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// The hero's secondary action opens the first cinematic frame.
document.getElementById('openTrailer').addEventListener('click', () => {
  lightboxImage.src = 'eivor-banner.webp';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
});

// Subtle pointer glow on desktop.
const glow = document.querySelector('.cursor-glow');
if (window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('pointermove', e => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });
} else {
  glow.style.display = 'none';
}

// Floating ember particles, drawn without external libraries.
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
let width = 0, height = 0;
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr;
  canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  particles = Array.from({ length: Math.min(65, Math.floor(width / 18)) }, () => ({
    x: Math.random() * width, y: Math.random() * height,
    r: Math.random() * 1.7 + .35, speed: Math.random() * .55 + .15,
    drift: (Math.random() - .5) * .35, alpha: Math.random() * .5 + .15
  }));
}
function drawParticles() {
  ctx.clearRect(0, 0, width, height);
  particles.forEach(p => {
    p.y -= p.speed; p.x += p.drift;
    if (p.y < -5) { p.y = height + 5; p.x = Math.random() * width; }
    if (p.x < -5) p.x = width + 5;
    if (p.x > width + 5) p.x = -5;
    ctx.beginPath();
    ctx.fillStyle = `rgba(218, 174, 100, ${p.alpha})`;
    ctx.shadowBlur = 9; ctx.shadowColor = '#d7a85c';
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  });
  ctx.shadowBlur = 0;
  requestAnimationFrame(drawParticles);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas, { passive: true });
drawParticles();
