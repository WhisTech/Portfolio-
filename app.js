/* ═══════════════════════════════════════════
   PORTFOLIO — App Logic
   Single-page Smooth Scrolling • ScrollSpy • Scroll Reveals • Carousel • Interactions
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  // ── DOM References ──
  const nav         = document.getElementById('mainNav');
  const navToggle   = document.getElementById('navToggle');
  const mobileMenu  = document.getElementById('mobileMenu');
  const navLinks    = document.querySelectorAll('.nav__link');
  const mobileLinks = document.querySelectorAll('.nav__mobile-link');
  const sections    = document.querySelectorAll('section[id], .page-section[id]');
  const footer      = document.getElementById('siteFooter');

  // ═══════════════════════════════════════════
  // 1. SMOOTH SCROLLING & NAVIGATION
  // ═══════════════════════════════════════════

  function scrollToSection(targetId) {
    const cleanId = targetId.replace('#', '');
    const targetElement = document.getElementById(cleanId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

      // Update URL hash without jumping
      if (history.pushState) {
        history.pushState(null, '', '#' + cleanId);
      }
    }
  }

  // Handle all hash links smoothly
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href !== '#') {
        e.preventDefault();
        if (href !== '#certificates' && typeof collapseCertificatesOnNavigation === 'function') {
          collapseCertificatesOnNavigation();
        }
        scrollToSection(href);
        closeMobileMenu();
      }
    });
  });

  // ═══════════════════════════════════════════
  // 2. SCROLLSPY (ACTIVE NAV HIGHLIGHTING)
  // ═══════════════════════════════════════════

  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 180; // offset for navbar height
    let currentSectionId = 'home';

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    // Check if scrolled near bottom of page
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 80) {
      currentSectionId = 'contact';
    }

    // Update desktop nav
    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      if (href === currentSectionId) {
        link.classList.add('nav__link--active');
      } else {
        link.classList.remove('nav__link--active');
      }
    });

    // Update mobile nav
    mobileLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      if (href === currentSectionId) {
        link.classList.add('nav__link--active');
      } else {
        link.classList.remove('nav__link--active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  // Scrolled state for navbar backdrop
  window.addEventListener('scroll', function () {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }, { passive: true });

  // ═══════════════════════════════════════════
  // 3. MOBILE MENU
  // ═══════════════════════════════════════════

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.contains('open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  function openMobileMenu() {
    mobileMenu.classList.add('open');
    navToggle.classList.add('nav__toggle--open');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    // Stagger mobile link animations
    const links = mobileMenu.querySelectorAll('.nav__mobile-link');
    links.forEach((link, i) => {
      link.style.transitionDelay = (i * 50) + 'ms';
    });
  }

  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('open');
    if (navToggle) {
      navToggle.classList.remove('nav__toggle--open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';

    const links = mobileMenu.querySelectorAll('.nav__mobile-link');
    links.forEach(link => {
      link.style.transitionDelay = '0ms';
    });
  }

  // ═══════════════════════════════════════════
  // 4. SCROLL-TRIGGERED REVEALS
  // ═══════════════════════════════════════════

  function initScrollReveals() {
    const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');

    if (!revealEls.length) return;

    // Check for reduced motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      revealEls.forEach(el => el.classList.add('revealed'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(el => {
      revealObserver.observe(el);
    });
  }

  // ═══════════════════════════════════════════
  // 5. INFINITE TECH CAROUSEL
  // ═══════════════════════════════════════════
  const techStack = [
    { name: 'Python', cls: 'cb-python', icon: 'Py' },
    { name: 'TensorFlow', cls: 'cb-tf', icon: 'TF' },
    { name: 'PyTorch', cls: 'cb-pytorch', icon: 'PT' },
    { name: 'SQL', cls: 'cb-sql', icon: 'SQ' },
    { name: 'AWS', cls: 'cb-aws', icon: 'AW' },
    { name: 'JavaScript', cls: 'cb-js', icon: 'JS' },
    { name: 'Git', cls: 'cb-git', icon: 'Gt' },
    { name: 'Pandas', cls: 'cb-pandas', icon: 'Pd' },
    { name: 'scikit-learn', cls: 'cb-sklearn', icon: 'SK' },
  ];

  const techStack2 = [
    { name: 'Flask', cls: 'cb-flask', icon: 'Fk' },
    { name: 'MongoDB', cls: 'cb-mongo', icon: 'Mg' },
    { name: 'Figma', cls: 'cb-figma', icon: 'Fi' },
    { name: 'HTML5', cls: 'cb-html', icon: 'Ht' },
    { name: 'CSS3', cls: 'cb-css', icon: 'Cs' },
    { name: 'OpenCV', cls: 'cb-opencv', icon: 'CV' },
    { name: 'Tableau', cls: 'cb-tableau', icon: 'Tb' },
    { name: 'Power BI', cls: 'cb-power', icon: 'PB' },
    { name: 'PostgreSQL', cls: 'cb-postgres', icon: 'Pg' },
  ];

  let carouselInitialized = false;

  function createBadge(tech) {
    const badge = document.createElement('div');
    badge.className = 'carousel-badge ' + tech.cls;
    badge.innerHTML = `
      <div class="carousel-badge__icon">${tech.icon}</div>
      <span class="carousel-badge__name">${tech.name}</span>
    `;
    return badge;
  }

  function initCarousel() {
    if (carouselInitialized) return;

    const track1 = document.getElementById('carouselTrack');
    const track2 = document.getElementById('carouselTrack2');

    if (!track1 || !track2) return;

    const fragment1 = document.createDocumentFragment();
    const fragment2 = document.createDocumentFragment();

    // 3 copies for continuous loop
    for (let i = 0; i < 3; i++) {
      techStack.forEach(tech => fragment1.appendChild(createBadge(tech)));
      techStack2.forEach(tech => fragment2.appendChild(createBadge(tech)));
    }

    track1.appendChild(fragment1);
    track2.appendChild(fragment2);

    carouselInitialized = true;
  }

  // ═══════════════════════════════════════════
  // 6. WORKING CONTACT & EMAIL DISPATCH
  // ═══════════════════════════════════════════
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactFormStatus');
  const contactGmailBtn = document.getElementById('contactGmailBtn');

  function getFormData() {
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const subjectInput = document.getElementById('contactSubject');
    const messageInput = document.getElementById('contactMessage');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const subject = (subjectInput && subjectInput.value.trim()) ? subjectInput.value.trim() : `Portfolio Inquiry from ${name || 'Visitor'}`;
    const message = messageInput ? messageInput.value.trim() : '';

    return { name, email, subject, message };
  }

  // Helper to open Gmail Web Composer
  function openGmailComposer(data) {
    const subject = data.subject || 'Portfolio Inquiry';
    const body = `Hi Anand,\n\n${data.message || ''}\n\n---\nBest regards,\n${data.name || 'Visitor'}\nEmail: ${data.email || ''}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=aditjadhav27@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, '_blank');
  }

  // Helper to open default system mail app
  function openMailtoClient(data) {
    const subject = data.subject || 'Portfolio Inquiry';
    const body = `Hi Aditya,\n\n${data.message || ''}\n\n---\nBest regards,\n${data.name || 'Visitor'}\nEmail: ${data.email || ''}`;
    const mailtoUrl = `mailto:aditjadhav27@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  }

  if (contactGmailBtn) {
    contactGmailBtn.addEventListener('click', function () {
      const data = getFormData();
      if (!data.name || !data.message) {
        showStatus('Tip: Enter your Name and Message to pre-fill your email to Aditya.', 'success');
      }
      openGmailComposer(data);
      showStatus('✓ Opening Gmail composer to send directly to aditjadhav27@gmail.com...', 'success');
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const submitBtn = document.getElementById('contactSubmit');
      const originalHtml = submitBtn.innerHTML;
      const data = getFormData();

      if (!data.name || !data.email || !data.message) {
        showStatus('Please fill in your Name, Email, and Message.', 'error');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        showStatus('Please enter a valid email address (for example, name@example.com).', 'error');
        return;
      }

      // Show loading spinner
      submitBtn.innerHTML = `
        <span style="display:inline-flex;align-items:center;gap:8px;">
          Sending Email...
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 1s linear infinite"><circle cx="12" cy="12" r="10" stroke-dasharray="60" stroke-dashoffset="20"/></svg>
        </span>
      `;
      submitBtn.disabled = true;
      if (contactStatus) contactStatus.style.display = 'none';

      // If running on local file system (file://), open Gmail / mailto immediately to bypass browser CORS block
      if (window.location.protocol === 'file:') {
        setTimeout(() => {
          openGmailComposer(data);
          showStatus(`✓ Email draft created for <strong>aditjadhav27@gmail.com</strong>! Check your Gmail tab to hit Send.`, 'success');
          submitBtn.innerHTML = originalHtml;
          submitBtn.disabled = false;
        }, 500);
        return;
      }

      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), 15000) : null;

      const escapeHtml = (text) => String(text).replace(/[&<>"']/g, ch => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[ch]));

      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=aditjadhav27@gmail.com&su=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`Hi Aditya,\n\n${data.message}\n\n---\nBest regards,\n${data.name}\nEmail: ${data.email}`)}`;
      const mailtoUrl = `mailto:aditjadhav27@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`Hi Aditya,\n\n${data.message}\n\n---\nBest regards,\n${data.name}\nEmail: ${data.email}`)}`;
      const fallbackLinksHtml = `You can still send via <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">Gmail</a> or your <a href="${mailtoUrl}" style="text-decoration:underline;font-weight:600;">Email App</a>.`;

      try {
        // Build the FormSubmit AJAX URL from the form action so HTML and JS stay in sync
        const formAction = (contactForm.getAttribute('action') || 'https://formsubmit.co/aditjadhav27@gmail.com').trim();
        const ajaxEndpoint = formAction.replace(/^https?:\/\/formsubmit\.co\/(?!ajax\/)/i, 'https://formsubmit.co/ajax/');

        const response = await fetch(ajaxEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          cache: 'no-store',
          credentials: 'omit',
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            _replyto: data.email,
            _subject: data.subject,
            message: data.message,
            _template: 'table',
            _captcha: 'false',
            _url: window.location.origin + window.location.pathname
          }),
          signal: controller ? controller.signal : undefined
        });

        const rawText = await response.text();
        let result = null;
        try {
          result = rawText ? JSON.parse(rawText) : null;
        } catch (parseErr) {
          throw new Error(`FormSubmit returned an unexpected response (HTTP ${response.status}).`);
        }

        const serverMessage = result && typeof result.message === 'string' ? result.message.trim() : '';

        // Do not treat HTTP 200 alone as success; require explicit FormSubmit success confirmation
        const isConfirmedSuccess = Boolean(
          response.ok &&
          result &&
          typeof result === 'object' &&
          (result.success === 'true' || result.success === true) &&
          !/activat|open this page through a web server/i.test(serverMessage)
        );

        if (isConfirmedSuccess) {
          showStatus(`✓ Thank you ${escapeHtml(data.name)}! Your message has been sent to aditjadhav27@gmail.com. Aditya will get back to you shortly.`, 'success');
          contactForm.reset();
        } else {
          const formSubmitError = result && typeof result.message === 'string' && result.message.trim()
            ? result.message.trim()
            : `Submission failed (HTTP ${response.status}).`;

          if (/activat/i.test(formSubmitError)) {
            showStatus(
              `FormSubmit error: ${escapeHtml(formSubmitError)} Please check <strong>aditjadhav27@gmail.com</strong> (including Spam) for the activation link and submit again.`,
              'error'
            );
          } else {
            showStatus(
              `FormSubmit error: ${escapeHtml(formSubmitError)} ${fallbackLinksHtml}`,
              'error'
            );
          }
        }
      } catch (err) {
        console.warn('FormSubmit request failed:', err);
        const errorReason = err && err.name === 'AbortError'
          ? 'Request timed out.'
          : (err && err.message ? err.message : 'Network error or blocked request.');
        showStatus(
          `Could not send message (${escapeHtml(errorReason)}). ${fallbackLinksHtml}`,
          'error'
        );
      } finally {
        if (timeoutId) clearTimeout(timeoutId);
        submitBtn.innerHTML = originalHtml;
        submitBtn.disabled = false;
      }
    });
  }

  function showStatus(messageHtml, type) {
    if (!contactStatus) return;
    contactStatus.className = 'contact__form-status ' + (type === 'success' ? 'contact__form-status--success' : 'contact__form-status--error');
    contactStatus.innerHTML = messageHtml;
    contactStatus.style.display = 'flex';
  }

  // ═══════════════════════════════════════════
  // 7. FOOTER YEAR
  // ═══════════════════════════════════════════
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ═══════════════════════════════════════════
  // 8. HERO MOUSE PARALLAX
  // ═══════════════════════════════════════════
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    const orbs = heroSection.querySelectorAll('.hero__orb');

    heroSection.addEventListener('mousemove', function (e) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      orbs.forEach((orb, i) => {
        const speed = (i + 1) * 15;
        orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    });
  }

  // ═══════════════════════════════════════════
  // 9. KEYBOARD NAVIGATION
  // ═══════════════════════════════════════════
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('open')) {
      closeMobileMenu();
      if (navToggle) navToggle.focus();
    }
  });

  // ═══════════════════════════════════════════
  // 10. SMOOTH COUNTERS
  // ═══════════════════════════════════════════
  function animateCounters() {
    const stats = document.querySelectorAll('.stat__number');
    stats.forEach(stat => {
      const text = stat.textContent.trim();
      const match = text.match(/(\d+)/);
      if (!match) return;

      const target = parseInt(match[1]);
      const suffix = text.replace(match[1], '');
      let current = 0;
      const duration = 1500;
      const step = Math.max(1, target / (duration / 16));

      function update() {
        current += step;
        if (current >= target) {
          stat.textContent = target + suffix;
          return;
        }
        stat.textContent = Math.floor(current) + suffix;
        requestAnimationFrame(update);
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            update();
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      observer.observe(stat);
    });
  }

  // ═══════════════════════════════════════════
  // 11. CERTIFICATIONS: VIEW LINK & SHOW MORE / LESS
  // ═══════════════════════════════════════════
  const INITIAL_VISIBLE_CERTS = 8;
  let isCertsExpanded = false;
  let collapseCertificatesOnNavigation = null;

  function initCertificates() {
    const certSection = document.getElementById('certificates');
    const certGrid = document.getElementById('certificationsGrid');
    const certActions = document.getElementById('certActions');
    const certToggleBtn = document.getElementById('certToggleBtn');

    if (!certSection || !certGrid) return;

    // Prevent page jump when a certificate link still uses placeholder "#"
    certGrid.addEventListener('click', function (e) {
      const link = e.target.closest('.cert-card__link');
      if (!link) return;
      const href = (link.getAttribute('href') || '').trim();
      if (!href || href === '#') {
        e.preventDefault();
      }
    });

    if (!certActions || !certToggleBtn) return;

    const toggleLabel = certToggleBtn.querySelector('.cert-toggle-btn__text');
    const contactSection = document.getElementById('contact');

    function getCertCards() {
      return Array.from(certGrid.querySelectorAll('.cert-card'));
    }

    function getNavHeight() {
      return nav ? nav.offsetHeight : 72;
    }

    function updateToggleButton(expanded) {
      certToggleBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      if (toggleLabel) {
        toggleLabel.textContent = expanded ? 'Show Less' : 'Show More';
      }
    }

    function hideExtraCards(cards) {
      cards.forEach((card, index) => {
        if (index >= INITIAL_VISIBLE_CERTS) {
          card.classList.add('cert-card--hidden');
          card.classList.remove('cert-card--entering');
          card.style.animationDelay = '';
        } else {
          card.classList.remove('cert-card--hidden');
        }
      });
    }

    function expandCertificates() {
      const cards = getCertCards();
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      cards.forEach((card, index) => {
        if (index >= INITIAL_VISIBLE_CERTS) {
          card.classList.remove('cert-card--hidden');
          if (!prefersReduced) {
            const delay = Math.min((index - INITIAL_VISIBLE_CERTS) * 50, 300);
            card.style.animationDelay = delay + 'ms';
            card.classList.add('cert-card--entering');
          }
        }
      });

      isCertsExpanded = true;
      updateToggleButton(true);
    }

    function collapseCertificates(options) {
      const opts = options || {};
      const cards = getCertCards();
      if (cards.length <= INITIAL_VISIBLE_CERTS) return;

      const navHeight = getNavHeight();
      const heightBefore = certSection.offsetHeight;
      const rectBefore = certSection.getBoundingClientRect();
      const scrollYBefore = window.scrollY;

      hideExtraCards(cards);
      isCertsExpanded = false;
      updateToggleButton(false);

      // Keep the user's current view steady if they scrolled past the bottom of certificates
      if (opts.preserveScroll && rectBefore.top < 0) {
        const heightDiff = heightBefore - certSection.offsetHeight;
        const alreadyClamped = Math.max(0, scrollYBefore - window.scrollY);
        const remainingAdjustment = heightDiff - alreadyClamped;
        if (remainingAdjustment > 0) {
          const root = document.documentElement;
          const prevBehavior = root.style.scrollBehavior;
          root.style.scrollBehavior = 'auto';
          window.scrollBy(0, -remainingAdjustment);
          root.style.scrollBehavior = prevBehavior;
        }
        return;
      }

      // Smoothly return to the certifications section when clicking Show Less
      if (opts.scrollToSectionTop) {
        const rectAfter = certSection.getBoundingClientRect();
        if (rectAfter.top < navHeight - 10 || rectAfter.top > window.innerHeight * 0.6) {
          const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          certSection.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
            block: 'start'
          });
        }
      }
    }

    collapseCertificatesOnNavigation = function () {
      if (isCertsExpanded) {
        collapseCertificates({ preserveScroll: false, scrollToSectionTop: false });
      }
    };

    const initialCards = getCertCards();
    if (initialCards.length <= INITIAL_VISIBLE_CERTS) {
      certActions.hidden = true;
      return;
    }

    // More than 8 cards: start collapsed and show the toggle button
    hideExtraCards(initialCards);
    certActions.hidden = false;
    updateToggleButton(false);

    certToggleBtn.addEventListener('click', function () {
      if (isCertsExpanded) {
        collapseCertificates({ scrollToSectionTop: true });
      } else {
        expandCertificates();
      }
    });

    // Auto-collapse when the user scrolls completely away from the certifications section
    window.addEventListener('scroll', function () {
      if (!isCertsExpanded) return;

      const rect = certSection.getBoundingClientRect();
      const navHeight = getNavHeight();

      const scrolledAbove = rect.top >= window.innerHeight;
      const scrolledBelow = rect.bottom <= navHeight;
      const inContactAtBottom = Boolean(
        contactSection &&
        (window.scrollY + 180 >= contactSection.offsetTop) &&
        rect.bottom < window.innerHeight * 0.35
      );

      if (scrolledAbove || scrolledBelow || inContactAtBottom) {
        collapseCertificates({ preserveScroll: true });
      }
    }, { passive: true });
  }

  // ═══════════════════════════════════════════
  // 12. FALLING FLOWER & LEAF SHOWER
  // ═══════════════════════════════════════════
  function initFlowerShower() {
    // Skip animation if user prefers reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const container = document.createElement('div');
    container.className = 'flower-shower';
    container.setAttribute('aria-hidden', 'true');
    document.body.appendChild(container);

    const blossomGradients = [
      'linear-gradient(135deg, #FFE5EC, #FFC8DD)',
      'linear-gradient(135deg, #FFC8DD, #FFAFCC)',
      'linear-gradient(135deg, #E7C6FF, #CDB4DB)'
    ];
    const leafGradients = [
      'linear-gradient(135deg, #D8F3DC, #B7E4C7)',
      'linear-gradient(135deg, #BDE0FE, #A2D2FF)'
    ];

    const totalPetals = 28;
    const laneWidth = 100 / totalPetals;

    for (let i = 0; i < totalPetals; i++) {
      const petal = document.createElement('span');
      const isLeaf = i % 3 === 1;
      const isFar = i % 2 === 1;

      petal.className = 'flower-petal ' +
        (isLeaf ? 'flower-petal--leaf' : 'flower-petal--blossom') +
        (isFar ? ' flower-petal--far' : '');

      // Place each petal in its own horizontal lane so left, center, and right stay balanced
      const laneCenter = (i + 0.5) * laneWidth;
      const jitter = (Math.random() - 0.5) * (laneWidth * 0.6);
      const left = Math.max(1, Math.min(98, laneCenter + jitter));

      const size = isFar ? (8 + Math.random() * 4) : (12 + Math.random() * 6);
      const duration = isFar ? (20 + Math.random() * 8) : (14 + Math.random() * 7);
      const delay = -(Math.random() * duration); // Already mid-air on page load
      const swayAmount = 22 + Math.random() * 24;
      const sway = (i % 2 === 0 ? swayAmount : -swayAmount).toFixed(0) + 'px';

      const palette = isLeaf ? leafGradients : blossomGradients;
      const background = palette[i % palette.length];

      petal.style.width = size.toFixed(1) + 'px';
      petal.style.height = (isLeaf ? size * 0.85 : size).toFixed(1) + 'px';
      petal.style.left = left.toFixed(2) + '%';
      petal.style.background = background;
      petal.style.animationDuration = duration.toFixed(1) + 's';
      petal.style.animationDelay = delay.toFixed(1) + 's';
      petal.style.setProperty('--sway', sway);

      container.appendChild(petal);
    }
  }

  // ═══════════════════════════════════════════
  // 13. CSS SPIN ANIMATION
  // ═══════════════════════════════════════════
  const spinStyle = document.createElement('style');
  spinStyle.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
  document.head.appendChild(spinStyle);

  // ═══════════════════════════════════════════
  // INIT
  // ═══════════════════════════════════════════
  function init() {
    initScrollReveals();
    initCarousel();
    animateCounters();
    initCertificates();
    initFlowerShower();
    updateActiveNavLink();

    // If starting with a hash in URL, scroll to it
    if (window.location.hash) {
      setTimeout(() => {
        scrollToSection(window.location.hash);
      }, 100);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
