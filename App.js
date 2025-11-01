// app.js — interactive behaviors for portfolio

// ---- Typewriter ----
const TYPE_TEXT = "Hi — I'm  Misbha Tahir Iqbal";
let idx = 0;
const T_SPEED = 80;
function typeWriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  if (idx < TYPE_TEXT.length) {
    el.innerHTML += TYPE_TEXT.charAt(idx);
    idx++;
    setTimeout(typeWriter, T_SPEED);
  }
}

// ---- Theme toggle with persistence ----
function initTheme() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  const pref = localStorage.getItem('theme') || 'dark';
  if (pref === 'light') document.documentElement.classList.add('light');
  btn.textContent = document.documentElement.classList.contains('light') ? '🌞' : '🌙';
  btn.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
    const isLight = document.documentElement.classList.contains('light');
    btn.textContent = isLight ? '🌞' : '🌙';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}

// ---- Contact form ----
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; btn.textContent = 'Sending...';
    setTimeout(() => {
      // simple success UI
      btn.textContent = 'Sent ✓';
      form.reset();
      setTimeout(() => { btn.disabled = false; btn.textContent = 'Send Message'; }, 1200);
      alert('Message sent — I will reply soon!');
    }, 900);
  });
}

// ---- Project buttons ----
function initProjectButtons() {
  document.querySelectorAll('.project').forEach(card => {
    const demoBtn = card.querySelector('.demo');
    const repoBtn = card.querySelector('.repo');
    const demo = card.dataset.demo || '#';
    const github = card.dataset.github || '#';
    if (demoBtn) demoBtn.addEventListener('click', () => { window.open(demo, '_blank') });
    if (repoBtn) repoBtn.addEventListener('click', () => { window.open(github, '_blank') });
  });
}

// ---- Scroll reveal (IntersectionObserver) ----
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, {threshold: 0.15});
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ---- Init everything ----
document.addEventListener('DOMContentLoaded', () => {
  typeWriter();
  initTheme();
  initContactForm();
  initProjectButtons();
  initReveal();
});
