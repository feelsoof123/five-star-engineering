/* ==========================================================================
   FIVE STAR ENGINEERING (5S) — Dynamic Gallery Renderer & Lightbox
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const filterContainer = document.getElementById('galleryFilters');
  const gridContainer = document.getElementById('galleryGrid');
  const countEl = document.getElementById('galleryCount');

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  if (!filterContainer || !gridContainer || typeof GALLERY_ITEMS === 'undefined') return;

  // Read optional ?cat=... query parameter
  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get('cat') || 'all';
  if (!GALLERY_CATEGORIES.some((c) => c.id === activeCategory)) {
    activeCategory = 'all';
  }

  let filteredItems = [];
  let currentIndex = 0;

  function renderFilters() {
    filterContainer.innerHTML = '';
    GALLERY_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn' + (cat.id === activeCategory ? ' active' : '');
      const count = cat.id === 'all'
        ? GALLERY_ITEMS.length
        : GALLERY_ITEMS.filter((i) => i.category === cat.id).length;
      btn.textContent = `${cat.label} (${count})`;
      btn.addEventListener('click', () => {
        activeCategory = cat.id;
        renderFilters();
        renderGrid();
      });
      filterContainer.appendChild(btn);
    });
  }

  function renderGrid() {
    filteredItems = activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === activeCategory);

    if (countEl) {
      countEl.textContent = `Showing ${filteredItems.length} project photo${filteredItems.length === 1 ? '' : 's'}`;
    }

    gridContainer.innerHTML = '';
    filteredItems.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'gallery-item';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `View ${item.title}`);

      const catObj = GALLERY_CATEGORIES.find((c) => c.id === item.category);
      const catLabel = catObj ? catObj.label : item.category;

      card.innerHTML = `
        <div class="gallery-media">
          <img src="${item.src}" alt="${item.title}" loading="lazy" draggable="false" />
        </div>
        <div class="gallery-overlay">
          <span>${catLabel}</span>
          <h4>${item.title}</h4>
        </div>
      `;

      card.addEventListener('click', () => openLightbox(idx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      gridContainer.appendChild(card);
    });
  }

  function openLightbox(idx) {
    currentIndex = idx;
    updateLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function updateLightbox() {
    const item = filteredItems[currentIndex];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc || '';
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    updateLightbox();
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % filteredItems.length;
    updateLightbox();
  }

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', showPrev);
  lbNext.addEventListener('click', showNext);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });

  renderFilters();
  renderGrid();
});
