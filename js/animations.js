// =====================================================
// SHASHANK DAKSH — ANIMATIONS & INTERACTIONS
// =====================================================

// ─── Custom Cursor ───
const cursorDot  = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
let ringX = 0, ringY = 0, dotX = 0, dotY = 0;

document.addEventListener('mousemove', e => {
  dotX = e.clientX; dotY = e.clientY;
  cursorDot.style.left = dotX + 'px';
  cursorDot.style.top  = dotY + 'px';
});
function animRing() {
  ringX += (dotX - ringX) * 0.12;
  ringY += (dotY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animRing);
}
animRing();

document.querySelectorAll('a,button,.cta-btn,.skill-card,.project-card,.contact-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorDot.style.width  = '16px';
    cursorDot.style.height = '16px';
    cursorRing.style.width  = '48px';
    cursorRing.style.height = '48px';
    cursorRing.style.borderColor = 'var(--accent2)';
  });
  el.addEventListener('mouseleave', () => {
    cursorDot.style.width  = '8px';
    cursorDot.style.height = '8px';
    cursorRing.style.width  = '32px';
    cursorRing.style.height = '32px';
    cursorRing.style.borderColor = 'var(--accent)';
  });
});

// ─── Hero Role Cycler ───
const roles = document.querySelectorAll('.hero-roles .role');
let currentRole = 0;
function cycleRoles() {
  roles[currentRole].classList.remove('active');
  currentRole = (currentRole + 1) % roles.length;
  roles[currentRole].classList.add('active');
}
if (roles.length) setInterval(cycleRoles, 2500);

// ─── Nav scroll behaviour ───
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ─── Scroll Reveal ───
const revealEls = document.querySelectorAll('.section-reveal');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.08 });
revealEls.forEach(el => revealObs.observe(el));

// ─── Counter animation ───
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = start + suffix;
  }, 30);
}

const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      counterObs.disconnect();
      const counters = [
        { id: 'stat-projects', val: 20, suffix: '+' },
        { id: 'stat-commits',  val: 500, suffix: '+' },
        { id: 'stat-shows',    val: 30, suffix: '+' },
        { id: 'stat-songs',    val: 10, suffix: '+' },
      ];
      counters.forEach(c => {
        const el = document.getElementById(c.id);
        if (el) animateCounter(el, c.val, c.suffix);
      });
    }
  });
}, { threshold: 0.5 });
const aboutSection = document.getElementById('about');
if (aboutSection) counterObs.observe(aboutSection);

// ─── Smooth scroll for nav links ───
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = document.getElementById('main-nav').offsetHeight;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── Active nav link ───
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const pos = window.scrollY + 100;
  sections.forEach(sec => {
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (link) {
      const inView = sec.offsetTop <= pos && sec.offsetTop + sec.offsetHeight > pos;
      link.style.color = inView ? 'var(--accent)' : '';
    }
  });
});

// ─── Parallax on hero planets ───
window.addEventListener('mousemove', e => {
  const cx = e.clientX / window.innerWidth  - 0.5;
  const cy = e.clientY / window.innerHeight - 0.5;
  document.querySelectorAll('.hero-planet').forEach((p, i) => {
    const depth = (i + 1) * 12;
    p.style.transform = `translate(${cx * depth}px, ${cy * depth}px)`;
  });
  const rk = document.querySelector('.hero-floating-rocket');
  if (rk) rk.style.transform = `translateY(calc(-50% + ${cy * 20}px)) rotate(-10deg)`;
  const ufo = document.querySelector('.hero-ufo-small');
  if (ufo) ufo.style.transform = `translate(${cx * -15}px, ${cy * -10}px)`;
});

// ─── Form submission ───
window.handleFormSubmit = function(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"] span');
  if (btn) {
    btn.textContent = 'Transmission Sent! ✓';
    setTimeout(() => { btn.textContent = 'Launch Message'; }, 3000);
  }
  e.target.reset();
};

// ─── Footer year ───
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ─── Glitch text on hover for hero name ───
const heroName = document.querySelector('.hero-name');
if (heroName) {
  heroName.addEventListener('mouseenter', () => {
    heroName.style.animation = 'none';
    heroName.offsetHeight;
    heroName.style.animation = '';
  });
}
