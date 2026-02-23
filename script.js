/* ══════════════════════════════════════════════
   Jai Hanuman AP Computers — script.js
   ══════════════════════════════════════════════ */

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  mobileMenu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => mobileMenu.classList.remove('open'))
  );
}

// ── SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// ── ACTIVE NAV HIGHLIGHT ──
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const navObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting)
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
  });
}, { rootMargin: '-40% 0px -60% 0px' });
sections.forEach(s => navObs.observe(s));

// ── SCROLL FADE-UP ──
const fadeEls = document.querySelectorAll('.fade-up');
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      fadeObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
fadeEls.forEach(el => fadeObs.observe(el));

// ══════════════════════════════════════
//  HERO: CYCLING WORD ANIMATION
// ══════════════════════════════════════
(function initCycleWord() {
  const el = document.getElementById('cycleWord');
  if (!el) return;
  const words = ['Fixed.', 'Repaired.', 'Restored.', 'Upgraded.', 'Serviced.'];
  let idx = 0;

  setInterval(() => {
    // Slide out
    el.classList.add('leaving');
    setTimeout(() => {
      idx = (idx + 1) % words.length;
      el.textContent = words[idx];
      el.classList.remove('leaving');
      el.classList.add('entering');
      // Force reflow then slide in
      void el.offsetWidth;
      el.classList.remove('entering');
    }, 300);
  }, 2800);
})();

// ══════════════════════════════════════
//  HERO: COUNT-UP STATS
// ══════════════════════════════════════
(function initCountUp() {
  const counters = document.querySelectorAll('.count-num');
  if (!counters.length) return;

  const countObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const dur = 1600; // ms
      const step = Math.ceil(target / (dur / 16));
      let current = 0;

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target;
          clearInterval(timer);
        } else {
          el.textContent = current;
        }
      }, 16);

      countObs.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => countObs.observe(c));
})();

// ══════════════════════════════════════
//  WHATSAPP FORM SUBMISSION
//  Format: "Hi AP Computers 👋 I need [service]..."
// ══════════════════════════════════════
const form = document.getElementById('enquiryForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = (document.getElementById('fname')?.value || '').trim();
    const phone = (document.getElementById('fphone')?.value || '').trim();
    const brand = (document.getElementById('fbrand')?.value || 'Not specified');
    const service = (document.getElementById('fservice')?.value || 'General Enquiry');
    const problem = (document.getElementById('fproblem')?.value || '').trim();

    // WhatsApp message — readable, professional
    const lines = [
      `Hi AP Computers 👋 I need *${service}*`,
      ``,
      `*My Details:*`,
      `• 👤 Name: ${name || 'Not provided'}`,
      `• 📱 Mobile: ${phone || 'Not provided'}`,
      `• 💻 Device Brand: ${brand}`,
      `• 🔧 Service Needed: ${service}`,
      `• 📝 Problem: ${problem || 'Not described'}`,
      ``,
      `Please contact me. Thank you! 🙏`
    ];

    const msg = lines.join('\n');
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/919945359032?text=${encoded}`, '_blank');
  });
}

// ══════════════════════════════════════
//  PARTICLE CANVAS — Hero Background
// ══════════════════════════════════════
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');

  function resize() {
    const p = canvas.parentElement;
    canvas.width = p.offsetWidth;
    canvas.height = p.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COUNT = 55;
  const pts = Array.from({ length: COUNT }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 2.0 + 0.5,
    vx: (Math.random() - 0.5) * 0.00035,
    vy: (Math.random() - 0.5) * 0.00035,
    a: Math.random() * 0.30 + 0.08,
  }));

  function draw() {
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    pts.forEach(p => {
      p.x += p.vx; if (p.x < 0) p.x = 1; if (p.x > 1) p.x = 0;
      p.y += p.vy; if (p.y < 0) p.y = 1; if (p.y > 1) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,0,0,${p.a})`;
      ctx.fill();
    });

    // Connection lines
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = (pts[i].x - pts[j].x) * W;
        const dy = (pts[i].y - pts[j].y) * H;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 100) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x * W, pts[i].y * H);
          ctx.lineTo(pts[j].x * W, pts[j].y * H);
          ctx.strokeStyle = `rgba(0,0,0,${(1 - d / 100) * 0.055})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();
