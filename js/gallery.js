/**
 * StyleVault — Style Gallery Interactive Viewer & Category Filter
 * Opens an accessible lightbox modal for closer outfit inspection and styling details.
 */

document.addEventListener('DOMContentLoaded', () => {
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const filterButtons = document.querySelectorAll('.gallery-filter-btn');
  const modal = document.getElementById('gallery-modal');
  const modalImg = document.getElementById('modal-image');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-description');
  const modalTip = document.getElementById('modal-tip');
  const closeBtn = document.getElementById('modal-close');
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');

  if (!galleryItems.length || !modal) {
    return;
  }

  let currentVisibleItems = [...galleryItems];
  let currentIndex = 0;
  let lastFocusedTrigger = null;

  const updateModalContent = (item) => {
    const trigger = item.querySelector('.gallery-trigger');
    const img = item.querySelector('img');
    if (!trigger || !img) {
      return;
    }

    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalCategory.textContent = trigger.dataset.category || 'Editorial Look';
    modalTitle.textContent = trigger.dataset.title || '';
    modalDesc.textContent = trigger.dataset.description || '';
    modalTip.textContent = trigger.dataset.tip || '';
  };

  const openModal = (item, triggerEl) => {
    currentVisibleItems = galleryItems.filter((el) => !el.hidden);
    currentIndex = currentVisibleItems.indexOf(item);
    if (currentIndex === -1) {
      currentIndex = 0;
    }

    lastFocusedTrigger = triggerEl || item.querySelector('.gallery-trigger');
    updateModalContent(currentVisibleItems[currentIndex]);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  };

  const showStep = (step) => {
    if (!currentVisibleItems.length) {
      return;
    }
    currentIndex =
      (currentIndex + step + currentVisibleItems.length) %
      currentVisibleItems.length;
    updateModalContent(currentVisibleItems[currentIndex]);
  };

  galleryItems.forEach((item) => {
    const trigger = item.querySelector('.gallery-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => openModal(item, trigger));
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  if (prevBtn) {
    prevBtn.addEventListener('click', () => showStep(-1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => showStep(1));
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) {
      return;
    }
    if (event.key === 'Escape') {
      closeModal();
    } else if (event.key === 'ArrowLeft') {
      showStep(-1);
    } else if (event.key === 'ArrowRight') {
      showStep(1);
    }
  });

  // Optional category filtering for gallery items
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.category || 'all';
      filterButtons.forEach((btn) => {
        btn.setAttribute('aria-pressed', btn === button ? 'true' : 'false');
      });

      galleryItems.forEach((item) => {
        const itemCategory = (item.dataset.category || '').toLowerCase();
        item.hidden = selected !== 'all' && itemCategory !== selected;
      });
    });
  });
});
