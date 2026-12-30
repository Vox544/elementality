<!DOCTYPE html>
<html lang="fr" data-theme="labo">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mapmonde — Hub Ludique</title>
  <style>
    :root, [data-theme="labo"] {
      --bg: #0b1120; --panel: #131c31; --panel-2: #0f172a; --border: #273654;
      --text: #f1f5f9; --muted: #94a3b8; --accent: #38bdf8; --accent-ink: #061018;
      --accent-soft: rgba(56,189,248,0.16); --good: #22c55e; --bad: #ef4444; --warn: #f59e0b;
      --sea: #081529; --land: #1f334d; --land-stroke: #3c5a7d; --grid: rgba(148,163,184,0.14);
      --river: #38bdf8; --lake: #0ea5e9; --peak: #f59e0b;
    }
    [data-theme="parchemin"] {
      --bg: #f4efe6; --panel: #fffdf8; --panel-2: #ede5d5; --border: #c8b89b;
      --text: #292118; --muted: #6b5d4d; --accent: #b45309; --accent-ink: #fffdf8;
      --accent-soft: rgba(180,83,9,0.14); --good: #15803d; --bad: #b91c1c; --warn: #a16207;
      --sea: #dce6e9; --land: #e6d7be; --land-stroke: #a18862; --grid: rgba(41,33,24,0.14);
      --river: #0284c7; --lake: #0369a1; --peak: #92400e;
    }
    [data-theme="neon"] {
      --bg: #090514; --panel: #150b2b; --panel-2: #0e071f; --border: #3b1d7a;
      --text: #f5f3ff; --muted: #a78bfa; --accent: #22d3ee; --accent-ink: #07111a;
      --accent-soft: rgba(34,211,238,0.16); --good: #34d399; --bad: #fb7185; --warn: #fbbf24;
      --sea: #090418; --land: #24124d; --land-stroke: #7c3aed; --grid: rgba(167,139,250,0.16);
      --river: #22d3ee; --lake: #818cf8; --peak: #fbbf24;
    }
    [data-theme="ardoise"] {
      --bg: #11181c; --panel: #1a242b; --panel-2: #141c22; --border: #2e3f4b;
      --text: #e6eef2; --muted: #8fa3b0; --accent: #2dd4bf; --accent-ink: #061513;
      --accent-soft: rgba(45,212,191,0.15); --good: #4ade80; --bad: #f87171; --warn: #facc15;
      --sea: #0d161b; --land: #23333d; --land-stroke: #496575; --grid: rgba(143,163,176,0.14);
      --river: #2dd4bf; --lake: #38bdf8; --peak: #facc15;
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); min-height: 100dvh; }
    button, input { font-family: inherit; color: inherit; }

    .topbar {
      position: sticky; top: 0; z-index: 20; background: var(--panel); border-bottom: 1px solid var(--border);
      padding: 10px 14px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
    }
    .group { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
    .brand { font-weight: 900; color: var(--accent); letter-spacing: .06em; }
    .btn, a.btn {
      background: var(--panel-2); border: 1px solid var(--border); border-radius: 9px;
      padding: 6px 10px; font-size: .8rem; font-weight: 700; text-decoration: none; cursor: pointer;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn:hover, a.btn:hover { border-color: var(--accent); background: var(--accent-soft); }
    .btn.active, .btn-primary { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); }

    .wrap { max-width: 1180px; margin: 0 auto; padding: 14px 14px 36px; display: flex; flex-direction: column; gap: 12px; }
    .panel { background: var(--panel); border: 1.5px solid var(--border); border-radius: 16px; padding: 12px 14px; }
    .hud { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .target-box strong { color: var(--accent); font-size: 1.15rem; }
    .stats { display: flex; gap: 14px; flex-wrap: wrap; font-size: .85rem; }
    .stats strong { color: var(--accent); }
    .fb { font-weight: 700; font-size: .9rem; color: var(--muted); }
    .fb.good { color: var(--good); } .fb.bad { color: var(--bad); } .fb.warn { color: var(--warn); }

    .map-shell {
      position: relative; width: 100%; aspect-ratio: 2 / 1; min-height: 300px;
      border-radius: 14px; overflow: hidden; border: 1.5px solid var(--border); background: var(--sea);
      cursor: crosshair; touch-action: none;
    }
    .map-shell.dragging { cursor: grabbing; }
    svg.world-svg { width: 100%; height: 100%; display: block; user-select: none; }
    .map-controls { position: absolute; right: 10px; bottom: 10px; display: flex; gap: 6px; z-index: 5; }
    .map-legend {
      position: absolute; left: 10px; bottom: 10px; z-index: 5;
      background: rgba(15, 23, 42, .85); border: 1px solid var(--border); border-radius: 9px;
      padding: 5px 9px; font-size: .74rem; color: #e2e8f0; display: flex; gap: 10px; flex-wrap: wrap;
    }

    .atlas-bar { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-bottom: 10px; }
    .atlas-bar input { flex: 1; min-width: 210px; background: var(--panel-2); border: 1px solid var(--border); border-radius: 9px; padding: 8px 11px; }
    .atlas-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 8px; }
    .item-card {
      background: var(--panel-2); border: 1px solid var(--border); border-radius: 12px; padding: 10px 12px;
      text-align: left; cursor: pointer; display: flex; flex-direction: column; gap: 3px;
    }
    .item-card:hover { border-color: var(--accent); }
    .item-card strong { font-size: .9rem; }
    .item-card small { color: var(--muted); font-size: .77rem; }

    .modal-backdrop {
      position: fixed; inset: 0; z-index: 50; background: rgba(0,0,0,.65);
      display: none; align-items: center; justify-content: center; padding: 16px;
    }
    .modal-backdrop.open { display: flex; }
    .modal-card {
      width: min(500px, 100%); background: var(--panel); border: 1.5px solid var(--border);
      border-radius: 16px; padding: 16px; display: flex; flex-direction: column; gap: 10px;
    }
    .modal-head { display: flex; justify-content: space-between; align-items: center; }
    .modal-head h2 { margin: 0; font-size: 1.15rem; color: var(--accent); }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="group">
      <a class="btn" href="../index.html">← Hub</a>
      <span class="brand">MAPMONDE</span>
    </div>
    <div class="group" id="layer-pills" aria-label="Couches">
      <button class="btn active" type="button" data-layer="all">Tout</button>
      <button class="btn" type="button" data-layer="continents">Continents</button>
      <button class="btn" type="button" data-layer="oceans">Océans</button>
      <button class="btn" type="button" data-layer="countries">Pays</button>
      <button class="btn" type="button" data-layer="capitals">Capitales</button>
      <button class="btn" type="button" data-layer="borders">Frontières</button>
      <button class="btn" type="button" data-layer="rivers">Fleuves</button>
      <button class="btn" type="button" data-layer="lakes">Lacs</button>
      <button class="btn" type="button" data-layer="peaks">Sommets</button>
    </div>
    <div class="group" id="theme-pills" aria-label="Thèmes">
      <button class="btn active" type="button" data-theme="labo">Labo</button>
      <button class="btn" type="button" data-theme="parchemin">Parchemin</button>
      <button class="btn" type="button" data-theme="neon">Néon</button>
      <button class="btn" type="button" data-theme="ardoise">Ardoise</button>
    </div>
  </header>

  <main class="wrap">
    <section class="panel hud">
      <div class="target-box">
        <div style="font-size:.75rem;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;">Cible à placer</div>
        <strong id="target-name">—</strong>
        <span id="target-kind" style="font-size:.82rem;color:var(--muted);margin-left:6px;"></span>
      </div>
      <div class="stats">
        <span>Maîtrisé : <strong id="st-mastered">0</strong></span>
        <span>Score : <strong id="st-score">0</strong></span>
        <span>Combo : <strong id="st-streak">0</strong></span>
        <span>Essais : <strong id="st-tries">3</strong></span>
      </div>
      <div class="group">
        <button class="btn" id="btn-labels" type="button">Étiquettes</button>
        <button class="btn" id="btn-hint" type="button">Indice</button>
        <button class="btn btn-primary" id="btn-next" type="button">Passer</button>
      </div>
    </section>

    <div class="fb" id="fb">Clique sur la carte à l’emplacement correspondant.</div>

    <section class="map-shell" id="map-shell">
      <svg class="world-svg" id="world-svg" viewBox="0 0 1000 500" aria-label="Carte du monde interactive">
        <g id="layer-grid"></g>
        <g id="layer-land" fill="var(--land)" stroke="var(--land-stroke)" stroke-width="1.2" opacity=".92">
          <path d="M90,72 L168,58 L245,78 L286,108 L268,144 L232,174 L218,212 L182,226 L154,195 L128,158 L95,126 Z" />
          <path d="M312,35 L395,28 L422,68 L368,94 L322,78 Z" />
          <path d="M238,238 L294,244 L346,278 L362,326 L326,396 L296,456 L276,448 L264,368 L234,310 Z" />
          <path d="M462,74 L518,64 L568,78 L588,118 L556,146 L505,152 L462,134 L452,102 Z" />
          <path d="M458,166 L528,162 L584,198 L602,258 L572,344 L528,396 L496,386 L478,314 L444,250 L446,198 Z" />
          <path d="M585,68 L715,56 L845,74 L916,118 L898,176 L838,216 L776,256 L724,296 L688,266 L645,222 L592,188 L576,126 Z" />
          <path d="M852,158 L876,148 L888,178 L866,192 Z" />
          <path d="M778,318 L858,314 L894,354 L876,404 L806,408 L768,370 Z" />
          <path d="M918,402 L938,396 L944,428 L924,434 Z" />
          <path d="M40,468 L960,468 L960,498 L40,498 Z" />
        </g>
        <g id="layer-borders"></g>
        <g id="layer-rivers"></g>
        <g id="layer-lakes"></g>
        <g id="layer-continents"></g>
        <g id="layer-oceans"></g>
        <g id="layer-countries"></g>
        <g id="layer-capitals"></g>
        <g id="layer-peaks"></g>
        <g id="layer-markers"></g>
        <g id="layer-labels"></g>
      </svg>
      <div class="map-legend">
        <span>● Pays</span><span>◎ Capitale</span><span>〜 Fleuve</span><span>◆ Lac</span><span>▲ Sommet</span>
      </div>
      <div class="map-controls">
        <button class="btn" id="btn-zoom-in" type="button">+</button>
        <button class="btn" id="btn-zoom-out" type="button">−</button>
        <button class="btn" id="btn-zoom-reset" type="button">100%</button>
      </div>
    </section>

    <section class="panel">
      <div class="atlas-bar">
        <input id="search" type="search" placeholder="Filtrer les repères (fleuve, lac, océan, sommet, pays, capitale)..." />
        <span id="atlas-count" style="font-size:.82rem;color:var(--muted);"></span>
      </div>
      <div class="atlas-list" id="atlas-list"></div>
    </section>
  </main>

  <div class="modal-backdrop" id="modal" role="dialog" aria-modal="true">
    <div class="modal-card">
      <div class="modal-head">
        <h2 id="m-title">Repère</h2>
        <button class="btn" id="m-close" type="button">Fermer</button>
      </div>
      <div id="m-meta" style="font-size:.84rem;color:var(--muted);"></div>
      <p id="m-info" style="margin:0;line-height:1.55;font-size:.93rem;"></p>
      <div class="group" style="justify-content:flex-end;">
        <button class="btn btn-primary" id="m-copy" type="button">Copier</button>
      </div>
    </div>
  </div>

  <script src="../data/countries-195.js"></script>
  <script src="../data/world-map-data.js"></script>
  <script>
    const STORAGE_KEY = 'hub_world_map_v1';
    const HUB_EXTRA_KEY = 'hub_modules_progress_v1';
    const THEME_KEY = 'hub_theme_v1';

    const DATA = window.WORLD_MAP_DATA || {};
    const COUNTRIES = Array.isArray(window.COUNTRIES_DATA) ? window.COUNTRIES_DATA : [];
    const ANCHORS = DATA.anchors || {};

    const project = (lat, lon) => ({
      x: ((lon + 180) / 360) * 1000,
      y: ((90 - lat) / 180) * 500
    });

    const ITEMS = [
      ...(DATA.continents || []).map(d => ({ ...d, kind: 'continents', labelKind: 'Continent', ...project(d.lat, d.lon) })),
      ...(DATA.oceans || []).map(d => ({ ...d, kind: 'oceans', labelKind: 'Océan', ...project(d.lat, d.lon) })),
      ...(DATA.rivers || []).map(d => {
        const pts = (d.coords || []).map(([lon, lat]) => project(lat, lon));
        const mid = pts[Math.floor(pts.length / 2)] || { x: 500, y: 250 };
        return { ...d, kind: 'rivers', labelKind: 'Fleuve', pts, x: mid.x, y: mid.y };
      }),
      ...(DATA.lakes || []).map(d => ({ ...d, kind: 'lakes', labelKind: 'Lac', ...project(d.lat, d.lon) })),
      ...(DATA.peaks || []).map(d => ({ ...d, kind: 'peaks', labelKind: 'Sommet', ...project(d.lat, d.lon) })),
      ...COUNTRIES.filter(c => ANCHORS[c.code]).flatMap(c => {
        const a = ANCHORS[c.code];
        const pC = project(a.lat, a.lon);
        const pCap = project(a.capLat, a.capLon);
        return [
          { id: `cty-${c.code}`, name: c.name, kind: 'countries', labelKind: 'Pays', x: pC.x, y: pC.y, info: `${c.continent} · Capitale : ${c.capital}` },
          { id: `cap-${c.code}`, name: c.capital, kind: 'capitals', labelKind: 'Capitale', x: pCap.x, y: pCap.y, info: `Capitale de ${c.name} (${c.continent})` },
          ...(a.borders?.length ? [{
            id: `brd-${c.code}`, name: `Frontières : ${c.name}`, kind: 'borders', labelKind: 'Frontières',
            x: pC.x, y: pC.y, info: `Pays limitrophes / zones : ${a.borders.join(', ')}`
          }] : [])
        ];
      })
    ];

    let state = {
      theme: localStorage.getItem(THEME_KEY) || 'labo',
      layer: 'all',
      showLabels: false,
      score: 0, streak: 0, tries: 3,
      mastered: [], missed: {},
      target: null, locked: false,
      zoom: 1, panX: 0, panY: 0
    };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved) state = { ...state, ...saved, target: null, locked: false };
    } catch (_) {}

    function saveHubSummary() {
      try {
        const extra = JSON.parse(localStorage.getItem(HUB_EXTRA_KEY) || '{}');
        extra['world-map'] = {
          mastered: state.mastered.length,
          missed: Object.values(state.missed).filter(n => n > 0).length,
          score: state.score
        };
        localStorage.setItem(HUB_EXTRA_KEY, JSON.stringify(extra));
      } catch (_) {}
    }

    function save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          theme: state.theme, layer: state.layer, showLabels: state.showLabels,
          score: state.score, streak: state.streak, mastered: state.mastered, missed: state.missed
        }));
      } catch (_) {}
      saveHubSummary();
    }

    function applyTheme() {
      document.documentElement.setAttribute('data-theme', state.theme);
      document.querySelectorAll('#theme-pills .btn').forEach(b => b.classList.toggle('active', b.dataset.theme === state.theme));
    }

    function activePool() {
      return state.layer === 'all' ? ITEMS : ITEMS.filter(i => i.kind === state.layer);
    }

    function drawGraticule() {
      const g = document.getElementById('layer-grid');
      const lines = [];
      for (let lon = -150; lon <= 150; lon += 30) {
        const x = ((lon + 180) / 360) * 1000;
        lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="500" stroke="var(--grid)" stroke-width="1" />`);
      }
      for (let lat = -60; lat <= 60; lat += 30) {
        const y = ((90 - lat) / 180) * 500;
        lines.push(`<line x1="0" y1="${y}" x2="1000" y2="${y}" stroke="var(--grid)" stroke-width="1" />`);
      }
      g.innerHTML = lines.join('');
    }

    function renderMap(feedbackMarker = null) {
      const show = k => state.layer === 'all' || state.layer === k;
      const svg = document.getElementById('world-svg');
      svg.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
      svg.style.transformOrigin = '500px 250px';

      document.getElementById('layer-rivers').innerHTML = show('rivers')
        ? (DATA.rivers || []).map(r => {
            const pts = (r.coords || []).map(([lon, lat]) => project(lat, lon));
            const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
            return `<path d="${d}" fill="none" stroke="var(--river)" stroke-width="2.4" stroke-linecap="round" opacity=".9" />`;
          }).join('')
        : '';

      const dotGroup = (kind, fill, radius = 4.2) => show(kind)
        ? ITEMS.filter(i => i.kind === kind).map(i =>
            `<circle cx="${i.x.toFixed(1)}" cy="${i.y.toFixed(1)}" r="${radius}" fill="${fill}" stroke="var(--panel)" stroke-width="1.2" opacity=".92" />`
          ).join('')
        : '';

      document.getElementById('layer-lakes').innerHTML = dotGroup('lakes', 'var(--lake)', 4.5);
      document.getElementById('layer-continents').innerHTML = dotGroup('continents', 'var(--accent)', 6.5);
      document.getElementById('layer-oceans').innerHTML = dotGroup('oceans', 'rgba(56,189,248,.55)', 7);
      document.getElementById('layer-countries').innerHTML = dotGroup('countries', 'var(--good)', 3.8);
      document.getElementById('layer-capitals').innerHTML = show('capitals')
        ? ITEMS.filter(i => i.kind === 'capitals').map(i =>
            `<circle cx="${i.x.toFixed(1)}" cy="${i.y.toFixed(1)}" r="4.2" fill="none" stroke="var(--warn)" stroke-width="2" />`
          ).join('')
        : '';
      document.getElementById('layer-peaks').innerHTML = show('peaks')
        ? ITEMS.filter(i => i.kind === 'peaks').map(i =>
            `<polygon points="${i.x},${i.y - 5.5} ${i.x - 4.5},${i.y + 3.5} ${i.x + 4.5},${i.y + 3.5}" fill="var(--peak)" stroke="var(--panel)" stroke-width="1" />`
          ).join('')
        : '';
      document.getElementById('layer-borders').innerHTML = '';

      document.getElementById('layer-labels').innerHTML = state.showLabels
        ? activePool().map(i =>
            `<text x="${(i.x + 6).toFixed(1)}" y="${(i.y - 4).toFixed(1)}" font-size="9.5" fill="var(--text)" opacity=".9">${i.name}</text>`
          ).join('')
        : '';

      document.getElementById('layer-markers').innerHTML = feedbackMarker
        ? `<circle cx="${feedbackMarker.x}" cy="${feedbackMarker.y}" r="14" fill="none" stroke="${feedbackMarker.ok ? 'var(--good)' : 'var(--bad)'}" stroke-width="2.5" />`
        : '';
    }

    function pickTarget() {
      const pool = activePool();
      if (!pool.length) return;
      state.target = pool[Math.floor(Math.random() * pool.length)];
      state.tries = 3;
      state.locked = false;
      document.getElementById('target-name').textContent = state.target.name;
      document.getElementById('target-kind').textContent = `(${state.target.labelKind})`;
      document.getElementById('st-tries').textContent = state.tries;
      setFb('Clique sur la carte à l’emplacement correspondant.');
      renderMap();
    }

    function setFb(msg, cls = '') {
      const el = document.getElementById('fb');
      el.textContent = msg;
      el.className = 'fb' + (cls ? ` ${cls}` : '');
    }

    function updateHud() {
      document.getElementById('st-mastered').textContent = state.mastered.length;
      document.getElementById('st-score').textContent = state.score;
      document.getElementById('st-streak').textContent = state.streak;
      document.getElementById('st-tries').textContent = state.tries;
    }

    function openModal(item) {
      document.getElementById('m-title').textContent = item.name;
      document.getElementById('m-meta').textContent = `${item.labelKind}${item.metric ? ` · ${item.metric}` : ''}`;
      document.getElementById('m-info').textContent = item.info || '';
      document.getElementById('m-copy').dataset.text = `${item.name} (${item.labelKind}) — ${item.info || ''}`;
      document.getElementById('modal').classList.add('open');
    }

    function renderAtlas() {
      const q = (document.getElementById('search').value || '').toLowerCase().trim();
      const list = activePool().filter(i => !q || `${i.name} ${i.labelKind} ${i.info || ''}`.toLowerCase().includes(q));
      document.getElementById('atlas-count').textContent = `${list.length} repère(s)`;
      const grid = document.getElementById('atlas-list');
      grid.innerHTML = list.slice(0, 60).map((i, idx) =>
        `<button class="item-card" type="button" data-idx="${idx}"><strong>${i.name}</strong><small>${i.labelKind}${i.metric ? ` · ${i.metric}` : ''}</small></button>`
      ).join('');
      grid.querySelectorAll('.item-card').forEach((btn, idx) => btn.addEventListener('click', () => openModal(list[idx])));
    }

    const shell = document.getElementById('map-shell');
    const svg = document.getElementById('world-svg');
    let drag = null;

    shell.addEventListener('pointerdown', e => {
      if (e.target.closest('.map-controls')) return;
      drag = { x: e.clientX, y: e.clientY, startPanX: state.panX, startPanY: state.panY, moved: false };
      shell.classList.add('dragging');
    });
    window.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.hypot(dx, dy) > 5) drag.moved = true;
      state.panX = drag.startPanX + dx;
      state.panY = drag.startPanY + dy;
      renderMap();
    });
    window.addEventListener('pointerup', e => {
      if (!drag) return;
      const wasClick = !drag.moved;
      drag = null;
      shell.classList.remove('dragging');
      if (!wasClick || state.locked || !state.target) return;

      const rect = svg.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 1000;
      const sy = ((e.clientY - rect.top) / rect.height) * 500;
      const dist = Math.hypot(sx - state.target.x, sy - state.target.y);
      const tol = state.target.kind === 'continents' || state.target.kind === 'oceans' ? 95 : 46;

      if (dist <= tol) {
        state.locked = true;
        state.score += 10;
        state.streak++;
        if (!state.mastered.includes(state.target.id)) state.mastered.push(state.target.id);
        delete state.missed[state.target.id];
        updateHud(); save();
        setFb(`Exact : ${state.target.name} (${state.target.info || ''})`, 'good');
        renderMap({ x: state.target.x, y: state.target.y, ok: true });
        setTimeout(pickTarget, 1100);
      } else {
        state.tries--;
        state.streak = 0;
        state.missed[state.target.id] = (state.missed[state.target.id] || 0) + 1;
        updateHud(); save();
        if (state.tries <= 0) {
          state.locked = true;
          setFb(`Position indiquée pour ${state.target.name}.`, 'bad');
          renderMap({ x: state.target.x, y: state.target.y, ok: false });
          setTimeout(pickTarget, 1500);
        } else {
          setFb(`Trop loin (${state.tries} essai(s) restant(s)).`, 'warn');
        }
      }
    });

    document.querySelectorAll('#layer-pills .btn').forEach(b => b.addEventListener('click', () => {
      state.layer = b.dataset.layer;
      document.querySelectorAll('#layer-pills .btn').forEach(x => x.classList.toggle('active', x === b));
      save(); renderAtlas(); pickTarget();
    }));
    document.querySelectorAll('#theme-pills .btn').forEach(b => b.addEventListener('click', () => {
      state.theme = b.dataset.theme; applyTheme(); save();
    }));
    document.getElementById('btn-labels').addEventListener('click', () => {
      state.showLabels = !state.showLabels; save(); renderMap();
    });
    document.getElementById('btn-hint').addEventListener('click', () => {
      if (!state.target) return;
      renderMap({ x: state.target.x, y: state.target.y, ok: true });
      setFb(`Indice : ${state.target.info || state.target.labelKind}`, 'warn');
    });
    document.getElementById('btn-next').addEventListener('click', () => { state.streak = 0; pickTarget(); });
    document.getElementById('btn-zoom-in').addEventListener('click', () => { state.zoom = Math.min(4, +(state.zoom + 0.35).toFixed(2)); renderMap(); });
    document.getElementById('btn-zoom-out').addEventListener('click', () => { state.zoom = Math.max(1, +(state.zoom - 0.35).toFixed(2)); if (state.zoom === 1) { state.panX = 0; state.panY = 0; } renderMap(); });
    document.getElementById('btn-zoom-reset').addEventListener('click', () => { state.zoom = 1; state.panX = 0; state.panY = 0; renderMap(); });
    document.getElementById('search').addEventListener('input', renderAtlas);
    document.getElementById('m-close').addEventListener('click', () => document.getElementById('modal').classList.remove('open'));
    document.getElementById('m-copy').addEventListener('click', async e => {
      try { await navigator.clipboard.writeText(e.currentTarget.dataset.text || ''); e.currentTarget.textContent = 'Copié'; } catch (_) {}
    });

    applyTheme();
    drawGraticule();
    updateHud();
    saveHubSummary();
    renderAtlas();
    pickTarget();
  </script>
</body>
</html>
