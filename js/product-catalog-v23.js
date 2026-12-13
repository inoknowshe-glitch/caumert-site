(() => {
  /* ---------- category filters ---------- */
  const grid = document.querySelector('.cat-grid');
  if (grid) {
    const cards = Array.from(grid.querySelectorAll('[data-profile]'));
    const count = document.getElementById('cat-count');
    const empty = document.querySelector('.cat-empty');
    const reset = document.querySelector('.cat-reset');
    const groups = ['profile', 'material', 'app'];
    const chosen = { profile: new Set(), material: new Set(), app: new Set() };

    const apply = () => {
      let visible = 0;
      cards.forEach((card) => {
        const ok = groups.every((key) => {
          const set = chosen[key];
          if (!set.size) return true;
          const value = card.dataset[key] || '';
          if (key === 'app') return value.split(/\s+/).some((v) => set.has(v));
          return set.has(value);
        });
        card.hidden = !ok;
        if (ok) visible += 1;
      });
      if (count) count.textContent = String(visible);
      if (empty) empty.classList.toggle('is-on', visible === 0);
    };

    document.querySelectorAll('.cat-filter input[type=checkbox]').forEach((input) => {
      input.addEventListener('change', () => {
        const key = input.dataset.filter;
        if (!chosen[key]) return;
        if (input.checked) chosen[key].add(input.value);
        else chosen[key].delete(input.value);
        apply();
      });
    });

    if (reset) {
      reset.addEventListener('click', () => {
        document.querySelectorAll('.cat-filter input[type=checkbox]').forEach((input) => { input.checked = false; });
        groups.forEach((key) => chosen[key].clear());
        apply();
      });
    }

    const oeForm = document.querySelector('.cat-oe-form');
    if (oeForm) {
      oeForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const input = oeForm.querySelector('input');
        const value = (input && input.value ? input.value : '').trim();
        const base = '/zh/request-a-quote/?oe=' + encodeURIComponent(value);
        window.location.href = base + '&category=' + encodeURIComponent(document.body.dataset.category || '');
      });
    }
  }

  /* ---------- detail gallery ---------- */
  const mainImg = document.querySelector('.pd-main img');
  const thumbs = Array.from(document.querySelectorAll('.pd-thumb'));
  if (mainImg && thumbs.length) {
    thumbs.forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const img = thumb.querySelector('img');
        if (!img) return;
        mainImg.src = img.dataset.full || img.src;
        mainImg.alt = img.alt || mainImg.alt;
        thumbs.forEach((t) => t.classList.remove('is-on'));
        thumb.classList.add('is-on');
      });
    });
  }

  /* ---------- detail tabs ---------- */
  const tabs = Array.from(document.querySelectorAll('.pd-tabbar button'));
  if (tabs.length) {
    const panels = tabs.map((tab) => document.getElementById(tab.dataset.panel));
    const activate = (tab) => {
      tabs.forEach((t, i) => {
        const on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        if (panels[i]) panels[i].hidden = !on;
      });
    };
    tabs.forEach((tab) => tab.addEventListener('click', () => activate(tab)));
  }
})();
