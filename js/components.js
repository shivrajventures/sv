/* ============================================================
   COMPONENTS.JS — Navbar, Footer, Utilities
   ============================================================ */

// ==================== NAVBAR ====================
function renderNavbar(activePage = '') {
  const pages = [
    { href: '../index.html', label: 'Home',      key: 'home' },
    { href: 'about.html',    label: 'About',     key: 'about' },
    { href: 'services.html', label: 'Services',  key: 'services' },
    { href: 'courses.html',  label: 'Courses',   key: 'courses' },
    { href: 'portfolio.html',label: 'Portfolio', key: 'portfolio' },
    { href: 'tools.html',    label: 'Tools',     key: 'tools' },
    { href: 'contact.html',  label: 'Contact',   key: 'contact' },
  ];

  // Fix href for homepage vs pages dir
  const isInPagesDir = window.location.pathname.includes('/pages/');
  const adjustedPages = pages.map(p => ({
    ...p,
    href: isInPagesDir
      ? (p.key === 'home' ? '../index.html' : p.href)
      : (p.key === 'home' ? 'index.html' : 'pages/' + p.href)
  }));

  const linksHTML = adjustedPages.map(p =>
    `<a href="${p.href}" class="${p.key === activePage ? 'active' : ''}">${p.label}</a>`
  ).join('');

  const mobileLinksHTML = adjustedPages.map(p =>
    `<a href="${p.href}" class="${p.key === activePage ? 'active' : ''}">${p.label}</a>`
  ).join('');

  const logoHref = isInPagesDir ? '../index.html' : 'index.html';
  const contactHref = isInPagesDir ? 'contact.html' : 'pages/contact.html';
  const logoSrc = isInPagesDir ? '../assets/logo.svg' : 'assets/logo.svg';

  const html = `
    <nav class="navbar" id="mainNav">
      <div class="navbar__inner">
        <a href="${logoHref}" class="navbar__logo">
          <img src="${logoSrc}" alt="Shivraj Ventures Logo" class="navbar__logo-img">
        </a>
        <div class="navbar__links">${linksHTML}</div>
        <div class="navbar__actions">
          <a href="https://wa.me/918808913837" target="_blank" rel="noopener" class="btn btn-outline btn-sm">💬 WhatsApp</a>
          <a href="${contactHref}" class="btn btn-primary btn-sm">Work with Me</a>
        </div>
        <button class="navbar__toggle" id="navToggle" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
    <div class="navbar__mobile" id="mobileNav">
      ${mobileLinksHTML}
      <hr>
      <a href="https://wa.me/918808913837" target="_blank" rel="noopener" class="btn btn-outline">💬 WhatsApp</a>
      <a href="${contactHref}" class="btn btn-primary">Work with Me</a>
    </div>
  `;

  const placeholder = document.getElementById('navbar-placeholder');
  if (placeholder) placeholder.outerHTML = html;

  // Scroll effect
  const nav = document.getElementById('mainNav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // Mobile toggle
  const toggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!toggle.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('open');
      }
    });
  }
}

// ==================== FOOTER ====================
function renderFooter() {
  const isInPagesDir = window.location.pathname.includes('/pages/');
  const base = isInPagesDir ? '' : 'pages/';
  const footerLogoSrc = isInPagesDir ? '../assets/logo.svg' : 'assets/logo.svg';

  const html = `
    <footer class="footer">
      <div class="container">
        <div class="footer__cta-row">
          <div>
            <p style="font-family:var(--font-heading);font-size:1.2rem;font-weight:700;margin-bottom:0.25rem;">Let's build your next website.</p>
            <p style="color:var(--color-text-muted);font-size:0.88rem;">Tell me what you're building. I'll reply with recommendations and next steps.</p>
          </div>
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
            <a href="https://wa.me/918808913837" target="_blank" rel="noopener" class="btn btn-primary">Work with Me ↗</a>
            <a href="https://www.youtube.com/@shivam.digital.lko" target="_blank" rel="noopener" class="btn btn-ghost">Watch on YouTube ↗</a>
          </div>
        </div>

        <div class="footer__grid">
          <div class="footer__brand">
            <a href="${isInPagesDir ? '../index.html' : 'index.html'}">
              <img src="${footerLogoSrc}" alt="Shivraj Ventures" style="height:48px;width:auto;display:block;">
            </a>
            <p>WordPress websites & social media management — built for local businesses in Lucknow with professional quality and affordable pricing.</p>
            <div class="social-links">
              <a href="https://www.youtube.com/@shivam.digital.lko" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube">▶</a>
              <a href="https://www.instagram.com/shivam.digital.lko" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">📷</a>
              <a href="https://www.linkedin.com/in/shivambharti3837/" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">in</a>
              <a href="https://wa.me/918808913837" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp">💬</a>
            </div>
          </div>

          <div class="footer__col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="${base}about.html">About</a></li>
              <li><a href="${base}services.html">Services</a></li>
              <li><a href="${base}courses.html">Courses</a></li>
              <li><a href="${base}portfolio.html">Portfolio</a></li>
              <li><a href="${base}tools.html">Tools & Resources</a></li>
              <li><a href="${base}contact.html">Contact</a></li>
            </ul>
          </div>

          <div class="footer__col">
            <h4>Legal</h4>
            <ul>
              <li><a href="${base}disclaimer.html">Disclaimer</a></li>
              <li><a href="${base}faq.html">FAQs</a></li>
              <li><a href="${base}terms.html">Terms and Conditions</a></li>
              <li><a href="${base}privacy.html">Privacy Policy</a></li>
              <li><a href="${base}refund.html">Refund Policy</a></li>
              <li><a href="${base}tools.html">Tools & Resources</a></li>
            </ul>
          </div>
        </div>

        <div class="footer__bottom">
          <p>© 2025 Shivam Bharti — Shivraj Ventures. All rights reserved.</p>
          <div class="footer__bottom-links">
            <a href="${base}disclaimer.html">Disclaimer</a>
            <a href="${base}faq.html">FAQs</a>
            <a href="${base}terms.html">Terms and Conditions</a>
            <a href="${base}privacy.html">Privacy Policy</a>
            <a href="${base}refund.html">Refund Policy</a>
          </div>
          <a href="${isInPagesDir ? '../index.html' : 'index.html'}" style="font-size:0.8rem;color:var(--color-text-muted);">shivrajventures.com</a>
        </div>
      </div>
    </footer>
  `;

  const placeholder = document.getElementById('footer-placeholder');
  if (placeholder) placeholder.outerHTML = html;
}

// ==================== FAQ ACCORDION ====================
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    }
  });
}

// ==================== PORTFOLIO FILTER ====================
function initPortfolioFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const cat = card.dataset.category;
        card.style.display = (filter === 'all' || cat === filter) ? '' : 'none';
      });
    });
  });
}

// ==================== CONTACT FORM ====================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type=submit]');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '✅ Message Sent!';
      form.reset();
      setTimeout(() => {
        btn.textContent = 'Send message';
        btn.disabled = false;
      }, 3000);
    }, 1200);
  });
}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  initFAQ();
  initPortfolioFilter();
  initContactForm();
});