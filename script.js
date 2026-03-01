/* =====================================================
   HARITHGANI K — Portfolio JavaScript
   Features: Typing, Theme Toggle, Scroll Animations,
             IntersectionObserver, Skill Bars, Particles
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ══════════════════════════════════
  // 0. SCROLL PROGRESS BAR
  // ══════════════════════════════════
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress-bar';
  document.body.prepend(progressBar);

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  }

  // ══════════════════════════════════
  // 1. TYPED ROLE ANIMATION
  // ══════════════════════════════════
  const roles = [
    'Web Developer',
    'Front-End Dev',
    'React Developer',
    'UI/UX Enthusiast',
    'Freelancer'
  ];
  const typedEl = document.getElementById('typedRole');
  let roleIdx = 0, charIdx = 0, isDeleting = false;

  function typeRole() {
    const current = roles[roleIdx];
    if (isDeleting) {
      typedEl.textContent = current.substring(0, charIdx - 1);
      charIdx--;
    } else {
      typedEl.textContent = current.substring(0, charIdx + 1);
      charIdx++;
    }
    let speed = isDeleting ? 60 : 100;
    if (!isDeleting && charIdx === current.length) {
      speed = 1800; isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      speed = 300;
    }
    setTimeout(typeRole, speed);
  }
  typeRole();

  // ══════════════════════════════════
  // 2. NAVBAR SCROLL + ACTIVE LINK
  // ══════════════════════════════════
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('backToTop');

  function onScroll() {
    updateProgress();
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    backToTopBtn.classList.toggle('visible', window.scrollY > 400);

    // Active nav link
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 130) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ══════════════════════════════════
  // 3. HAMBURGER MENU
  // ══════════════════════════════════
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('navLinks');

  function closeMenu() {
    navLinksContainer.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = navLinksContainer.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      closeMenu();
    }
  });

  navLinks.forEach(link => link.addEventListener('click', closeMenu));

  // ══════════════════════════════════
  // 4. THEME TOGGLE (Dark / Light)
  // ══════════════════════════════════
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const THEME_KEY = 'hk-portfolio-theme';

  // Load saved theme or default to dark
  const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  html.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem(THEME_KEY, newTheme);

    // Animate toggle button spin
    themeToggle.style.transform = 'rotate(360deg) scale(1.2)';
    setTimeout(() => { themeToggle.style.transform = ''; }, 400);
  });

  // ══════════════════════════════════
  // 5. SCROLL ANIMATIONS — IntersectionObserver
  // ══════════════════════════════════
  const animatedEls = document.querySelectorAll('[data-animate]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.getAttribute('data-delay') || 0;

        // Apply inline delay if set
        if (!el.style.transitionDelay) {
          el.style.transitionDelay = delay + 'ms';
        }

        el.classList.add('in-view');
        observer.unobserve(el); // Only animate once
      }
    });
  }, {
    threshold: 0.12,        // Trigger when 12% visible
    rootMargin: '0px 0px -40px 0px'
  });

  animatedEls.forEach(el => observer.observe(el));

  // ══════════════════════════════════
  // 6. SKILL BAR ANIMATION
  // ══════════════════════════════════
  const skillSection = document.getElementById('skills');
  const skillBars = document.querySelectorAll('.skill-bar');
  let barsAnimated = false;

  const skillObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !barsAnimated) {
      skillBars.forEach((bar, i) => {
        const target = bar.getAttribute('data-width');
        setTimeout(() => { bar.style.width = target + '%'; }, i * 100);
      });
      barsAnimated = true;
      skillObserver.disconnect();
    }
  }, { threshold: 0.3 });

  if (skillSection) skillObserver.observe(skillSection);

  // ══════════════════════════════════
  // 7. BACK TO TOP BUTTON
  // ══════════════════════════════════
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ══════════════════════════════════
  // 8. CONTACT FORM
  // ══════════════════════════════════
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    btn.innerHTML = '<span>Sending...</span>';
    btn.disabled = true;

    setTimeout(() => {
      formSuccess.style.display = 'block';
      contactForm.reset();
      btn.innerHTML = `<span>Send Message</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="22" y1="2" x2="11" y2="13"/>
          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>`;
      btn.disabled = false;
      setTimeout(() => { formSuccess.style.display = 'none'; }, 4000);
    }, 1400);
  });

  // ══════════════════════════════════
  // 9. CURSOR GLOW (Desktop only)
  // ══════════════════════════════════
  if (window.innerWidth >= 768) {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
      position:fixed;width:18px;height:18px;
      background:radial-gradient(circle,rgba(124,58,237,0.7),transparent);
      border-radius:50%;pointer-events:none;z-index:9999;
      transform:translate(-50%,-50%);mix-blend-mode:screen;`;
    document.body.appendChild(cursor);

    const cursorOuter = document.createElement('div');
    cursorOuter.style.cssText = `
      position:fixed;width:38px;height:38px;
      border:1.5px solid rgba(124,58,237,0.35);
      border-radius:50%;pointer-events:none;z-index:9998;
      transform:translate(-50%,-50%);
      transition:width 0.2s,height 0.2s,border-color 0.2s;`;
    document.body.appendChild(cursorOuter);

    let mouseX = 0, mouseY = 0, oX = 0, oY = 0;
    document.addEventListener('mousemove', e => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });

    function animateCursor() {
      oX += (mouseX - oX) * 0.13;
      oY += (mouseY - oY) * 0.13;
      cursorOuter.style.left = oX + 'px';
      cursorOuter.style.top = oY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll('a, button, .skill-card, .cert-card, .project-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorOuter.style.width = '56px'; cursorOuter.style.height = '56px';
        cursorOuter.style.borderColor = 'rgba(124,58,237,0.7)';
      });
      el.addEventListener('mouseleave', () => {
        cursorOuter.style.width = '38px'; cursorOuter.style.height = '38px';
        cursorOuter.style.borderColor = 'rgba(124,58,237,0.35)';
      });
    });
  }

  // ══════════════════════════════════
  // 10. PARTICLE CANVAS (Stars)
  // ══════════════════════════════════
  const canvas = document.createElement('canvas');
  canvas.style.cssText =
    'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:0.35;';
  document.body.insertBefore(canvas, document.body.firstChild);
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  const PARTICLE_COUNT = 70;
  const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.4 + 0.3,
    dx: (Math.random() - 0.5) * 0.28,
    dy: (Math.random() - 0.5) * 0.28,
    alpha: Math.random() * 0.5 + 0.2,
    color: Math.random() > 0.5 ? '124,58,237' : '6,182,212'
  }));

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  // Smooth scroll for anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  console.log('%c🚀 Harithgani K Portfolio — Dark/Light + Scroll Animations Active!',
    'color:#7c3aed;font-size:16px;font-weight:bold;');
});
