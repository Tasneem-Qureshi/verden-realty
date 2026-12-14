import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function playHeroReveal() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.hero-reveal');
  const dot = document.querySelector('.hero-dot-pop');
  if (reduced) {
    gsap.set(items, { opacity: 1, y: 0 });
    return;
  }
  gsap.fromTo(
    items,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'expo.out', clearProps: 'transform' }
  );
  if (dot) {
    gsap.fromTo(dot, { scale: 0.2 }, { scale: 1, duration: 0.65, delay: 0.35, ease: 'back.out(2.2)' });
  }
}

export function initMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Counters always count cleanly (or show final value immediately under reduced motion)
  const counterEls = document.querySelectorAll('[data-count-target]');
  counterEls.forEach((el) => {
    const target = Number(el.dataset.countTarget);
    const suffix = el.dataset.countSuffix || '';
    const prefix = el.dataset.countPrefix || '';
    const decimals = Number(el.dataset.countDecimals || 0);

    if (reduced) {
      el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      return;
    }

    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 1.1,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${prefix}${obj.val.toFixed(decimals)}${suffix}`;
          },
        });
      },
    });
  });

  // Partner Logo Auto-Carousel
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) {
    const marqueeTween = gsap.to(marqueeTrack, {
      xPercent: -50,
      duration: 24,
      ease: 'none',
      repeat: -1,
    });
    const marqueeBand = document.querySelector('.marquee-band');
    marqueeBand?.addEventListener('mouseenter', () => marqueeTween.pause());
    marqueeBand?.addEventListener('mouseleave', () => marqueeTween.resume());
  }

  if (reduced) return;

  // Lenis Smooth Scroll synced with ScrollTrigger
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Anchor smooth scroll via Lenis
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id && id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -70 });
        }
      }
    });
  });

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 1. Hero arch subtle parallax
    gsap.to('#hero-arch-wrap', {
      yPercent: -6,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // 2. Non-clipping card & section reveals in page order
    gsap.utils.toArray('.reveal-card').forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          delay: (i % 4) * 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: card, start: 'top 88%', once: true },
        }
      );
    });

    // 3. How It Works SVG Timeline Stroke Draw
    const timelineStroke = document.getElementById('timeline-progress-stroke');
    if (timelineStroke) {
      gsap.to(timelineStroke, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#how-it-works',
          start: 'top 72%',
          end: 'center 52%',
          scrub: true,
        },
      });
    }

    // 4. Why Us Arch Parallax
    gsap.utils.toArray('.parallax-arch img').forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('.arch-frame'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });
  });

  // Desktop-only pointer enhancements (3D Bento tilt, Magnetic buttons, Soft cursor)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * 6;
        const y = ((e.clientY - r.top) / r.height - 0.5) * -6;
        card.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.14;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
      btn.addEventListener('click', (e) => {
        const r = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'btn-ripple';
        const size = Math.max(r.width, r.height);
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - r.left - size / 2}px`;
        ripple.style.top = `${e.clientY - r.top - size / 2}px`;
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
      });
    });

    const cursor = document.getElementById('soft-cursor');
    if (cursor) {
      cursor.classList.add('is-enabled');
      window.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
        const dragTarget = e.target.closest('.cursor-drag');
        const playTarget = e.target.closest('.cursor-play');
        if (dragTarget) {
          cursor.classList.add('is-active');
          cursor.textContent = 'Drag';
        } else if (playTarget) {
          cursor.classList.add('is-active');
          cursor.textContent = 'Play';
        } else {
          cursor.classList.remove('is-active');
          cursor.textContent = '';
        }
      });
    }
  }

  // Refresh ScrollTrigger after fonts & images settle
  Promise.all([document.fonts.ready]).then(() => {
    ScrollTrigger.refresh();
  });
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
