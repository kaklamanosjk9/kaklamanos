/* Law Office of James Kaklamanos — Site Interactions */

// Navbar scroll
const nav = document.getElementById('mainNav');
if (nav && !nav.classList.contains('scrolled')) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Mobile nav
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });
  navMenu.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navMenu.classList.remove('open');
    })
  );
}

// Scroll animations
const animEls = document.querySelectorAll('.anim-on-scroll');
if (animEls.length && 'IntersectionObserver' in window) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '-40px 0px' });
  animEls.forEach(el => obs.observe(el));
}

// Smooth anchors
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const el = document.querySelector(id);
    if (el) {
      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY - (nav ? nav.offsetHeight : 0) - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// Contact form (mailto)
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`Website Inquiry — ${data.get('service') || 'General'}`);
    let body = 'NEW INQUIRY FROM WEBSITE\n========================\n\n';
    for (const [k, v] of data.entries()) { if (v) body += `${k}: ${v}\n`; }
    body += '\n========================\nSent from realestatelawyernh.com';
    window.location.href = `mailto:jk@jk9.com?subject=${subject}&body=${encodeURIComponent(body)}`;
    setTimeout(() => {
      form.style.display = 'none';
      const t = document.querySelector('.form-title'); if (t) t.style.display = 'none';
      const s = document.getElementById('formSuccess'); if (s) s.classList.add('active');
    }, 500);
  });
}
