/**
 * StyleVault — Collections Search & Category Filtering
 * Enables live keyword search and fashion category filtering on collections.html.
 */

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('collection-search');
  const clearSearchBtn = document.getElementById('clear-search');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const collectionCards = document.querySelectorAll('.collection-card');
  const resultsCount = document.getElementById('results-count');
  const emptyState = document.getElementById('empty-state');
  const resetFiltersBtn = document.getElementById('reset-filters');

  if (!collectionCards.length) {
    return;
  }

  let activeCategory = 'all';

  /**
   * Filters visible collection cards based on active category and search query.
   */
  const applyFilters = () => {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    let visibleCount = 0;

    collectionCards.forEach((card) => {
      const cardCategory = (card.dataset.category || '').toLowerCase();
      const cardTitle = (card.dataset.title || '').toLowerCase();
      const cardKeywords = (card.dataset.keywords || '').toLowerCase();
      const cardText = card.textContent.toLowerCase();

      const matchesCategory =
        activeCategory === 'all' || cardCategory === activeCategory;
      const matchesSearch =
        query === '' ||
        cardTitle.includes(query) ||
        cardCategory.includes(query) ||
        cardKeywords.includes(query) ||
        cardText.includes(query);

      const isVisible = matchesCategory && matchesSearch;
      card.hidden = !isVisible;

      if (isVisible) {
        visibleCount += 1;
      }
    });

    if (resultsCount) {
      const total = collectionCards.length;
      const categoryLabel =
        activeCategory === 'all'
          ? 'all categories'
          : `${activeCategory.charAt(0).toUpperCase()}${activeCategory.slice(1)}`;
      resultsCount.textContent = `Showing ${visibleCount} of ${total} collections (${categoryLabel})`;
    }

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }

    if (clearSearchBtn && searchInput) {
      clearSearchBtn.hidden = searchInput.value.trim() === '';
    }
  };

  /**
   * Updates active state on category buttons and re-runs filter.
   * @param {string} category
   */
  const setCategory = (category) => {
    activeCategory = category;
    filterButtons.forEach((btn) => {
      const isMatch = btn.dataset.category === category;
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
    applyFilters();
  };

  // Support deep-linking from Home page (e.g., collections.html?category=formal)
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = (urlParams.get('category') || '').toLowerCase();
  const validCategories = ['all', 'casual', 'formal', 'streetwear', 'traditional'];
  if (validCategories.includes(initialCategory)) {
    setCategory(initialCategory);
  } else {
    applyFilters();
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      setCategory(button.dataset.category || 'all');
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      applyFilters();
      searchInput.focus();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
      }
      setCategory('all');
    });
  }
});
