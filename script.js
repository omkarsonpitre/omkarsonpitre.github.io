document.addEventListener('DOMContentLoaded', () => {
  const roles = ['Digital Marketer', 'YouTube SEO Specialist', 'Content Strategist', 'Video Editor', 'Graphic Designer'];
  let roleIndex = 0, charIndex = 0, deleting = false;
  const typewriter = document.getElementById('typewriter');
  function typeEffect() {
    if (!typewriter) return;
    const role = roles[roleIndex];
    typewriter.textContent = deleting ? role.slice(0, --charIndex) : role.slice(0, ++charIndex);
    let delay = deleting ? 50 : 100;
    if (!deleting && charIndex === role.length) { deleting = true; delay = 1600; }
    if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 400; }
    setTimeout(typeEffect, delay);
  }
  typeEffect();

  // Reference-inspired scroll reveals and restrained parallax motion.
  const motionTargets = document.querySelectorAll('.section-header, .about-grid > *, .skill-category, .work-card, .service-card, .work-panel, .contact-form, .contact-card-highlight, .footer-container');
  motionTargets.forEach((item, index) => {
    item.classList.add('motion-item');
    item.style.setProperty('--motion-delay', `${Math.min(index % 6, 5) * 70}ms`);
  });
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    motionTargets.forEach(item => revealObserver.observe(item));
  } else {
    motionTargets.forEach(item => item.classList.add('is-visible'));
  }
  const glowLayers = document.querySelectorAll('.glow');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      glowLayers.forEach((glow, index) => { glow.style.transform = `translate3d(0, ${scrollY * (index + 1) * 0.018}px, 0)`; });
      ticking = false;
    });
  }, { passive: true });

  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('nav-menu');
  document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => { toggle?.classList.remove('active'); menu?.classList.remove('active'); }));
  toggle?.addEventListener('click', () => { toggle.classList.toggle('active'); menu.classList.toggle('active'); });

  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    sections.forEach(section => {
      const link = document.querySelector(`.nav-list a[href="#${section.id}"]`);
      if (link) link.classList.toggle('active', y >= section.offsetTop - 150 && y < section.offsetTop + section.offsetHeight - 150);
    });
    const nav = document.getElementById('navbar');
    if (nav) { nav.style.background = y > 50 ? 'rgba(9, 10, 15, 0.95)' : 'rgba(9, 10, 15, 0.8)'; nav.style.boxShadow = y > 50 ? '0 10px 30px rgba(0,0,0,.5)' : 'none'; }
  });
  const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll('.work-tab').forEach(tab => tab.addEventListener('click', () => {
    const target = tab.dataset.workTab;
    document.querySelectorAll('.work-tab').forEach(item => item.classList.toggle('active', item === tab));
    document.querySelectorAll('.work-panel').forEach(panel => panel.classList.toggle('active', panel.dataset.workPanel === target));
    if (target === 'video-editing') {
      document.querySelectorAll('.work-panel[data-work-panel="video-editing"] .short-thumb-img').forEach(image => {
        image.loading = 'eager';
        image.fetchPriority = 'high';
      });
    }
  }));

  document.querySelectorAll('.short-card').forEach(card => card.addEventListener('click', () => openVideoModal(card.dataset.video, card.dataset.title)));
  document.querySelectorAll('[data-lightbox]').forEach(item => item.addEventListener('click', () => openImageLightbox(item.dataset.lightbox, item.dataset.caption)));
  document.querySelectorAll('[data-resume-open]').forEach(button => button.addEventListener('click', openResumeModal));
  document.querySelectorAll('[data-resume-close]').forEach(button => button.addEventListener('click', closeResumeModal));
  document.querySelector('[data-lightbox-close]')?.addEventListener('click', closeImageLightbox);
  document.getElementById('resume-modal')?.addEventListener('click', e => { if (e.target.id === 'resume-modal') closeResumeModal(); });
  document.getElementById('image-lightbox')?.addEventListener('click', e => { if (e.target.id === 'image-lightbox') closeImageLightbox(); });
  initGraphicDesignCarousel();
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeResumeModal(); closeImageLightbox(); closeVideoModal(); } });
});

function openResumeModal() { const modal = document.getElementById('resume-modal'); if (modal) { modal.classList.add('active'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; document.getElementById('resume-name')?.focus(); } }
function closeResumeModal() { const modal = document.getElementById('resume-modal'); if (modal) { modal.classList.remove('active'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; } }
function downloadResume() { const link = document.createElement('a'); link.href = 'assets/Omkar_Sonpitre_Resume.pdf'; link.download = 'Omkar_Sonpitre_Resume.pdf'; document.body.appendChild(link); link.click(); link.remove(); closeResumeModal(); }
function openVideoModal(videoId, title) { let modal = document.getElementById('video-modal'); if (!modal) { modal = document.createElement('div'); modal.id = 'video-modal'; modal.className = 'modal-overlay'; modal.innerHTML = '<div class="video-modal-card"><button class="modal-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button><h3 id="video-modal-title"></h3><div class="video-frame"><iframe id="video-iframe" title="Video player" allow="autoplay; encrypted-media" allowfullscreen></iframe></div></div>'; document.body.appendChild(modal); modal.querySelector('.modal-close').addEventListener('click', closeVideoModal); modal.addEventListener('click', e => { if (e.target === modal) closeVideoModal(); }); } modal.querySelector('#video-iframe').src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`; modal.querySelector('#video-modal-title').textContent = title || 'Video'; modal.classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeVideoModal() { const modal = document.getElementById('video-modal'); if (modal) { modal.querySelector('#video-iframe').src = ''; modal.classList.remove('active'); document.body.style.overflow = ''; } }
function openImageLightbox(src, caption) { const modal = document.getElementById('image-lightbox'); if (modal) { document.getElementById('lightbox-img').src = src; document.getElementById('lightbox-caption').textContent = caption || ''; modal.classList.add('active'); document.body.style.overflow = 'hidden'; } }
function closeImageLightbox() { const modal = document.getElementById('image-lightbox'); if (modal) { modal.classList.remove('active'); document.getElementById('lightbox-img').src = ''; document.body.style.overflow = ''; } }


function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const name = document.getElementById('contact-name').value.trim();
  const company = document.getElementById('contact-company').value.trim();
  const service = document.getElementById('contact-service').value;
  const email = document.getElementById('contact-email').value.trim();
  const message = document.getElementById('contact-message').value.trim();
  const text = `New Portfolio Contact%0A%0AName: ${encodeURIComponent(name)}%0ACompany: ${encodeURIComponent(company)}%0AService: ${encodeURIComponent(service)}%0AEmail: ${encodeURIComponent(email)}%0AMessage: ${encodeURIComponent(message)}`;
  window.open(`https://wa.me/918999667962?text=${text}`, '_blank', 'noopener');
  form.reset();
}



function showWorkPanel(target) {
  document.querySelectorAll('.work-tab').forEach(tab => {
    const active = tab.dataset.workTab === target;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.work-panel').forEach(panel => panel.classList.toggle('active', panel.dataset.workPanel === target));
}


async function handleResumeSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById('resume-status');
  const name = document.getElementById('resume-name')?.value.trim() || '';
  const company = document.getElementById('resume-company')?.value.trim() || '';
  const email = document.getElementById('resume-email')?.value.trim() || '';
  if (button) { button.disabled = true; button.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Downloading Resume...'; }
  const body = JSON.stringify({ name, company, email });
  try {
    await fetch(form.action, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
    if (status) status.textContent = 'Details saved. Your resume is downloading...';
    if (button) button.innerHTML = '<i class="fa-solid fa-check"></i> Saved — Downloading...';
    downloadResume();
  } catch (error) {
    if (status) status.textContent = 'Resume downloaded. Please try the form again if details do not appear in the Sheet.';
    if (button) button.innerHTML = '<i class="fa-solid fa-download"></i> Download Resume';
    downloadResume();
  }
}

function initGraphicDesignCarousel() {
  const carousel = document.querySelector('[data-design-carousel]');
  const track = carousel?.querySelector('[data-design-track]');
  if (!carousel || !track) return;
  const slides = [...track.querySelectorAll('.design-card')];
  const total = 5;
  let active = total;
  let timer = null;
  let paused = false;
  const currentLabel = carousel.querySelector('[data-design-current]');
  const setTransform = (animate = true) => {
    track.style.transition = animate ? '' : 'none';
    const slide = slides[active];
    if (!slide) return;
    const offset = slide.offsetLeft - (track.parentElement.clientWidth - slide.offsetWidth) / 2;
    track.style.transform = `translateX(${-offset}px)`;
    slides.forEach((item, index) => item.classList.toggle('is-active', index === active));
    if (currentLabel) currentLabel.textContent = String((active % total) + 1);
  };
  const normalize = () => {
    if (active >= total * 2) { active -= total; setTransform(false); requestAnimationFrame(() => setTransform(true)); }
    if (active < total) { active += total; setTransform(false); requestAnimationFrame(() => setTransform(true)); }
  };
  const move = (direction) => { active += direction; setTransform(true); window.setTimeout(normalize, 680); };
  const start = () => { if (!paused) { window.clearInterval(timer); timer = window.setInterval(() => move(1), 5000); } };
  const pause = () => { paused = true; window.clearInterval(timer); carousel.classList.add('is-paused'); };
  slides.forEach(slide => slide.addEventListener('click', pause));
  carousel.querySelector('.carousel-arrow-prev')?.addEventListener('click', () => { pause(); move(-1); });
  carousel.querySelector('.carousel-arrow-next')?.addEventListener('click', () => { pause(); move(1); });
  carousel.addEventListener('mouseenter', () => window.clearInterval(timer));
  carousel.addEventListener('mouseleave', start);
  window.addEventListener('resize', () => setTransform(false));
  setTransform(false);
  start();
}
