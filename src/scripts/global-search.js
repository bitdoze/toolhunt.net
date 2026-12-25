import Fuse from 'fuse.js';
import { splitTitle } from '../lib/title';

function initGlobalSearch(root) {
  if (!(root instanceof HTMLElement) || root.dataset.bound === 'true') return;
  root.dataset.bound = 'true';

  const dataEl = root.querySelector('[data-search-index]');
  if (!(dataEl instanceof HTMLScriptElement) || !dataEl.textContent) return;

  let tools = [];
  try {
    tools = JSON.parse(dataEl.textContent);
  } catch {
    return;
  }

  const form = root.querySelector('[data-search-form]');
  const input = root.querySelector('[data-search-input]');
  const clearBtn = root.querySelector('[data-search-clear]');
  const results = root.querySelector('[data-global-results]');
  const grid = root.querySelector('[data-global-grid]');
  const countEl = root.querySelector('[data-global-count]');
  const emptyEl = root.querySelector('[data-global-empty]');
  const clearResultsBtn = root.querySelector('[data-global-clear]');
  const emptyResetBtn = root.querySelector('[data-global-reset]');
  const browseSections = document.querySelector('[data-home-browse]');
  const collectionCards = document.querySelector('[data-home-collections]');

  if (
    !(form instanceof HTMLFormElement) ||
    !(input instanceof HTMLInputElement) ||
    !(results instanceof HTMLElement) ||
    !(grid instanceof HTMLElement) ||
    !(countEl instanceof HTMLElement) ||
    !(emptyEl instanceof HTMLElement)
  ) {
    return;
  }

  const fuse = new Fuse(tools, {
    keys: [
      { name: 'title', weight: 0.45 },
      { name: 'description', weight: 0.2 },
      { name: 'category', weight: 0.15 },
      { name: 'alternativeTo', weight: 0.1 },
      { name: 'keyFeatures', weight: 0.1 },
    ],
    threshold: 0.25,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });

  let timer = null;
  let activeIndex = -1;
  let currentMatches = [];

  function setBrowsing(activeSearch) {
    results.hidden = !activeSearch;
    input.setAttribute('aria-expanded', activeSearch ? 'true' : 'false');
    if (browseSections instanceof HTMLElement) {
      browseSections.hidden = activeSearch;
    }
    if (collectionCards instanceof HTMLElement) {
      collectionCards.hidden = activeSearch;
    }
  }

  function updateUrl(query) {
    const url = new URL(window.location.href);
    if (query) url.searchParams.set('q', query);
    else url.searchParams.delete('q');
    window.history.replaceState({}, '', url);
  }

  function setActive(index) {
    const cards = Array.from(grid.querySelectorAll('[data-result-card]'));
    activeIndex = index;
    cards.forEach((card, i) => {
      const isActive = i === activeIndex;
      card.setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (isActive) {
        card.scrollIntoView({ block: 'nearest' });
        input.setAttribute('aria-activedescendant', card.id);
      }
    });
    if (activeIndex < 0) input.removeAttribute('aria-activedescendant');
  }

  function collectionLabel(collection) {
    if (collection === 'sh') return 'Self-hosted';
    if (collection === 'mac') return 'Mac';
    if (collection === 'tools') return 'Online';
    return 'Alternative';
  }

  function element(tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  function card(tool, index) {
    const item = document.createElement('li');
    item.setAttribute('role', 'presentation');

    const a = element(
      'a',
      'flex min-h-14 items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-raised aria-selected:bg-tint'
    );
    a.href = `/${tool.collection}/${tool.id}/`;
    a.id = `search-result-${index}`;
    a.dataset.resultCard = 'true';
    a.setAttribute('role', 'option');
    a.setAttribute('aria-selected', 'false');

    const logo = element('span', `th-logo th-logo-${tool.tile}`);
    logo.style.setProperty('--logo-size', '2rem');
    const img = document.createElement('img');
    img.src = tool.logo;
    img.alt = '';
    img.width = 32;
    img.height = 32;
    img.loading = 'lazy';
    img.decoding = 'async';
    logo.append(img);

    const { name, tagline } = splitTitle(tool.title);
    const text = element('span', 'min-w-0 flex-1');
    const note = tool.alternativeTo ? `Alternative to ${tool.alternativeTo}. ` : '';
    text.append(
      element('span', 'block truncate text-sm font-semibold text-fg', name),
      element('span', 'block truncate text-sm text-muted', `${note}${tagline || tool.description}`)
    );

    const meta = element('span', 'hidden shrink-0 text-right text-xs text-muted sm:block');
    meta.append(
      element('span', 'block', collectionLabel(tool.collection)),
      element('span', 'block', [tool.category, tool.pricing].filter(Boolean).join(' · '))
    );

    a.append(logo, text, meta);
    item.append(a);
    return item;
  }

  function clearSearch() {
    input.value = '';
    render('');
    input.focus();
  }

  function render(query) {
    const q = query.trim();
    clearBtn?.classList.toggle('hidden', !q);
    activeIndex = -1;
    input.removeAttribute('aria-activedescendant');

    if (!q) {
      setBrowsing(false);
      currentMatches = [];
      grid.replaceChildren();
      emptyEl.classList.add('hidden');
      countEl.textContent = '';
      updateUrl('');
      return;
    }

    currentMatches = fuse.search(q).map((r) => r.item);
    setBrowsing(true);
    countEl.textContent =
      currentMatches.length === 1 ? '1 tool found' : `${currentMatches.length} tools found`;
    emptyEl.classList.toggle('hidden', currentMatches.length > 0);
    grid.replaceChildren(...currentMatches.map((tool, index) => card(tool, index)));
    updateUrl(q);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (activeIndex >= 0 && currentMatches[activeIndex]) {
      window.location.href = `/${currentMatches[activeIndex].collection}/${currentMatches[activeIndex].id}/`;
      return;
    }
    render(input.value);
  });

  input.addEventListener('input', () => {
    if (timer) clearTimeout(timer);
    const value = input.value;
    clearBtn?.classList.toggle('hidden', !value.trim());
    timer = setTimeout(() => render(value), 200);
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      clearSearch();
      return;
    }

    if (!input.value.trim()) return;
    if (!currentMatches.length && input.value.trim()) {
      render(input.value);
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!currentMatches.length) return;
      setActive(activeIndex < currentMatches.length - 1 ? activeIndex + 1 : 0);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!currentMatches.length) return;
      setActive(activeIndex > 0 ? activeIndex - 1 : currentMatches.length - 1);
    } else if (event.key === 'Enter' && activeIndex >= 0 && currentMatches[activeIndex]) {
      event.preventDefault();
      window.location.href = `/${currentMatches[activeIndex].collection}/${currentMatches[activeIndex].id}/`;
    } else if (event.key === 'Home' && currentMatches.length) {
      event.preventDefault();
      setActive(0);
    } else if (event.key === 'End' && currentMatches.length) {
      event.preventDefault();
      setActive(currentMatches.length - 1);
    }
  });

  clearBtn?.addEventListener('click', clearSearch);
  clearResultsBtn?.addEventListener('click', clearSearch);
  emptyResetBtn?.addEventListener('click', clearSearch);

  // The page is static, so a ?q= link can only be applied here.
  input.value ||= new URLSearchParams(window.location.search).get('q') ?? '';
  if (input.value.trim()) {
    render(input.value);
  } else {
    setBrowsing(false);
  }
}

function boot() {
  document.querySelectorAll('.search-global').forEach(initGlobalSearch);
}

boot();
document.addEventListener('astro:page-load', boot);

