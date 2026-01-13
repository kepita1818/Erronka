(() => {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav__link');

  // Menú móvil
  function setNav(open) {
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      setNav(open);
    });

    navLinks.forEach(a => {
      a.addEventListener('click', () => setNav(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setNav(false);
    });
  }

  // Contadores del hero (suave)
  const counters = document.querySelectorAll('[data-count]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateCount(el, to, ms = 900) {
    if (reduceMotion) {
      el.textContent = String(to);
      return;
    }
    const start = 0;
    const t0 = performance.now();

    function tick(t) {
      const p = Math.min((t - t0) / ms, 1);
      const val = Math.round(start + (to - start) * p);
      el.textContent = String(val);
      if (p < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      counters.forEach(el => {
        const to = Number(el.getAttribute('data-count') || '0');
        animateCount(el, to);
      });
      observer.disconnect();
    });
  }, { threshold: 0.35 });

  const hero = document.querySelector('.hero');
  if (hero) observer.observe(hero);

  // Form submit (demo): no recarga, muestra confirmación
  const form = document.getElementById('lead-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      console.log('Lead demo:', data);
      form.reset();
      alert('Solicitud enviada (demo). En una fase posterior se conectará a tu backend/JSON-server.');
    });
  }
})();
