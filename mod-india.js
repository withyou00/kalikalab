/* Module 1: India - states and union territories */
(function () {
  const KL = window.KL, h = KL.h, G = () => GEO.india;
  const regs = () => G().regions;
  const nm = r => KL.tx(r);
  const rname = r => r[KL.lang];
  const capName = r => r[KL.lang === 'kn' ? 'capKn' : 'capEn'];
  const colorOf = r => r.type === 'ut' ? '#f4a259' : '#5fb3a1';

  function learn(box) {
    KL.learnCards(box, [
      {h:{kn:'28 ರಾಜ್ಯಗಳು ಮತ್ತು 8 ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳು', en:'28 states and 8 union territories'},
       p:{kn:'ಭಾರತ ಒಕ್ಕೂಟದಲ್ಲಿ 28 ರಾಜ್ಯಗಳು ಮತ್ತು 8 ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳಿವೆ. ನಕ್ಷೆಯಲ್ಲಿ ರಾಜ್ಯಗಳು ಹಸಿರು-ನೀಲಿ ಬಣ್ಣದಲ್ಲಿ, ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳು ಕಿತ್ತಳೆ ಬಣ್ಣದಲ್ಲಿವೆ.', en:'The Indian Union has 28 states and 8 union territories. On the map, states are green-blue and union territories are orange.'}},
      {h:{kn:'ರಾಜ್ಯ ಮತ್ತು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶದ ವ್ಯತ್ಯಾಸ', en:'State vs union territory'},
       p:{kn:'ರಾಜ್ಯಕ್ಕೆ ತನ್ನದೇ ಆದ ಚುನಾಯಿತ ಸರ್ಕಾರ ಇರುತ್ತದೆ. ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳನ್ನು ಮುಖ್ಯವಾಗಿ ಕೇಂದ್ರ ಸರ್ಕಾರ ಆಡಳಿತ ಮಾಡುತ್ತದೆ. (ದೆಹಲಿ, ಪುದುಚೇರಿ ಮತ್ತು ಜಮ್ಮು ಮತ್ತು ಕಾಶ್ಮೀರಕ್ಕೆ ತಮ್ಮದೇ ವಿಧಾನಸಭೆ ಇದೆ.)', en:'A state has its own elected government. Union territories are mainly administered by the central government. (Delhi, Puducherry and Jammu & Kashmir have their own legislative assemblies.)'}},
      {h:{kn:'ಅತಿ ದೊಡ್ಡದು, ಅತಿ ಚಿಕ್ಕದು', en:'Biggest and smallest'},
       p:{kn:'ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ಅತಿ ದೊಡ್ಡ ರಾಜ್ಯ ರಾಜಸ್ಥಾನ, ಅತಿ ಚಿಕ್ಕ ರಾಜ್ಯ ಗೋವಾ. ಜನಸಂಖ್ಯೆಯಲ್ಲಿ ಅತಿ ದೊಡ್ಡ ರಾಜ್ಯ ಉತ್ತರ ಪ್ರದೇಶ.', en:'Rajasthan is the largest state by area and Goa the smallest. Uttar Pradesh has the largest population.'}},
      {h:{kn:'ಕರ್ನಾಟಕದ ನೆರೆಯ ರಾಜ್ಯಗಳು', en:'Neighbours of Karnataka'},
       p:{kn:'ಕರ್ನಾಟಕ 6 ರಾಜ್ಯಗಳೊಂದಿಗೆ ಗಡಿ ಹಂಚಿಕೊಂಡಿದೆ: ಮಹಾರಾಷ್ಟ್ರ, ಗೋವಾ, ಕೇರಳ, ತಮಿಳುನಾಡು, ಆಂಧ್ರ ಪ್ರದೇಶ ಮತ್ತು ತೆಲಂಗಾಣ. ಪಶ್ಚಿಮಕ್ಕೆ ಅರಬ್ಬೀ ಸಮುದ್ರವಿದೆ.', en:'Karnataka shares borders with 6 states: Maharashtra, Goa, Kerala, Tamil Nadu, Andhra Pradesh and Telangana. The Arabian Sea lies to the west.'}},
      {h:{kn:'ಇತ್ತೀಚಿನ ಬದಲಾವಣೆಗಳು', en:'Recent changes'}, cls:'new',
       p:{kn:'2014: ತೆಲಂಗಾಣ ರಾಜ್ಯ ರಚನೆ. 2019: ಲಡಾಖ್ ಪ್ರತ್ಯೇಕ ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶವಾಯಿತು. 2020: ದಾದ್ರಾ ಮತ್ತು ನಗರ್ ಹವೇಲಿ ಹಾಗೂ ದಮನ್ ಮತ್ತು ದಿಯು ಒಂದೇ ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶವಾದವು. ಹಳೆಯ ಪುಸ್ತಕಗಳಲ್ಲಿ ಈ ಬದಲಾವಣೆ ಇಲ್ಲದಿರಬಹುದು.', en:'2014: Telangana became a state. 2019: Ladakh became a separate union territory. 2020: Dadra & Nagar Haveli and Daman & Diu merged into one union territory. Older books may not show these changes.'}}
    ]);
  }

  function explore(box) {
    let labelMode = 'names';
    const info = h('div', { class: 'info' }, KL.ui('tapinfo'));
    const bar = h('div', { class: 'chips' });
    const mapBox = h('div');
    let zoomLv = 1;
    const mv = KL.MapView(mapBox, G(), { hitMin: 400, dotMax: 60, onTap: show, onView: z => { const was = zoomLv > 1.5; zoomLv = z; if ((z > 1.5) !== was) labels(); } });
    mv.fillAll(colorOf);
    function labels() {
      if (labelMode === 'none') return mv.labels(null);
      const zoomed = zoomLv > 1.5, min = zoomed ? 250 : 2600, size = zoomed ? 8 : 13;
      mv.labels(r => r.area > min ? (labelMode === 'names' ? rname(r).replace(/ ಮತ್ತು.*| and .*/, '') : (r.capEn === r.en ? '' : capName(r).replace(/ \(.*/, ''))) : '', size);
    }
    [['names', 'names'], ['capitals', 'capitals'], ['none', 'nolabel']].forEach(([id, k]) =>
      bar.append(h('button', { class: 'chip' + (id === labelMode ? ' on' : ''), type: 'button', onclick: e => {
        labelMode = id; bar.querySelectorAll('.chip').forEach(c => c.classList.remove('on')); e.currentTarget.classList.add('on'); labels();
      } }, KL.ui(k))));
    function show(r) {
      mv.clearCls('sel'); mv.cls(r.id, 'sel');
      info.innerHTML = '<b>' + KL.esc(rname(r)) + '</b> — ' + (r.type === 'ut' ? (KL.lang === 'kn' ? 'ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ' : 'Union territory') : (KL.lang === 'kn' ? 'ರಾಜ್ಯ' : 'State')) +
        '<br>' + (KL.lang === 'kn' ? 'ರಾಜಧಾನಿ: ' : 'Capital: ') + KL.esc(capName(r));
    }
    labels();
    box.append(h('div', { class: 'panel' }, bar, mapBox,
      h('div', { class: 'legend' }, h('span', null, h('i', { style: 'background:#5fb3a1' }), KL.lang === 'kn' ? 'ರಾಜ್ಯ' : 'State'),
        h('span', null, h('i', { style: 'background:#f4a259' }), KL.lang === 'kn' ? 'ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ' : 'Union territory')),
      info));
  }

  function play(box) {
    const modes = [
      { id: 'find', t: { kn: '🔎 ಹುಡುಕಿ', en: '🔎 Find' } },
      { id: 'name', t: { kn: '🏷 ಹೆಸರಿಸಿ', en: '🏷 Name it' } },
      { id: 'cap', t: { kn: '🏛 ರಾಜಧಾನಿ ಜೋಡಿಸಿ', en: '🏛 Match capitals' } },
      { id: 'type', t: { kn: '🗂 ರಾಜ್ಯ / ಕೇಂದ್ರಾಡಳಿತ', en: '🗂 State / UT' } }
    ];
    KL.modeChips(box, modes, (id, body) => {
      const base = r => '#bfe3d8';
      const common = { name: rname, hitMin: 400, dotMax: 60, base };
      if (id === 'find') KL.findGame(body, G(), Object.assign({ map: { hitMin: 400, dotMax: 60 } }, common));
      if (id === 'name') KL.nameGame(body, G(), Object.assign({ map: { hitMin: 400, dotMax: 60 }, extra: r => (KL.lang === 'kn' ? 'ರಾಜಧಾನಿ: ' : 'Capital: ') + capName(r) }, common));
      if (id === 'cap') KL.pairGame(body, () => {
        const pool = regs().filter(r => r.id !== 'JK' && r.id !== 'HR' && r.id !== 'PB' && r.id !== 'AN');
        return KL.pick(pool, 6).map(r => ({ l: { kn: r.kn, en: r.en }, r: { kn: r.capKn, en: r.capEn } }));
      });
      if (id === 'type') KL.bucketGame(body, () => KL.pick(regs(), 10).map(r => ({
        t: { kn: r.kn, en: r.en }, b: r.type,
        why: { kn: r.kn + (r.type === 'ut' ? ' ಒಂದು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ.' : ' ಒಂದು ರಾಜ್ಯ.'), en: r.en + (r.type === 'ut' ? ' is a union territory.' : ' is a state.') }
      })), [{ id: 'state', t: { kn: 'ರಾಜ್ಯ', en: 'State' } }, { id: 'ut', t: { kn: 'ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ', en: 'Union territory' } }]);
    });
  }

  function test(box) {
    KL.quiz(box, n => {
      const pool = regs().filter(r => !['JK', 'HR', 'PB'].includes(r.id));
      const Q = [];
      KL.pick(pool, 3).forEach(r => Q.push(KL.mcq(
        { kn: r.kn + ' ರಾಜ್ಯ/ಪ್ರದೇಶದ ರಾಜಧಾನಿ ಯಾವುದು?', en: 'What is the capital of ' + r.en + '?' },
        { kn: r.capKn, en: r.capEn }, pool.map(x => ({ kn: x.capKn, en: x.capEn })),
        { kn: r.kn + ' ರಾಜಧಾನಿ: ' + r.capKn, en: 'Capital of ' + r.en + ': ' + r.capEn })));
      KL.pick(pool.filter(r => r.capEn !== 'Chandigarh'), 1).forEach(r => Q.push(KL.mcq(
        { kn: r.capKn + ' ಯಾವ ರಾಜ್ಯ/ಪ್ರದೇಶದ ರಾಜಧಾನಿ?', en: r.capEn + ' is the capital of which state/UT?' },
        { kn: r.kn, en: r.en }, pool.map(x => ({ kn: x.kn, en: x.en })), { kn: r.capKn + ' ' + r.kn + 'ದ ರಾಜಧಾನಿ.', en: r.capEn + ' is the capital of ' + r.en + '.' })));
      Q.push(KL.mcq({ kn: 'ಈ ಪಟ್ಟಿಯಲ್ಲಿ ಯಾವುದು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ?', en: 'Which of these is a union territory?' },
        (u => ({ kn: u.kn, en: u.en }))(KL.pick(regs().filter(r => r.type === 'ut' && r.id !== 'DD'), 1)[0]),
        regs().filter(r => r.type === 'state').map(x => ({ kn: x.kn, en: x.en })), { kn: 'ಇದು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ; ಉಳಿದವು ರಾಜ್ಯಗಳು.', en: 'This is a union territory; the others are states.' }));
      Q.push({ q: { kn: 'ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ಭಾರತದ ಅತಿ ದೊಡ್ಡ ರಾಜ್ಯ ಯಾವುದು?', en: 'Which is the largest Indian state by area?' },
        opts: [{ kn: 'ರಾಜಸ್ಥಾನ', en: 'Rajasthan' }, { kn: 'ಮಹಾರಾಷ್ಟ್ರ', en: 'Maharashtra' }, { kn: 'ಮಧ್ಯ ಪ್ರದೇಶ', en: 'Madhya Pradesh' }, { kn: 'ಉತ್ತರ ಪ್ರದೇಶ', en: 'Uttar Pradesh' }], a: 0,
        why: { kn: 'ರಾಜಸ್ಥಾನ ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ಅತಿ ದೊಡ್ಡ ರಾಜ್ಯ.', en: 'Rajasthan is the largest state by area.' } });
      return KL.shuffle(Q).slice(0, n);
    });
  }

  KL.modules.push({
    id: 'india', icon: '🗺️', cat: 'geo',
    title: { kn: 'ಭಾರತದ ರಾಜ್ಯಗಳು ಮತ್ತು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳು', en: 'States and Union Territories of India' },
    blurb: { kn: 'ನಕ್ಷೆಯಲ್ಲಿ ಹುಡುಕಿ, ರಾಜಧಾನಿ ಜೋಡಿಸಿ', en: 'Find them on the map, match the capitals' },
    tabs: [{ id: 'learn', render: learn }, { id: 'see', render: explore }, { id: 'play', render: play }, { id: 'test', render: test }]
  });
})();
