/* =============================================
   EMBER & CRUMB - script.js
   ============================================= */

'use strict';

/* ---- LENIS SMOOTH SCROLL ---- */
let lenis;
try {
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.2, lerp: 0.08, smooth: true });
    function rafLoop(time) { lenis.raf(time); requestAnimationFrame(rafLoop); }
    requestAnimationFrame(rafLoop);
    if (typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }
} catch(e) { console.warn('Lenis:', e); }

/* ---- CUSTOM CURSOR ---- */
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
const isMobile = window.matchMedia('(max-width: 768px)').matches;

if (!isMobile && cursor && cursorDot) {
  let mx = 0, my = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursorDot.style.left = mx + 'px'; cursorDot.style.top = my + 'px'; });
  (function raf() { cx += (mx - cx) * 0.12; cy += (my - cy) * 0.12; cursor.style.left = cx + 'px'; cursor.style.top = cy + 'px'; requestAnimationFrame(raf); })();
  document.querySelectorAll('a, button, .menu-card, .masonry-item, .tab-btn, .film-img').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('is-hovering');
      cursorDot.classList.add('is-hovering');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-hovering');
      cursorDot.classList.remove('is-hovering');
    });
  });
  document.querySelectorAll('p, h1, h2, h3, h4, span, label, em').forEach(el => {
    el.addEventListener('mouseenter', (e) => {
      if (!el.closest('a, button, .menu-card, .masonry-item, .tab-btn, .film-img')) {
        cursor.classList.add('is-text');
      }
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-text');
    });
  });
}

/* ---- NAV LOAD ANIMATION ---- */
if (typeof gsap !== 'undefined') {
  const navLogo = document.getElementById('navLogo');
  const navLinks = document.querySelectorAll('.nav-link');
  const navCta = document.getElementById('navCta');
  if (navLogo) {
    gsap.set([navLogo, navCta], { opacity: 0, y: -10 });
    gsap.set(navLinks, { opacity: 0, y: -8 });
    gsap.to(navLogo, { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' });
    gsap.to(navLinks, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, delay: 0.4, ease: 'power3.out' });
    gsap.to(navCta, { opacity: 1, y: 0, duration: 0.6, delay: 0.9, ease: 'power3.out' });
  }

  /* ---- GSAP SCROLL ANIMATIONS ---- */
  gsap.registerPlugin(ScrollTrigger);

  // HERO PIN
  const heroWrapper = document.getElementById('heroWrapper');
  if (heroWrapper) {
    gsap.timeline({
      scrollTrigger: { trigger: heroWrapper, start: 'top top', end: '+=100%', scrub: true, pin: true, pinSpacing: true }
    }).to('.hero-left', { opacity: 0, scale: 0.95, duration: 1 }, 0)
      .to('.hero-right', { opacity: 0, x: 60, duration: 1 }, 0);

    if (!isMobile) {
      gsap.to('#heroImg1', { y: -60, scrollTrigger: { trigger: heroWrapper, scrub: 1, start: 'top top', end: 'bottom top' } });
      gsap.to('#heroImg2', { y: -100, scrollTrigger: { trigger: heroWrapper, scrub: 1.5, start: 'top top', end: 'bottom top' } });
      gsap.to('#heroImg3', { y: -40, scrollTrigger: { trigger: heroWrapper, scrub: 0.8, start: 'top top', end: 'bottom top' } });
    }
  }

  // SECTION REVEALS
  ['#story', '#menu', '#gallery', '#testimonials', '#newsletter', '#reservations', '#experience'].forEach(sel => {
    const el = document.querySelector(sel);
    if (!el) return;
    const kids = el.querySelectorAll('.section-label, h2, h3, .story-body, .stat-item, .menu-card, .test-card, .newsletter-left, .newsletter-right');
    gsap.set(kids, { opacity: 0, y: 40 });
    ScrollTrigger.create({
      trigger: el, start: 'top 80%',
      onEnter: () => gsap.to(kids, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' })
    });
  });

  // STORY IMAGES
  const storyImgMain = document.getElementById('storyImgMain');
  if (storyImgMain) {
    gsap.from(storyImgMain, { scale: 1.1, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: storyImgMain, start: 'top 80%' } });
    gsap.from('#storyImgSecondary', { y: 60, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out', scrollTrigger: { trigger: storyImgMain, start: 'top 80%' } });
  }

  // MASONRY STAGGER
  document.querySelectorAll('.masonry-item').forEach((item, i) => {
    const dir = item.dataset.dir;
    const from = dir === 'left' ? { x: -60, opacity: 0 } : dir === 'scale' ? { scale: 0.85, opacity: 0 } : { y: 60, opacity: 0 };
    gsap.from(item, { ...from, duration: 0.9, ease: 'power3.out', delay: (i % 3) * 0.08, scrollTrigger: { trigger: item, start: 'top 90%' } });
  });

  // MENU CARDS
  const menuCards = document.querySelectorAll('.menu-card');
  gsap.set(menuCards, { opacity: 0, y: 50 });
  ScrollTrigger.create({
    trigger: '#menu', start: 'top 70%',
    onEnter: () => gsap.to(menuCards, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' })
  });

  // PARALLAX
  if (!isMobile) {
    const newsletterBg = document.querySelector('.newsletter-bg');
    if (newsletterBg) gsap.to(newsletterBg, { yPercent: -20, ease: 'none', scrollTrigger: { trigger: '.newsletter-section', start: 'top bottom', end: 'bottom top', scrub: true } });
    const resBg = document.querySelector('.reservations-bg-img');
    if (resBg) gsap.to(resBg, { yPercent: -15, ease: 'none', scrollTrigger: { trigger: '.reservations-section', start: 'top bottom', end: 'bottom top', scrub: true } });
  }
}

/* ---- EXPERIENCE STICKY SCROLL ---- */
(function() {
  const section = document.querySelector('.experience-section');
  const panels = document.querySelectorAll('.exp-panel');
  const images = document.querySelectorAll('.exp-image');
  const fill = document.getElementById('expProgressFill');
  if (!section || !panels.length) return;

  if (isMobile) {
    panels.forEach(p => { p.style.display = 'block'; p.style.marginBottom = '40px'; });
    images.forEach(img => { img.style.display = 'block'; img.style.height = '280px'; img.style.opacity = '1'; img.style.marginBottom = '20px'; });
    document.querySelector('.experience-inner').style.flexDirection = 'column';
    return;
  }

  let cur = 0;
  function setPanel(i) {
    if (i === cur && panels[i].classList.contains('active')) return;
    panels.forEach(p => p.classList.remove('active'));
    images.forEach(img => img.classList.remove('active'));
    if (panels[i]) panels[i].classList.add('active');
    if (images[i]) images[i].classList.add('active');
    cur = i;
  }

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.create({
      trigger: section, start: 'top top', end: () => "+=" + (panels.length * window.innerHeight),
      pin: true, scrub: 0.5,
      anticipatePin: 1,
      pinSpacing: false,
      onLeave: () => gsap.set(panels, { opacity: 0, immediateRender: false }),
      onEnterBack: () => gsap.set(panels, { clearProps: 'opacity' }),
      onUpdate: self => {
        if (fill) fill.style.height = (self.progress * 100) + '%';
        setPanel(Math.min(Math.floor(self.progress * 3), 2));
      }
    });
  }
})();

/* ---- NAV SCROLL STYLE ---- */
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.style.background = 'rgba(26,18,8,0.95)';
      nav.style.backdropFilter = 'blur(12px)';
      nav.style.padding = '14px 60px';
    } else {
      nav.style.background = 'transparent';
      nav.style.backdropFilter = 'none';
      nav.style.padding = '28px 60px';
    }
  }, { passive: true });
}

/* ---- SMOOTH NAV LINKS ---- */
const transitionLine = document.getElementById('transitionLine');
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    document.getElementById('mobileNavOverlay')?.classList.remove('open');
    if (transitionLine) {
      transitionLine.style.transition = 'left 0.4s ease';
      transitionLine.style.left = '0';
      setTimeout(() => {
        if (lenis) lenis.scrollTo(target, { duration: 1.2 });
        else target.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => { transitionLine.style.left = '100%'; setTimeout(() => { transitionLine.style.transition = 'none'; transitionLine.style.left = '-100%'; }, 400); }, 100);
      }, 350);
    } else {
      if (lenis) lenis.scrollTo(target, { duration: 1.2 });
      else target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ---- HAMBURGER ---- */
const hamburger = document.getElementById('navHamburger');
const mobileOverlay = document.getElementById('mobileNavOverlay');
const mobileClose = document.getElementById('mobileNavClose');
if (hamburger) hamburger.addEventListener('click', () => mobileOverlay?.classList.add('open'));
if (mobileClose) mobileClose.addEventListener('click', () => mobileOverlay?.classList.remove('open'));

/* ---- MENU FILTER ---- */
const menuTabs = document.getElementById('menuTabs');
const menuGrid = document.getElementById('menuGrid');
if (menuTabs && menuGrid) {
  menuTabs.addEventListener('click', e => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    const cards = menuGrid.querySelectorAll('.menu-card');
    const fn = () => {
      cards.forEach(c => c.classList.toggle('hidden', filter !== 'all' && c.dataset.category !== filter));
      const vis = menuGrid.querySelectorAll('.menu-card:not(.hidden)');
      if (typeof gsap !== 'undefined') gsap.fromTo(vis, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.08, ease: 'power3.out' });
    };
    if (typeof gsap !== 'undefined') gsap.to(cards, { opacity: 0, scale: 0.95, duration: 0.2, ease: 'power2.in', onComplete: fn });
    else fn();
  });
}

/* ---- TESTIMONIALS CAROUSEL ---- */
(function() {
  const track = document.getElementById('testTrack');
  if (!track) return;
  const cards = track.querySelectorAll('.test-card');
  const total = cards.length;
  let cur = 0;
  const pct = isMobile ? 93 : 35.4;
  const gap = isMobile ? 3 : 2.2;
  let autoplay;

  function goTo(i) {
    cur = ((i % total) + total) % total;
    track.style.transform = 'translateX(-' + (cur * (pct + gap)) + '%)';
    track.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.1, 0.25, 1)';
  }
  function start() { autoplay = setInterval(() => goTo(cur + 1), 4000); }
  start();
  track.addEventListener('mouseenter', () => clearInterval(autoplay));
  track.addEventListener('mouseleave', start);
  let tx = 0;
  track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => { if (Math.abs(tx - e.changedTouches[0].clientX) > 40) goTo(tx > e.changedTouches[0].clientX ? cur + 1 : cur - 1); }, { passive: true });
})();

/* ---- STATS COUNTER ---- */
(function() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      const dec = parseInt(el.dataset.decimals || 0);
      const t0 = performance.now();
      (function tick(now) {
        const p = Math.min((now - t0) / 1800, 1);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * e).toFixed(dec);
        if (p < 1) requestAnimationFrame(tick);
      })(performance.now());
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
})();

/* ---- FILMSTRIP DRAG ---- */
(function() {
  const wrap = document.querySelector('.filmstrip-wrap');
  if (!wrap) return;
  let down = false, startX = 0, scrollL = 0, velX = 0, lastX = 0, raf;
  wrap.addEventListener('mousedown', e => { down = true; startX = e.pageX - wrap.offsetLeft; scrollL = wrap.scrollLeft; lastX = e.pageX; cancelAnimationFrame(raf); });
  wrap.addEventListener('mouseleave', () => { down = false; momentum(); });
  wrap.addEventListener('mouseup', () => { down = false; momentum(); });
  wrap.addEventListener('mousemove', e => {
    if (!down) return; e.preventDefault();
    velX = e.pageX - lastX; lastX = e.pageX;
    wrap.scrollLeft = scrollL - (e.pageX - wrap.offsetLeft - startX) * 1.5;
  });
  wrap.addEventListener('touchstart', e => { startX = e.touches[0].pageX; scrollL = wrap.scrollLeft; }, { passive: true });
  wrap.addEventListener('touchmove', e => { wrap.scrollLeft = scrollL - (e.touches[0].pageX - startX); }, { passive: true });
  function momentum() { if (Math.abs(velX) < 0.5) return; velX *= 0.94; wrap.scrollLeft -= velX; raf = requestAnimationFrame(momentum); }
})();

/* ---- FORMS ---- */
document.getElementById('resForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = document.getElementById('resSubmit');
  btn.classList.add('submitted');
  setTimeout(() => btn.classList.remove('submitted'), 5000);
});

document.getElementById('newsletterForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-subscribe');
  const orig = btn.textContent;
  btn.textContent = 'SUBSCRIBED!';
  btn.style.background = '#4a7c59';
  setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 3000);
});
