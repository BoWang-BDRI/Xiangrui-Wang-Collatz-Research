(() => {
  const rows = [...document.querySelectorAll('#papers li')];
  const input = document.querySelector('#query');
  const clearBtn = document.querySelector('#clear-search');
  const btns = [...document.querySelectorAll('button[data-key]')];
  const pillars = [...document.querySelectorAll('.pillar[data-key]')];
  const countEl = document.querySelector('#count');
  const noneEl = document.querySelector('#none');
  const papersSection = document.querySelector('#papers');

  const isZh = (document.documentElement.lang || '').toLowerCase().startsWith('zh');
  const totals = { all: rows.length };
  for (const row of rows) {
    const topic = row.dataset.topic;
    if (topic) totals[topic] = (totals[topic] || 0) + 1;
  }

  for (const b of btns) {
    const c = totals[b.dataset.key] || 0;
    if (!b.querySelector('.btn-count')) {
      const span = document.createElement('span');
      span.className = 'btn-count';
      span.textContent = c;
      b.appendChild(span);
    }
  }

  for (const card of pillars) {
    const badge = card.querySelector('.pillar-count');
    if (badge) {
      const c = totals[card.dataset.key] || 0;
      badge.textContent = isZh ? `${c} 篇` : `${c} ${c === 1 ? 'paper' : 'papers'}`;
    }
  }

  let key = 'all';

  const setActiveButton = (nextKey) => {
    key = btns.some(b => b.dataset.key === nextKey) ? nextKey : 'all';
    for (const c of btns) {
      c.setAttribute('aria-pressed', String(c.dataset.key === key));
    }
  };

  const syncUrl = () => {
    if (!history.replaceState) return;
    const url = new URL(window.location.href);
    if (key === 'all') url.searchParams.delete('topic');
    else url.searchParams.set('topic', key);
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  };

  const filter = () => {
    const raw = input.value.trim();
    const terms = raw ? raw.toLowerCase().split(/\s+/) : [];
    let hits = 0;
    for (const row of rows) {
      const txt = (row.textContent + ' ' + row.dataset.topic).toLowerCase();
      row.hidden = (key !== 'all' && row.dataset.topic !== key) || !terms.every(s => txt.includes(s));
      if (!row.hidden) hits++;
    }
    if (countEl) countEl.textContent = `${hits} / ${rows.length}`;
    if (noneEl) noneEl.hidden = !!hits;
    if (clearBtn) clearBtn.hidden = !raw;
  };

  for (const b of btns) {
    b.addEventListener('click', () => {
      setActiveButton(b.dataset.key);
      syncUrl();
      filter();
    });
  }

  for (const card of pillars) {
    card.addEventListener('click', () => {
      setActiveButton(card.dataset.key);
      syncUrl();
      filter();
      if (papersSection) papersSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  input.addEventListener('input', filter);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && input.value) {
      input.value = '';
      filter();
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      input.focus();
      filter();
    });
  }

  const initialTopic = new URLSearchParams(window.location.search).get('topic');
  if (initialTopic) setActiveButton(initialTopic);

  for (const t of document.querySelectorAll('.tools')) t.hidden = false;
  filter();
})();
