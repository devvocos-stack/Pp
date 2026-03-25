/* ===================================
   Navigation
=================================== */
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

navMenu.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('open'));
});

/* ===================================
   Scroll Animations
=================================== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Animate skill bars
      const fills = entry.target.querySelectorAll('.skill-card__fill');
      fills.forEach(fill => {
        const width = fill.dataset.width;
        fill.style.width = width + '%';
      });

      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.section-header, .about__grid, .skills__category, .project-card, .contact__grid').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Also observe individual skill cards for bar animations
document.querySelectorAll('.skills__category').forEach(el => {
  observer.observe(el);
});

/* ===================================
   Contact Form
=================================== */
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = '전송 중...';
  btn.disabled = true;

  // Simulate form submission
  setTimeout(() => {
    form.reset();
    btn.textContent = '메시지 보내기';
    btn.disabled = false;
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 4000);
  }, 1000);
});

/* ===================================
   Smooth Active Nav Link
=================================== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = '#818cf8';
    }
  });
});
