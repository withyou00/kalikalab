/* Core helpers and reusable learning components (quiz, map, games). No external libraries. */
(function () {
  'use strict';
  const KL = window.KL = { modules: [], lang: 'kn' };
  try { const s = localStorage.getItem('kl_lang'); if (s === 'en' || s === 'kn') KL.lang = s; } catch (e) {}

  /* ---------- text + dom ---------- */
  KL.tx = function (o) {
    if (o == null) return '';
    if (typeof o === 'string' || typeof o === 'number') return String(o);
    return o[KL.lang] || o.kn || o.en || '';
  };
  KL.ui = function (k) { return KL.tx(window.UI[k]); };
  KL.h = function (tag, attrs) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v === false || v == null) continue;
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (let i = 2; i < arguments.length; i++) {
      const kids = [].concat(arguments[i]);
      for (const c of kids) {
        if (c == null || c === false) continue;
        e.append(c.nodeType ? c : document.createTextNode(String(c)));
      }
    }
    return e;
  };
  const h = KL.h;
  KL.shuffle = function (a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  };
  KL.pick = (a, n) => KL.shuffle(a).slice(0, n);
  KL.rnd = n => Math.floor(Math.random() * n);
  KL.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  KL.toast = function (msg) {
    const t = h('div', { class: 'toast' }, msg); document.body.append(t);
    setTimeout(() => t.remove(), 2200);
  };
  const same = (a, b) => KL.tx(a) === KL.tx(b);
  KL.same = same;

  /* Build a multiple-choice question: correct answer + 3 random distractors from pool (no duplicates). */
  KL.mcq = function (q, correct, pool, why, n) {
    const opts = [correct];
    for (const p of KL.shuffle(pool)) {
      if (opts.length >= (n || 4)) break;
      if (!opts.some(o => same(o, p))) opts.push(p);
    }
    return { q, opts, a: 0, why };
  };

  /* ---------- quiz ---------- */
  KL.quiz = function (box, make, o) {
    o = o || {};
    const N = o.n || 5;
    let qs, i, score;
    function start() { qs = make(N).slice(0, N); i = 0; score = 0; show(); }
    function show() {
      box.innerHTML = '';
      if (i >= qs.length) return finish();
      const q = qs[i];
      const order = KL.shuffle(q.opts.map((t, k) => ({ t, k })));
      const opts = h('div', { class: 'opts' });
      const fb = h('div');
      order.forEach(it => {
        const b = h('button', { class: 'opt', type: 'button' }, KL.tx(it.t));
        b.addEventListener('click', () => {
          opts.querySelectorAll('button').forEach(x => x.disabled = true);
          const ok = it.k === q.a;
          if (ok) score++;
          b.classList.add(ok ? 'ok' : 'no');
          if (!ok) opts.querySelectorAll('button')[order.findIndex(z => z.k === q.a)].classList.add('ok');
          fb.append(h('div', { class: 'why' }, h('b', null, ok ? KL.ui('correct') : KL.ui('wrong')), q.why ? [' ', KL.tx(q.why)] : ''));
          fb.append(h('div', { class: 'row', style: 'margin-top:10px' },
            h('button', { class: 'btn', type: 'button', onclick: () => { i++; show(); } }, i + 1 >= qs.length ? KL.ui('finish') : KL.ui('next'))));
        });
        opts.append(b);
      });
      box.append(
        h('div', { class: 'prog' }, h('i', { style: 'width:' + (i / qs.length * 100) + '%' })),
        h('div', { class: 'note' }, KL.ui('question') + ' ' + (i + 1) + ' ' + KL.ui('of') + ' ' + qs.length),
        h('div', { class: 'q' }, KL.tx(q.q)), opts, fb);
    }
    function finish() {
      const r = score / qs.length;
      box.append(
        h('div', { class: 'prog' }, h('i', { style: 'width:100%' })),
        h('div', { class: 'score' }, score + ' / ' + qs.length, h('small', null, KL.ui('score'))),
        h('p', { style: 'text-align:center' }, KL.ui(r >= .8 ? 'great' : r >= .5 ? 'good' : 'keep')),
        h('div', { class: 'row', style: 'justify-content:center' },
          h('button', { class: 'btn', type: 'button', onclick: start }, KL.ui('again'))));
    }
    start();
  };

  /* ---------- SVG map view ---------- */
  KL.MapView = function (box, geo, o) {
    o = o || {};
    const regions = o.regions || geo.regions;
    const byId = {}; regions.forEach(r => byId[r.id] = r);
    const wrap = h('div', { class: 'mapwrap' });
    let s = '<svg class="map" viewBox="0 0 ' + geo.w + ' ' + geo.h + '" xmlns="http://www.w3.org/2000/svg" role="img">';
    if (o.pre) s += o.pre;
    regions.forEach(r => { s += '<path class="reg" data-id="' + r.id + '" d="' + r.d + '"' + (o.stroke ? ' style="stroke:' + o.stroke + '"' : '') + '/>'; });
    const hitMin = o.hitMin || 0;
    regions.forEach(r => {
      if (r.area != null && r.area < hitMin) {
        if (r.area < (o.dotMax || 0)) s += '<circle class="dot" data-id="' + r.id + '" cx="' + r.cx + '" cy="' + r.cy + '" r="4.2" fill="#9ca3af"/>';
        s += '<circle class="hit" data-id="' + r.id + '" cx="' + r.cx + '" cy="' + r.cy + '" r="9"/>';
      }
    });
    s += '<g class="labels"></g><g class="over"></g></svg>';
    wrap.innerHTML = s;
    box.append(wrap);
    const svg = wrap.querySelector('svg');
    const api = { svg, wrap, byId, regions };
    const q = id => wrap.querySelectorAll('[data-id="' + id + '"]');
    api.fill = (id, c) => q(id).forEach(el => { if (el.classList.contains('reg') || el.classList.contains('dot')) el.style.fill = c; });
    api.fillAll = fn => regions.forEach(r => api.fill(r.id, fn(r)));
    api.cls = (id, c, on) => q(id).forEach(el => { if (el.classList.contains('reg')) el.classList[on === false ? 'remove' : 'add'](c); });
    api.clearCls = c => wrap.querySelectorAll('.' + c).forEach(el => el.classList.remove(c));
    api.labels = function (fn, size) {
      const g = svg.querySelector('.labels'); g.innerHTML = '';
      if (!fn) return;
      regions.forEach(r => {
        const t = fn(r); if (!t || r.cx == null) return;
        const e = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        e.setAttribute('class', 'lbl'); e.setAttribute('x', r.cx); e.setAttribute('y', r.cy + 3);
        if (size) e.style.fontSize = size + 'px';
        e.textContent = t; g.append(e);
      });
    };
    api.overlay = html => { svg.querySelector('.over').innerHTML = html || ''; };
    api.pt = function (ev) {
      const p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY;
      const m = svg.getScreenCTM(); return m ? p.matrixTransform(m.inverse()) : { x: 0, y: 0 };
    };
    /* zoom + pan */
    let vb = { x: 0, y: 0, w: geo.w, h: geo.h }, moved = false, drag = null;
    const apply = () => {
      svg.setAttribute('viewBox', vb.x + ' ' + vb.y + ' ' + vb.w + ' ' + vb.h);
      svg.style.touchAction = vb.w < geo.w - 1 ? 'none' : 'pan-y';
      if (o.onView) o.onView(geo.w / vb.w);
    };
    const clamp = () => { vb.x = Math.max(0, Math.min(geo.w - vb.w, vb.x)); vb.y = Math.max(0, Math.min(geo.h - vb.h, vb.y)); };
    api.zoom = function (f) {
      const nw = Math.min(geo.w, Math.max(geo.w / 8, vb.w / f)), nh = nw * geo.h / geo.w;
      const cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2;
      vb.x = cx - nw / 2; vb.y = cy - nh / 2; vb.w = nw; vb.h = nh; clamp(); apply();
    };
    api.reset = () => { vb = { x: 0, y: 0, w: geo.w, h: geo.h }; apply(); };
    if (o.zoom !== false) {
      wrap.append(h('div', { class: 'zoomctl' },
        h('button', { type: 'button', 'aria-label': 'zoom in', onclick: () => api.zoom(1.6) }, '+'),
        h('button', { type: 'button', 'aria-label': 'zoom out', onclick: () => api.zoom(1 / 1.6) }, '−'),
        h('button', { type: 'button', 'aria-label': 'reset', onclick: api.reset, style: 'font-size:1em' }, '⟲')));
    }
    svg.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, vx: vb.x, vy: vb.y }; moved = false; });
    svg.addEventListener('pointermove', e => {
      if (!drag || e.buttons === 0 && e.pointerType === 'mouse') return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (vb.w >= geo.w - 1) return;
      if (Math.abs(dx) + Math.abs(dy) > 6) {
        moved = true;
        const k = vb.w / svg.getBoundingClientRect().width;
        vb.x = drag.vx - dx * k; vb.y = drag.vy - dy * k; clamp(); apply();
      }
    });
    const end = () => { drag = null; };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointerleave', end); svg.addEventListener('pointercancel', end);
    svg.addEventListener('click', e => {
      if (moved) { moved = false; return; }
      const t = e.target.closest('[data-id]');
      if (t && o.onTap) o.onTap(byId[t.getAttribute('data-id')], e);
      else if (!t && o.onBg) o.onBg(api.pt(e), e);
    });
    return api;
  };

  /* ---------- map game: tap the named place ---------- */
  KL.findGame = function (box, geo, o) {
    const rounds = o.rounds || 10;
    const regs = (o.regions || geo.regions).filter(r => !o.skip || !o.skip(r));
    let list, i, score, busy;
    const prompt = h('div', { class: 'prompt' });
    const mapBox = h('div');
    const msg = h('div', { class: 'info', style: 'margin-top:8px' });
    box.append(prompt, mapBox, msg);
    const mv = KL.MapView(mapBox, geo, Object.assign({}, o.map || {}, {
      regions: o.regions,
      onTap: r => {
        if (busy || i >= list.length) return;
        busy = true;
        const t = list[i];
        const ok = (o.accept ? o.accept(r, t) : r.id === t.id);
        if (ok) { score++; mv.fill(t.id, '#22c55e'); msg.innerHTML = '<b>' + KL.ui('correct') + '</b> ' + KL.esc(o.name(t)); }
        else {
          mv.fill(r.id, '#ef4444'); mv.fill(t.id, '#22c55e'); mv.cls(t.id, 'flash');
          msg.innerHTML = '<b>' + KL.ui('wrong') + '</b> ' + KL.esc(o.name(t)) + ' ← ✔';
        }
        setTimeout(() => { i++; round(); }, ok ? 700 : 1500);
      }
    }));
    function base() { mv.fillAll(r => o.base ? o.base(r) : '#bfe3d8'); mv.clearCls('flash'); }
    function round() {
      busy = false; base();
      if (i >= list.length) {
        prompt.innerHTML = '';
        prompt.append(h('span', null, KL.ui('done') + ' ' + score + ' / ' + list.length),
          h('button', { class: 'btn', type: 'button', onclick: start }, KL.ui('playagain')));
        return;
      }
      prompt.innerHTML = '';
      prompt.append(h('span', null, KL.ui('tapit') + ': ' + o.name(list[i])), h('span', { class: 'note' }, (i + 1) + '/' + list.length));
      msg.innerHTML = '&nbsp;';
    }
    function start() { list = KL.shuffle(regs).slice(0, rounds); i = 0; score = 0; round(); }
    start();
    return mv;
  };

  /* ---------- map game: a place flashes, choose its name ---------- */
  KL.nameGame = function (box, geo, o) {
    const rounds = o.rounds || 10;
    const regs = (o.regions || geo.regions).filter(r => !o.skip || !o.skip(r));
    let list, i, score;
    const prompt = h('div', { class: 'prompt' });
    const mapBox = h('div');
    const opts = h('div', { class: 'opts', style: 'margin-top:10px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))' });
    const fb = h('div');
    box.append(prompt, mapBox, opts, fb);
    const mv = KL.MapView(mapBox, geo, Object.assign({}, o.map || {}, { regions: o.regions, onTap: null }));
    function round() {
      opts.innerHTML = ''; fb.innerHTML = ''; prompt.innerHTML = '';
      mv.fillAll(r => o.base ? o.base(r) : '#bfe3d8'); mv.clearCls('flash');
      if (i >= list.length) {
        prompt.append(h('span', null, KL.ui('done') + ' ' + score + ' / ' + list.length),
          h('button', { class: 'btn', type: 'button', onclick: start }, KL.ui('playagain')));
        return;
      }
      const t = list[i];
      mv.fill(t.id, '#f59e0b'); mv.cls(t.id, 'flash');
      prompt.append(h('span', null, KL.ui('nameit') + ' ?'), h('span', { class: 'note' }, (i + 1) + '/' + list.length));
      const choices = KL.shuffle([t].concat(KL.pick(regs.filter(r => r.id !== t.id), 3)));
      choices.forEach(c => {
        const b = h('button', { class: 'opt', type: 'button' }, o.name(c));
        b.addEventListener('click', () => {
          opts.querySelectorAll('button').forEach(x => x.disabled = true);
          const ok = c.id === t.id; if (ok) score++;
          b.classList.add(ok ? 'ok' : 'no');
          if (!ok) opts.querySelectorAll('button').forEach((x, k) => { if (choices[k].id === t.id) x.classList.add('ok'); });
          mv.fill(t.id, '#22c55e');
          fb.append(h('div', { class: 'why' }, h('b', null, ok ? KL.ui('correct') : KL.ui('wrong')), ' ', o.name(t), o.extra ? ' — ' + o.extra(t) : ''),
            h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn', type: 'button', onclick: () => { i++; round(); } }, KL.ui('next'))));
        });
        opts.append(b);
      });
    }
    function start() { list = KL.shuffle(regs).slice(0, rounds); i = 0; score = 0; round(); }
    start();
    return mv;
  };

  /* ---------- tap-pair matching ---------- */
  KL.pairGame = function (box, makeSet) {
    function start() {
      box.innerHTML = '';
      const set = makeSet();
      const L = KL.shuffle(set.map((p, k) => ({ k, t: p.l })));
      const R = KL.shuffle(set.map((p, k) => ({ k, t: p.r })));
      let selL = null, done = 0, wrong = 0;
      const left = h('div', { class: 'opts' }), right = h('div', { class: 'opts' });
      const status = h('div', { class: 'note', style: 'margin:8px 0' }, KL.ui('pickleft'));
      const bl = L.map(it => { const b = h('button', { class: 'opt', type: 'button' }, KL.tx(it.t)); left.append(b); return b; });
      const br = R.map(it => { const b = h('button', { class: 'opt', type: 'button' }, KL.tx(it.t)); right.append(b); return b; });
      bl.forEach((b, x) => b.addEventListener('click', () => {
        if (b.classList.contains('done')) return;
        bl.forEach(z => z.classList.remove('sel')); b.classList.add('sel'); selL = x;
      }));
      br.forEach((b, y) => b.addEventListener('click', () => {
        if (selL == null || b.classList.contains('done')) return;
        if (L[selL].k === R[y].k) {
          bl[selL].classList.remove('sel'); bl[selL].classList.add('done'); b.classList.add('done'); selL = null; done++;
          if (done === set.length) {
            status.textContent = KL.ui('done') + ' ' + KL.ui('mistakes') + ': ' + wrong;
            box.append(h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn', type: 'button', onclick: start }, KL.ui('again'))));
          }
        } else {
          wrong++; b.classList.add('shake'); bl[selL].classList.add('shake');
          const sl = bl[selL]; setTimeout(() => { b.classList.remove('shake'); sl.classList.remove('shake'); }, 400);
        }
      }));
      box.append(status, h('div', { class: 'pairs' }, left, right));
    }
    start();
  };

  /* ---------- tap in the correct order ---------- */
  KL.orderGame = function (box, makeItems, o) {
    o = o || {};
    function start() {
      box.innerHTML = '';
      const items = makeItems(); // [{t, key, note}]
      const sorted = items.slice().sort((a, b) => a.key - b.key);
      const shown = KL.shuffle(items);
      let next = 0, wrong = 0;
      const status = h('div', { class: 'note', style: 'margin-bottom:8px' }, o.hint ? KL.tx(o.hint) : KL.ui('tapOrder'));
      const list = h('div', { class: 'seq' });
      const notes = h('div', { class: 'cards', style: 'margin-top:10px' });
      shown.forEach(it => {
        const b = h('button', { class: 'opt', type: 'button' }, KL.tx(it.t));
        b.addEventListener('click', () => {
          if (b.classList.contains('ok')) return;
          if (it === sorted[next] || it.key === sorted[next].key) {
            next++; b.classList.add('ok'); b.prepend(h('span', { class: 'n' }, String(next)));
            if (it.note) notes.append(h('div', { class: 'lcard' }, h('b', null, KL.tx(it.t)), ' — ', KL.tx(it.note)));
            if (next === sorted.length) {
              status.textContent = KL.ui('done') + ' ' + KL.ui('mistakes') + ': ' + wrong;
              box.append(h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn', type: 'button', onclick: start }, KL.ui('again'))));
            }
          } else { wrong++; b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); }
        });
        list.append(b);
      });
      box.append(status, list, notes);
    }
    start();
  };

  /* ---------- classify one card at a time ---------- */
  KL.bucketGame = function (box, makeItems, buckets, o) {
    o = o || {};
    function start() {
      box.innerHTML = '';
      const items = makeItems(); let i = 0, score = 0;
      const area = h('div');
      box.append(area);
      function show() {
        area.innerHTML = '';
        if (i >= items.length) {
          area.append(h('div', { class: 'score' }, score + ' / ' + items.length, h('small', null, KL.ui('score'))),
            h('div', { class: 'row', style: 'justify-content:center' }, h('button', { class: 'btn', type: 'button', onclick: start }, KL.ui('playagain'))));
          return;
        }
        const it = items[i];
        const fb = h('div');
        const btns = h('div', { class: 'bucketbtns' });
        buckets.forEach(bk => {
          const b = h('button', { class: 'opt', type: 'button', style: 'text-align:center;font-weight:700' }, KL.tx(bk.t));
          b.addEventListener('click', () => {
            btns.querySelectorAll('button').forEach(x => x.disabled = true);
            const ok = bk.id === it.b; if (ok) score++;
            b.classList.add(ok ? 'ok' : 'no');
            if (!ok) btns.querySelectorAll('button').forEach((x, k) => { if (buckets[k].id === it.b) x.classList.add('ok'); });
            fb.append(h('div', { class: 'why' }, h('b', null, ok ? KL.ui('correct') : KL.ui('wrong')), it.why ? [' ', KL.tx(it.why)] : ''),
              h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn', type: 'button', onclick: () => { i++; show(); } }, KL.ui('next'))));
          });
          btns.append(b);
        });
        area.append(h('div', { class: 'prog' }, h('i', { style: 'width:' + (i / items.length * 100) + '%' })),
          h('div', { class: 'note' }, (i + 1) + ' / ' + items.length + (o.hint ? ' · ' + KL.tx(o.hint) : '')),
          h('div', { class: 'bigcard' }, KL.tx(it.t)), btns, fb);
      }
      show();
    }
    start();
  };

  /* ---------- learn cards ---------- */
  KL.learnCards = function (box, cards) {
    const wrap = h('div', { class: 'cards' });
    cards.forEach(c => wrap.append(h('div', { class: 'lcard' + (c.cls ? ' ' + c.cls : '') },
      c.h ? h('h3', null, KL.tx(c.h)) : null, h('p', null, KL.tx(c.p)))));
    box.append(h('div', { class: 'panel' }, wrap));
  };

  /* ---------- sub-mode switcher (chips) ---------- */
  KL.modeChips = function (box, modes, onPick, first) {
    const bar = h('div', { class: 'chips' });
    const body = h('div');
    box.append(bar, body);
    function pick(id) {
      bar.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.id === id));
      body.innerHTML = ''; onPick(id, body);
    }
    modes.forEach(m => bar.append(h('button', { class: 'chip', type: 'button', 'data-id': m.id, onclick: () => pick(m.id) }, KL.tx(m.t))));
    pick(first || modes[0].id);
  };
})();
