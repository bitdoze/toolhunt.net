// Client-side catalog filtering, pagination, and date-group visibility.
// Configuration lives on [data-catalog-root]:
//   data-section        section slug used in the default count label
//   data-items-per-page page size (default 50)
//   data-total-tools    total tools rendered on the page

function getConfig(root) {
  return {
    itemsPerPage: Math.max(1, parseInt(root?.dataset.itemsPerPage || '50', 10) || 50),
    section: root?.dataset.section || '',
    totalTools: parseInt(root?.dataset.totalTools || '0', 10) || 0,
  };
}

const SECTION_TOOL_LABELS = {
  sh: 'self-hosted tools',
  mac: 'Mac apps',
  tools: 'online tools',
  alternatives: 'alternatives',
  ai: 'AI tools',
  latest: 'latest tools',
};

function getState() {
  const params = new URLSearchParams(window.location.search);
  const searchInput = document.querySelector('[data-search-input]');
  const filterForm = document.querySelector('[data-catalog-filters]');

  const categories = filterForm
    ? Array.from(filterForm.querySelectorAll('input[name="category"]:checked')).map((el) => el.value)
    : params.getAll('category');
  const alternatives = filterForm
    ? Array.from(filterForm.querySelectorAll('input[name="alternativeTo"]:checked')).map(
        (el) => el.value
      )
    : params.getAll('alternativeTo');
  const pricing = filterForm
    ? Array.from(filterForm.querySelectorAll('input[name="pricing"]:checked')).map((el) => el.value)
    : params.getAll('pricing');

  // The input is the source of truth when present, so clearing it removes the query.
  const q = (searchInput ? searchInput.value : params.get('q') || '').toLowerCase().trim();
  const page = Math.max(1, parseInt(params.get('page') || '1', 10) || 1);

  return { q, categories, alternatives, pricing, page };
}

function matches(item, state) {
  if (state.q) {
    const haystack = item.dataset.search || '';
    if (!haystack.includes(state.q)) return false;
  }
  if (state.categories.length > 0 && !state.categories.includes(item.dataset.category || '')) {
    return false;
  }
  if (
    state.alternatives.length > 0 &&
    !state.alternatives.includes(item.dataset.alternativeTo || '')
  ) {
    return false;
  }
  if (state.pricing.length > 0 && !state.pricing.includes(item.dataset.pricing || '')) {
    return false;
  }
  return true;
}

function writeUrl(state) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  for (const value of state.categories) params.append('category', value);
  for (const value of state.alternatives) params.append('alternativeTo', value);
  for (const value of state.pricing) params.append('pricing', value);
  if (state.page > 1) params.set('page', String(state.page));

  const query = params.toString();
  const next = query ? `${window.location.pathname}?${query}` : window.location.pathname;
  window.history.replaceState({}, '', next);
}

function pageHref(page) {
  const state = getState();
  state.page = page;
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  for (const value of state.categories) params.append('category', value);
  for (const value of state.alternatives) params.append('alternativeTo', value);
  for (const value of state.pricing) params.append('pricing', value);
  if (page > 1) params.set('page', String(page));
  const query = params.toString();
  return query ? `${window.location.pathname}?${query}` : window.location.pathname;
}

function renderPagination(currentPage, totalPages) {
  const nav = document.querySelector('[data-pagination]');
  if (!nav) return;

  if (totalPages <= 1) {
    nav.classList.add('hidden');
    nav.classList.remove('flex');
    nav.replaceChildren();
    return;
  }

  nav.classList.remove('hidden');
  nav.classList.add('flex');

  const btn =
    'border border-brand-blue-500/40 hover:bg-brand-blue-600 hover:text-white rounded-md min-w-10 h-10 px-2 leading-[36px] font-semibold text-gray-700 dark:text-gray-200 flex items-center justify-center transition duration-200';
  const active =
    'border border-brand-blue-600 bg-brand-blue-600 rounded-md min-w-10 h-10 px-2 leading-[36px] font-semibold text-white flex items-center justify-center';

  const parts = [];
  if (currentPage > 1) {
    parts.push(
      `<a href="${pageHref(currentPage - 1)}" data-page="${currentPage - 1}" class="${btn}" aria-label="Previous">‹</a>`
    );
  }

  const windowSize = 7;
  let start = Math.max(1, currentPage - Math.floor(windowSize / 2));
  let end = Math.min(totalPages, start + windowSize - 1);
  start = Math.max(1, end - windowSize + 1);

  if (start > 1) {
    parts.push(`<a href="${pageHref(1)}" data-page="1" class="${btn}">1</a>`);
    if (start > 2) parts.push(`<span class="px-1 text-gray-400">…</span>`);
  }

  for (let page = start; page <= end; page++) {
    if (page === currentPage) {
      parts.push(`<span aria-current="page" class="${active}">${page}</span>`);
    } else {
      parts.push(`<a href="${pageHref(page)}" data-page="${page}" class="${btn}">${page}</a>`);
    }
  }

  if (end < totalPages) {
    if (end < totalPages - 1) parts.push(`<span class="px-1 text-gray-400">…</span>`);
    parts.push(
      `<a href="${pageHref(totalPages)}" data-page="${totalPages}" class="${btn}">${totalPages}</a>`
    );
  }

  if (currentPage < totalPages) {
    parts.push(
      `<a href="${pageHref(currentPage + 1)}" data-page="${currentPage + 1}" class="${btn}" aria-label="Next">›</a>`
    );
  }

  nav.innerHTML = parts.join('');
}

function updateGroups(grid, visible) {
  const groups = grid.querySelectorAll('[data-tool-group]');
  if (groups.length === 0) return;

  for (const group of groups) {
    const groupItems = Array.from(group.querySelectorAll('[data-tool-item]'));
    const shown = groupItems.filter((item) => visible.has(item)).length;
    group.classList.toggle('hidden', shown === 0);
    const countEl = group.querySelector('[data-group-count]');
    if (countEl) countEl.textContent = shown === 1 ? '1 tool' : `${shown} tools`;
  }
}

function applyCatalog(options = {}) {
  const root = document.querySelector('[data-catalog-root]');
  if (!root) return;

  const { itemsPerPage, section, totalTools } = getConfig(root);
  const grid = root.querySelector('[data-tools-grid]');
  const countEl = root.querySelector('[data-results-count]');
  const emptyEl = root.querySelector('[data-catalog-empty]');
  if (!grid) return;

  const items = Array.from(grid.querySelectorAll('[data-tool-item]'));
  const state = getState();
  if (options.resetPage) state.page = 1;

  const matched = items.filter((item) => matches(item, state));
  const totalPages = Math.max(1, Math.ceil(matched.length / itemsPerPage) || 1);
  state.page = Math.min(Math.max(1, state.page), totalPages);

  const start = (state.page - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const visible = new Set(matched.slice(start, end));

  for (const item of items) {
    item.classList.toggle('hidden', !visible.has(item));
  }
  updateGroups(grid, visible);

  const isDefaultView =
    !state.q &&
    state.categories.length === 0 &&
    state.alternatives.length === 0 &&
    state.pricing.length === 0;

  if (countEl) {
    if (matched.length === 0) {
      countEl.textContent = 'No tools match your filters';
    } else if (matched.length === totalTools && isDefaultView) {
      const label = SECTION_TOOL_LABELS[section] || `${section} tools`;
      countEl.textContent =
        totalPages > 1
          ? `Showing ${start + 1}-${start + visible.size} of ${matched.length} ${label}`
          : `Showing ${matched.length} ${label}`;
    } else if (matched.length <= itemsPerPage) {
      countEl.textContent = `Showing ${matched.length} matching ${matched.length === 1 ? 'tool' : 'tools'}`;
    } else {
      const shown = Math.min(itemsPerPage, matched.length - start);
      countEl.textContent = `Showing ${shown} of ${matched.length} matching tools`;
    }
  }

  if (emptyEl) {
    emptyEl.classList.toggle('hidden', matched.length > 0);
    grid.classList.toggle('hidden', matched.length === 0);
  }

  renderPagination(state.page, totalPages);
  writeUrl(state);
}

function onCatalogUpdate(event) {
  applyCatalog({ resetPage: Boolean(event?.detail?.resetPage) });
}

function onPaginationClick(event) {
  const link = event.target.closest('[data-pagination] a[data-page]');
  if (!link) return;
  event.preventDefault();
  const page = parseInt(link.dataset.page || '1', 10) || 1;
  const params = new URLSearchParams(window.location.search);
  if (page <= 1) params.delete('page');
  else params.set('page', String(page));
  const query = params.toString();
  window.history.replaceState(
    {},
    '',
    query ? `${window.location.pathname}?${query}` : window.location.pathname
  );
  applyCatalog({ resetPage: false });
  document.querySelector('[data-tools-grid]')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetAll() {
  const form = document.querySelector('[data-catalog-filters]');
  const searchInput = document.querySelector('[data-search-input]');
  form?.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    checkbox.checked = false;
  });
  if (form) {
    form.querySelector('[data-active-filters]')?.classList.add('hidden');
    form.querySelector('[data-active-filters]')?.replaceChildren();
  }
  if (searchInput) {
    searchInput.value = '';
  }
  document.querySelector('[data-search-clear]')?.classList.add('hidden');
  applyCatalog({ resetPage: true });
}

function onResetClick(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;
  // Empty-state "Reset filters" and sidebar "Clear all" share the same full reset.
  if (target.closest('[data-reset-catalog], [data-clear-filters]')) {
    event.preventDefault();
    resetAll();
  }
}

function syncSearchInputFromUrl() {
  const searchInput = document.querySelector('[data-search-input]');
  if (!searchInput) return;
  if (searchInput.value) return;
  const urlQuery = new URLSearchParams(window.location.search).get('q');
  if (!urlQuery) return;
  searchInput.value = urlQuery;
  document.querySelector('[data-search-clear]')?.classList.remove('hidden');
}

function bootCatalog() {
  if (!document.querySelector('[data-catalog-root]')) return;
  syncSearchInputFromUrl();
  applyCatalog({ resetPage: false });
}

if (!window.__toolhuntCatalogBound) {
  window.__toolhuntCatalogBound = true;
  document.addEventListener('toolhunt:catalog-update', onCatalogUpdate);
  document.addEventListener('click', onPaginationClick);
  document.addEventListener('click', onResetClick);
}

bootCatalog();
document.addEventListener('astro:page-load', bootCatalog);
