/**
 * Sudama Hardware — Multi-Page Showroom & Catalog Scripts
 * 100% Vanilla JavaScript, frontend-only, zero external runtime dependencies.
 */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '919407858733';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let revealObserver = null;

  function init() {
    releasePageLoader();
    setDynamicYear();
    initStickyHeader();
    initMobileDrawer();
    initHeroParallax();
    initScrollReveals();
    initLightbox();
    initProductCatalog();
    initEnquiryForm();
    initBackToTop();
    initMouseShowroomEffects();
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  /* ------------------------------------------------------------------------
     1. Page Loader Release
     ------------------------------------------------------------------------ */
  function releasePageLoader() {
    requestAnimationFrame(() => {
      document.body.classList.remove('is-loading');
    });
  }

  /* ------------------------------------------------------------------------
     2. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  function setDynamicYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     3. Sticky Navigation Transition
     ------------------------------------------------------------------------ */
  function initStickyHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const updateHeaderState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    };

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const toggleBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggleBtn || !drawer) return;

    const closeTriggers = drawer.querySelectorAll('[data-close-drawer]');
    const drawerLinks = drawer.querySelectorAll('.mobile-drawer__link');

    const openDrawer = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    toggleBtn.addEventListener('click', () => {
      if (drawer.classList.contains('is-open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    closeTriggers.forEach((el) => el.addEventListener('click', closeDrawer));
    drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
        toggleBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Subtle Hero Parallax (Desktop + Respects Reduced Motion)
     ------------------------------------------------------------------------ */
  function initHeroParallax() {
    if (prefersReducedMotion) return;

    const hero = document.getElementById('hero');
    if (!hero) return;

    let ticking = false;

    const updateParallax = () => {
      ticking = false;
      if (window.innerWidth < 768) {
        hero.style.setProperty('--hero-parallax', '0px');
        return;
      }
      const heroHeight = hero.offsetHeight || 700;
      const scrollY = window.scrollY;
      if (scrollY <= heroHeight) {
        const offset = Math.round(scrollY * 0.18 * 10) / 10;
        hero.style.setProperty('--hero-parallax', `${offset}px`);
      }
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     6. Scroll-Triggered Reveals (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const revealItems = document.querySelectorAll('[data-reveal]');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.getAttribute('data-delay') || 0);
          if (delay > 0) {
            el.style.transitionDelay = `${delay}ms`;
          }
          el.classList.add('is-revealed');
          obs.unobserve(el);
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  function observeNewReveals(container) {
    if (!container) return;
    const targets = container.querySelectorAll('[data-reveal]');
    if (!revealObserver) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }
    targets.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Showcase Lightbox Gallery (Home Page)
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const triggers = Array.from(document.querySelectorAll('[data-lightbox]'));
    if (!lightbox || !triggers.length) return;

    const imgEl = document.getElementById('lightbox-img');
    const categoryEl = document.getElementById('lightbox-category');
    const titleEl = document.getElementById('lightbox-title');
    const waEl = document.getElementById('lightbox-whatsapp');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const closeEls = lightbox.querySelectorAll('[data-lightbox-close]');

    let currentIndex = 0;
    let lastFocusedEl = null;

    const renderSlide = (index) => {
      const total = triggers.length;
      currentIndex = (index + total) % total;
      const item = triggers[currentIndex];
      const src = item.getAttribute('data-src') || '';
      const title = item.getAttribute('data-title') || '';
      const category = item.getAttribute('data-category') || '';
      const imgChild = item.querySelector('img');
      const alt = imgChild ? imgChild.getAttribute('alt') : title;

      imgEl.src = src;
      imgEl.alt = alt || title;
      categoryEl.textContent = category;
      titleEl.textContent = title;
      waEl.href = buildWhatsAppUrl(
        `Hello Sudama Hardware, I am interested in ${title} (${category}). Please share more details.`
      );
    };

    const openLightbox = (index, triggerEl) => {
      lastFocusedEl = triggerEl || document.activeElement;
      renderSlide(index);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      const closeBtn = lightbox.querySelector('.lightbox__close');
      if (closeBtn) closeBtn.focus();
    };

    const closeLightbox = () => {
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    };

    triggers.forEach((btn, idx) => {
      btn.addEventListener('click', () => openLightbox(idx, btn));
    });

    closeEls.forEach((el) => el.addEventListener('click', closeLightbox));
    if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));

    document.addEventListener('keydown', (event) => {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        renderSlide(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        renderSlide(currentIndex + 1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Expandable Product Catalog (products.html)
     ------------------------------------------------------------------------ */
  function initProductCatalog() {
    const sectionsContainer = document.getElementById('catalog-sections');
    const filtersContainer = document.getElementById('catalog-filters');
    const searchInput = document.getElementById('catalog-search');
    const clearBtn = document.getElementById('catalog-search-clear');
    const countEl = document.getElementById('catalog-count');
    const emptyEl = document.getElementById('catalog-empty');
    const resetBtn = document.getElementById('catalog-reset-btn');

    if (!sectionsContainer || !Array.isArray(window.SUDAMA_CATALOG)) return;

    const catalog = window.SUDAMA_CATALOG;
    let activeFilter = 'all';
    let searchTerm = '';

    // Build category filter pills dynamically
    if (filtersContainer) {
      catalog.forEach((cat) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'filter-pill';
        btn.setAttribute('data-filter', cat.id);
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', 'false');
        btn.textContent = cat.title;
        filtersContainer.appendChild(btn);
      });

      filtersContainer.addEventListener('click', (event) => {
        const pill = event.target.closest('.filter-pill');
        if (!pill) return;
        activeFilter = pill.getAttribute('data-filter') || 'all';
        updateFilterPills();
        renderCatalog();
      });
    }

    function updateFilterPills() {
      if (!filtersContainer) return;
      filtersContainer.querySelectorAll('.filter-pill').forEach((btn) => {
        const isMatch = btn.getAttribute('data-filter') === activeFilter;
        btn.classList.toggle('is-active', isMatch);
        btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });
    }

    function createArrowSvg() {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('width', '15');
      svg.setAttribute('height', '15');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', '5');
      line.setAttribute('y1', '12');
      line.setAttribute('x2', '19');
      line.setAttribute('y2', '12');

      const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      poly.setAttribute('points', '12 5 19 12 12 19');

      svg.appendChild(line);
      svg.appendChild(poly);
      return svg;
    }

    function renderCatalog() {
      const q = searchTerm.trim().toLowerCase();
      const filtered = catalog.filter((cat) => {
        if (activeFilter !== 'all' && cat.id !== activeFilter) return false;
        if (!q) return true;
        const haystack = [cat.title, cat.kicker, cat.description, ...cat.items]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });

      sectionsContainer.innerHTML = '';

      if (countEl) {
        const total = catalog.length;
        const shown = filtered.length;
        countEl.textContent =
          shown === total
            ? `Showing all ${total} product departments`
            : `Showing ${shown} of ${total} product departments`;
      }

      if (emptyEl) {
        emptyEl.hidden = filtered.length > 0;
      }

      filtered.forEach((cat) => {
        const article = document.createElement('article');
        article.className = 'catalog-block';
        article.id = cat.id;
        article.setAttribute('data-reveal', 'up');

        // Media Column
        const mediaDiv = document.createElement('div');
        mediaDiv.className = 'catalog-block__media';

        const img = document.createElement('img');
        img.src = cat.image;
        img.alt = cat.alt;
        img.width = cat.width;
        img.height = cat.height;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.onerror = function () {
          this.src = './assets/images/fallback-showroom.svg';
        };

        const numSpan = document.createElement('span');
        numSpan.className = 'catalog-block__num';
        numSpan.setAttribute('aria-hidden', 'true');
        numSpan.textContent = cat.index;

        mediaDiv.appendChild(img);
        mediaDiv.appendChild(numSpan);

        // Content Column
        const bodyDiv = document.createElement('div');
        bodyDiv.className = 'catalog-block__body';

        const topWrap = document.createElement('div');
        const kicker = document.createElement('span');
        kicker.className = 'catalog-block__kicker';
        kicker.textContent = cat.kicker;

        const title = document.createElement('h2');
        title.className = 'catalog-block__title';
        title.textContent = cat.title;

        const desc = document.createElement('p');
        desc.className = 'catalog-block__desc';
        desc.textContent = cat.description;

        topWrap.appendChild(kicker);
        topWrap.appendChild(title);
        topWrap.appendChild(desc);

        // Subcategories / Items Matrix
        const itemsWrap = document.createElement('div');
        const itemsHeading = document.createElement('h3');
        itemsHeading.className = 'catalog-items-heading';
        itemsHeading.textContent = 'Available Product Lines (Click to Enquire)';

        const itemsGrid = document.createElement('div');
        itemsGrid.className = 'catalog-subitems';

        cat.items.forEach((itemName) => {
          const chip = document.createElement('a');
          chip.className = 'subitem-chip';
          chip.href = buildWhatsAppUrl(
            `Hello Sudama Hardware, I would like to enquire about "${itemName}" under ${cat.title}. Please share availability and details.`
          );
          chip.target = '_blank';
          chip.rel = 'noopener noreferrer';

          const label = document.createElement('span');
          label.textContent = itemName;

          chip.appendChild(label);
          chip.appendChild(createArrowSvg());
          itemsGrid.appendChild(chip);
        });

        itemsWrap.appendChild(itemsHeading);
        itemsWrap.appendChild(itemsGrid);

        // Actions Footer
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'catalog-block__actions';

        const waBtn = document.createElement('a');
        waBtn.className = 'btn btn--gold';
        waBtn.href = buildWhatsAppUrl(
          `Hello Sudama Hardware, I am interested in your ${cat.title} products. Please share more details.`
        );
        waBtn.target = '_blank';
        waBtn.rel = 'noopener noreferrer';
        waBtn.textContent = `Enquire ${cat.title}`;

        const formLink = document.createElement('a');
        formLink.className = 'btn btn--outline-navy';
        formLink.href = `./contact.html?category=${encodeURIComponent(cat.title)}`;
        formLink.textContent = 'Use Enquiry Form';

        actionsDiv.appendChild(waBtn);
        actionsDiv.appendChild(formLink);

        bodyDiv.appendChild(topWrap);
        bodyDiv.appendChild(itemsWrap);
        bodyDiv.appendChild(actionsDiv);

        article.appendChild(mediaDiv);
        article.appendChild(bodyDiv);
        sectionsContainer.appendChild(article);
      });

      observeNewReveals(sectionsContainer);
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchTerm = searchInput.value;
        if (clearBtn) {
          clearBtn.hidden = searchTerm.length === 0;
        }
        renderCatalog();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchTerm = '';
        clearBtn.hidden = true;
        renderCatalog();
        searchInput.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeFilter = 'all';
        searchTerm = '';
        if (searchInput) searchInput.value = '';
        if (clearBtn) clearBtn.hidden = true;
        updateFilterPills();
        renderCatalog();
      });
    }

    renderCatalog();

    // Support direct hash scrolling after dynamic render (e.g. products.html#sanitaryware)
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }, 80);
      }
    }
  }

  /* ------------------------------------------------------------------------
     9. Frontend-Only Enquiry Form -> Prefilled WhatsApp Generator
     ------------------------------------------------------------------------ */
  function initEnquiryForm() {
    const form = document.getElementById('enquiry-form');
    if (!form) return;

    const nameInput = document.getElementById('enquiry-name');
    const phoneInput = document.getElementById('enquiry-phone');
    const categoryInput = document.getElementById('enquiry-category');
    const messageInput = document.getElementById('enquiry-message');
    const statusBox = document.getElementById('enquiry-status');

    // Pre-select category if passed via ?category= query param
    const params = new URLSearchParams(window.location.search);
    const requestedCat = params.get('category');
    if (requestedCat && categoryInput) {
      const matchingOption = Array.from(categoryInput.options).find(
        (opt) => opt.value.toLowerCase() === requestedCat.toLowerCase()
      );
      if (matchingOption) {
        categoryInput.value = matchingOption.value;
      }
    }

    const fields = [
      {
        input: nameInput,
        errorEl: document.getElementById('error-name'),
        validate: (val) =>
          val.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).',
      },
      {
        input: phoneInput,
        errorEl: document.getElementById('error-phone'),
        validate: (val) => {
          const digits = val.replace(/\D/g, '');
          return digits.length >= 10 && digits.length <= 13
            ? ''
            : 'Please enter a valid 10-digit phone number.';
        },
      },
      {
        input: categoryInput,
        errorEl: document.getElementById('error-category'),
        validate: (val) => (val.trim() !== '' ? '' : 'Please choose a product category.'),
      },
      {
        input: messageInput,
        errorEl: document.getElementById('error-message'),
        validate: (val) =>
          val.trim().length >= 5 ? '' : 'Please share a brief note about your requirement.',
      },
    ];

    const setFieldError = (field, errorMsg) => {
      if (errorMsg) {
        field.input.classList.add('is-invalid');
        field.input.setAttribute('aria-invalid', 'true');
        field.errorEl.textContent = errorMsg;
      } else {
        field.input.classList.remove('is-invalid');
        field.input.removeAttribute('aria-invalid');
        field.errorEl.textContent = '';
      }
    };

    fields.forEach((field) => {
      const evt = field.input.tagName === 'SELECT' ? 'change' : 'input';
      field.input.addEventListener(evt, () => {
        if (field.input.classList.contains('is-invalid')) {
          setFieldError(field, field.validate(field.input.value));
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalid = null;
      let isValid = true;

      fields.forEach((field) => {
        const err = field.validate(field.input.value);
        setFieldError(field, err);
        if (err && !firstInvalid) {
          firstInvalid = field.input;
          isValid = false;
        }
      });

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const customerName = nameInput.value.trim();
      const customerPhone = phoneInput.value.trim();
      const category = categoryInput.value.trim();
      const requirement = messageInput.value.trim();

      const whatsappMessage = [
        'Hello Sudama Hardware,',
        '',
        `I would like to enquire about: *${category}*`,
        '',
        `Name: ${customerName}`,
        `Phone: ${customerPhone}`,
        `Requirement: ${requirement}`,
      ].join('\n');

      const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

      statusBox.hidden = false;
      statusBox.innerHTML = '';

      const msgText = document.createElement('span');
      msgText.textContent =
        'Your WhatsApp enquiry is ready. If WhatsApp did not open automatically, use the link below: ';
      const fallbackLink = document.createElement('a');
      fallbackLink.href = whatsappUrl;
      fallbackLink.target = '_blank';
      fallbackLink.rel = 'noopener noreferrer';
      fallbackLink.textContent = 'Open WhatsApp Enquiry';

      statusBox.appendChild(msgText);
      statusBox.appendChild(document.createElement('br'));
      statusBox.appendChild(fallbackLink);

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* ------------------------------------------------------------------------
     10. Floating Back-to-Top Button
     ------------------------------------------------------------------------ */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    const toggleVisibility = () => {
      const shouldShow = window.scrollY > 520;
      btn.hidden = !shouldShow;
      btn.classList.toggle('is-visible', shouldShow);
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });

      btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. Gold Silk Trail, Ambient Showroom Lighting & Specular Card Sheen
     ------------------------------------------------------------------------ */
  function initMouseShowroomEffects() {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    const ambientEl = document.createElement('div');
    ambientEl.className = 'cursor-ambient';
    ambientEl.setAttribute('aria-hidden', 'true');

    const canvasEl = document.createElement('canvas');
    canvasEl.className = 'cursor-canvas';
    canvasEl.setAttribute('aria-hidden', 'true');
    const ctx = canvasEl.getContext('2d');
    const trailPoints = [];

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasEl.width = Math.floor(window.innerWidth * dpr);
      canvasEl.height = Math.floor(window.innerHeight * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    document.body.appendChild(ambientEl);
    document.body.appendChild(canvasEl);

    const root = document.documentElement;
    const heroEl = document.getElementById('hero');

    let targetX = -200;
    let targetY = -200;
    let currentX = -200;
    let currentY = -200;
    let heroTargetMx = 0;
    let heroTargetMy = 0;
    let heroMx = 0;
    let heroMy = 0;
    let rafId = null;

    const renderSilkTrail = (now) => {
      if (!ctx) return false;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      while (trailPoints.length && now - trailPoints[0].t > 420) {
        trailPoints.shift();
      }
      if (trailPoints.length < 2) return false;

      for (let i = 1; i < trailPoints.length; i += 1) {
        const p0 = trailPoints[i - 1];
        const p1 = trailPoints[i];
        const age = (now - p1.t) / 420;
        const alpha = Math.max(0, 1 - age);

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = `rgba(198, 155, 85, ${(alpha * 0.78).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.8, (1 - age) * 4.5);
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      const head = trailPoints[trailPoints.length - 1];
      const headAge = (now - head.t) / 420;
      if (headAge < 1) {
        ctx.beginPath();
        ctx.arc(head.x, head.y, 3.5 * (1 - headAge * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(223, 190, 130, ${(1 - headAge).toFixed(3)})`;
        ctx.fill();
      }
      return trailPoints.length > 1;
    };

    const tick = (now) => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.19;
      currentY += dy * 0.19;

      root.style.setProperty('--cursor-x', `${currentX.toFixed(1)}px`);
      root.style.setProperty('--cursor-y', `${currentY.toFixed(1)}px`);

      const silkActive = renderSilkTrail(now);

      let heroMoving = false;
      if (heroEl) {
        const hdx = heroTargetMx - heroMx;
        const hdy = heroTargetMy - heroMy;
        heroMx += hdx * 0.1;
        heroMy += hdy * 0.1;
        heroEl.style.setProperty('--hero-mx', `${heroMx.toFixed(2)}px`);
        heroEl.style.setProperty('--hero-my', `${heroMy.toFixed(2)}px`);
        heroMoving = Math.abs(hdx) > 0.05 || Math.abs(hdy) > 0.05;
      }

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15 || heroMoving || silkActive) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    document.addEventListener(
      'mousemove',
      (event) => {
        if (!document.body.classList.contains('has-mouse-active')) {
          document.body.classList.add('has-mouse-active');
          currentX = event.clientX;
          currentY = event.clientY;
        }
        targetX = event.clientX;
        targetY = event.clientY;

        trailPoints.push({ x: event.clientX, y: event.clientY, t: performance.now() });
        if (trailPoints.length > 42) trailPoints.shift();

        if (heroEl) {
          const rect = heroEl.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            const nx = (event.clientX / window.innerWidth - 0.5) * 2;
            const ny = (event.clientY / window.innerHeight - 0.5) * 2;
            heroTargetMx = -nx * 14;
            heroTargetMy = -ny * 9;
          } else {
            heroTargetMx = 0;
            heroTargetMy = 0;
          }
        }

        ensureLoop();
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      document.body.classList.remove('has-mouse-active');
      heroTargetMx = 0;
      heroTargetMy = 0;
      ensureLoop();
    });

    // Specular metallic sheen across showroom cards
    const sheenSelector =
      '.category-card, .feature-card, .review-card, .solution-card, .process-card, .catalog-block, .showcase__item, .hero__panel';

    document.addEventListener(
      'mousemove',
      (event) => {
        const card = event.target.closest(sheenSelector);
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--card-x', `${(event.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--card-y', `${(event.clientY - rect.top).toFixed(1)}px`);
      },
      { passive: true }
    );

    // Subtle magnetic pull on primary CTA buttons
    const magneticButtons = document.querySelectorAll(
      '.btn--gold, .btn--primary, .btn--whatsapp-nav, .btn--outline-light'
    );
    magneticButtons.forEach((btn) => {
      btn.classList.add('btn--magnetic');
      btn.addEventListener(
        'mousemove',
        (event) => {
          const rect = btn.getBoundingClientRect();
          const mx = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
          const my = ((event.clientY - rect.top) / rect.height - 0.5) * 6;
          btn.style.setProperty('--mag-x', `${mx.toFixed(1)}px`);
          btn.style.setProperty('--mag-y', `${my.toFixed(1)}px`);
        },
        { passive: true }
      );
      btn.addEventListener('mouseleave', () => {
        btn.style.setProperty('--mag-x', '0px');
        btn.style.setProperty('--mag-y', '0px');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
