/* ==========================================================================
   FIVE STAR ENGINEERING (5S) — Shared Navigation, Protection & Interactions
   ========================================================================== */

(function () {
  function isEditableTarget(target) {
    if (!target || !target.tagName) return false;
    const tag = target.tagName.toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
  }

  // Disable right-click context menu across the page
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  // Disable dragging images and page elements
  document.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });

  // Disable text/page selection outside form inputs
  document.addEventListener('selectstart', (e) => {
    if (!isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });

  // Disable copy & cut outside form inputs
  document.addEventListener('copy', (e) => {
    if (!isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });

  document.addEventListener('cut', (e) => {
    if (!isEditableTarget(e.target)) {
      e.preventDefault();
    }
  });

  // Block common save/source/copy/select/inspect shortcuts
  document.addEventListener('keydown', (e) => {
    const key = (e.key || '').toLowerCase();
    const ctrlOrMeta = e.ctrlKey || e.metaKey;
    const editable = isEditableTarget(e.target);

    if (
      key === 'f12' ||
      (ctrlOrMeta && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
      (ctrlOrMeta && (key === 'u' || key === 's'))
    ) {
      e.preventDefault();
      return;
    }

    if (!editable && ctrlOrMeta && (key === 'a' || key === 'c' || key === 'x')) {
      e.preventDefault();
    }
  });
})();

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const toggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });

    // Close menu when a link is tapped on mobile
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Highlight active page link automatically
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Ensure all images resist dragging
  document.querySelectorAll('img').forEach((img) => {
    img.setAttribute('draggable', 'false');
  });

  // Contact / Quote Form -> Direct WhatsApp Quote Builder
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('qName').value.trim();
      const phone = document.getElementById('qPhone').value.trim();
      const service = document.getElementById('qService').value;
      const details = document.getElementById('qDetails').value.trim();

      const text = [
        '*New Quote Request — Five Star Engineering Website*',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
        `Project Details: ${details}`
      ].join('\n');

      const waUrl = `https://wa.me/923128876567?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank', 'noopener');
    });
  }
});
