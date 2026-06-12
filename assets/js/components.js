/* ═══════════════════════════════════════════════
   ICIPE Push-Pull Platform — Shared Components
   Built by Boaz Magumba
   ═══════════════════════════════════════════════ */

(function () {
  /* ── Determine path prefix based on depth ── */
  const depth = window.location.pathname.split('/').filter(Boolean).length;
  const base  = depth > 1 ? '../' : '';   /* pages/ subdir needs ../ */

  /* ── NAV ── */
  const navHTML = `
  <nav class="nav" id="mainNav">
    <a class="nav-brand" href="${base}index.html">
      <span class="nav-icipe-badge">ICIPE</span>
      <span class="nav-title">Push<span>·Pull</span> Platform</span>
    </a>
    <button class="nav-mobile-toggle" id="navToggle" aria-label="Menu">☰</button>
    <ul class="nav-links" id="navMenu">
      <li><a href="${base}index.html">Home</a></li>
      <li><a href="${base}pages/how-it-works.html">How it works</a></li>
      <li><a href="${base}pages/plants.html">Plants</a></li>
      <li><a href="${base}pages/impact-map.html">Impact map</a></li>
      <li><a href="${base}pages/gallery.html">Gallery</a></li>
      <li><a href="${base}pages/farmer-stories.html">Stories</a></li>
      <li><a href="${base}pages/guide.html">Guide</a></li>
      <li><a href="${base}pages/contact.html">Contact</a></li>
    </ul>
    <button class="nav-cta" onclick="location.href='${base}pages/contact.html'">Get in touch</button>
  </nav>`;

  /* ── FOOTER ── */
  const footerHTML = `
  <footer>
    <div class="footer-top">
      <div>
        <div class="footer-brand-logo">
          <span class="nav-icipe-badge" style="font-size:10px;">ICIPE</span>
          <span class="footer-brand-name">Push·Pull Platform</span>
        </div>
        <p class="footer-brand-desc">A digital platform dedicated to sharing and scaling push-pull technology developed at ICIPE's Thomas Odhiambo Campus, Mbita Point, Kenya.</p>
        <p class="footer-built-by">Built by <a href="${base}pages/contact.html">Boaz Magumba</a> &nbsp;·&nbsp; <a href="https://www.icipe.org" target="_blank">icipe.org</a></p>
      </div>
      <div>
        <div class="footer-col-title">Platform</div>
        <ul class="footer-links">
          <li><a href="${base}pages/how-it-works.html">How it works</a></li>
          <li><a href="${base}pages/plants.html">The plants</a></li>
          <li><a href="${base}pages/impact-map.html">Impact map</a></li>
          <li><a href="${base}pages/gallery.html">Photo gallery</a></li>
        </ul>
      </div>
      <div>
        <div class="footer-col-title">Resources</div>
        <ul class="footer-links">
          <li><a href="${base}pages/farmer-stories.html">Farmer stories</a></li>
          <li><a href="${base}pages/guide.html">Download guide</a></li>
          <li><a href="https://www.icipe.org/research" target="_blank">Research papers</a></li>
          <li><a href="${base}pages/contact.html">Extension officers</a></li>
        </ul>
      </div>
      <div>
        <div class="footer-col-title">About</div>
        <ul class="footer-links">
          <li><a href="https://www.icipe.org/about" target="_blank">ICIPE Mbita campus</a></li>
          <li><a href="https://www.icipe.org/research/aphs" target="_blank">Research team</a></li>
          <li><a href="https://www.icipe.org/about/partners" target="_blank">Partners & funders</a></li>
          <li><a href="${base}pages/contact.html">Contact us</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span class="footer-copy">© 2026 ICIPE Push-Pull Platform · Built by Boaz Magumba. All rights reserved.</span>
      <a class="footer-icipe-link" href="https://www.icipe.org" target="_blank">International Centre of Insect Physiology and Ecology</a>
    </div>
  </footer>`;

  /* ── LIGHTBOX SHELL ── */
  const lightboxHTML = `
  <div class="lightbox" id="lightbox" onclick="closeLightboxOutside(event)">
    <div class="lightbox-inner">
      <button class="lightbox-close" onclick="closeLightbox()">✕</button>
      <div class="lightbox-emoji" id="lbEmoji">🌽</div>
      <div class="lightbox-title"  id="lbTitle">Title</div>
      <div class="lightbox-caption" id="lbCaption">Caption</div>
      <div class="lightbox-nav">
        <button onclick="lightboxPrev()">← Previous</button>
        <button onclick="lightboxNext()">Next →</button>
      </div>
      <div class="lightbox-counter" id="lbCounter">1 / 1</div>
    </div>
  </div>`;

  /* ── MOBILE NAV STYLES ── */
  const mobileCSS = `
  <style>
  @media (max-width: 900px) {
    .nav { padding: 0 24px; }
    .nav-mobile-toggle { display: block; }
    .nav-links {
      display: none; flex-direction: column; gap: 0;
      position: absolute; top: 66px; left: 0; right: 0;
      background: rgba(250,248,243,0.98);
      border-bottom: 1px solid var(--border);
      padding: 12px 0; z-index: 199;
    }
    .nav-links.open { display: flex; }
    .nav-links a { padding: 10px 24px; font-size: 14px; }
    .nav-cta { display: none; }
    .section { padding: 48px 24px; }
    .page-hero { padding: 48px 24px; }
    footer { padding: 48px 24px 24px; }
    .footer-top { grid-template-columns: 1fr 1fr; gap: 28px; }
    h1 { font-size: 34px; }
    h2 { font-size: 28px; }
  }
  </style>`;

  /* ── INJECT ── */
  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML + lightboxHTML);
  document.head.insertAdjacentHTML('beforeend', mobileCSS);
})();
