/* Module 2: Karnataka districts (31) and revenue divisions */
(function () {
  const KL = window.KL, h = KL.h, G = () => GEO.karnataka;
  const regs = () => G().regions;
  const rname = r => r[KL.lang];
  const DIV = {
    Bengaluru: { c: '#8fbf9f', kn: 'ಬೆಂಗಳೂರು ವಿಭಾಗ', en: 'Bengaluru division' },
    Mysuru: { c: '#e9c46a', kn: 'ಮೈಸೂರು ವಿಭಾಗ', en: 'Mysuru division' },
    Belagavi: { c: '#8ab6e8', kn: 'ಬೆಳಗಾವಿ ವಿಭಾಗ', en: 'Belagavi division' },
    Kalaburagi: { c: '#e59a8a', kn: 'ಕಲಬುರಗಿ ವಿಭಾಗ', en: 'Kalaburagi division' }
  };
  const divName = k => DIV[k][KL.lang];
  KL.KA = { DIV, rname }; // shared with rivers + history modules

  function formerNote(r) { return r.former ? r.former.split('|')[KL.lang === 'kn' ? 0 : 1] : ''; }

  function learn(box) {
    KL.learnCards(box, [
      {h:{kn:'ಕರ್ನಾಟಕದಲ್ಲಿ 31 ಜಿಲ್ಲೆಗಳು', en:'Karnataka has 31 districts'},
       p:{kn:'ಜಿಲ್ಲೆಗಳನ್ನು ಆಡಳಿತದ ಅನುಕೂಲಕ್ಕಾಗಿ 4 ಕಂದಾಯ ವಿಭಾಗಗಳಾಗಿ ಗುಂಪು ಮಾಡಲಾಗಿದೆ: ಬೆಂಗಳೂರು, ಮೈಸೂರು, ಬೆಳಗಾವಿ ಮತ್ತು ಕಲಬುರಗಿ.', en:'For administration the districts are grouped into 4 revenue divisions: Bengaluru, Mysuru, Belagavi and Kalaburagi.'}},
      {h:{kn:'ವಿಜಯನಗರ: 31ನೇ ಜಿಲ್ಲೆ', en:'Vijayanagara: the 31st district'}, cls:'new',
       p:{kn:'ವಿಜಯನಗರ ಜಿಲ್ಲೆಯನ್ನು 2021ರ ಅಕ್ಟೋಬರ್ 2ರಂದು ಬಳ್ಳಾರಿ ಜಿಲ್ಲೆಯಿಂದ ಬೇರ್ಪಡಿಸಿ ರಚಿಸಲಾಯಿತು. ಇದರ ಕೇಂದ್ರ ಹೊಸಪೇಟೆ. ಹಂಪಿ ಇದೇ ಜಿಲ್ಲೆಯಲ್ಲಿದೆ. ಹಳೆಯ ಪುಸ್ತಕಗಳಲ್ಲಿ 30 ಜಿಲ್ಲೆ ಮಾತ್ರ ಇರಬಹುದು.', en:'Vijayanagara district was carved out of Ballari on 2 October 2021. Its headquarters is Hosapete and Hampi lies in it. Older books may list only 30 districts.'}},
      {h:{kn:'ಜಿಲ್ಲೆಗಳ ಹೊಸ ಹೆಸರುಗಳು', en:'New names of two districts'}, cls:'new',
       p:{kn:'ರಾಮನಗರ ಜಿಲ್ಲೆಯ ಹೆಸರನ್ನು 2025ರ ಮೇ ತಿಂಗಳಲ್ಲಿ "ಬೆಂಗಳೂರು ದಕ್ಷಿಣ" ಎಂದು ಬದಲಿಸಲಾಯಿತು (ಕೇಂದ್ರ ರಾಮನಗರವೇ). ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ ಜಿಲ್ಲೆಯ ಹೆಸರನ್ನು 2025ರ ಜುಲೈನಲ್ಲಿ "ಬೆಂಗಳೂರು ಉತ್ತರ" ಎಂದು ಬದಲಿಸಲಾಯಿತು. ಪಠ್ಯಪುಸ್ತಕಗಳಲ್ಲಿ ಹಳೆಯ ಹೆಸರುಗಳಿರಬಹುದು.', en:'Ramanagara district was renamed "Bengaluru South" in May 2025 (its headquarters remains Ramanagara). Bengaluru Rural was renamed "Bengaluru North" in July 2025. Textbooks may still use the old names.'}},
      {h:{kn:'ಕರಾವಳಿ ಜಿಲ್ಲೆಗಳು', en:'Coastal districts'},
       p:{kn:'ಅರಬ್ಬೀ ಸಮುದ್ರಕ್ಕೆ ತಾಗಿರುವ ಜಿಲ್ಲೆಗಳು 3: ಉತ್ತರ ಕನ್ನಡ, ಉಡುಪಿ ಮತ್ತು ದಕ್ಷಿಣ ಕನ್ನಡ.', en:'Three districts touch the Arabian Sea: Uttara Kannada, Udupi and Dakshina Kannada.'}},
      {h:{kn:'ಕಲ್ಯಾಣ ಕರ್ನಾಟಕ', en:'Kalyana Karnataka'},
       p:{kn:'ಬಳ್ಳಾರಿ, ಬೀದರ್, ಕಲಬುರಗಿ, ಕೊಪ್ಪಳ, ರಾಯಚೂರು, ಯಾದಗಿರಿ ಮತ್ತು ವಿಜಯನಗರ ಜಿಲ್ಲೆಗಳನ್ನು ಒಟ್ಟಾಗಿ "ಕಲ್ಯಾಣ ಕರ್ನಾಟಕ" ಎಂದು ಕರೆಯುತ್ತಾರೆ. ಇವು ಕಲಬುರಗಿ ವಿಭಾಗದಲ್ಲಿವೆ.', en:'Ballari, Bidar, Kalaburagi, Koppal, Raichur, Yadgir and Vijayanagara together are called "Kalyana Karnataka". They form the Kalaburagi division.'}}
    ]);
  }

  function explore(box) {
    let mode = 'div';
    const info = h('div', { class: 'info' }, KL.ui('tapinfo'));
    const mapBox = h('div');
    const mv = KL.MapView(mapBox, G(), { onTap: show });
    const bar = h('div', { class: 'chips' });
    function paint() {
      if (mode === 'div') mv.fillAll(r => DIV[r.division].c); else mv.fillAll(() => '#bfe3d8');
      mv.labels(mode === 'plain' ? null : r => rname(r).replace(/^ಬೆಂಗಳೂರು /, 'ಬೆಂ. ').replace(/^Bengaluru /, 'Blr '), 10);
    }
    [['div', { kn: 'ವಿಭಾಗದ ಬಣ್ಣ', en: 'Division colours' }], ['names', { kn: 'ಹೆಸರುಗಳು', en: 'Names' }], ['plain', { kn: 'ಹೆಸರಿಲ್ಲ', en: 'No labels' }]].forEach(([id, t]) =>
      bar.append(h('button', { class: 'chip' + (id === mode ? ' on' : ''), type: 'button', onclick: e => {
        mode = id; bar.querySelectorAll('.chip').forEach(c => c.classList.remove('on')); e.currentTarget.classList.add('on'); paint();
      } }, KL.tx(t))));
    function show(r) {
      mv.clearCls('sel'); mv.cls(r.id, 'sel');
      info.innerHTML = '<b>' + KL.esc(rname(r)) + '</b> — ' + KL.esc(divName(r.division)) + (formerNote(r) ? '<br><span class="note">' + KL.esc(formerNote(r)) + '</span>' : '') +
        (r.id === 'vijayanagara' ? '<br>' + (KL.lang === 'kn' ? '2021ರಲ್ಲಿ ಬಳ್ಳಾರಿಯಿಂದ ಬೇರ್ಪಟ್ಟಿತು' : 'Carved out of Ballari in 2021') : '');
    }
    paint();
    const legend = h('div', { class: 'legend' });
    Object.keys(DIV).forEach(k => legend.append(h('span', null, h('i', { style: 'background:' + DIV[k].c }), divName(k))));
    box.append(h('div', { class: 'panel' }, bar, mapBox, legend, info));
  }

  function play(box) {
    const modes = [
      { id: 'find', t: { kn: '🔎 ಜಿಲ್ಲೆ ಹುಡುಕಿ', en: '🔎 Find the district' } },
      { id: 'name', t: { kn: '🏷 ಹೆಸರಿಸಿ', en: '🏷 Name it' } },
      { id: 'div', t: { kn: '🗂 ವಿಭಾಗ ಯಾವುದು?', en: '🗂 Which division?' } },
      { id: 'coast', t: { kn: '🌊 ಕರಾವಳಿ ಜಿಲ್ಲೆ?', en: '🌊 Coastal or not?' } }
    ];
    KL.modeChips(box, modes, (id, body) => {
      const common = { name: rname, base: () => '#bfe3d8' };
      if (id === 'find') KL.findGame(body, G(), Object.assign({ map: {} }, common));
      if (id === 'name') KL.nameGame(body, G(), Object.assign({ map: {}, extra: r => divName(r.division) }, common));
      if (id === 'div') KL.bucketGame(body, () => KL.pick(regs(), 10).map(r => ({
        t: { kn: r.kn, en: r.en }, b: r.division,
        why: { kn: r.kn + ' ಜಿಲ್ಲೆ ' + DIV[r.division].kn + 'ದಲ್ಲಿದೆ.', en: r.en + ' is in the ' + DIV[r.division].en + '.' } })),
        Object.keys(DIV).map(k => ({ id: k, t: { kn: DIV[k].kn, en: DIV[k].en } })));
      if (id === 'coast') KL.bucketGame(body, () => {
        const coast = regs().filter(r => ['udupi', 'dakshina_kannada', 'uttara_kannada'].includes(r.id));
        const inland = KL.pick(regs().filter(r => !coast.includes(r)), 5);
        return KL.shuffle(coast.concat(inland)).map(r => ({ t: { kn: r.kn, en: r.en }, b: coast.includes(r) ? 'y' : 'n',
          why: { kn: coast.includes(r) ? r.kn + ' ಅರಬ್ಬೀ ಸಮುದ್ರದ ತೀರದಲ್ಲಿದೆ.' : r.kn + ' ಒಳನಾಡಿನ ಜಿಲ್ಲೆ.', en: coast.includes(r) ? r.en + ' touches the Arabian Sea.' : r.en + ' is an inland district.' } }));
      }, [{ id: 'y', t: { kn: 'ಕರಾವಳಿ ಜಿಲ್ಲೆ', en: 'Coastal' } }, { id: 'n', t: { kn: 'ಒಳನಾಡು', en: 'Inland' } }]);
    });
  }

  function test(box) {
    KL.quiz(box, n => {
      const Q = [];
      KL.pick(regs(), 3).forEach(r => Q.push(KL.mcq(
        { kn: r.kn + ' ಜಿಲ್ಲೆ ಯಾವ ಕಂದಾಯ ವಿಭಾಗದಲ್ಲಿದೆ?', en: 'In which revenue division is ' + r.en + ' district?' },
        { kn: DIV[r.division].kn, en: DIV[r.division].en }, Object.values(DIV).map(d => ({ kn: d.kn, en: d.en })),
        { kn: r.kn + ' ' + DIV[r.division].kn + 'ದಲ್ಲಿದೆ.', en: r.en + ' is in the ' + DIV[r.division].en + '.' })));
      const fixed = [
        { q: { kn: 'ವಿಜಯನಗರ ಜಿಲ್ಲೆಯನ್ನು ಯಾವ ಜಿಲ್ಲೆಯಿಂದ ಬೇರ್ಪಡಿಸಲಾಯಿತು?', en: 'From which district was Vijayanagara district carved out?' },
          opts: [{ kn: 'ಬಳ್ಳಾರಿ', en: 'Ballari' }, { kn: 'ಕೊಪ್ಪಳ', en: 'Koppal' }, { kn: 'ರಾಯಚೂರು', en: 'Raichur' }, { kn: 'ಚಿತ್ರದುರ್ಗ', en: 'Chitradurga' }], a: 0,
          why: { kn: '2021ರಲ್ಲಿ ಬಳ್ಳಾರಿಯಿಂದ ಬೇರ್ಪಟ್ಟು 31ನೇ ಜಿಲ್ಲೆಯಾಯಿತು.', en: 'It was carved out of Ballari in 2021 as the 31st district.' } },
        { q: { kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಈಗ ಎಷ್ಟು ಜಿಲ್ಲೆಗಳಿವೆ?', en: 'How many districts does Karnataka have now?' },
          opts: [{ kn: '31', en: '31' }, { kn: '30', en: '30' }, { kn: '29', en: '29' }, { kn: '33', en: '33' }], a: 0,
          why: { kn: 'ವಿಜಯನಗರ ಸೇರಿ ಒಟ್ಟು 31 ಜಿಲ್ಲೆಗಳು.', en: 'With Vijayanagara there are 31 districts.' } },
        { q: { kn: 'ರಾಮನಗರ ಜಿಲ್ಲೆಯ ಹೊಸ ಹೆಸರೇನು?', en: 'What is the new name of Ramanagara district?' },
          opts: [{ kn: 'ಬೆಂಗಳೂರು ದಕ್ಷಿಣ', en: 'Bengaluru South' }, { kn: 'ಬೆಂಗಳೂರು ಉತ್ತರ', en: 'Bengaluru North' }, { kn: 'ಬೆಂಗಳೂರು ನಗರ', en: 'Bengaluru Urban' }, { kn: 'ಕನಕಪುರ', en: 'Kanakapura' }], a: 0,
          why: { kn: '2025ರ ಮೇ ತಿಂಗಳಲ್ಲಿ ರಾಮನಗರ ಜಿಲ್ಲೆ "ಬೆಂಗಳೂರು ದಕ್ಷಿಣ" ಆಯಿತು.', en: 'In May 2025 Ramanagara district became "Bengaluru South".' } },
        { q: { kn: 'ಈ ಜಿಲ್ಲೆಗಳಲ್ಲಿ ಯಾವುದು ಕರಾವಳಿ ಜಿಲ್ಲೆ?', en: 'Which of these is a coastal district?' },
          opts: [{ kn: 'ಉಡುಪಿ', en: 'Udupi' }, { kn: 'ಹಾಸನ', en: 'Hassan' }, { kn: 'ಮಂಡ್ಯ', en: 'Mandya' }, { kn: 'ಧಾರವಾಡ', en: 'Dharwad' }], a: 0,
          why: { kn: 'ಉಡುಪಿ, ದಕ್ಷಿಣ ಕನ್ನಡ ಮತ್ತು ಉತ್ತರ ಕನ್ನಡ ಕರಾವಳಿ ಜಿಲ್ಲೆಗಳು.', en: 'Udupi, Dakshina Kannada and Uttara Kannada are the coastal districts.' } },
        { q: { kn: 'ಹಂಪಿ ಯಾವ ಜಿಲ್ಲೆಯಲ್ಲಿದೆ?', en: 'In which district is Hampi?' },
          opts: [{ kn: 'ವಿಜಯನಗರ', en: 'Vijayanagara' }, { kn: 'ಬಾಗಲಕೋಟೆ', en: 'Bagalkote' }, { kn: 'ಹಾಸನ', en: 'Hassan' }, { kn: 'ಬೀದರ್', en: 'Bidar' }], a: 0,
          why: { kn: 'ಹಂಪಿ ವಿಜಯನಗರ ಜಿಲ್ಲೆಯಲ್ಲಿದೆ (ಮೊದಲು ಬಳ್ಳಾರಿ ಜಿಲ್ಲೆಯ ಭಾಗ).', en: 'Hampi is in Vijayanagara district (earlier part of Ballari).' } }
      ];
      return KL.shuffle(Q.concat(KL.pick(fixed, 3))).slice(0, n);
    });
  }

  KL.modules.push({
    id: 'karnataka', icon: '📍', cat: 'geo',
    title: { kn: 'ಕರ್ನಾಟಕದ ಜಿಲ್ಲೆಗಳು', en: 'Districts of Karnataka' },
    blurb: { kn: '31 ಜಿಲ್ಲೆಗಳು, 4 ವಿಭಾಗಗಳು, ಹೊಸ ಹೆಸರುಗಳು', en: '31 districts, 4 divisions, new names' },
    tabs: [{ id: 'learn', render: learn }, { id: 'see', render: explore }, { id: 'play', render: play }, { id: 'test', render: test }]
  });
})();
