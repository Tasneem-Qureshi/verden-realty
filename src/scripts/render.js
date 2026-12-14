import { siteConfig } from '../data/siteConfig.js';
import { icons } from '../utils/icons.js';

function ctaButton(label = siteConfig.brand.ctaLabel, extraClass = '', attrs = '') {
  return `
    <button type="button" class="btn-primary magnetic-btn ${extraClass}" data-open-quote ${attrs}>
      <span>${label}</span>
      <span class="btn-chip">${icons.arrowRight}</span>
    </button>
  `;
}

function h2WithDot(text, id = '') {
  return `<h2${id ? ` id="${id}"` : ''}>${text}<span class="spark-dot" aria-hidden="true">.</span></h2>`;
}

export function renderApp() {
  const { brand, navLinks, hero, partners, featuredProperties, about, services, howItWorks, whyUs, caseStudies, testimonials, walkthroughs, contactGrid, faq, newsletter, finalCta, footer } = siteConfig;

  const app = document.getElementById('app');
  app.innerHTML = `
    <header class="site-header" id="site-header">
      <div class="utility-bar">
        <div class="container utility-inner">
          <div class="utility-meta">
            <a href="${brand.phoneHref}">${brand.phone}</a>
            <a href="mailto:${brand.email}">${brand.email}</a>
            <span>${brand.hours}</span>
          </div>
          <button type="button" class="utility-portal" data-open-quote data-quote-context="Client Deal Portal Access">Track / Login</button>
        </div>
      </div>

      <div class="nav-bar">
        <div class="container nav-inner">
          <a href="#top" class="brand-lockup" aria-label="${brand.fullName} home">
            ${icons.logoMark()}
            <span>${brand.name}</span>
          </a>

          <nav class="nav-links" aria-label="Primary navigation">
            ${navLinks.map((l) => `<a href="${l.href}">${l.label}</a>`).join('')}
          </nav>

          <div class="nav-actions">
            <a href="${brand.phoneHref}" class="nav-phone">
              ${icons.phone}
              <span>${brand.phone}</span>
            </a>
            ${ctaButton(brand.ctaLabel, 'nav-cta-desktop')}
            <button type="button" class="mobile-menu-btn" id="mobile-menu-open" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
              ${icons.menu}
            </button>
          </div>
        </div>
      </div>

      <div class="scroll-progress-track" aria-hidden="true">
        <div class="scroll-progress-fill" id="scroll-progress-fill"></div>
      </div>
    </header>

    <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div class="nav-inner">
        <a href="#top" class="brand-lockup">
          ${icons.logoMark()}
          <span>${brand.name}</span>
        </a>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-close" aria-label="Close navigation menu">
          ${icons.close}
        </button>
      </div>
      <nav class="mobile-drawer-links" aria-label="Mobile links">
        ${navLinks.map((l) => `<a href="${l.href}" class="mobile-nav-link">${l.label}</a>`).join('')}
      </nav>
      <div>
        ${ctaButton(brand.ctaLabel, '', 'style="width:100%"')}
      </div>
    </div>

    <main id="top">
      <!-- 2. HERO -->
      <section class="hero-section band-dark" aria-labelledby="hero-heading">
        <div class="hero-bg-texture" aria-hidden="true"></div>
        <div class="container hero-grid">
          <div class="hero-copy">
            <h1 id="hero-heading" class="hero-title hero-reveal">
              ${hero.headlineStart}
              <span class="hero-title-accent">${hero.headlineAccent}</span>
              ${hero.headlineEnd}<span class="spark-dot hero-dot-pop" aria-hidden="true">.</span>
            </h1>

            <p class="hero-sub hero-reveal">${hero.subhead}</p>

            <div class="hero-actions-row hero-reveal">
              ${ctaButton(brand.ctaLabel)}
              <button type="button" class="btn-secondary" id="open-story-modal">
                ${icons.play}
                <span>Watch Our Story</span>
              </button>
            </div>
            <p class="btn-microcopy hero-reveal">${brand.microcopy}</p>

            <div class="hero-trust-row hero-reveal">
              <div class="avatar-stack-wrap">
                <div class="avatar-stack">
                  ${hero.trustSummary.avatars
                    .map(
                      (av) => `<img src="${av.src}" alt="${av.alt}" width="40" height="40" loading="eager" />`
                    )
                    .join('')}
                </div>
                <div>
                  <div class="trust-rating-line">${icons.star} <span>${hero.trustSummary.rating}</span></div>
                  <div>${hero.trustSummary.text}</div>
                </div>
              </div>
            </div>

            <div class="hero-counters hero-reveal">
              ${hero.counters
                .map(
                  (c) => `
                <div class="hero-counter-item">
                  <span class="hero-counter-val" data-count-target="${c.target}" data-count-suffix="${c.suffix}">0${c.suffix}</span>
                  <span class="hero-counter-label">${c.label}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <!-- Right Arch Visual + Media Switch -->
          <div class="hero-visual-col hero-reveal">
            <div class="hero-arch-wrap arch-frame" id="hero-arch-wrap">
              <div class="hero-arch-slides">
                ${hero.slides
                  .map(
                    (slide, idx) => `
                  <figure class="hero-slide ${idx === 0 ? 'is-active' : ''}" data-slide-index="${idx}">
                    <img
                      src="${slide.image}"
                      alt="${slide.alt}"
                      width="800"
                      height="1000"
                      style="object-position:${slide.objectPosition}"
                      ${idx === 0 ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'}
                    />
                  </figure>
                `
                  )
                  .join('')}
              </div>

              <div class="hero-floating-stat">
                <span class="hero-floating-val">${hero.statCard.value}</span>
                <span>${hero.statCard.label}</span>
              </div>
            </div>

            <div class="hero-media-switch" role="region" aria-label="Property showcase switcher">
              <div class="media-switch-caption">
                <span class="media-switch-title" id="media-switch-title">${hero.slides[0].title}</span>
                <span class="media-switch-tag" id="media-switch-tag">${hero.slides[0].tag}</span>
              </div>
              <div class="media-switch-buttons">
                ${hero.slides
                  .map(
                    (slide, idx) => `
                  <button
                    type="button"
                    class="media-switch-btn"
                    data-media-idx="${idx}"
                    aria-pressed="${idx === 0 ? 'true' : 'false'}"
                    aria-label="Show property background ${idx + 1}: ${slide.title}"
                  >${slide.label}</button>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. LOGO MARQUEE -->
      <section class="marquee-band" aria-label="Institutional and developer partners">
        <div class="marquee-track">
          <div class="marquee-group">
            ${partners
              .map(
                (p) => `
              <span class="partner-pill">
                <span class="partner-icon">${icons.partnerMarks[p.icon] || ''}</span>
                <span>${p.mark}</span>
              </span>
            `
              )
              .join('')}
          </div>
          <div class="marquee-group" aria-hidden="true">
            ${partners
              .map(
                (p) => `
              <span class="partner-pill">
                <span class="partner-icon">${icons.partnerMarks[p.icon] || ''}</span>
                <span>${p.mark}</span>
              </span>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- 4. FEATURED PROPERTIES -->
      <section id="properties" class="section-pad band-light" aria-labelledby="properties-heading">
        <div class="container">
          <div class="section-header">
            <div class="section-header-copy">
              ${h2WithDot(featuredProperties.heading, 'properties-heading')}
              <p class="section-sub">${featuredProperties.subhead}</p>
            </div>
            <div class="properties-controls">
              <div class="filter-chips" role="group" aria-label="Filter properties by category">
                ${featuredProperties.filters
                  .map(
                    (f, idx) => `
                  <button type="button" class="filter-chip" data-filter="${f}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${f}</button>
                `
                  )
                  .join('')}
              </div>
              <div class="carousel-nav-group">
                <button type="button" class="circle-arrow-btn" id="prop-prev" aria-label="Previous property">${icons.chevronLeft}</button>
                <button type="button" class="circle-arrow-btn" id="prop-next" aria-label="Next property">${icons.chevronRight}</button>
              </div>
            </div>
          </div>

          <div class="properties-grid" id="properties-grid">
            ${featuredProperties.items
              .map(
                (item) => `
              <article class="property-card reveal-card" data-category="${item.category}" data-prop-id="${item.id}">
                <div class="property-media">
                  <img src="${item.image}" alt="${item.alt}" width="640" height="440" loading="lazy" />
                  <span class="property-badge ${item.badge === 'Popular' ? 'property-badge--popular' : ''}">${item.badge}</span>
                  <div class="property-hover-actions">
                    <button type="button" class="btn-secondary btn-secondary--light" data-quick-view="${item.id}">Quick View</button>
                    <button type="button" class="btn-primary" data-open-quote data-quote-context="${item.title} (${item.price})">
                      <span>${brand.ctaLabel}</span>
                      <span class="btn-chip">${icons.arrowRight}</span>
                    </button>
                  </div>
                </div>
                <div class="property-body">
                  <span class="property-price">${item.price}</span>
                  <h3>${item.title}</h3>
                  <p>${item.location}</p>
                  <div class="property-meta">
                    <span>${item.bedsOrSqft}</span>
                    <span>${item.bathsOrParking}</span>
                  </div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- 5. ABOUT BENTO GRID -->
      <section id="about" class="section-pad band-white" aria-labelledby="about-heading">
        <div class="container">
          <div class="section-header">
            <div class="section-header-copy">
              ${h2WithDot(about.heading, 'about-heading')}
              <p class="section-sub">${about.subhead}</p>
            </div>
            ${ctaButton(brand.ctaLabel)}
          </div>

          <div class="bento-grid">
            <div class="bento-tile bento-tile--photo tilt-card">
              <img src="${about.teamImage}" alt="${about.teamAlt}" width="800" height="640" loading="lazy" />
            </div>

            <div class="bento-tile tilt-card">
              <h3>${about.mission.title}</h3>
              <p>${about.mission.text}</p>
            </div>

            <div class="bento-tile tilt-card">
              <h3>${about.vision.title}</h3>
              <p>${about.vision.text}</p>
            </div>

            ${about.stats
              .map(
                (st) => `
              <div class="bento-tile tilt-card">
                <span class="bento-stat-num" data-count-target="${st.target}" data-count-suffix="${st.suffix}" data-count-prefix="${st.prefix || ''}" data-count-decimals="${st.decimals || 0}">${st.prefix || ''}0${st.suffix}</span>
                <p>${st.label}</p>
              </div>
            `
              )
              .join('')}

            <div class="bento-tile bento-tile--highlight tilt-card">
              <div>
                <span class="bento-stat-num">${about.supportTile.stat}</span>
                <h3>${about.supportTile.title}</h3>
                <p>${about.supportTile.text}</p>
              </div>
              <img class="bento-highlight-img" src="${about.supportTile.image}" alt="${about.supportTile.alt}" width="216" height="216" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <!-- 6. SERVICES -->
      <section id="services" class="section-pad band-light" aria-labelledby="services-heading">
        <div class="container">
          <div class="section-header">
            <div class="section-header-copy">
              ${h2WithDot(services.heading, 'services-heading')}
              <p class="section-sub">${services.subhead}</p>
            </div>
          </div>

          <div class="services-grid">
            ${services.cards
              .map(
                (svc) => `
              <article class="service-card reveal-card">
                <div class="service-icon-box">${icons[svc.icon]}</div>
                <h3>${svc.title}</h3>
                <p>${svc.text}</p>
                <span class="service-price-anchor">${svc.priceAnchor}</span>
                <button type="button" class="service-quote-link" data-open-quote data-quote-context="${svc.title}">
                  <span>${brand.ctaLabel}</span>
                  ${icons.arrowRight}
                </button>
              </article>
            `
              )
              .join('')}

            <article class="service-dark-card reveal-card">
              <h3>${services.darkCard.title}</h3>
              <ul class="service-checklist">
                ${services.darkCard.checklist
                  .map((item) => `<li>${icons.check}<span>${item}</span></li>`)
                  .join('')}
              </ul>
              <div style="margin-top:auto">
                ${ctaButton(brand.ctaLabel, '', 'data-quote-context="Bespoke Real Estate Mandate"')}
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 7. HOW IT WORKS -->
      <section id="how-it-works" class="section-pad band-white" aria-labelledby="how-heading">
        <div class="container">
          <div class="section-header">
            <div class="section-header-copy">
              ${h2WithDot(howItWorks.heading, 'how-heading')}
              <p class="section-sub">${howItWorks.subhead}</p>
            </div>
            ${ctaButton(brand.ctaLabel)}
          </div>

          <div class="timeline-wrap">
            <svg class="timeline-svg-line" viewBox="0 0 1000 4" preserveAspectRatio="none" aria-hidden="true">
              <line x1="0" y1="2" x2="1000" y2="2" stroke="#E2E8F0" stroke-width="4" />
              <line id="timeline-progress-stroke" x1="0" y1="2" x2="1000" y2="2" stroke="#2F54EB" stroke-width="4" stroke-dasharray="1000" stroke-dashoffset="1000" />
            </svg>

            <div class="timeline-steps">
              ${howItWorks.steps
                .map(
                  (step) => `
                <article class="timeline-step reveal-card">
                  <div class="timeline-node">${step.num}</div>
                  <h3>${step.title}</h3>
                  <p>${step.text}</p>
                </article>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 8. WHY US (SPLIT + ACCORDION) -->
      <section id="why-us" class="section-pad band-light" aria-labelledby="why-heading">
        <div class="container split-grid">
          <div class="why-arch-box arch-frame parallax-arch">
            <img src="${whyUs.image}" alt="${whyUs.alt}" width="760" height="950" loading="lazy" />
          </div>

          <div>
            <div class="section-header-copy" style="margin-bottom:1.5rem">
              ${h2WithDot(whyUs.heading, 'why-heading')}
              <p class="section-sub">${whyUs.subhead}</p>
            </div>

            <div class="accordion-list" id="why-accordion">
              ${whyUs.accordions
                .map(
                  (item, idx) => `
                <div class="accordion-item ${idx === 0 ? 'is-open' : ''}">
                  <button type="button" class="accordion-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="why-panel-${idx}">
                    <span>${item.title}</span>
                    <span class="accordion-chevron">${icons.chevronDown}</span>
                  </button>
                  <div class="accordion-panel" id="why-panel-${idx}">
                    <div class="accordion-panel-inner">
                      <p>${item.body}</p>
                    </div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>

            <ul class="why-checklist" id="why-checklist">
              ${whyUs.checklist
                .map(
                  (c) => `
                <li class="why-check-item">
                  <span class="why-check-badge">${icons.check}</span>
                  <span>${c}</span>
                </li>
              `
                )
                .join('')}
            </ul>

            ${ctaButton(brand.ctaLabel)}
            <p class="btn-microcopy">${brand.microcopy}</p>
          </div>
        </div>
      </section>

      <!-- 9. CASE STUDIES -->
      <section id="case-studies" class="section-pad band-white" aria-labelledby="cases-heading">
        <div class="container">
          <div class="section-header">
            <div class="section-header-copy">
              ${h2WithDot(caseStudies.heading, 'cases-heading')}
              <p class="section-sub">${caseStudies.subhead}</p>
            </div>
          </div>

          <div class="cases-grid" id="cases-grid">
            ${caseStudies.items
              .map(
                (cs) => `
              <article class="case-card reveal-card">
                <img src="${cs.image}" alt="${cs.alt}" width="540" height="720" loading="lazy" />
                <div class="case-scrim">
                  <span class="case-num-pill">${cs.num}</span>
                  <div class="case-bottom">
                    <h3>${cs.title}</h3>
                    <p>${cs.metric}</p>
                    <button type="button" class="btn-primary" data-open-quote data-quote-context="Similar to ${cs.title}">
                      <span>${brand.ctaLabel}</span>
                      <span class="btn-chip">${icons.arrowUpRight}</span>
                    </button>
                  </div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- 10. TESTIMONIALS BAND (BOLD BLUE) -->
      <section id="testimonials" class="section-pad band-blue" aria-labelledby="testimonials-heading">
        <div class="container">
          <div class="section-header">
            <div class="section-header-copy">
              ${h2WithDot(testimonials.heading, 'testimonials-heading')}
              <p class="section-sub">${testimonials.subhead}</p>
            </div>
            <div class="testimonials-top-row">
              <span class="trustpilot-pill">${testimonials.ratingBadge}</span>
              <div class="carousel-nav-group">
                <button type="button" class="circle-arrow-btn" id="testi-prev" aria-label="Previous testimonial">${icons.chevronLeft}</button>
                <button type="button" class="circle-arrow-btn" id="testi-next" aria-label="Next testimonial">${icons.chevronRight}</button>
              </div>
            </div>
          </div>

          <div class="testimonials-grid" id="testimonials-grid">
            ${testimonials.items
              .map(
                (t, idx) => `
              <article class="testimonial-card ${idx === 0 ? 'is-highlighted' : ''}" data-testi-idx="${idx}">
                <div class="testimonial-head">
                  <img src="${t.image}" alt="${t.alt}" width="104" height="104" loading="lazy" />
                  <div>
                    <h3>${t.name}</h3>
                    <p>${t.role}</p>
                  </div>
                </div>
                <div class="testimonial-stars" aria-label="5 out of 5 stars">
                  ${icons.star}${icons.star}${icons.star}${icons.star}${icons.star}
                </div>
                <p>“${t.quote}”</p>
                <button type="button" class="testimonial-video-btn" data-open-video="${t.name} — ${t.videoNote}">
                  ${icons.play}
                  <span>${t.videoNote}</span>
                </button>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- 11. SOCIAL PROOF WALKTHROUGHS -->
      <section class="section-pad band-white" aria-labelledby="walkthroughs-heading">
        <div class="container">
          <div class="section-header">
            <div class="section-header-copy">
              ${h2WithDot(walkthroughs.heading, 'walkthroughs-heading')}
              <p class="section-sub">${walkthroughs.subhead}</p>
            </div>
            ${ctaButton(brand.ctaLabel)}
          </div>

          <div class="walkthrough-grid">
            ${walkthroughs.items
              .map(
                (w) => `
              <button type="button" class="walkthrough-tile cursor-play" data-open-video="${w.title} (${w.duration})">
                <img src="${w.image}" alt="${w.alt}" width="450" height="700" loading="lazy" />
                <div class="walkthrough-overlay">
                  <span>${w.duration}</span>
                  <span class="walkthrough-play-circle">${icons.play}</span>
                  <h3>${w.title}</h3>
                </div>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- 12. FOUR-WAY CONTACT GRID -->
      <section id="contact" class="section-pad band-light" aria-labelledby="contact-heading">
        <div class="container split-grid">
          <div>
            <div class="section-header-copy">
              ${h2WithDot(contactGrid.heading, 'contact-heading')}
              <p class="section-sub">${contactGrid.subhead}</p>
            </div>

            <div class="contact-cards-grid">
              ${contactGrid.channels
                .map(
                  (ch) => `
                <article class="contact-card ${ch.active ? 'is-active' : ''}">
                  <div class="contact-card-head">
                    <span class="contact-icon-badge">${icons[ch.icon]}</span>
                    <div>
                      <h3>${ch.title}</h3>
                      <p>${ch.detail}</p>
                    </div>
                  </div>
                  ${
                    ch.actionType === 'tel'
                      ? `<a href="${brand.phoneHref}" class="contact-mini-btn">${ch.btnLabel}</a>`
                      : ch.actionType === 'whatsapp'
                        ? `<a href="${brand.whatsappHref}" target="_blank" rel="noopener noreferrer" class="contact-mini-btn">${ch.btnLabel}</a>`
                        : ch.actionType === 'chat'
                          ? `<button type="button" class="contact-mini-btn" id="open-chat-widget">${ch.btnLabel}</button>`
                          : `<button type="button" class="contact-mini-btn" data-open-quote data-quote-context="15-Min Zoom Property Tour">${ch.btnLabel}</button>`
                  }
                </article>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="why-arch-box arch-frame parallax-arch">
            <img src="${contactGrid.image}" alt="${contactGrid.alt}" width="760" height="950" loading="lazy" />
          </div>
        </div>
      </section>

      <!-- 13. FAQ + GREEN CALL CARD -->
      <section id="faq" class="section-pad band-white" aria-labelledby="faq-heading">
        <div class="container split-grid">
          <div class="faq-photo-card">
            <img src="${faq.advisorImage}" alt="${faq.advisorAlt}" width="720" height="800" loading="lazy" />
            <a href="${brand.phoneHref}" class="faq-green-badge">
              <span class="faq-green-icon">${icons.phone}</span>
              <div>
                <strong>Have more questions?</strong>
                <div>${brand.phone}</div>
              </div>
            </a>
          </div>

          <div>
            <div class="section-header-copy" style="margin-bottom:1.5rem">
              ${h2WithDot(faq.heading, 'faq-heading')}
              <p class="section-sub">${faq.subhead}</p>
            </div>

            <div class="accordion-list" id="faq-accordion">
              ${faq.items
                .map(
                  (item, idx) => `
                <div class="accordion-item ${idx === 0 ? 'is-open' : ''}">
                  <button type="button" class="accordion-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faq-panel-${idx}">
                    <span>${item.q}</span>
                    <span class="accordion-chevron">${icons.chevronDown}</span>
                  </button>
                  <div class="accordion-panel" id="faq-panel-${idx}">
                    <div class="accordion-panel-inner">
                      <p>${item.a}</p>
                    </div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 14. NEWSLETTER STRIP -->
      <section class="section-pad band-light" aria-labelledby="newsletter-heading">
        <div class="container">
          <div class="newsletter-box">
            <div class="section-header-copy">
              ${h2WithDot(newsletter.heading, 'newsletter-heading')}
              <p class="section-sub">${newsletter.subhead}</p>
            </div>
            <form class="newsletter-form" id="newsletter-form" novalidate>
              <label for="newsletter-email" class="sr-only">Work or personal email</label>
              <input id="newsletter-email" class="newsletter-input" type="email" placeholder="Enter your email address" required />
              <button type="submit" class="btn-primary">
                <span>Subscribe</span>
                <span class="btn-chip">${icons.arrowRight}</span>
              </button>
              <div id="newsletter-status" role="status" aria-live="polite" style="width:100%"></div>
            </form>
          </div>
        </div>
      </section>
    </main>

    <!-- 16. FOOTER -->
    <footer class="site-footer band-dark">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="#top" class="brand-lockup" style="margin-bottom:0.85rem">
              ${icons.logoMark()}
              <span>${brand.name}</span>
            </a>
            <p>${footer.description}</p>
            <p style="margin-top:0.85rem">${brand.address}</p>
          </div>

          ${footer.columns
            .map(
              (col) => `
            <div>
              <h3 class="footer-col-title">${col.title}</h3>
              <ul class="footer-links">
                ${col.links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}
              </ul>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${brand.fullName}. All rights reserved.</span>
          <div class="cert-badges">
            ${footer.certifications
              .map((c) => `<span class="cert-badge">${icons.shield}<span>${c}</span></span>`)
              .join('')}
          </div>
        </div>
      </div>
    </footer>

    <!-- CONVERSION OVERLAYS -->
    <div class="modal-backdrop" id="quote-modal" role="dialog" aria-modal="true" aria-labelledby="quote-modal-title" aria-hidden="true">
      <div class="modal-card">
        <button type="button" class="modal-close-btn" data-close-modal="quote-modal" aria-label="Close quote modal">${icons.close}</button>
        <h2 id="quote-modal-title">${brand.ctaLabel}<span class="spark-dot">.</span></h2>
        <p id="quote-modal-context">Share your brief and a licensed advisor will reply within 15 minutes.</p>
        <form class="modal-form" id="modal-quote-form" novalidate>
          <input class="modal-input" id="modal-quote-name" type="text" placeholder="Full name or company" required />
          <input class="modal-input" id="modal-quote-phone" type="tel" placeholder="(312) 555-0194" required />
          <input class="modal-input" id="modal-quote-email" type="email" placeholder="Work email" required />
          <button type="submit" class="btn-primary" style="width:100%">
            <span id="modal-submit-label">Get My Free Quote</span>
            <span class="btn-chip">${icons.arrowRight}</span>
          </button>
          <p class="btn-microcopy" style="color:var(--text-on-light-muted)">${brand.microcopy}</p>
          <div id="modal-quote-status" role="status" aria-live="polite"></div>
        </form>
      </div>
    </div>

    <div class="modal-backdrop" id="quick-view-modal" role="dialog" aria-modal="true" aria-labelledby="qv-title" aria-hidden="true">
      <div class="modal-card">
        <button type="button" class="modal-close-btn" data-close-modal="quick-view-modal" aria-label="Close property preview">${icons.close}</button>
        <img id="qv-img" class="quick-view-img" src="/images/prop-1.jpg" alt="" width="640" height="400" />
        <span class="property-price" id="qv-price"></span>
        <h2 id="qv-title"></h2>
        <p id="qv-location"></p>
        <ul class="why-checklist" id="qv-highlights"></ul>
        <button type="button" class="btn-primary" id="qv-quote-btn" style="width:100%">
          <span>${brand.ctaLabel}</span>
          <span class="btn-chip">${icons.arrowRight}</span>
        </button>
      </div>
    </div>

    <div class="modal-backdrop" id="video-modal" role="dialog" aria-modal="true" aria-labelledby="video-modal-title" aria-hidden="true">
      <div class="modal-card">
        <button type="button" class="modal-close-btn" data-close-modal="video-modal" aria-label="Close video preview">${icons.close}</button>
        <h2 id="video-modal-title">Client &amp; Property Briefing</h2>
        <p id="video-modal-caption"></p>
        <div class="arch-frame" style="aspect-ratio:16/9; border-radius:18px;">
          <img src="/images/about-team.jpg" alt="Verden advisor briefing preview" width="800" height="450" />
        </div>
        ${ctaButton(brand.ctaLabel)}
      </div>
    </div>

    <div class="modal-backdrop" id="exit-modal" role="dialog" aria-modal="true" aria-labelledby="exit-modal-title" aria-hidden="true">
      <div class="modal-card">
        <button type="button" class="modal-close-btn" data-close-modal="exit-modal" aria-label="Dismiss guide popup">${icons.close}</button>
        <h2 id="exit-modal-title">2026 Commercial &amp; Luxury Yield Guide<span class="spark-dot">.</span></h2>
        <p>Before you leave, grab our free off-market cap-rate &amp; buyer fee-credit checklist.</p>
        <form class="modal-form" id="exit-form" novalidate>
          <input class="modal-input" id="exit-email" type="email" placeholder="you@company.com" required />
          <button type="submit" class="btn-primary" style="width:100%">
            <span>Send Free Guide</span>
            <span class="btn-chip">${icons.arrowRight}</span>
          </button>
          <div id="exit-status" role="status" aria-live="polite"></div>
        </form>
      </div>
    </div>

    <aside class="chat-widget" id="chat-widget" aria-label="Live advisory chat">
      <div class="chat-header">
        <strong>Verden Live Desk</strong>
        <button type="button" id="close-chat-widget" aria-label="Close chat" style="min-width:44px;min-height:44px;color:#fff">${icons.close}</button>
      </div>
      <div class="chat-messages" id="chat-messages">
        <div class="chat-bubble chat-bubble--bot">Hi! Looking for a commercial lease, investment asset, or private home quote?</div>
      </div>
      <form class="chat-form" id="chat-form">
        <input id="chat-input" type="text" placeholder="Ask an advisor..." aria-label="Chat message" required />
        <button type="submit" class="contact-mini-btn">Send</button>
      </form>
    </aside>

    <div class="proof-toast" id="proof-toast" role="status" aria-live="polite">
      <span class="proof-dot" aria-hidden="true"></span>
      <span id="proof-toast-text">12 teams requested a property quote today</span>
    </div>

    <div class="mobile-sticky-cta" id="mobile-sticky-cta">
      <a href="${brand.phoneHref}" class="btn-secondary">Call</a>
      ${ctaButton(brand.ctaLabel, '', 'style="width:100%"')}
    </div>

    <div class="soft-cursor" id="soft-cursor" aria-hidden="true"></div>
    <canvas class="confetti-canvas" id="confetti-canvas" aria-hidden="true"></canvas>
  `;
}
