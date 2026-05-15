const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-menu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('open');
  });
}

// Activate CSS animations when the document is ready
document.addEventListener('DOMContentLoaded', () => {
  // mark page as loaded so CSS animations can run
  document.body.classList.add('is-loaded');

  // reveal elements when they enter the viewport
  const revealSelector = '.card, .project-card, .skill-panel, .bio-item, .contact-form, .section-heading, .hero-copy, .hero-image-card';
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(revealSelector).forEach(el => observer.observe(el));
});
