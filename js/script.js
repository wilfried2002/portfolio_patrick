/* ============================================================
   WATSON SERVICES — Portfolio JavaScript
   DJOFANG NGANKOU PATRICK
   ============================================================ */

'use strict';

/* ─── Navbar scroll ────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();

/* ─── Active nav link on scroll ──────────────────────────────── */
const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav-link');
function updateActiveNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(l => l.classList.remove('active'));
      const match = document.querySelector(`.nav-link[href="#${sec.id}"]`);
      if (match) match.classList.add('active');
    }
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ─── Hamburger Menu ─────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open');
  document.body.style.overflow = navLinksEl.classList.contains('open') ? 'hidden' : '';
});
navLinksEl.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
    document.body.style.overflow = '';
  });
});
// Close on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ─── Hero Canvas Particles ──────────────────────────────────── */
(function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const PARTICLE_COUNT = 60;
  const particles = [];

  function randBetween(a, b) { return a + Math.random() * (b - a); }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: randBetween(1, 3),
      dx: randBetween(-.3, .3),
      dy: randBetween(-.3, .3),
      alpha: randBetween(.15, .6),
      color: Math.random() > .5 ? '37,99,235' : '245,158,11'
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      if (p.x < 0 || p.x > canvas.width)  p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(37,99,235,${.12 * (1 - dist / 100)})`;
          ctx.lineWidth = .5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ─── Scroll Reveal ──────────────────────────────────────────── */
const revealElements = document.querySelectorAll('[data-reveal], [data-reveal-right]');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealElements.forEach(el => revealObs.observe(el));

/* Add reveal attrs to section children */
document.querySelectorAll('.section').forEach(sec => {
  sec.querySelectorAll('.srv-card, .pf-item, .sk-item, .aval, .ct-card, .cv-block, .tool-badge').forEach((el, i) => {
    if (!el.hasAttribute('data-reveal') && !el.hasAttribute('data-reveal-right')) {
      el.style.transitionDelay = `${i * 60}ms`;
      el.setAttribute('data-reveal', '');
      revealObs.observe(el);
    }
  });
});

/* ─── Counter Animation ──────────────────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(ease * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
const counterEls = document.querySelectorAll('.hstat-n[data-target]');
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObs.unobserve(entry.target);
    }
  });
}, { threshold: .5 });
counterEls.forEach(el => counterObs.observe(el));

/* ─── Skill Bars ─────────────────────────────────────────────── */
const skillFills = document.querySelectorAll('.sk-fill[data-w]');
const skillObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.w + '%';
      skillObs.unobserve(entry.target);
    }
  });
}, { threshold: .3 });
skillFills.forEach(el => skillObs.observe(el));

/* ─── Portfolio Filter ───────────────────────────────────────── */
const filterBtns = document.querySelectorAll('.pf-filter');
const pfItems    = document.querySelectorAll('.pf-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    pfItems.forEach(item => {
      const cats = item.dataset.cat || '';
      if (filter === 'all' || cats.includes(filter)) {
        item.classList.remove('hidden');
        item.style.animation = 'fadeInUp .4s ease forwards';
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// Add the fadeInUp keyframe dynamically
const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes fadeInUp {
    from { opacity:0; transform:translateY(20px); }
    to   { opacity:1; transform:translateY(0);    }
  }
`;
document.head.appendChild(styleEl);

/* ─── Lightbox ───────────────────────────────────────────────── */
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lb-img');
const lbTitle   = document.getElementById('lb-title');
const lbClose   = document.getElementById('lb-close');
const lbPrev    = document.getElementById('lb-prev');
const lbNext    = document.getElementById('lb-next');
const lbBg      = document.getElementById('lb-backdrop');

let lbImages    = [];
let lbCurrent   = 0;

function buildLbImages() {
  lbImages = [];
  document.querySelectorAll('.pf-item:not(.hidden) .pf-view').forEach(btn => {
    lbImages.push({ src: btn.dataset.src, title: btn.dataset.title });
  });
}

function openLightbox(btn, index) {
  buildLbImages();
  lbCurrent = index;
  lbImg.src = lbImages[lbCurrent].src;
  lbTitle.textContent = lbImages[lbCurrent].title;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  lbImg.src = '';
}

function lbNav(dir) {
  lbCurrent = (lbCurrent + dir + lbImages.length) % lbImages.length;
  lbImg.style.opacity = '0';
  setTimeout(() => {
    lbImg.src = lbImages[lbCurrent].src;
    lbTitle.textContent = lbImages[lbCurrent].title;
    lbImg.style.opacity = '1';
  }, 200);
}

// Bind view buttons
document.querySelectorAll('.pf-view').forEach((btn, index) => {
  btn.addEventListener('click', () => {
    buildLbImages();
    // Find the index in current visible images
    const visibleBtns = Array.from(document.querySelectorAll('.pf-item:not(.hidden) .pf-view'));
    const visIdx = visibleBtns.indexOf(btn);
    openLightbox(btn, Math.max(visIdx, 0));
  });
});

lbClose.addEventListener('click', closeLightbox);
lbBg.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', () => lbNav(-1));
lbNext.addEventListener('click', () => lbNav(1));

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  lbNav(-1);
  if (e.key === 'ArrowRight') lbNav(1);
});

// Transition for lb-img
lbImg.style.transition = 'opacity .2s ease';

/* ─── Contact Form ───────────────────────────────────────────── */
function handleFormSubmit(e) {
  e.preventDefault();
  const form    = document.getElementById('contact-form');
  const btn     = form.querySelector('button[type="submit"]');
  const success = document.getElementById('cf-success');

  btn.textContent = 'Envoi en cours...';
  btn.disabled = true;

  // Simulate send (replace with real endpoint like FormSpree)
  setTimeout(() => {
    success.style.display = 'block';
    form.reset();
    btn.textContent = 'Envoyer le Message';
    btn.disabled = false;
    setTimeout(() => { success.style.display = 'none'; }, 6000);
  }, 1500);
}

/* ─── Smooth scroll for older browsers ─────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── Tilt effect on service cards (desktop only) ────────────── */
if (window.matchMedia('(min-width: 768px)').matches) {
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width  / 2;
      const cy = rect.height / 2;
      const rx = (y - cy) / cy * -6;
      const ry = (x - cx) / cx *  6;
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ─── Back to top visibility ─────────────────────────────────── */
const backTop = document.getElementById('back-top');
if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.style.opacity = window.scrollY > 400 ? '1' : '0';
    backTop.style.pointerEvents = window.scrollY > 400 ? 'all' : 'none';
  }, { passive: true });
  backTop.style.opacity = '0';
}

/* ─── Init reveal for hero elements ─────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelector('[data-reveal]')?.classList.add('revealed');
    document.querySelector('[data-reveal-right]')?.classList.add('revealed');
  }, 200);
});
