/* Module 8: Dynasties of Karnataka - timeline game */
(function () {
  const KL = window.KL, h = KL.h, G = () => GEO.karnataka;
  const nm = d => d[KL.lang];
  const yr = y => (KL.lang === 'kn' ? 'ಕ್ರಿ.ಶ. ' : 'CE ') + y;
  const pin = (lat, lon) => { const g = G(); return [(lon - g.lon0) * g.sc * g.kx, (g.lat1 - lat) * g.sc]; };
  const dname = id => { const r = G().regions.find(x => x.id === id); return r ? r[KL.lang] : id; };
  const MIN = 300, MAX = 1950;

  function learn(box) {
    KL.learnCards(box, [
      { h: { kn: 'ಕಾಲಾನುಕ್ರಮ ಎಂದರೇನು?', en: 'What is a timeline?' }, p: { kn: 'ಘಟನೆಗಳನ್ನು ನಡೆದ ವರ್ಷಗಳ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸುವುದೇ ಕಾಲಾನುಕ್ರಮ. ಇದರಿಂದ ಯಾವುದು ಮೊದಲು, ಯಾವುದು ನಂತರ, ಯಾವ ರಾಜವಂಶಗಳು ಒಂದೇ ಕಾಲದಲ್ಲಿದ್ದವು ಎಂದು ತಿಳಿಯುತ್ತದೆ.', en: 'A timeline puts events in the order of the years they happened. It shows what came first, what came later, and which dynasties ruled at the same time.' } },
      { h: { kn: 'ಶಾಸನ ಎಂದರೇನು?', en: 'What is an inscription?' }, p: { kn: 'ಕಲ್ಲು, ತಾಮ್ರದ ತಟ್ಟೆ ಮುಂತಾದವುಗಳ ಮೇಲೆ ಕೆತ್ತಿದ ಬರಹವೇ ಶಾಸನ. ರಾಜರ ಕೊಡುಗೆ, ಯುದ್ಧ, ಆಡಳಿತದ ವಿಷಯ ಇದರಿಂದ ತಿಳಿಯುತ್ತದೆ. ಇವು ಇತಿಹಾಸದ ಪ್ರಮುಖ ಆಧಾರಗಳು.', en: 'An inscription is writing carved on stone, copper plates and similar things. It tells us about royal gifts, wars and administration, and is an important source of history.' } },
      { h: { kn: 'ಕ್ರಿ.ಶ. ವರ್ಷಗಳು ಸುಮಾರು', en: 'Years are approximate' }, cls: 'new', p: { kn: 'ಹಳೆಯ ರಾಜವಂಶಗಳ ಆರಂಭ-ಅಂತ್ಯದ ವರ್ಷಗಳಲ್ಲಿ ಇತಿಹಾಸಕಾರರ ನಡುವೆ ಸ್ವಲ್ಪ ವ್ಯತ್ಯಾಸ ಇರುತ್ತದೆ. ಇಲ್ಲಿ ಕೊಟ್ಟಿರುವವು ಸಾಮಾನ್ಯವಾಗಿ ಕಾಣಸಿಗುವ ಸುಮಾರು ವರ್ಷಗಳು. ಪರೀಕ್ಷೆಗೆ ನಿಮ್ಮ ಪಠ್ಯಪುಸ್ತಕದ ವರ್ಷಗಳನ್ನು ಬಳಸಿ.', en: 'Historians differ a little on the start and end years of old dynasties. These are commonly given approximate years. For exams, use the years in your own textbook.' } }
    ].concat(DATA.dynasties.map(d => ({ h: { kn: d.kn + ' (' + d.from + '–' + d.to + ')', en: d.en + ' (' + d.from + '–' + d.to + ')' }, p: {
      kn: 'ರಾಜಧಾನಿ: ' + d.cap.kn + '. ಸ್ಥಾಪಕ: ' + d.founder.kn + '. ಪ್ರಸಿದ್ಧ ರಾಜ/ವ್ಯಕ್ತಿ: ' + d.notable.kn + '. ' + d.legacy.kn,
      en: 'Capital: ' + d.cap.en + '. Founder: ' + d.founder.en + '. Notable: ' + d.notable.en + '. ' + d.legacy.en } }))));
  }

  function slider(box) {
    let year = 450;
    const info = h('div', { class: 'info' }), mapBox = h('div'), tl = h('div', { class: 'tl' });
    const out = h('b', null, '');
    const mv = KL.MapView(mapBox, G(), { zoom: false });
    mv.fillAll(() => '#e3ece6');
    const range = h('input', { type: 'range', min: MIN, max: MAX, step: 1, value: year, style: 'width:100%;accent-color:#0f766e;height:36px', oninput: e => { year = +e.target.value; draw(); } });
    const nowLine = h('div', { class: 'tlnow' });
    const rows = DATA.dynasties.map(d => {
      const bar = h('div', { class: 'tlbar' }, h('i', { style: 'left:' + (d.from - MIN) / (MAX - MIN) * 100 + '%;width:' + (d.to - d.from) / (MAX - MIN) * 100 + '%;background:' + d.color }));
      return { d, row: h('div', { class: 'tlrow' }, h('span', null, nm(d)), bar), bar };
    });
    const grid = h('div', { style: 'position:relative' }, rows.map(r => r.row));
    function draw() {
      out.textContent = yr(year);
      const act = DATA.dynasties.filter(d => d.from <= year && year <= d.to);
      rows.forEach(r => { r.row.style.fontWeight = act.includes(r.d) ? '700' : '400'; r.row.style.opacity = act.includes(r.d) ? 1 : .6; });
      nowLine.style.left = ((year - MIN) / (MAX - MIN) * 100) + '%';
      const ovl = act.map(d => { const [x, y] = pin(d.lat, d.lon); return '<circle cx="' + x + '" cy="' + y + '" r="7" fill="' + d.color + '" stroke="#fff" stroke-width="2"/><text class="lbl" x="' + x + '" y="' + (y - 11) + '" style="font-size:11px">' + KL.esc(d.cap[KL.lang].replace(/ \(.*/, '')) + '</text>'; }).join('');
      mv.overlay(ovl);
      const ev = DATA.events.filter(e => Math.abs(e.y - year) <= 25);
      info.innerHTML = act.length ? act.map(d => '<b style="color:' + d.color + '">' + KL.esc(nm(d)) + '</b> — ' + KL.esc(d.cap[KL.lang]) + ' (' + KL.esc(dname(d.dist)) + ')').join('<br>') : (KL.lang === 'kn' ? 'ಈ ವರ್ಷ ಇಲ್ಲಿ ತೋರಿಸಿದ ರಾಜವಂಶ ಇಲ್ಲ.' : 'None of the listed dynasties ruled in this year.');
      if (ev.length) info.innerHTML += '<br>📜 ' + ev.map(e => '<b>' + e.y + '</b> ' + KL.esc(nm(e))).join('; ');
    }
    grid.append(h('div', { style: 'position:absolute;top:0;bottom:0;left:var(--lw);right:0;pointer-events:none' }, nowLine));
    tl.append(grid);
    draw();
    box.append(h('div', { class: 'panel' }, h('div', { class: 'row', style: 'justify-content:space-between' }, h('span', null, KL.lang === 'kn' ? 'ವರ್ಷ ಆಯ್ಕೆ ಮಾಡಿ' : 'Choose a year'), out), range,
      h('div', { class: 'row', style: 'margin:6px 0' }, [450, 640, 900, 1100, 1500, 1800].map(y => h('button', { class: 'chip', type: 'button', onclick: () => { year = y; range.value = y; draw(); } }, String(y)))),
      tl, mapBox, info,
      h('p', { class: 'note' }, KL.lang === 'kn' ? 'ನಕ್ಷೆಯಲ್ಲಿರುವ ಚುಕ್ಕೆ ಆ ಕಾಲದ ರಾಜಧಾನಿಯನ್ನು ತೋರಿಸುತ್ತದೆ; ರಾಜ್ಯದ ವಿಸ್ತಾರವನ್ನು ಅಲ್ಲ. ವರ್ಷಗಳು ಸುಮಾರು. ' + KL.ui('mapnote') : 'Dots show the capital of that time, not the extent of the kingdom. Years are approximate. ' + KL.ui('mapnote'))));
  }

  function play(box) {
    const modes = [{ id: 'order', t: { kn: '🔢 ಕಾಲಾನುಕ್ರಮ', en: '🔢 Timeline order' } }, { id: 'ev', t: { kn: '📜 ಘಟನೆಗಳ ಕ್ರಮ', en: '📜 Order events' } }, { id: 'cap', t: { kn: '🏛 ರಾಜಧಾನಿ ಜೋಡಿಸಿ', en: '🏛 Match capitals' } }, { id: 'mon', t: { kn: '🛕 ಸ್ಮಾರಕ ↔ ವಂಶ', en: '🛕 Monument ↔ dynasty' } }, { id: 'ppl', t: { kn: '👑 ರಾಜ ↔ ವಂಶ', en: '👑 Ruler ↔ dynasty' } }];
    KL.modeChips(box, modes, (id, body) => {
      if (id === 'order') KL.orderGame(body, () => KL.pick(DATA.dynasties, 5).map(d => ({ t: { kn: d.kn, en: d.en }, key: d.from, note: { kn: d.from + 'ರಿಂದ (ಸುಮಾರು)', en: 'from about ' + d.from } })), { hint: { kn: 'ಹಳೆಯದರಿಂದ ಹೊಸದಕ್ಕೆ (ಆರಂಭದ ವರ್ಷದ ಪ್ರಕಾರ)', en: 'Oldest to newest (by starting year)' } });
      if (id === 'ev') KL.orderGame(body, () => KL.pick(DATA.events, 5).map(e => ({ t: { kn: e.kn, en: e.en }, key: e.y, note: { kn: e.y + ': ' + e.note.kn, en: e.y + ': ' + e.note.en } })), { hint: { kn: 'ಹಳೆಯದರಿಂದ ಹೊಸದಕ್ಕೆ ಒತ್ತಿ', en: 'Tap from earliest to latest' } });
      if (id === 'cap') KL.pairGame(body, () => KL.pick(DATA.dynasties, 6).map(d => ({ l: { kn: d.kn, en: d.en }, r: { kn: d.cap.kn, en: d.cap.en } })));
      if (id === 'mon') KL.pairGame(body, () => { const seen = {}; return KL.shuffle(DATA.monuments).filter(m => !seen[m.d] && (seen[m.d] = 1)).slice(0, 6).map(m => ({ l: { kn: m.kn, en: m.en }, r: { kn: DATA.dynasties.find(d => d.id === m.d).kn, en: DATA.dynasties.find(d => d.id === m.d).en } })); });
      if (id === 'ppl') KL.pairGame(body, () => KL.pick(DATA.dynasties, 6).map(d => ({ l: { kn: d.notable.kn, en: d.notable.en }, r: { kn: d.kn, en: d.en } })));
    });
  }

  function test(box) {
    KL.quiz(box, n => {
      const D = DATA.dynasties, Q = [];
      const dn = d => ({ kn: d.kn, en: d.en });
      KL.pick(D, 2).forEach(d => Q.push(KL.mcq({ kn: d.cap.kn + ' ಯಾವ ರಾಜವಂಶದ ರಾಜಧಾನಿ?', en: d.cap.en + ' was the capital of which dynasty?' }, dn(d), D.map(dn), { kn: d.cap.kn + ' — ' + d.kn + ' ರಾಜಧಾನಿ.', en: d.cap.en + ' — capital of the ' + d.en + '.' })));
      KL.pick(D, 2).forEach(d => Q.push(KL.mcq({ kn: d.kn + ' ವಂಶದ ಪ್ರಸಿದ್ಧ ರಾಜ/ವ್ಯಕ್ತಿ ಯಾರು?', en: 'Who is a notable ruler/person of the ' + d.en + '?' }, d.notable, D.map(x => x.notable), { kn: d.kn + ': ' + d.notable.kn, en: d.en + ': ' + d.notable.en })));
      KL.pick(DATA.monuments, 2).forEach(m => { const d = D.find(x => x.id === m.d); Q.push(KL.mcq({ kn: m.kn + ' ಯಾವ ವಂಶದ ಕಾಲದ್ದು?', en: m.en + ' belongs to which dynasty?' }, dn(d), D.map(dn), d.legacy)); });
      const a = KL.pick(D.filter(d => d.id !== 'ganga' && d.id !== 'kadamba'), 2).sort((x, y) => x.from - y.from);
      Q.push(KL.mcq({ kn: 'ಇವುಗಳಲ್ಲಿ ಮೊದಲು ಆರಂಭವಾದದ್ದು ಯಾವುದು: ' + a[0].kn + ' ಅಥವಾ ' + a[1].kn + '?', en: 'Which started earlier: ' + a[0].en + ' or ' + a[1].en + '?' }, dn(a[0]), [dn(a[1])], { kn: a[0].kn + ' ಸುಮಾರು ' + a[0].from + 'ರಲ್ಲಿ, ' + a[1].kn + ' ಸುಮಾರು ' + a[1].from + 'ರಲ್ಲಿ ಆರಂಭ.', en: a[0].en + ' began about ' + a[0].from + ' and ' + a[1].en + ' about ' + a[1].from + '.' }, 2));
      Q.push({ q: { kn: 'ಕನ್ನಡದ ಮೊದಲ ಲಭ್ಯ ಗ್ರಂಥ ಯಾವುದು?', en: 'Which is the earliest available Kannada work?' }, opts: [{ kn: 'ಕವಿರಾಜಮಾರ್ಗ', en: 'Kavirajamarga' }, { kn: 'ವಿಕ್ರಮಾರ್ಜುನ ವಿಜಯ', en: 'Vikramarjuna Vijaya' }, { kn: 'ಕರ್ನಾಟಕ ಭಾರತ ಕಥಾಮಂಜರಿ', en: 'Karnata Bharata Kathamanjari' }, { kn: 'ವಡ್ಡಾರಾಧನೆ', en: 'Vaddaradhane' }], a: 0, why: { kn: 'ಕವಿರಾಜಮಾರ್ಗವನ್ನು ರಾಷ್ಟ್ರಕೂಟ ಅಮೋಘವರ್ಷನ ಕಾಲದಲ್ಲಿ ರಚಿಸಲಾಯಿತು ಎನ್ನುತ್ತಾರೆ.', en: 'Kavirajamarga is said to date from the time of the Rashtrakuta Amoghavarsha.' } });
      Q.push({ q: { kn: 'ಹಂಪಿ ಯಾವ ಸಾಮ್ರಾಜ್ಯದ ರಾಜಧಾನಿ ಆಗಿತ್ತು?', en: 'Hampi was the capital of which empire?' }, opts: [{ kn: 'ವಿಜಯನಗರ', en: 'Vijayanagara' }, { kn: 'ಹೊಯ್ಸಳ', en: 'Hoysala' }, { kn: 'ರಾಷ್ಟ್ರಕೂಟ', en: 'Rashtrakuta' }, { kn: 'ಕದಂಬ', en: 'Kadamba' }], a: 0, why: { kn: 'ಹರಿಹರ-ಬುಕ್ಕರಾಯರ ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯದ ರಾಜಧಾನಿ ಹಂಪಿ.', en: 'Hampi was the capital of the Vijayanagara Empire founded by Harihara and Bukka.' } });
      return KL.shuffle(Q).slice(0, n);
    });
  }

  KL.modules.push({ id: 'history', icon: '👑', cat: 'hist', title: { kn: 'ಕರ್ನಾಟಕದ ರಾಜವಂಶಗಳ ಕಾಲರೇಖೆ', en: 'Dynasties of Karnataka: Timeline' },
    blurb: { kn: 'ವರ್ಷ ಎಳೆದು ಯಾರು ಆಳುತ್ತಿದ್ದರು ನೋಡಿ; ಕ್ರಮ ಜೋಡಿಸಿ', en: 'Slide the year to see who ruled; put them in order' },
    tabs: [{ id: 'learn', render: learn }, { id: 'time', render: slider, label: { kn: 'ಕಾಲರೇಖೆ', en: 'Timeline' } }, { id: 'play', render: play }, { id: 'test', render: test }] });
})();
