import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { siteConfig } from '../data/siteConfig.js';

gsap.registerPlugin(Flip);

function launchConfettiLite() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#2F54EB', '#F97316', '#10B981', '#FFFFFF'];
  const particles = Array.from({ length: 42 }, () => ({
    x: canvas.width * (0.3 + Math.random() * 0.4),
    y: canvas.height * 0.45,
    vx: (Math.random() - 0.5) * 9,
    vy: -4 - Math.random() * 8,
    size: 5 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1,
  }));

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35;
      p.life -= 0.022;
      if (p.life > 0) {
        alive = true;
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size * 0.65);
      }
    });
    ctx.globalAlpha = 1;
    if (alive) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(tick);
}

function formatUsPhone(val) {
  const digits = val.replace(/\D/g, '').slice(0, 10);
  if (digits.length < 4) return digits;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function initInteractions(onPreloaderComplete) {
  // 1. Preloader (once per session, 3s failsafe, skipped on reduced motion)
  const preloader = document.getElementById('preloader');
  const skipBtn = document.getElementById('preloader-skip');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let preloaderClosed = false;

  const closePreloader = () => {
    if (preloaderClosed) return;
    preloaderClosed = true;
    try {
      sessionStorage.setItem('verden_preloader_seen', '1');
    } catch {
      // Ignore storage errors
    }
    if (preloader) preloader.classList.add('is-done');
    if (typeof onPreloaderComplete === 'function') onPreloaderComplete();
  };

  let alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem('verden_preloader_seen') === '1';
  } catch {
    alreadySeen = false;
  }

  if (reducedMotion || alreadySeen) {
    closePreloader();
  } else {
    skipBtn?.addEventListener('click', closePreloader);
    const heroImg = document.querySelector('.hero-slide.is-active img');
    const imgReady = heroImg && !heroImg.complete
      ? new Promise((res) => {
          heroImg.addEventListener('load', res, { once: true });
          heroImg.addEventListener('error', res, { once: true });
        })
      : Promise.resolve();
    const minDelay = new Promise((res) => setTimeout(res, 1100));
    const failsafe = new Promise((res) => setTimeout(res, 3000));

    Promise.race([Promise.all([document.fonts.ready, imgReady, minDelay]), failsafe]).then(closePreloader);
  }

  // 2. Sticky Header, Scroll Progress & Mobile/Tablet Blue-Band Sync
  const header = document.getElementById('site-header');
  const progressFill = document.getElementById('scroll-progress-fill');
  const testimonialsSection = document.getElementById('testimonials');
  const mobileTabletMq = window.matchMedia('(max-width: 1023px)');
  const onScrollUi = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 80);
    if (header && testimonialsSection && mobileTabletMq.matches) {
      const rect = testimonialsSection.getBoundingClientRect();
      const headerH = header.offsetHeight || 67;
      header.classList.toggle('is-on-blue', rect.top <= headerH && rect.bottom > headerH);
    } else {
      header?.classList.remove('is-on-blue');
    }
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progressFill && maxScroll > 0) {
      progressFill.style.width = `${Math.min(100, (y / maxScroll) * 100)}%`;
    }
  };
  window.addEventListener('scroll', onScrollUi, { passive: true });
  window.addEventListener('resize', onScrollUi, { passive: true });
  onScrollUi();

  // Mobile Drawer
  const drawer = document.getElementById('mobile-drawer');
  const openMenuBtn = document.getElementById('mobile-menu-open');
  const closeMenuBtn = document.getElementById('mobile-menu-close');
  const toggleDrawer = (open, restoreFocus = true) => {
    drawer?.classList.toggle('is-open', open);
    drawer?.setAttribute('aria-hidden', open ? 'false' : 'true');
    openMenuBtn?.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) closeMenuBtn?.focus();
    else if (restoreFocus) openMenuBtn?.focus();
  };
  openMenuBtn?.addEventListener('click', () => toggleDrawer(true));
  closeMenuBtn?.addEventListener('click', () => toggleDrawer(false));
  drawer?.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(false, false));
  });
  drawer?.querySelectorAll('[data-open-quote]').forEach((btn) => {
    btn.addEventListener('click', () => toggleDrawer(false, false));
  });

  // 3. Hero Auto-Cycling Slideshow (Preload + Crossfade)
  const slideEls = [...document.querySelectorAll('.hero-slide')];
  let activeSlideIdx = 0;

  const activateSlide = (idx) => {
    const slideData = siteConfig.hero.slides[idx];
    if (!slideData) return;
    activeSlideIdx = idx;
    slideEls.forEach((el, i) => el.classList.toggle('is-active', i === idx));
    const nextSlide = siteConfig.hero.slides[(idx + 1) % siteConfig.hero.slides.length];
    if (nextSlide) {
      const preload = new Image();
      preload.src = nextSlide.image;
    }
  };

  if (!reducedMotion && slideEls.length > 1) {
    let heroInView = true;
    const heroSection = document.querySelector('.hero-section');
    if (heroSection && 'IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          heroInView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.1 }
      );
      heroObserver.observe(heroSection);
    }
    activateSlide(0);
    setInterval(() => {
      if (!document.hidden && heroInView) {
        activateSlide((activeSlideIdx + 1) % slideEls.length);
      }
    }, 4500);
  }

  // 4. (Hero inline quote card removed per user request; Quote Modal handles all hero CTA clicks)

  // 5. Horizontal Swipe Rail Indicators + Featured Properties Filter (GSAP FLIP)
  const syncSwipeIndicator = (railId) => {
    const rail = document.getElementById(railId);
    const indicator = document.querySelector(`[data-swipe-indicator="${railId}"]`);
    if (!rail || !indicator) return;
    const visibleCards = [...rail.children].filter((el) => !el.classList.contains('is-hidden'));
    if (visibleCards.length <= 1) {
      indicator.innerHTML = '';
      return;
    }
    indicator.innerHTML = visibleCards
      .map((_, i) => `<span class="swipe-dot ${i === 0 ? 'is-active' : ''}"></span>`)
      .join('');
  };

  const updateSwipeActiveDot = (railId) => {
    const rail = document.getElementById(railId);
    const indicator = document.querySelector(`[data-swipe-indicator="${railId}"]`);
    if (!rail || !indicator) return;
    const visibleCards = [...rail.children].filter((el) => !el.classList.contains('is-hidden'));
    const dots = [...indicator.querySelectorAll('.swipe-dot')];
    if (!visibleCards.length || dots.length !== visibleCards.length) return;

    let closestIdx = 0;
    if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) {
      closestIdx = visibleCards.length - 1;
    } else {
      const railLeft = rail.getBoundingClientRect().left;
      let minDist = Infinity;
      visibleCards.forEach((card, i) => {
        const dist = Math.abs(card.getBoundingClientRect().left - railLeft);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      });
    }
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === closestIdx));
  };

  const initSwipeIndicators = () => {
    document.querySelectorAll('[data-swipe-indicator]').forEach((indicator) => {
      const railId = indicator.dataset.swipeIndicator;
      const rail = document.getElementById(railId);
      if (!rail) return;
      syncSwipeIndicator(railId);
      let rafPending = false;
      rail.addEventListener(
        'scroll',
        () => {
          if (rafPending) return;
          rafPending = true;
          requestAnimationFrame(() => {
            updateSwipeActiveDot(railId);
            rafPending = false;
          });
        },
        { passive: true }
      );
    });
  };
  initSwipeIndicators();

  const filterChipsBar = document.querySelector('.filter-chips');
  const filterBtns = [...document.querySelectorAll('.filter-chip')];
  const propCards = [...document.querySelectorAll('.property-card')];
  const propGrid = document.getElementById('properties-grid');

  let chipsDragged = false;
  if (filterChipsBar) {
    let pointerDown = false;
    let startX = 0;
    let startScrollLeft = 0;

    filterChipsBar.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      pointerDown = true;
      chipsDragged = false;
      startX = e.clientX;
      startScrollLeft = filterChipsBar.scrollLeft;
    });

    window.addEventListener('pointermove', (e) => {
      if (!pointerDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) chipsDragged = true;
      filterChipsBar.scrollLeft = startScrollLeft - dx;
    });

    window.addEventListener('pointerup', () => {
      if (!pointerDown) return;
      pointerDown = false;
      requestAnimationFrame(() => {
        chipsDragged = false;
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (chipsDragged) {
        e.preventDefault();
        return;
      }
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      btn.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', inline: 'nearest', block: 'nearest' });
      const state = Flip.getState(propCards);
      propCards.forEach((card) => {
        const match = cat === 'All' || card.dataset.category === cat;
        card.classList.toggle('is-hidden', !match);
      });
      if (!reducedMotion) {
        Flip.from(state, { duration: 0.45, ease: 'power2.out', stagger: 0.04, absolute: false });
      }
      propGrid?.scrollTo({ left: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      syncSwipeIndicator('properties-grid');
    });
  });

  // 6. Modals (Quote, Quick View, Video, Exit)
  const openModal = (id) => {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    modal.querySelector('input, button:not(.modal-close-btn)')?.focus();
  };

  const closeModal = (id) => {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => closeModal(m.id));
      if (drawer?.classList.contains('is-open')) toggleDrawer(false);
    }
  });

  const modalContext = document.getElementById('quote-modal-context');
  document.querySelectorAll('[data-open-quote]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ctx = btn.dataset.quoteContext;
      if (modalContext) {
        modalContext.textContent = ctx
          ? `Requesting quote for: ${ctx}. Reply within 15 minutes.`
          : 'Share your brief and a licensed advisor will reply within 15 minutes.';
      }
      openModal('quote-modal');
    });
  });

  // Modal Quote Form
  const modalPhone = document.getElementById('modal-quote-phone');
  modalPhone?.addEventListener('input', (e) => {
    e.target.value = formatUsPhone(e.target.value);
  });
  document.getElementById('modal-quote-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const label = document.getElementById('modal-submit-label');
    const status = document.getElementById('modal-quote-status');
    if (label) label.textContent = 'Sending...';
    await new Promise((r) => setTimeout(r, 600));
    if (label) label.textContent = 'Quote Confirmed ✓';
    if (status) status.textContent = 'Thank you! Your advisor brief is queued for 15-minute turnaround.';
    launchConfettiLite();
  });

  // Quick View Modal
  document.querySelectorAll('[data-quick-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = siteConfig.featuredProperties.items.find((p) => p.id === btn.dataset.quickView);
      if (!item) return;
      document.getElementById('qv-img').src = item.image;
      document.getElementById('qv-img').alt = item.alt;
      document.getElementById('qv-price').textContent = `${item.price} · ${item.priceNote}`;
      document.getElementById('qv-title').textContent = item.title;
      document.getElementById('qv-location').textContent = item.location;
      document.getElementById('qv-highlights').innerHTML = item.highlights
        .map((h) => `<li class="why-check-item"><span>• ${h}</span></li>`)
        .join('');
      const qvQuoteBtn = document.getElementById('qv-quote-btn');
      qvQuoteBtn.onclick = () => {
        closeModal('quick-view-modal');
        if (modalContext) modalContext.textContent = `Requesting quote for: ${item.title} (${item.price})`;
        openModal('quote-modal');
      };
      openModal('quick-view-modal');
    });
  });

  // Video Modal
  document.getElementById('open-story-modal')?.addEventListener('click', () => {
    document.getElementById('video-modal-caption').textContent =
      'How Verden pairs institutional underwriting with 15-minute off-market matching.';
    openModal('video-modal');
  });
  document.querySelectorAll('[data-open-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('video-modal-caption').textContent = btn.dataset.openVideo;
      openModal('video-modal');
    });
  });

  // 7. Accordions (Why Us + FAQ — single open at a time)
  const bindAccordion = (containerId) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    const items = [...container.querySelectorAll('.accordion-item')];
    items.forEach((item) => {
      const trigger = item.querySelector('.accordion-trigger');
      trigger?.addEventListener('click', () => {
        const wasOpen = item.classList.contains('is-open');
        items.forEach((it) => {
          it.classList.remove('is-open');
          it.querySelector('.accordion-trigger')?.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  };
  bindAccordion('why-accordion');
  bindAccordion('faq-accordion');

  // 8. (Case studies now uses a static 4-column responsive grid; no slider needed)

  // 9. Testimonials Auto-Rotate (pauses on hover/focus/reduced motion)
  const testiCards = [...document.querySelectorAll('.testimonial-card')];
  let testiIdx = 0;
  let testiPaused = false;
  const setTesti = (idx) => {
    testiIdx = (idx + testiCards.length) % testiCards.length;
    testiCards.forEach((c, i) => c.classList.toggle('is-highlighted', i === testiIdx));
  };
  const testiGrid = document.getElementById('testimonials-grid');
  testiGrid?.addEventListener('mouseenter', () => { testiPaused = true; });
  testiGrid?.addEventListener('mouseleave', () => { testiPaused = false; });
  if (!reducedMotion && testiCards.length) {
    setInterval(() => {
      if (!testiPaused && window.matchMedia('(min-width: 1024px)').matches) setTesti(testiIdx + 1);
    }, 4200);
  }

  // 10. Live Chat Widget
  const chatWidget = document.getElementById('chat-widget');
  const chatMsgs = document.getElementById('chat-messages');
  document.getElementById('open-chat-widget')?.addEventListener('click', () => {
    chatWidget?.classList.add('is-open');
    document.getElementById('chat-input')?.focus();
  });
  document.getElementById('close-chat-widget')?.addEventListener('click', () => {
    chatWidget?.classList.remove('is-open');
  });
  document.getElementById('chat-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chat-input');
    const txt = input?.value.trim();
    if (!txt || !chatMsgs) return;
    chatMsgs.insertAdjacentHTML('beforeend', `<div class="chat-bubble chat-bubble--user">${txt.replace(/</g, '&lt;')}</div>`);
    input.value = '';
    setTimeout(() => {
      chatMsgs.insertAdjacentHTML(
        'beforeend',
        `<div class="chat-bubble chat-bubble--bot">Thanks! A senior Verden advisor is reviewing your message and will reply shortly.</div>`
      );
      chatMsgs.scrollTop = chatMsgs.scrollHeight;
    }, 450);
  });

  // 11. Newsletter Form
  document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email');
    const status = document.getElementById('newsletter-status');
    if (!email?.value.includes('@')) {
      if (status) status.textContent = 'Please enter a valid email address.';
      return;
    }
    if (status) status.textContent = 'Subscribed ✓ Weekly off-market briefs will arrive every Thursday.';
    email.value = '';
  });

  // 12. Exit-Intent / 40%-Scroll Popup (once per user)
  let exitShown = false;
  try {
    exitShown = localStorage.getItem('verden_exit_shown') === '1';
  } catch {
    exitShown = false;
  }
  const showExitOnce = () => {
    if (exitShown) return;
    exitShown = true;
    try {
      localStorage.setItem('verden_exit_shown', '1');
    } catch {
      // Ignore
    }
    openModal('exit-modal');
  };
  document.getElementById('exit-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('exit-status');
    if (status) status.textContent = 'Guide sent ✓ Check your inbox.';
    setTimeout(() => closeModal('exit-modal'), 1200);
  });
  document.addEventListener('mouseleave', (e) => {
    if (e.clientY <= 4 && window.scrollY > 300) showExitOnce();
  });

  // 13. Social Proof Bottom-Left Ticker Toast (dismissible, only after scrolling past hero on desktop)
  const toast = document.getElementById('proof-toast');
  const toastText = document.getElementById('proof-toast-text');
  const toastClose = document.getElementById('proof-toast-close');
  const proofMsgs = [
    '12 teams requested a property quote today',
    'New Class-A brief matched in Chicago (8 min ago)',
    '4,800+ closed commercial & residential deals',
  ];
  let toastIdx = 0;
  let toastDismissed = false;
  try {
    toastDismissed = sessionStorage.getItem('verden_toast_dismissed') === '1';
  } catch {
    toastDismissed = false;
  }

  if (toast && toastText) {
    if (toastDismissed) {
      toast.classList.add('is-dismissed');
    } else {
      const syncToast = () => {
        if (toastDismissed) return;
        toast.classList.toggle('is-visible', window.scrollY > 680);
      };
      window.addEventListener('scroll', syncToast, { passive: true });
      syncToast();
      const toastInterval = setInterval(() => {
        if (toastDismissed) return;
        toastIdx = (toastIdx + 1) % proofMsgs.length;
        toastText.textContent = proofMsgs[toastIdx];
      }, 5500);
      toastClose?.addEventListener('click', () => {
        toastDismissed = true;
        try {
          sessionStorage.setItem('verden_toast_dismissed', '1');
        } catch {
          // Ignore storage errors
        }
        toast.classList.remove('is-visible');
        toast.classList.add('is-dismissed');
        clearInterval(toastInterval);
      });
    }
  }
}
