/* Module 4: Rivers and waterfalls of Karnataka */
(function () {
  const KL = window.KL, h = KL.h, G = () => GEO.karnataka;
  const nm = r => r[KL.lang];
  const dname = id => { const d = G().regions.find(r => r.id === id); return d ? nm(d) : id; };
  const rivName = id => { const r = DATA.rivers.find(x => x.id === id) || DATA.extraRiverNames[id]; return r ? nm(r) : id; };
  const isWest = r => r.dir === 'west';
  const dirTxt = r => isWest(r) ? { kn: 'ಪಶ್ಚಿಮಕ್ಕೆ ಹರಿಯುವ ನದಿ → ಅರಬ್ಬೀ ಸಮುದ್ರ', en: 'West-flowing river → Arabian Sea' } : { kn: 'ಪೂರ್ವಕ್ಕೆ ಹರಿಯುವ ನದಿ → ಬಂಗಾಳ ಕೊಲ್ಲಿ', en: 'East-flowing river → Bay of Bengal' };

  function learn(box) {
    KL.learnCards(box, [
      { h: { kn: 'ಎರಡು ದಿಕ್ಕಿಗೆ ಹರಿಯುವ ನದಿಗಳು', en: 'Rivers flow in two directions' }, p: { kn: 'ಪಶ್ಚಿಮ ಘಟ್ಟ ಕರ್ನಾಟಕದ ಜಲವಿಭಾಜಕ. ಘಟ್ಟದ ಪೂರ್ವ ಇಳಿಜಾರಿನ ನದಿಗಳು (ಕಾವೇರಿ, ಕೃಷ್ಣಾ, ತುಂಗಭದ್ರಾ…) ನಿಧಾನವಾಗಿ ಪೂರ್ವಕ್ಕೆ ಹರಿದು ಬಂಗಾಳ ಕೊಲ್ಲಿ ಸೇರುತ್ತವೆ. ಪಶ್ಚಿಮ ಇಳಿಜಾರಿನ ನದಿಗಳು (ಶರಾವತಿ, ಕಾಳಿ, ನೇತ್ರಾವತಿ…) ಕಡಿದಾಗಿ ಧುಮುಕಿ ಅರಬ್ಬೀ ಸಮುದ್ರ ಸೇರುತ್ತವೆ.', en: 'The Western Ghats are the water divide of Karnataka. Rivers on the eastern slope (Kaveri, Krishna, Tungabhadra…) flow gently east to the Bay of Bengal. Rivers on the western slope (Sharavathi, Kali, Netravathi…) rush down steeply to the Arabian Sea.' } },
      { h: { kn: 'ಜಲಪಾತ ಹೇಗಾಗುತ್ತದೆ?', en: 'How does a waterfall form?' }, p: { kn: 'ನದಿ ಗಟ್ಟಿ ಬಂಡೆಯ ಅಂಚಿನಿಂದ ಕಡಿದಾದ ಇಳಿಜಾರಿಗೆ ಧುಮುಕಿದಾಗ ಜಲಪಾತವಾಗುತ್ತದೆ. ಪಶ್ಚಿಮ ಘಟ್ಟದಲ್ಲಿ ಎತ್ತರದ ಪ್ರಸ್ಥಭೂಮಿಯಿಂದ ಕರಾವಳಿಗೆ ಕಡಿದಾದ ಇಳಿಜಾರು ಇರುವುದರಿಂದ ಅನೇಕ ದೊಡ್ಡ ಜಲಪಾತಗಳಿವೆ.', en: 'A waterfall forms when a river drops over the edge of hard rock onto a steep slope. The Western Ghats fall steeply from the plateau to the coast, so many big waterfalls are found there.' } },
      { h: { kn: 'ಮಾನ್ಸೂನ್ ಮಳೆ ನದಿಗಳಿಗೆ ನೀರು ಕೊಡುತ್ತದೆ', en: 'Monsoon feeds the rivers' }, cls: 'hl', p: { kn: 'ಪಶ್ಚಿಮ ಘಟ್ಟದ ನದಿಗಳಲ್ಲಿ ಜೂನ್-ಸೆಪ್ಟೆಂಬರ್ ಮಳೆಗಾಲದಲ್ಲಿ ನೀರು ಹೆಚ್ಚು. ಆಗ ಜಲಪಾತಗಳು ಭವ್ಯವಾಗಿ ಕಾಣುತ್ತವೆ; ಬೇಸಿಗೆಯಲ್ಲಿ ಕೆಲವು ಬತ್ತಿ ಸಣ್ಣದಾಗುತ್ತವೆ.', en: 'Rivers of the Western Ghats carry the most water in the June–September monsoon, when the falls look grandest; in summer some shrink.' } },
      { h: { kn: 'ಕೃಷ್ಣಾ ಕರ್ನಾಟಕದಲ್ಲಿ ಹುಟ್ಟುವುದಿಲ್ಲ', en: 'The Krishna does not rise in Karnataka' }, cls: 'new', p: { kn: 'ಕೃಷ್ಣಾ ನದಿ ಮಹಾರಾಷ್ಟ್ರದ ಮಹಾಬಲೇಶ್ವರದಲ್ಲಿ ಹುಟ್ಟುತ್ತದೆ; ಕಾವೇರಿ ಮಾತ್ರ ಕರ್ನಾಟಕದ ತಲಕಾವೇರಿಯಲ್ಲಿ ಹುಟ್ಟುತ್ತದೆ. ಕಬಿನಿ ನದಿ ಕೇರಳದಿಂದ ಬರುತ್ತದೆ.', en: 'The Krishna rises at Mahabaleshwar in Maharashtra, while the Kaveri rises at Talakaveri in Karnataka. The Kabini comes from Kerala.' } }
    ]);
  }

  function rivers(box) {
    let sel = 'kaveri';
    const info = h('div', { class: 'info' });
    const mapBox = h('div');
    const mv = KL.MapView(mapBox, G(), {});
    const chips = h('div', { class: 'chips' });
    function show() {
      const r = DATA.rivers.find(x => x.id === sel);
      chips.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.id === sel));
      mv.fillAll(d => (r.originDist && r.originDist.includes(d.id)) ? '#f59e0b' : '#d7e6df');
      const f = DATA.falls.filter(x => x.river === r.id);
      info.innerHTML = '<b>' + KL.esc(nm(r)) + '</b> — ' + KL.esc(KL.tx(dirTxt(r))) +
        '<br>' + (KL.lang === 'kn' ? 'ಉಗಮ: ' : 'Origin: ') + KL.esc(KL.tx(r.origin)) +
        '<br>' + (KL.lang === 'kn' ? 'ಸೇರುವುದು: ' : 'Ends: ') + KL.esc(KL.tx(r.end)) +
        (r.trib.kn !== '—' ? '<br>' + (KL.lang === 'kn' ? 'ಉಪನದಿಗಳು: ' : 'Tributaries: ') + KL.esc(KL.tx(r.trib)) : '') +
        '<br>' + KL.esc(KL.tx(r.note)) +
        (f.length ? '<br>' + (KL.lang === 'kn' ? 'ಜಲಪಾತ: ' : 'Waterfall: ') + KL.esc(f.map(nm).join(', ')) : '') +
        (r.originDist ? '<br><span class="note">' + (KL.lang === 'kn' ? 'ನಕ್ಷೆಯಲ್ಲಿ ಕಿತ್ತಳೆ ಬಣ್ಣ = ಹುಟ್ಟುವ ಜಿಲ್ಲೆ' : 'Orange on the map = district where it rises') + '</span>' : '<br><span class="note">' + (KL.lang === 'kn' ? 'ಇದು ಕರ್ನಾಟಕದ ಯಾವುದೇ ಜಿಲ್ಲೆಯಲ್ಲಿ ಹುಟ್ಟುವುದಿಲ್ಲ ಅಥವಾ ನಿಖರ ಸ್ಥಳ ಇಲ್ಲಿ ತೋರಿಸಿಲ್ಲ.' : 'No single Karnataka district is marked as its source here.') + '</span>');
    }
    DATA.rivers.forEach(r => chips.append(h('button', { class: 'chip', type: 'button', 'data-id': r.id, onclick: () => { sel = r.id; show(); } },
      (isWest(r) ? '⬅ ' : '➡ ') + nm(r))));
    show();
    box.append(h('div', { class: 'panel' }, h('p', { class: 'note' }, KL.lang === 'kn' ? '➡ = ಪೂರ್ವಕ್ಕೆ ಹರಿಯುವ, ⬅ = ಪಶ್ಚಿಮಕ್ಕೆ ಹರಿಯುವ ನದಿ. ಒಂದು ನದಿಯನ್ನು ಒತ್ತಿ.' : '➡ = east-flowing, ⬅ = west-flowing. Tap a river.'), chips, mapBox, info));
  }

  function falls(box) {
    let sel = 'jog';
    const info = h('div', { class: 'info' });
    const mapBox = h('div');
    const mv = KL.MapView(mapBox, G(), {});
    const chips = h('div', { class: 'chips' });
    function show() {
      const f = DATA.falls.find(x => x.id === sel);
      chips.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.id === sel));
      mv.fillAll(d => f.dists.includes(d.id) ? '#3b82f6' : '#d7e6df');
      info.innerHTML = '<b>' + KL.esc(nm(f)) + '</b><br>' + (KL.lang === 'kn' ? 'ನದಿ: ' : 'River: ') + KL.esc(rivName(f.river)) +
        '<br>' + (KL.lang === 'kn' ? 'ಜಿಲ್ಲೆ: ' : 'District: ') + KL.esc(f.dists.map(dname).join(' / ')) +
        (f.height ? '<br>' + (KL.lang === 'kn' ? 'ಎತ್ತರ (ಸುಮಾರು): ' : 'Height (approx.): ') + f.height + ' m' : '') + '<br>' + KL.esc(KL.tx(f.fact));
    }
    DATA.falls.forEach(f => chips.append(h('button', { class: 'chip', type: 'button', 'data-id': f.id, onclick: () => { sel = f.id; show(); } }, '💧 ' + nm(f))));
    show();
    const tall = DATA.falls.filter(f => f.height).sort((a, b) => b.height - a.height);
    box.append(h('div', { class: 'panel' }, chips, mapBox, info,
      h('div', { class: 'bars' }, tall.map(f => h('div', { class: 'bar' }, h('span', null, nm(f).replace(/ ಜಲಪಾತ| Falls/, '')), h('div', { class: 't' }, h('i', { style: 'width:' + f.height / tall[0].height * 100 + '%' })), h('span', null, f.height + ' m')))),
      h('p', { class: 'note' }, KL.lang === 'kn' ? 'ಎತ್ತರಗಳು ಸುಮಾರು; ಮೂಲಗಳ ಪ್ರಕಾರ ವ್ಯತ್ಯಾಸ ಇರಬಹುದು.' : 'Heights are approximate and sources differ.')));
  }

  function where(box) {   // tap the district where the waterfall is
    let list, i, score, busy;
    const prompt = h('div', { class: 'prompt' }), mapBox = h('div'), msg = h('div', { class: 'info', style: 'margin-top:8px' });
    box.append(prompt, mapBox, msg);
    const mv = KL.MapView(mapBox, G(), { onTap: d => {
      if (busy || i >= list.length) return; busy = true;
      const f = list[i], ok = f.dists.includes(d.id); if (ok) score++;
      f.dists.forEach(x => mv.fill(x, '#22c55e')); if (!ok) mv.fill(d.id, '#ef4444');
      msg.innerHTML = '<b>' + KL.ui(ok ? 'correct' : 'wrong') + '</b> ' + KL.esc(nm(f)) + ' → ' + KL.esc(f.dists.map(dname).join(' / ')) + ' · ' + KL.esc(rivName(f.river));
      setTimeout(() => { i++; round(); }, ok ? 1400 : 2200);
    } });
    function round() {
      busy = false; mv.fillAll(() => '#d7e6df'); prompt.innerHTML = ''; msg.innerHTML = '&nbsp;';
      if (i >= list.length) { prompt.append(h('span', null, KL.ui('done') + ' ' + score + ' / ' + list.length), h('button', { class: 'btn', type: 'button', onclick: start }, KL.ui('playagain'))); return; }
      prompt.append(h('span', null, nm(list[i]) + ' — ' + (KL.lang === 'kn' ? 'ಯಾವ ಜಿಲ್ಲೆಯಲ್ಲಿದೆ? ನಕ್ಷೆಯಲ್ಲಿ ಒತ್ತಿ' : 'which district? Tap the map')), h('span', { class: 'note' }, (i + 1) + '/' + list.length));
    }
    function start() { list = KL.pick(DATA.falls, 6); i = 0; score = 0; round(); }
    start();
  }

  function play(box) {
    const modes = [
      { id: 'where', t: { kn: '📍 ಜಲಪಾತ ಯಾವ ಜಿಲ್ಲೆ?', en: '📍 Which district?' } },
      { id: 'pair', t: { kn: '💧 ಜಲಪಾತ ↔ ನದಿ', en: '💧 Fall ↔ river' } },
      { id: 'dir', t: { kn: '🧭 ಹರಿಯುವ ದಿಕ್ಕು', en: '🧭 Flow direction' } }
    ];
    KL.modeChips(box, modes, (id, body) => {
      if (id === 'where') where(body);
      if (id === 'pair') KL.pairGame(body, () => KL.pick(DATA.falls.filter(f => f.river !== 'seeta' && f.river !== 'lakshmanatirtha'), 6).map(f => ({ l: { kn: f.kn, en: f.en }, r: { kn: rivName(f.river), en: rivName(f.river) } })).filter((p, k, a) => a.findIndex(q => KL.tx(q.r) === KL.tx(p.r)) === k));
      if (id === 'dir') KL.bucketGame(body, () => KL.pick(DATA.rivers, 10).map(r => ({ t: { kn: r.kn, en: r.en }, b: r.dir, why: { kn: r.kn + ': ' + dirTxt(r).kn, en: r.en + ': ' + dirTxt(r).en } })),
        [{ id: 'east', t: { kn: 'ಪೂರ್ವಕ್ಕೆ → ಬಂಗಾಳ ಕೊಲ್ಲಿ', en: 'East → Bay of Bengal' } }, { id: 'west', t: { kn: 'ಪಶ್ಚಿಮಕ್ಕೆ → ಅರಬ್ಬೀ ಸಮುದ್ರ', en: 'West → Arabian Sea' } }]);
    });
  }

  function test(box) {
    KL.quiz(box, n => {
      const Q = [];
      const fl = DATA.falls.filter(f => f.river !== 'seeta' && f.river !== 'lakshmanatirtha');
      KL.pick(fl, 2).forEach(f => Q.push(KL.mcq({ kn: nm({ kn: f.kn, en: f.en }) + ' ಯಾವ ನದಿಯಲ್ಲಿದೆ?', en: 'Which river forms the ' + f.en + '?' },
        { kn: rivName(f.river), en: rivName(f.river) }, DATA.rivers.map(r => ({ kn: r.kn, en: r.en })), { kn: f.kn + ' — ' + rivName(f.river) + ' ನದಿಯಲ್ಲಿದೆ.', en: f.en + ' is on the ' + rivName(f.river) + '.' })));
      KL.pick(DATA.falls.filter(f => f.dists.length === 1), 2).forEach(f => Q.push(KL.mcq({ kn: f.kn + ' ಯಾವ ಜಿಲ್ಲೆಯಲ್ಲಿದೆ?', en: 'In which district is the ' + f.en + '?' },
        { kn: dname(f.dists[0]), en: dname(f.dists[0]) }, G().regions.map(r => ({ kn: r.kn, en: r.en })), f.fact)));
      KL.pick(DATA.rivers, 2).forEach(r => Q.push(KL.mcq({ kn: r.kn + ' ನದಿ ಯಾವ ಕಡೆ ಹರಿಯುತ್ತದೆ?', en: 'Where does the ' + r.en + ' end?' },
        isWest(r) ? { kn: 'ಅರಬ್ಬೀ ಸಮುದ್ರ', en: 'Arabian Sea' } : { kn: 'ಬಂಗಾಳ ಕೊಲ್ಲಿ', en: 'Bay of Bengal' },
        [{ kn: 'ಅರಬ್ಬೀ ಸಮುದ್ರ', en: 'Arabian Sea' }, { kn: 'ಬಂಗಾಳ ಕೊಲ್ಲಿ', en: 'Bay of Bengal' }, { kn: 'ಹಿಂದೂ ಮಹಾಸಾಗರ', en: 'Indian Ocean' }, { kn: 'ಪೆಸಿಫಿಕ್ ಮಹಾಸಾಗರ', en: 'Pacific Ocean' }], dirTxt(r), 4)));
      Q.push({ q: { kn: 'ಕಾವೇರಿ ನದಿ ಎಲ್ಲಿ ಹುಟ್ಟುತ್ತದೆ?', en: 'Where does the Kaveri rise?' }, opts: [{ kn: 'ತಲಕಾವೇರಿ (ಕೊಡಗು)', en: 'Talakaveri (Kodagu)' }, { kn: 'ಮಹಾಬಲೇಶ್ವರ', en: 'Mahabaleshwar' }, { kn: 'ಕಣಕುಂಬಿ', en: 'Kankumbi' }, { kn: 'ಅಂಬುತೀರ್ಥ', en: 'Ambuteertha' }], a: 0, why: { kn: 'ಕಾವೇರಿ ಕೊಡಗಿನ ತಲಕಾವೇರಿಯಲ್ಲಿ ಹುಟ್ಟುತ್ತದೆ.', en: 'The Kaveri rises at Talakaveri in Kodagu.' } });
      Q.push({ q: { kn: 'ಜೋಗ ಜಲಪಾತ ಯಾವ ನದಿಯಿಂದ ಉಂಟಾಗಿದೆ?', en: 'Which river forms Jog Falls?' }, opts: [{ kn: 'ಶರಾವತಿ', en: 'Sharavathi' }, { kn: 'ಕಾವೇರಿ', en: 'Kaveri' }, { kn: 'ಕೃಷ್ಣಾ', en: 'Krishna' }, { kn: 'ತುಂಗಭದ್ರಾ', en: 'Tungabhadra' }], a: 0, why: { kn: 'ಶರಾವತಿ ನದಿ ಜೋಗದಲ್ಲಿ ಧುಮುಕುತ್ತದೆ.', en: 'The Sharavathi plunges at Jog.' } });
      Q.push({ q: { kn: 'ಕೃಷ್ಣಾ ನದಿ ಎಲ್ಲಿ ಹುಟ್ಟುತ್ತದೆ?', en: 'Where does the Krishna rise?' }, opts: [{ kn: 'ಮಹಾಬಲೇಶ್ವರ (ಮಹಾರಾಷ್ಟ್ರ)', en: 'Mahabaleshwar (Maharashtra)' }, { kn: 'ತಲಕಾವೇರಿ', en: 'Talakaveri' }, { kn: 'ಬೆಂಗಳೂರು', en: 'Bengaluru' }, { kn: 'ಹಂಪಿ', en: 'Hampi' }], a: 0, why: { kn: 'ಕೃಷ್ಣಾ ಮಹಾರಾಷ್ಟ್ರದಲ್ಲಿ ಹುಟ್ಟುತ್ತದೆ.', en: 'The Krishna rises in Maharashtra.' } });
      return KL.shuffle(Q).slice(0, n);
    });
  }

  KL.modules.push({ id: 'rivers', icon: '🏞️', cat: 'geo', title: { kn: 'ಕರ್ನಾಟಕದ ನದಿಗಳು ಮತ್ತು ಜಲಪಾತಗಳು', en: 'Rivers and Waterfalls of Karnataka' },
    blurb: { kn: 'ಹುಟ್ಟು, ಹರಿಯುವ ದಿಕ್ಕು, ಜಲಪಾತ ಯಾವ ಜಿಲ್ಲೆ?', en: 'Origin, flow direction, which district has the fall?' },
    tabs: [{ id: 'learn', render: learn }, { id: 'rivers', render: rivers, label: { kn: 'ನದಿಗಳು', en: 'Rivers' } }, { id: 'falls', render: falls, label: { kn: 'ಜಲಪಾತ', en: 'Falls' } }, { id: 'play', render: play }, { id: 'test', render: test }] });
})();
