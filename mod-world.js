/* Module 3: Continents and oceans */
(function () {
  const KL = window.KL, h = KL.h;
  const px = (lon, lat) => [lon + 180, 90 - lat];
  const POS = { Asia: [90, 45], Africa: [20, 5], Europe: [15, 52], 'North America': [-100, 45], 'South America': [-60, -12], Oceania: [134, -25], Antarctica: [0, -80] };
  let cached;
  function world() {
    if (cached) return cached;
    const regions = [];
    DATA.continents.forEach(c => {
      const [x, y] = px(POS[c.id][0], POS[c.id][1]);
      regions.push({ id: c.id, kn: c.kn, en: c.en, d: GEO.world.continents[c.id], cx: x, cy: y, area: 1e6, kind: 'c', fact: c.fact, color: c.color, sq: c.area });
    });
    DATA.oceans.forEach(o => {
      const [x, y] = px(o.lon, o.lat);
      regions.push({ id: o.id, kn: o.kn, en: o.en, d: '', cx: x, cy: y, area: 0, kind: 'o', fact: o.fact, sq: o.area });
    });
    cached = { w: GEO.world.w, h: GEO.world.h, regions };
    return cached;
  }
  const nm = r => r[KL.lang];
  const mapOpts = { hitMin: 1000, dotMax: 500, zoom: true };
  const paint = r => r.kind === 'o' ? '#3b82f6' : '#d9e8d0';

  function learn(box) {
    const g = world();
    const cs = g.regions.filter(r => r.kind === 'c').sort((a, b) => b.sq - a.sq);
    const os = g.regions.filter(r => r.kind === 'o').sort((a, b) => b.sq - a.sq);
    const bars = (list, unit) => h('div', { class: 'bars' }, list.map(r => h('div', { class: 'bar' },
      h('span', null, nm(r)), h('div', { class: 't' }, h('i', { style: 'width:' + (r.sq / list[0].sq * 100) + '%' })), h('span', null, r.sq + unit))));
    box.append(h('div', { class: 'panel' }, h('h3', null, KL.lang === 'kn' ? '7 ಖಂಡಗಳು (ಸುಮಾರು ವಿಸ್ತೀರ್ಣ, ಕೋಟಿ ಚ.ಕಿ.ಮೀ.ಗಳಲ್ಲಿ)' : '7 continents (approx. area, million sq km)'), bars(cs, ''),
      h('p', { class: 'note' }, KL.lang === 'kn' ? 'ಸಂಖ್ಯೆಗಳು ಸುಮಾರು; ಪುಸ್ತಕಗಳಲ್ಲಿ ಸ್ವಲ್ಪ ವ್ಯತ್ಯಾಸ ಇರಬಹುದು. ಇಲ್ಲಿ ಘಟಕ: ದಶಲಕ್ಷ ಚದರ ಕಿ.ಮೀ.' : 'Figures are approximate and books may differ slightly. Unit: million sq km.')),
      h('div', { class: 'panel' }, h('h3', null, KL.lang === 'kn' ? '5 ಮಹಾಸಾಗರಗಳು (ಸುಮಾರು ವಿಸ್ತೀರ್ಣ, ದಶಲಕ್ಷ ಚ.ಕಿ.ಮೀ.)' : '5 oceans (approx. area, million sq km)'), bars(os, '')));
    KL.learnCards(box, [
      { h: { kn: 'ಖಂಡ ಎಂದರೇನು?', en: 'What is a continent?' }, p: { kn: 'ಭೂಮಿಯ ಮೇಲಿನ ದೊಡ್ಡ ದೊಡ್ಡ ಭೂಭಾಗಗಳಿಗೆ ಖಂಡಗಳೆನ್ನುತ್ತಾರೆ. ಒಟ್ಟು 7 ಖಂಡಗಳಿವೆ. ಭೂಮಿಯ ಹೆಚ್ಚಿನ ಭಾಗ ನೀರಿನಿಂದ ಆವೃತವಾಗಿದೆ.', en: 'The great land masses of the Earth are called continents. There are 7 of them. Most of the Earth is covered by water.' } },
      { h: { kn: 'ನಮ್ಮ ಖಂಡ ಏಷ್ಯಾ', en: 'Our continent is Asia' }, cls: 'hl', p: { kn: 'ಭಾರತ ಏಷ್ಯಾ ಖಂಡದಲ್ಲಿದೆ. ಭಾರತದ ದಕ್ಷಿಣಕ್ಕೆ ಹಿಂದೂ ಮಹಾಸಾಗರ ಇದೆ.', en: 'India is in Asia. The Indian Ocean lies to the south of India.' } },
      { h: { kn: 'ರಷ್ಯಾ ಎರಡು ಖಂಡಗಳಲ್ಲಿ', en: 'Russia in two continents' }, p: { kn: 'ರಷ್ಯಾ ದೇಶದ ಪಶ್ಚಿಮ ಭಾಗ ಯುರೋಪ್‌ನಲ್ಲಿ, ಪೂರ್ವ ಭಾಗ ಏಷ್ಯಾದಲ್ಲಿದೆ. ನಕ್ಷೆಯಲ್ಲಿ ಉರಾಲ್ ಪರ್ವತದ ಬಳಿ (ಸುಮಾರು 60° ಪೂರ್ವ) ಗೆರೆ ಎಳೆದಿದೆ.', en: 'The west of Russia is in Europe and the east is in Asia. The map draws the line near the Urals (about 60°E).' } }
    ]);
  }

  function explore(box) {
    const g = world();
    const info = h('div', { class: 'info' }, KL.ui('tapinfo'));
    const mapBox = h('div');
    const mv = KL.MapView(mapBox, g, Object.assign({ onTap: r => {
      mv.clearCls('sel'); mv.cls(r.id, 'sel');
      info.innerHTML = '<b>' + KL.esc(nm(r)) + '</b><br>' + KL.esc(KL.tx(r.fact));
    } }, mapOpts));
    mv.fillAll(r => r.kind === 'c' ? r.color : paint(r));
    mv.labels(r => r.kind === 'c' ? nm(r).replace(/ \(.*/, '') : '', 9);
    box.append(h('div', { class: 'panel' }, mapBox, h('div', { class: 'legend' }, h('span', null, h('i', { style: 'background:#3b82f6' }), KL.lang === 'kn' ? 'ನೀಲಿ ಚುಕ್ಕೆ = ಸಾಗರ (ಒತ್ತಿ)' : 'Blue dot = ocean (tap)')), info));
  }

  function play(box) {
    const modes = [
      { id: 'find', t: { kn: '🔎 ಖಂಡ ಹುಡುಕಿ', en: '🔎 Find the continent' } },
      { id: 'ocean', t: { kn: '🌊 ಸಾಗರ ಹುಡುಕಿ', en: '🌊 Find the ocean' } },
      { id: 'name', t: { kn: '🏷 ಹೆಸರಿಸಿ', en: '🏷 Name it' } },
      { id: 'country', t: { kn: '🌍 ದೇಶ ಯಾವ ಖಂಡ?', en: '🌍 Country → continent' } }
    ];
    KL.modeChips(box, modes, (id, body) => {
      const g = world();
      const cont = g.regions.filter(r => r.kind === 'c'), oc = g.regions.filter(r => r.kind === 'o');
      const mk = regs => ({ regions: g.regions, map: mapOpts, name: nm, base: paint, rounds: Math.min(7, regs.length), skip: r => !regs.includes(r) });
      if (id === 'find') KL.findGame(body, g, Object.assign(mk(cont), { base: r => r.kind === 'c' ? '#d9e8d0' : '#3b82f6' }));
      if (id === 'ocean') KL.findGame(body, g, Object.assign(mk(oc), { rounds: 5 }));
      if (id === 'name') KL.nameGame(body, g, Object.assign(mk(cont.concat(oc)), { extra: r => KL.tx(r.fact) }));
      if (id === 'country') KL.bucketGame(body, () => KL.pick(DATA.countries, 10).map(c => ({
        t: { kn: c.kn, en: c.en }, b: c.c,
        why: { kn: c.kn + ' ' + DATA.continents.find(x => x.id === c.c).kn + ' ಖಂಡದಲ್ಲಿದೆ.', en: c.en + ' is in ' + DATA.continents.find(x => x.id === c.c).en + '.' } })),
        DATA.continents.map(c => ({ id: c.id, t: { kn: c.kn, en: c.en } })), { hint: { kn: 'ಯಾವ ಖಂಡ?', en: 'Which continent?' } });
    });
  }

  function test(box) {
    KL.quiz(box, n => {
      const C = DATA.continents, O = DATA.oceans;
      const Q = [
        { q: { kn: 'ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ಅತಿ ದೊಡ್ಡ ಖಂಡ ಯಾವುದು?', en: 'Which is the largest continent by area?' }, opts: [{ kn: 'ಏಷ್ಯಾ', en: 'Asia' }, { kn: 'ಆಫ್ರಿಕಾ', en: 'Africa' }, { kn: 'ಉತ್ತರ ಅಮೆರಿಕ', en: 'North America' }, { kn: 'ಯುರೋಪ್', en: 'Europe' }], a: 0, why: { kn: 'ಏಷ್ಯಾ ಅತಿ ದೊಡ್ಡ ಖಂಡ.', en: 'Asia is the largest continent.' } },
        { q: { kn: 'ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ಅತಿ ಚಿಕ್ಕ ಖಂಡ ಯಾವುದು?', en: 'Which is the smallest continent by area?' }, opts: [{ kn: 'ಆಸ್ಟ್ರೇಲಿಯಾ (ಓಷಿಯಾನಿಯಾ)', en: 'Australia (Oceania)' }, { kn: 'ಯುರೋಪ್', en: 'Europe' }, { kn: 'ಅಂಟಾರ್ಕ್ಟಿಕಾ', en: 'Antarctica' }, { kn: 'ದಕ್ಷಿಣ ಅಮೆರಿಕ', en: 'South America' }], a: 0, why: { kn: 'ಆಸ್ಟ್ರೇಲಿಯಾ (ಓಷಿಯಾನಿಯಾ) ಅತಿ ಚಿಕ್ಕ ಖಂಡ.', en: 'Australia (Oceania) is the smallest continent.' } },
        { q: { kn: 'ಅತಿ ದೊಡ್ಡ ಸಾಗರ ಯಾವುದು?', en: 'Which is the largest ocean?' }, opts: [{ kn: 'ಪೆಸಿಫಿಕ್', en: 'Pacific' }, { kn: 'ಅಟ್ಲಾಂಟಿಕ್', en: 'Atlantic' }, { kn: 'ಹಿಂದೂ', en: 'Indian' }, { kn: 'ಆರ್ಕ್ಟಿಕ್', en: 'Arctic' }], a: 0, why: { kn: 'ಪೆಸಿಫಿಕ್ ಮಹಾಸಾಗರ ಅತಿ ದೊಡ್ಡದು.', en: 'The Pacific is the largest.' } },
        { q: { kn: 'ಒಂದು ದೇಶದ ಹೆಸರಿನ ಸಾಗರ ಯಾವುದು?', en: 'Which ocean is named after a country?' }, opts: [{ kn: 'ಹಿಂದೂ ಮಹಾಸಾಗರ', en: 'Indian Ocean' }, { kn: 'ಪೆಸಿಫಿಕ್', en: 'Pacific' }, { kn: 'ಅಟ್ಲಾಂಟಿಕ್', en: 'Atlantic' }, { kn: 'ಆರ್ಕ್ಟಿಕ್', en: 'Arctic' }], a: 0, why: { kn: 'ಭಾರತದ ಹೆಸರಿನಿಂದ ಬಂದ ಹೆಸರು.', en: 'Named after India.' } },
        { q: { kn: 'ಭಾರತದ ದಕ್ಷಿಣಕ್ಕೆ ಇರುವ ಮಹಾಸಾಗರ ಯಾವುದು?', en: 'Which ocean lies to the south of India?' }, opts: [{ kn: 'ಹಿಂದೂ ಮಹಾಸಾಗರ', en: 'Indian Ocean' }, { kn: 'ಪೆಸಿಫಿಕ್', en: 'Pacific' }, { kn: 'ಅಟ್ಲಾಂಟಿಕ್', en: 'Atlantic' }, { kn: 'ದಕ್ಷಿಣ ಮಹಾಸಾಗರ', en: 'Southern Ocean' }], a: 0, why: { kn: 'ಭಾರತದ ದಕ್ಷಿಣಕ್ಕೆ ಹಿಂದೂ ಮಹಾಸಾಗರ ಇದೆ.', en: 'The Indian Ocean is south of India.' } },
        { q: { kn: 'ಎರಡು ಖಂಡಗಳಲ್ಲಿ ಹರಡಿರುವ ದೇಶ ಯಾವುದು?', en: 'Which country spreads over two continents?' }, opts: [{ kn: 'ರಷ್ಯಾ', en: 'Russia' }, { kn: 'ಜಪಾನ್', en: 'Japan' }, { kn: 'ಬ್ರೆಜಿಲ್', en: 'Brazil' }, { kn: 'ಕೆನ್ಯಾ', en: 'Kenya' }], a: 0, why: { kn: 'ರಷ್ಯಾ ಯುರೋಪ್ ಮತ್ತು ಏಷ್ಯಾ ಎರಡರಲ್ಲೂ ಇದೆ.', en: 'Russia lies in both Europe and Asia.' } }
      ];
      KL.pick(DATA.countries, 3).forEach(c => { const ct = C.find(x => x.id === c.c);
        Q.push(KL.mcq({ kn: c.kn + ' ಯಾವ ಖಂಡದಲ್ಲಿದೆ?', en: 'In which continent is ' + c.en + '?' }, { kn: ct.kn, en: ct.en }, C.map(x => ({ kn: x.kn, en: x.en })), { kn: c.kn + ' ' + ct.kn + ' ಖಂಡದಲ್ಲಿದೆ.', en: c.en + ' is in ' + ct.en + '.' })); });
      KL.pick(C, 1).forEach(c => Q.push(KL.mcq({ kn: 'ಇದರ ಬಗ್ಗೆ ಹೇಳಿ: "' + c.fact.kn.split('.')[0] + '." — ಇದು ಯಾವ ಖಂಡ?', en: 'Which continent? "' + c.fact.en.split('.')[0] + '."' }, { kn: c.kn, en: c.en }, C.map(x => ({ kn: x.kn, en: x.en })), c.fact)));
      return KL.shuffle(Q).slice(0, n);
    });
  }

  KL.modules.push({ id: 'world', icon: '🌍', cat: 'geo', title: { kn: 'ಖಂಡಗಳು ಮತ್ತು ಮಹಾಸಾಗರಗಳು', en: 'Continents and Oceans' },
    blurb: { kn: '7 ಖಂಡ, 5 ಸಾಗರ, ದೇಶಗಳು ಎಲ್ಲಿವೆ?', en: '7 continents, 5 oceans, where are the countries?' },
    tabs: [{ id: 'learn', render: learn }, { id: 'see', render: explore }, { id: 'play', render: play }, { id: 'test', render: test }] });
})();
