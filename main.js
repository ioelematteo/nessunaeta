/* ═══════════════════════════════════════════════════════════════
   NESSUNA ETÀ — main.js
   - Scroll reveal (Intersection Observer)
   - Nav scroll behavior
   - Mobile menu toggle
   - Newsletter submit
   - Smooth scroll for anchor links
═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Scroll Reveal ────────────────────────────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve after reveal for performance
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => {
    revealObserver.observe(el);
  });

  /* ── Nav: scroll state ────────────────────────────────────── */
  const nav = document.getElementById('nav');

  const updateNav = () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ── Mobile Menu Toggle ───────────────────────────────────── */
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks   = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', isOpen);
      menuToggle.setAttribute('aria-label', isOpen ? 'Chiudi menu' : 'Apri menu');
      // Prevent body scroll when menu is open
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Apri menu');
        document.body.style.overflow = '';
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        menuToggle.focus();
      }
    });
  }

  /* ── Smooth scroll for anchor links ──────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = nav ? nav.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── Newsletter Submit ────────────────────────────────────── */
  const nlSubmit = document.getElementById('nl-submit');

  if (nlSubmit) {
    nlSubmit.addEventListener('click', () => {
      const emailInput = document.querySelector('.nl-input[type="email"]');
      const nameInput  = document.querySelector('.nl-input[type="text"]');

      if (!emailInput) return;

      const email = emailInput.value.trim();
      const name  = nameInput ? nameInput.value.trim() : '';

      // Simple email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email || !emailRegex.test(email)) {
        emailInput.style.borderBottomColor = '#C4887A';
        emailInput.focus();
        setTimeout(() => { emailInput.style.borderBottomColor = ''; }, 2500);
        return;
      }

      // Success state
      const greeting = name ? `Benvenuta, ${name.split(' ')[0]}` : 'Benvenuta';
      nlSubmit.textContent = `${greeting} ✓`;
      nlSubmit.style.background = 'var(--gold)';
      nlSubmit.disabled = true;

      if (emailInput) { emailInput.value = ''; emailInput.disabled = true; }
      if (nameInput)  { nameInput.value  = ''; nameInput.disabled  = true; }
    });
  }

  /* ── Parallax: hero orb on scroll ────────────────────────── */
  const heroOrb = document.querySelector('.hero-orb');
  const heroBotanical = document.querySelector('.hero-botanical');

  if (heroOrb) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          const speed = 0.18;
          if (scrolled < window.innerHeight) {
            heroOrb.style.transform = `translateY(${scrolled * speed}px)`;
            if (heroBotanical) {
              heroBotanical.style.transform = `translateY(${scrolled * speed * 0.6}px)`;
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ── Social dock: hide when footer visible ────────────────── */
  const socialDock = document.querySelector('.social-dock');
  const footer     = document.getElementById('footer');

  if (socialDock && footer) {
    const dockObserver = new IntersectionObserver(
      ([entry]) => {
        socialDock.style.opacity = entry.isIntersecting ? '0' : '';
        socialDock.style.pointerEvents = entry.isIntersecting ? 'none' : '';
      },
      { threshold: 0.1 }
    );
    dockObserver.observe(footer);
  }

  /* ── Cursor enhancement (desktop only) ────────────────────── */
  if (window.matchMedia('(pointer: fine)').matches) {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
      position: fixed; z-index: 9999; pointer-events: none;
      width: 8px; height: 8px; border-radius: 50%;
      background: var(--gold, #B89068);
      transform: translate(-50%,-50%);
      transition: transform .15s ease, width .2s ease, height .2s ease, opacity .3s;
      mix-blend-mode: screen; opacity: 0;
    `;
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0;
    let raf;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.opacity = '1';
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        cursor.style.left = mouseX + 'px';
        cursor.style.top  = mouseY + 'px';
      });
    });

    // Grow cursor on interactive elements
    document.querySelectorAll('a, button, .ig-post, .event-card').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width  = '20px';
        cursor.style.height = '20px';
        cursor.style.opacity = '0.6';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width  = '8px';
        cursor.style.height = '8px';
        cursor.style.opacity = '1';
      });
    });

    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
    });
  }

})();
