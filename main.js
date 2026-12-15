/* App shell: router, home page, language and text-size switches */
(function () {
  const KL = window.KL, h = KL.h, app = document.getElementById('app');
  let cat = 'all';
  try { if (localStorage.getItem('kl_big') === '1') document.body.classList.add('big'); } catch (e) {}

  function setLang(l) { KL.lang = l; try { localStorage.setItem('kl_lang', l); } catch (e) {} document.documentElement.lang = l; route(); }
  function toggleBig() { const on = document.body.classList.toggle('big'); try { localStorage.setItem('kl_big', on ? '1' : '0'); } catch (e) {} }

  function top(title, backHref) {
    return h('header', { class: 'top' }, h('div', { class: 'in' },
      backHref ? h('button', { class: 'iconbtn', type: 'button', 'aria-label': KL.ui('back'), onclick: () => { location.hash = backHref; } }, '←') : null,
      h('div', { class: 'title' }, title),
      h('button', { class: 'iconbtn', type: 'button', title: KL.ui('bigtext'), 'aria-label': KL.ui('bigtext'), onclick: toggleBig }, 'A+'),
      h('div', { class: 'langsw' },
        h('button', { type: 'button', class: KL.lang === 'kn' ? 'on' : '', onclick: () => setLang('kn') }, 'ಕನ್ನಡ'),
        h('button', { type: 'button', class: KL.lang === 'en' ? 'on' : '', onclick: () => setLang('en') }, 'EN'))));
  }
  function footer() {
    return h('footer', { class: 'note', style: 'margin-top:24px;text-align:center' }, h('p', null, KL.ui('credit')), h('p', null, KL.ui('mapnote')));
  }

  function home() {
    document.title = KL.ui('app') + ' · ' + KL.ui('tagline');
    const grid = h('div', { class: 'grid' });
    const chips = h('div', { class: 'chips' });
    [['all', 'all'], ['geo', 'geo'], ['hist', 'hist'], ['culture', 'culture']].forEach(([id, k]) =>
      chips.append(h('button', { class: 'chip' + (cat === id ? ' on' : ''), type: 'button', onclick: () => { cat = id; route(); } }, KL.ui(k))));
    KL.modules.filter(m => cat === 'all' || m.cat === cat).forEach(m =>
      grid.append(h('button', { class: 'mcard', type: 'button', onclick: () => { location.hash = '#/m/' + m.id + '/' + m.tabs[0].id; } },
        h('div', { class: 'ic' }, m.icon), h('div', null, h('h3', null, KL.tx(m.title)), h('p', null, KL.tx(m.blurb))))));
    app.append(top(KL.ui('app')), h('main', { class: 'wrap' },
      h('div', { class: 'hero' }, h('h1', null, KL.ui('tagline')), h('p', null, KL.lang === 'kn' ? 'ಕನ್ನಡ ಮತ್ತು English ಎರಡರಲ್ಲೂ. ಒತ್ತಿ, ಆಡಿ, ಕಲಿಯಿರಿ.' : 'In Kannada and English. Tap, play and learn.')),
      h('div', { class: 'subjects' },
        h('button', { class: 'subj on', type: 'button' }, KL.ui('social')),
        h('button', { class: 'subj soon', type: 'button', disabled: true }, KL.ui('science'), h('small', null, KL.ui('soon'))),
        h('button', { class: 'subj soon', type: 'button', disabled: true }, KL.ui('maths'), h('small', null, KL.ui('soon')))),
      chips, grid, footer()));
  }

  function modulePage(id, tabId) {
    const m = KL.modules.find(x => x.id === id);
    if (!m) { location.hash = '#/'; return; }
    const tab = m.tabs.find(t => t.id === tabId) || m.tabs[0];
    document.title = KL.tx(m.title) + ' · ' + KL.ui('app');
    const body = h('div');
    const tabs = h('nav', { class: 'tabs' }, m.tabs.map(t => h('button', { class: 'tab' + (t === tab ? ' on' : ''), type: 'button',
      onclick: () => { location.hash = '#/m/' + id + '/' + t.id; } }, KL.tx(t.label || window.UI[t.id]))));
    app.append(top(KL.tx(m.title), '#/'), h('main', { class: 'wrap' }, tabs, body, footer()));
    try { tab.render(body); } catch (e) { console.error(e); body.append(h('div', { class: 'info' }, 'Error: ' + e.message)); }
  }

  function route() {
    app.innerHTML = '';
    const p = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    if (p[0] === 'm' && p[1]) modulePage(p[1], p[2]); else home();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  document.documentElement.lang = KL.lang;
  route();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
