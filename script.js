(() => {
  'use strict';

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CONTACT_EMAIL = 'sayamkumtale@gmail.com';

  // Project case-study data for modal view (set liveUrl / githubUrl when published)
  const PROJECTS_DATA = {
    laptop: {
      index: '01',
      category: 'Frontend Web Application',
      title: 'Laptop E-Commerce Shop',
      image: './assets/project-laptop.jpg',
      alt: 'Laptop E-Commerce Shop dark interface preview',
      summary:
        'A responsive laptop storefront featuring product browsing, shopping cart management, user authentication, and instant search and filtering.',
      technologies: ['React JS', 'JavaScript ES6', 'CSS3', 'Mock API'],
      features: [
        'Product listing and shopping cart',
        'User authentication',
        'Dynamic search and filtering',
        'Responsive UI',
        'Mock backend integration',
      ],
      liveUrl: null,
      githubUrl: null,
    },
    ultracore: {
      index: '02',
      category: 'Full-Stack Web Platform',
      title: 'Ultra Core E-Commerce Website',
      image: './assets/project-ultracore.jpg',
      alt: 'Ultra Core E-Commerce Website dual customer and admin interface preview',
      summary:
        'A dual-panel e-commerce system separating customer shopping workflows from dedicated administrator product and order management tools.',
      technologies: ['ASP.NET', 'SQL', 'HTML5', 'CSS3'],
      features: [
        'Separate customer and admin panels',
        'Product browsing and cart management',
        'Order handling',
        'Customer feedback',
        'Admin product management',
      ],
      liveUrl: null,
      githubUrl: null,
    },
    showroom: {
      index: '03',
      category: 'Collaborative Team Project',
      title: 'Car Showroom Management System',
      image: './assets/project-showroom.jpg',
      alt: 'Car Showroom Management System dark studio preview',
      summary:
        'A collaborative showroom operations web application built to organize vehicle inventory, customer records, and sales transactions.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Team Project'],
      features: [
        'Car inventory management',
        'Customer data management',
        'Sales records management',
        'Team project',
      ],
      liveUrl: null,
      githubUrl: null,
    },
  };

  // Intro Loader
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(
      () => {
        loader.classList.add('is-hidden');
      },
      REDUCED_MOTION ? 120 : 850
    );
  }

  // Footer copyright year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky Header & Active Section Scroll Spy
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));
  const sections = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateScrollUI() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    }

    const scrollPos = window.scrollY + window.innerHeight * 0.34;
    let activeId = sections[0] ? sections[0].id : 'home';

    for (let i = sections.length - 1; i >= 0; i -= 1) {
      if (sections[i].offsetTop <= scrollPos) {
        activeId = sections[i].id;
        break;
      }
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute('href');
      link.classList.toggle('is-active', target === `#${activeId}`);
    });

    // Scroll-linked timeline line progress
    const timeline = document.getElementById('timeline');
    const progress = document.getElementById('timeline-progress');
    if (timeline && progress) {
      if (REDUCED_MOTION) {
        progress.style.transform = 'scaleY(1)';
      } else {
        const rect = timeline.getBoundingClientRect();
        const start = window.innerHeight * 0.78;
        const total = rect.height * 0.9;
        const ratio = Math.min(1, Math.max(0, (start - rect.top) / total));
        progress.style.transform = `scaleY(${ratio.toFixed(3)})`;
      }
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

  // Mobile Menu Drawer
  const menuBtn = document.getElementById('menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  function setMenuOpen(open) {
    if (!mobileDrawer || !menuBtn) return;
    mobileDrawer.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (iconOpen && iconClose) {
      iconOpen.style.display = open ? 'none' : 'block';
      iconClose.style.display = open ? 'block' : 'none';
    }
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      setMenuOpen(!mobileDrawer.classList.contains('is-open'));
    });

    mobileDrawer.addEventListener('click', (event) => {
      if (event.target === mobileDrawer) setMenuOpen(false);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // Smooth Scroll to Top
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Typing Role Animation
  const roleEl = document.getElementById('typewriter-text');
  const roles = ['Web Developer', 'React JS Developer', 'Software Developer'];
  if (roleEl && !REDUCED_MOTION) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = false;

    function tick() {
      const current = roles[roleIdx];
      let delay = deleting ? 42 : 76;

      if (!deleting && charIdx === current.length) {
        deleting = true;
        delay = 1850;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 220;
      } else {
        charIdx += deleting ? -1 : 1;
      }

      roleEl.textContent = current.slice(0, charIdx) || '\u00A0';
      setTimeout(tick, delay);
    }

    setTimeout(tick, 1400);
  }

  // Scroll Reveal with IntersectionObserver
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !REDUCED_MOTION) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // Cursor Glow (Desktop fine pointer only)
  const cursorGlow = document.getElementById('cursor-glow');
  if (cursorGlow && !REDUCED_MOTION && window.matchMedia('(pointer: fine)').matches) {
    let gx = -300;
    let gy = -300;
    let tx = -300;
    let ty = -300;

    window.addEventListener(
      'pointermove',
      (event) => {
        tx = event.clientX;
        ty = event.clientY;
        cursorGlow.style.opacity = '1';
      },
      { passive: true }
    );

    function animateGlow() {
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      cursorGlow.style.left = `${gx}px`;
      cursorGlow.style.top = `${gy}px`;
      requestAnimationFrame(animateGlow);
    }
    requestAnimationFrame(animateGlow);
  }

  // Spotlight Hover on Glass Cards
  document.querySelectorAll('.glass-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
      card.style.setProperty('--spot-opacity', '1');
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--spot-opacity', '0');
    });
  });

  // Subtle Magnetic Hover on Buttons
  if (!REDUCED_MOTION && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (event) => {
        const rect = btn.getBoundingClientRect();
        const x = (event.clientX - (rect.left + rect.width / 2)) * 0.2;
        const y = (event.clientY - (rect.top + rect.height / 2)) * 0.2;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // Skills Category Filter Tabs
  const skillTabs = document.querySelectorAll('.skill-tab');
  const skillCards = document.querySelectorAll('.skill-card');
  skillTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      skillTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      skillCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-visible');
      });
    });
  });

  // Project Modal
  const modal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalIndex = document.getElementById('modal-index');
  const modalSummary = document.getElementById('modal-summary');
  const modalTechs = document.getElementById('modal-techs');
  const modalFeatures = document.getElementById('modal-features');
  const modalLinks = document.getElementById('modal-links');

  const checkSvg =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';

  function openModal(key) {
    const data = PROJECTS_DATA[key];
    if (!data || !modal) return;

    modalImg.src = data.image;
    modalImg.alt = data.alt;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalIndex.textContent = `/${data.index}`;
    modalSummary.textContent = data.summary;

    modalTechs.innerHTML = data.technologies
      .map((t) => `<span class="tech-tag">${t}</span>`)
      .join('');

    modalFeatures.innerHTML = data.features
      .map((f) => `<li>${checkSvg}<span>${f}</span></li>`)
      .join('');

    const links = [];
    if (data.liveUrl) {
      links.push(
        `<a class="btn btn-primary btn-sm" href="${data.liveUrl}" target="_blank" rel="noreferrer">Live Demo</a>`
      );
    }
    if (data.githubUrl) {
      links.push(
        `<a class="btn btn-secondary btn-sm" href="${data.githubUrl}" target="_blank" rel="noreferrer">GitHub Repository</a>`
      );
    }
    if (links.length === 0) {
      links.push(
        '<div class="modal-note">Public demo and repository links are not yet published for this project. You can request a walkthrough directly via the contact section.</div>'
      );
    }
    modalLinks.innerHTML = links.join('');

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openProject));
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
      setMenuOpen(false);
    }
  });

  // Copy-to-Clipboard Buttons
  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (btn) {
      const orig = btn.innerHTML;
      btn.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
      setTimeout(() => {
        btn.innerHTML = orig;
      }, 1800);
    }
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.dataset.copy, btn));
  });

  // Honest Email-Based Contact Form
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (form && formStatus) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('c-name').value.trim();
      const email = document.getElementById('c-email').value.trim();
      const subject = document.getElementById('c-subject').value.trim();
      const message = document.getElementById('c-message').value.trim();

      if (!name || !email || !message) {
        formStatus.className = 'form-status is-error';
        formStatus.textContent =
          'Please fill in your name, email, and message before continuing.';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.className = 'form-status is-error';
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }

      const subjectLine = subject || `Portfolio Inquiry from ${name}`;
      const bodyText = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        subjectLine
      )}&body=${encodeURIComponent(bodyText)}`;

      const a = document.createElement('a');
      a.href = mailtoHref;
      a.click();

      const fullDraft = `To: ${CONTACT_EMAIL}\nSubject: ${subjectLine}\nFrom: ${name} <${email}>\n\n${message}`;
      formStatus.className = 'form-status is-info';
      formStatus.innerHTML = `
        <p>Your email client has been opened with your pre-filled message. Send it from your email app to reach me directly.</p>
        <div class="form-status-actions">
          <a href="${mailtoHref}" class="btn btn-secondary btn-sm">Open Email App</a>
          <button type="button" id="copy-draft-btn" class="btn btn-secondary btn-sm">Copy Message</button>
        </div>
      `;

      const copyDraftBtn = document.getElementById('copy-draft-btn');
      if (copyDraftBtn) {
        copyDraftBtn.addEventListener('click', async () => {
          await copyText(fullDraft, null);
          copyDraftBtn.textContent = 'Copied!';
          setTimeout(() => {
            copyDraftBtn.textContent = 'Copy Message';
          }, 1800);
        });
      }
    });
  }
})();
