/* Module 7: Pottery and weaving */
(function () {
  const KL = window.KL, h = KL.h;
  const POT = [
    { t: { kn: 'ಜೇಡಿ ಮಣ್ಣು ತರುವುದು', en: 'Collect clay' }, p: { kn: 'ಕೆರೆ ಅಥವಾ ನದಿ ದಡದಿಂದ ಜೇಡಿ (ಅಂಟು) ಮಣ್ಣು ತರುತ್ತಾರೆ. ಕಲ್ಲು, ಕಸ ತೆಗೆಯುತ್ತಾರೆ.', en: 'Sticky clay is brought from a pond or river bank. Stones and dirt are removed.' } },
    { t: { kn: 'ಮಣ್ಣು ನಾದುವುದು', en: 'Knead the clay' }, p: { kn: 'ನೀರು ಹಾಕಿ ಚೆನ್ನಾಗಿ ಕಲಸಿ ತುಳಿದು ನಾದುತ್ತಾರೆ. ಗಾಳಿ ಗುಳ್ಳೆಗಳು ಹೋಗಲು ಇದು ಬೇಕು.', en: 'Water is added and the clay is mixed and kneaded well to remove air bubbles.' } },
    { t: { kn: 'ಚಕ್ರದ ಮೇಲೆ ರೂಪ ಕೊಡುವುದು', en: 'Shape it on the wheel' }, p: { kn: 'ತಿರುಗುವ ಕುಂಬಾರ ಚಕ್ರದ ಮೇಲೆ ಮಣ್ಣಿನ ಮುದ್ದೆ ಇಟ್ಟು ಕೈಗಳಿಂದ ಮಡಕೆಯ ಆಕಾರ ಕೊಡುತ್ತಾರೆ.', en: 'A lump of clay is placed on the spinning potter\'s wheel and shaped by hand.' } },
    { t: { kn: 'ನೆರಳಲ್ಲಿ ಒಣಗಿಸುವುದು', en: 'Dry it' }, p: { kn: 'ಮಡಕೆಯನ್ನು ನೆರಳಲ್ಲಿ ನಿಧಾನವಾಗಿ ಒಣಗಿಸುತ್ತಾರೆ. ಬೇಗ ಒಣಗಿದರೆ ಬಿರುಕು ಬಿಡುತ್ತದೆ.', en: 'The pot is dried slowly in the shade. If it dries too fast it cracks.' } },
    { t: { kn: 'ಆವಿಗೆಯಲ್ಲಿ ಸುಡುವುದು', en: 'Fire it in a kiln' }, p: { kn: 'ಆವಿಗೆ (ಕುಲುಮೆ) ಯಲ್ಲಿ ಹೆಚ್ಚು ಶಾಖದಲ್ಲಿ ಸುಟ್ಟಾಗ ಮಣ್ಣು ಗಟ್ಟಿಯಾಗಿ ನೀರು ಹಿಡಿಯುವ ಮಡಕೆಯಾಗುತ್ತದೆ.', en: 'Fired at high heat in a kiln, the clay hardens into a pot that can hold water.' } }
  ];
  const WEAVE = [
    { t: { kn: 'ಹತ್ತಿ ಬೆಳೆಯುವುದು', en: 'Grow cotton' }, p: { kn: 'ಹತ್ತಿ ಗಿಡದ ಕಾಯಿಯಿಂದ ಹತ್ತಿ (ಹತ್ತಿಯ ನಾರು) ಸಿಗುತ್ತದೆ.', en: 'Cotton fibre comes from the cotton plant\'s boll.' } },
    { t: { kn: 'ನೂಲು ತಯಾರಿ', en: 'Spin yarn' }, p: { kn: 'ಹತ್ತಿಯನ್ನು ಕಾಳು ತೆಗೆದು ಹಿಂಜಿ, ರಾಟೆ ಅಥವಾ ಯಂತ್ರದಲ್ಲಿ ತಿರುಗಿಸಿ ನೂಲು ಮಾಡುತ್ತಾರೆ.', en: 'Seeds are removed, the cotton is carded and spun into yarn on a spinning wheel or machine.' } },
    { t: { kn: 'ಬಣ್ಣ ಹಾಕುವುದು', en: 'Dye the yarn' }, p: { kn: 'ನೂಲಿಗೆ ಬೇಕಾದ ಬಣ್ಣ ಹಾಕಿ ಒಣಗಿಸುತ್ತಾರೆ.', en: 'The yarn is dyed in the needed colours and dried.' } },
    { t: { kn: 'ಮಗ್ಗದಲ್ಲಿ ಹಾಸು ಹಾಕುವುದು', en: 'Set the warp on the loom' }, p: { kn: 'ಉದ್ದವಾಗಿ ಜೋಡಿಸಿದ ನೂಲುಗಳಿಗೆ ಹಾಸು ಎನ್ನುತ್ತಾರೆ. ಇವನ್ನು ಮಗ್ಗದಲ್ಲಿ ಬಿಗಿಯಾಗಿ ಕಟ್ಟುತ್ತಾರೆ.', en: 'The long threads are called the warp (haasu). They are stretched tight on the loom.' } },
    { t: { kn: 'ಹೊಕ್ಕು ನೇಯುವುದು', en: 'Weave the weft' }, p: { kn: 'ಅಡ್ಡ ನೂಲಿಗೆ ಹೊಕ್ಕು ಎನ್ನುತ್ತಾರೆ. ಅದನ್ನು ಹಾಸಿನ ನೂಲುಗಳ ಮೇಲೆ-ಕೆಳಗೆ ಹಾದು ಹೋಗುವಂತೆ ನೇಯುತ್ತಾರೆ; ಇದರಿಂದ ಬಟ್ಟೆ ಆಗುತ್ತದೆ.', en: 'The cross thread is the weft (hokku). It goes over and under the warp threads and makes the cloth.' } }
  ];

  function learn(box) {
    KL.learnCards(box, [
      { h: { kn: 'ಕರಕುಶಲ ಮತ್ತು ಕಸುಬು', en: 'Crafts and livelihood' }, p: { kn: 'ಕುಂಬಾರಿಕೆ ಮತ್ತು ನೇಕಾರಿಕೆ ಹಳ್ಳಿಗಳ ಪ್ರಮುಖ ಕಸುಬುಗಳು. ಮಣ್ಣು ಮತ್ತು ನೂಲು ಬೇರೆ ಬೇರೆ ವಸ್ತುಗಳಾದರೂ ಎರಡರಲ್ಲೂ ಕೈಯ ಕೌಶಲ ಮುಖ್ಯ.', en: 'Pottery and weaving are important village occupations. Clay and yarn are different materials, but hand skill matters in both.' } },
      { h: { kn: 'ಮಡಕೆ ಯಾವುದಕ್ಕೆ?', en: 'What are pots used for?' }, p: { kn: 'ನೀರು ಸಂಗ್ರಹ, ಅಡುಗೆ, ಧಾನ್ಯ ಸಂಗ್ರಹ, ಹಣತೆ (ದೀಪ), ಹಬ್ಬದ ಕಲಶ ಇತ್ಯಾದಿ.', en: 'Storing water, cooking, storing grain, lamps and festival pots.' } },
      { h: { kn: 'ಕರ್ನಾಟಕದ ನೇಯ್ಗೆ ಉದಾಹರಣೆಗಳು', en: 'Weaving in Karnataka' }, cls: 'hl', p: { kn: 'ಬಾಗಲಕೋಟೆ ಜಿಲ್ಲೆಯ ಇಳಕಲ್ ಸೀರೆ, ಗುಳೇದಗುಡ್ಡ ಖಣ; ಚಿತ್ರದುರ್ಗ ಜಿಲ್ಲೆಯ ಮೊಳಕಾಲ್ಮೂರು ರೇಷ್ಮೆ ಸೀರೆ ಪ್ರಸಿದ್ಧ.', en: 'Ilkal sarees and Guledgudda khana (Bagalkote district) and Molakalmuru silk sarees (Chitradurga district) are well known.' } },
      { h: { kn: 'ಹಾಸು ಮತ್ತು ಹೊಕ್ಕು', en: 'Warp and weft' }, p: { kn: 'ಹಾಸು = ಉದ್ದ ನೂಲು (ಮಗ್ಗದಲ್ಲಿ ಕಟ್ಟಿರುತ್ತದೆ). ಹೊಕ್ಕು = ಅಡ್ಡ ನೂಲು (ಹಾಸಿನ ನಡುವೆ ತೂರುತ್ತದೆ).', en: 'Warp (haasu) = the long threads fixed on the loom. Weft (hokku) = the cross thread that passes through them.' } }
    ]);
  }

  function steps(box, list, title) {
    let k = 0;
    const bar = h('div', { class: 'stepbar' }), card = h('div', { class: 'stepcard' });
    function draw() { card.innerHTML = '<b>' + KL.ui('step') + ' ' + (k + 1) + ': ' + KL.esc(KL.tx(list[k].t)) + '</b><br>' + KL.esc(KL.tx(list[k].p)); [...bar.children].forEach((b, i) => { b.className = i === k ? 'on' : i < k ? 'past' : ''; }); }
    list.forEach((s, i) => bar.append(h('button', { type: 'button', onclick: () => { k = i; draw(); } }, String(i + 1))));
    draw();
    box.append(h('h3', null, title), bar, card);
  }

  function pottery(box) {
    const v = { ht: 6, wd: 6, nk: 4 };
    const stage = h('div', { class: 'stage' }), ctl = h('div', { class: 'ctl' });
    [['ht', { kn: 'ಎತ್ತರ', en: 'Height' }], ['wd', { kn: 'ಹೊಟ್ಟೆಯ ಅಗಲ', en: 'Belly width' }], ['nk', { kn: 'ಕುತ್ತಿಗೆಯ ಅಗಲ', en: 'Neck width' }]].forEach(([k, t]) => {
      const out = h('span', null, String(v[k]));
      ctl.append(h('label', null, KL.tx(t), h('input', { type: 'range', min: 1, max: 10, value: v[k], oninput: e => { v[k] = +e.target.value; out.textContent = v[k]; draw(); } }), out));
    });
    function draw() {
      const H = 40 + v.ht * 13, bw = 18 + v.wd * 7, nw = 8 + v.nk * 4.5, base = 195, cx = 200, top = base - H;
      const tw = Math.min(nw, bw);
      const d = 'M' + (cx - 26) + ' ' + base + ' C' + (cx - bw - 10) + ' ' + (base - H * .25) + ' ' + (cx - bw - 8) + ' ' + (base - H * .65) + ' ' + (cx - tw) + ' ' + top + ' L' + (cx + tw) + ' ' + top + ' C' + (cx + bw + 8) + ' ' + (base - H * .65) + ' ' + (cx + bw + 10) + ' ' + (base - H * .25) + ' ' + (cx + 26) + ' ' + base + 'Z';
      const sp = 1.2 + 0.4 * 3;
      stage.innerHTML = '<svg viewBox="0 0 400 230"><rect width="400" height="230" fill="#fef3c7"/><ellipse cx="200" cy="196" rx="120" ry="14" fill="#a16207"/><rect x="190" y="196" width="20" height="30" fill="#7c2d12"/>' +
        '<path d="' + d + '" fill="#c2410c" stroke="#7c2d12" stroke-width="3"/><ellipse cx="200" cy="' + top + '" rx="' + tw + '" ry="5" fill="#7c2d12"/><path d="M' + (cx - bw * .6) + ' ' + (base - H * .45) + ' q' + (bw * .6) + ' 10 ' + (bw * 1.2) + ' 0" stroke="#fed7aa" stroke-width="2" fill="none" opacity=".7"/>' +
        '<g style="transform-origin:200px 196px;animation:spin 3s linear infinite"><ellipse cx="200" cy="196" rx="116" ry="3" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="14 18"/></g></svg>';
      const hint = v.nk > v.wd ? { kn: 'ಕುತ್ತಿಗೆ ಹೊಟ್ಟೆಗಿಂತ ಅಗಲ ಆದರೆ ಬಟ್ಟಲಿನಂತೆ ಕಾಣುತ್ತದೆ.', en: 'A neck wider than the belly makes it look like a bowl.' }
        : v.ht >= 8 && v.wd <= 3 ? { kn: 'ಎತ್ತರ ಮತ್ತು ಸಣ್ಣ ಅಗಲ: ಹೂದಾನಿಯಂತೆ.', en: 'Tall and narrow: like a vase.' }
        : v.wd >= 8 && v.nk <= 4 ? { kn: 'ದೊಡ್ಡ ಹೊಟ್ಟೆ, ಸಣ್ಣ ಕುತ್ತಿಗೆ: ನೀರಿನ ಮಡಕೆ (ಕೊಡ) ಯಂತೆ.', en: 'Big belly, narrow neck: like a water pot.' }
        : { kn: 'ಸ್ಲೈಡರ್‌ಗಳನ್ನು ಬದಲಿಸಿ ಬೇರೆ ಬೇರೆ ಪಾತ್ರೆಗಳ ಆಕಾರ ಮಾಡಿ ನೋಡಿ.', en: 'Move the sliders to shape different kinds of pots.' };
      note.textContent = KL.tx(hint);
    }
    const note = h('div', { class: 'info' });
    draw();
    box.append(h('div', { class: 'panel' }, h('h3', null, KL.lang === 'kn' ? 'ಕುಂಬಾರ ಚಕ್ರ: ಮಡಕೆಗೆ ರೂಪ ಕೊಡಿ' : 'Potter\'s wheel: shape a pot'), stage, ctl, note));
    const p2 = h('div', { class: 'panel' }); box.append(p2);
    steps(p2, POT, KL.lang === 'kn' ? 'ಮಡಕೆ ಹೇಗೆ ತಯಾರಾಗುತ್ತದೆ?' : 'How is a pot made?');
  }

  function weaving(box) {
    const N = 10, R = 10, size = 26, ox = 30, oy = 20;
    const cols = ['#dc2626', '#2563eb', '#16a34a', '#f59e0b', '#7c3aed'];
    let rows = 0, wcol = cols[0];
    const warp = '#374151';
    const stage = h('div', { class: 'stage' }), msg = h('div', { class: 'info' });
    function draw() {
      let s = '<svg viewBox="0 0 ' + (ox * 2 + N * size) + ' ' + (oy * 2 + R * size + 14) + '"><rect width="100%" height="100%" fill="#fdf2f8"/>';
      s += '<rect x="' + (ox - 10) + '" y="' + (oy - 14) + '" width="' + (N * size + 20) + '" height="8" fill="#92400e"/>';
      for (let c = 0; c < N; c++) s += '<rect x="' + (ox + c * size + size / 2 - 2) + '" y="' + (oy - 6) + '" width="4" height="' + (R * size + 10) + '" fill="' + warp + '"/>';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < N; c++) {
          const x = ox + c * size, y = oy + r * size, over = (r + c) % 2 === 0, wc = weft[r];
          s += '<rect x="' + x + '" y="' + (y + 4) + '" width="' + size + '" height="' + (size - 8) + '" fill="' + wc + '"/>';
          if (!over) s += '<rect x="' + (x + size / 2 - 4) + '" y="' + (y + 2) + '" width="8" height="' + (size - 4) + '" fill="' + warp + '"/>';
        }
      }
      s += '</svg>';
      stage.innerHTML = s;
      msg.textContent = KL.tx(rows === 0 ? { kn: 'ಕಪ್ಪು ನೂಲುಗಳು = ಹಾಸು (ಮಗ್ಗದಲ್ಲಿ ಕಟ್ಟಿದೆ). "ಹೊಕ್ಕು ಹಾಕಿ" ಒತ್ತಿ.', en: 'Black threads = warp (fixed on the loom). Press "Pass the weft".' }
        : rows >= R ? { kn: 'ಬಟ್ಟೆ ತಯಾರಾಯಿತು! ಹೊಕ್ಕು ಒಂದು ಸಾಲು ಹಾಸಿನ ಮೇಲೆ, ಮುಂದಿನ ಸಾಲು ಹಾಸಿನ ಕೆಳಗೆ ಹೋಗುವುದನ್ನು ಗಮನಿಸಿ.', en: 'The cloth is ready! Notice the weft goes over the warp on one row and under it on the next.' }
        : { kn: 'ಸಾಲು ' + rows + ': ಹೊಕ್ಕು ಒಂದು ಹಾಸಿನ ಮೇಲೆ, ಇನ್ನೊಂದರ ಕೆಳಗೆ ಹಾದುಹೋಗುತ್ತದೆ. ಮುಂದಿನ ಸಾಲಿನಲ್ಲಿ ಇದು ಉಲ್ಟಾ.', en: 'Row ' + rows + ': the weft goes over one warp thread and under the next. In the next row it is reversed.' });
    }
    const weft = [];
    const sw = h('div', { class: 'row' });
    cols.forEach(c => sw.append(h('button', { type: 'button', 'aria-label': 'colour', style: 'width:44px;height:44px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #9ca3af;background:' + c, onclick: () => { wcol = c; } })));
    draw();
    box.append(h('div', { class: 'panel' }, h('h3', null, KL.lang === 'kn' ? 'ಮಗ್ಗ: ಬಟ್ಟೆ ನೇಯ್ದು ನೋಡಿ' : 'The loom: weave a cloth'), stage,
      h('p', { class: 'note' }, KL.lang === 'kn' ? 'ಬಣ್ಣ ಆಯ್ಕೆ ಮಾಡಿ, ನಂತರ ಹೊಕ್ಕು ಹಾಕಿ.' : 'Pick a colour, then pass the weft.'), sw,
      h('div', { class: 'row', style: 'margin-top:10px' },
        h('button', { class: 'btn', type: 'button', onclick: () => { if (rows < R) { weft[rows] = wcol; rows++; draw(); } } }, KL.lang === 'kn' ? '🧵 ಹೊಕ್ಕು ಹಾಕಿ' : '🧵 Pass the weft'),
        h('button', { class: 'btn sec', type: 'button', onclick: () => { rows = 0; weft.length = 0; draw(); } }, KL.lang === 'kn' ? 'ಮತ್ತೆ ಪ್ರಾರಂಭ' : 'Start over')), msg));
    const p2 = h('div', { class: 'panel' }); box.append(p2);
    steps(p2, WEAVE, KL.lang === 'kn' ? 'ಬಟ್ಟೆ ಹೇಗೆ ತಯಾರಾಗುತ್ತದೆ?' : 'How is cloth made?');
  }

  function play(box) {
    const modes = [{ id: 'po', t: { kn: '🏺 ಮಡಕೆ ಕ್ರಮ', en: '🏺 Pot steps' } }, { id: 'we', t: { kn: '🧵 ಬಟ್ಟೆ ಕ್ರಮ', en: '🧵 Cloth steps' } }, { id: 'sort', t: { kn: '🗂 ಯಾವ ಕಸುಬು?', en: '🗂 Which craft?' } }, { id: 'place', t: { kn: '📍 ಯಾವ ಜಿಲ್ಲೆ?', en: '📍 Which district?' } }];
    KL.modeChips(box, modes, (id, body) => {
      if (id === 'po') KL.orderGame(body, () => POT.map((s, k) => ({ t: s.t, key: k, note: s.p })), { hint: { kn: 'ಮಡಕೆ ತಯಾರಿಯ ಕ್ರಮದಲ್ಲಿ ಒತ್ತಿ', en: 'Tap in the order of making a pot' } });
      if (id === 'we') KL.orderGame(body, () => WEAVE.map((s, k) => ({ t: s.t, key: k, note: s.p })), { hint: { kn: 'ಬಟ್ಟೆ ತಯಾರಿಯ ಕ್ರಮದಲ್ಲಿ ಒತ್ತಿ', en: 'Tap in the order of making cloth' } });
      if (id === 'sort') KL.bucketGame(body, () => KL.shuffle([
        ['ಜೇಡಿ ಮಣ್ಣು', 'Clay', 'p'], ['ಕುಂಬಾರ ಚಕ್ರ', 'Potter\'s wheel', 'p'], ['ಆವಿಗೆ', 'Kiln', 'p'], ['ಹಣತೆ', 'Clay lamp', 'p'],
        ['ಮಗ್ಗ', 'Loom', 'w'], ['ನೂಲು', 'Yarn', 'w'], ['ಹಾಸು', 'Warp', 'w'], ['ಹೊಕ್ಕು', 'Weft', 'w']].map(([k, e, b]) => ({ t: { kn: k, en: e }, b, why: { kn: k + (b === 'p' ? ' ಕುಂಬಾರಿಕೆಗೆ ಸಂಬಂಧಿಸಿದ್ದು.' : ' ನೇಕಾರಿಕೆಗೆ ಸಂಬಂಧಿಸಿದ್ದು.'), en: e + (b === 'p' ? ' belongs to pottery.' : ' belongs to weaving.') } }))),
        [{ id: 'p', t: { kn: 'ಕುಂಬಾರಿಕೆ', en: 'Pottery' } }, { id: 'w', t: { kn: 'ನೇಕಾರಿಕೆ', en: 'Weaving' } }]);
      if (id === 'place') KL.bucketGame(body, () => KL.shuffle([
        ['ಇಳಕಲ್ ಸೀರೆ', 'Ilkal saree', 'bg'], ['ಗುಳೇದಗುಡ್ಡ ಖಣ', 'Guledgudda khana', 'bg'], ['ಮೊಳಕಾಲ್ಮೂರು ರೇಷ್ಮೆ ಸೀರೆ', 'Molakalmuru silk saree', 'ch']].map(([k, e, b]) => ({ t: { kn: k, en: e }, b,
        why: { kn: k + (b === 'bg' ? ' ಬಾಗಲಕೋಟೆ ಜಿಲ್ಲೆಯದು.' : ' ಚಿತ್ರದುರ್ಗ ಜಿಲ್ಲೆಯದು.'), en: e + (b === 'bg' ? ' is from Bagalkote district.' : ' is from Chitradurga district.') } }))),
        [{ id: 'bg', t: { kn: 'ಬಾಗಲಕೋಟೆ', en: 'Bagalkote' } }, { id: 'ch', t: { kn: 'ಚಿತ್ರದುರ್ಗ', en: 'Chitradurga' } }]);
    });
  }

  function test(box) {
    KL.quiz(box, n => KL.shuffle([
      { q: { kn: 'ಮಡಕೆ ಮಾಡಲು ಬಳಸುವ ಮುಖ್ಯ ವಸ್ತು ಯಾವುದು?', en: 'What is the main material for making pots?' }, opts: [{ kn: 'ಜೇಡಿ ಮಣ್ಣು', en: 'Clay' }, { kn: 'ಮರಳು ಮಾತ್ರ', en: 'Only sand' }, { kn: 'ಹತ್ತಿ', en: 'Cotton' }, { kn: 'ಕಲ್ಲಿದ್ದಲು', en: 'Coal' }], a: 0, why: { kn: 'ಅಂಟುವ ಜೇಡಿ ಮಣ್ಣಿನಿಂದ ಮಡಕೆ ಮಾಡುತ್ತಾರೆ.', en: 'Sticky clay is used for pots.' } },
      { q: { kn: 'ಮಡಕೆಯನ್ನು ಗಟ್ಟಿ ಮಾಡಲು ಏನು ಮಾಡುತ್ತಾರೆ?', en: 'How is a pot made hard?' }, opts: [{ kn: 'ಆವಿಗೆಯಲ್ಲಿ ಸುಡುತ್ತಾರೆ', en: 'It is fired in a kiln' }, { kn: 'ನೀರಿನಲ್ಲಿ ಮುಳುಗಿಸುತ್ತಾರೆ', en: 'It is soaked in water' }, { kn: 'ಮತ್ತೆ ನಾದುತ್ತಾರೆ', en: 'It is kneaded again' }, { kn: 'ಬಣ್ಣ ಹಚ್ಚುತ್ತಾರೆ', en: 'It is painted' }], a: 0, why: { kn: 'ಹೆಚ್ಚು ಶಾಖದಲ್ಲಿ ಸುಟ್ಟಾಗ ಮಣ್ಣು ಗಟ್ಟಿಯಾಗುತ್ತದೆ.', en: 'Fired at high heat, clay hardens.' } },
      { q: { kn: 'ಮಗ್ಗದಲ್ಲಿ ಉದ್ದವಾಗಿ ಕಟ್ಟಿದ ನೂಲಿಗೆ ಏನೆನ್ನುತ್ತಾರೆ?', en: 'What are the long threads fixed on a loom called?' }, opts: [{ kn: 'ಹಾಸು', en: 'Warp (haasu)' }, { kn: 'ಹೊಕ್ಕು', en: 'Weft (hokku)' }, { kn: 'ಗುಂಡಿ', en: 'Button' }, { kn: 'ಅಂಚು', en: 'Border' }], a: 0, why: { kn: 'ಉದ್ದ ನೂಲು = ಹಾಸು.', en: 'Long threads = warp.' } },
      { q: { kn: 'ಹಾಸಿನ ನೂಲುಗಳ ನಡುವೆ ತೂರಿ ಹೋಗುವ ಅಡ್ಡ ನೂಲು ಯಾವುದು?', en: 'Which cross thread passes through the warp?' }, opts: [{ kn: 'ಹೊಕ್ಕು', en: 'Weft (hokku)' }, { kn: 'ಹಾಸು', en: 'Warp (haasu)' }, { kn: 'ಹಗ್ಗ', en: 'Rope' }, { kn: 'ರೇಷ್ಮೆ ಮಾತ್ರ', en: 'Only silk' }], a: 0, why: { kn: 'ಅಡ್ಡ ನೂಲು = ಹೊಕ್ಕು.', en: 'The cross thread is the weft.' } },
      { q: { kn: 'ಇಳಕಲ್ ಸೀರೆ ಯಾವ ಜಿಲ್ಲೆಯಲ್ಲಿ ಪ್ರಸಿದ್ಧ?', en: 'Ilkal sarees are famous in which district?' }, opts: [{ kn: 'ಬಾಗಲಕೋಟೆ', en: 'Bagalkote' }, { kn: 'ಹಾಸನ', en: 'Hassan' }, { kn: 'ಉಡುಪಿ', en: 'Udupi' }, { kn: 'ಕೊಡಗು', en: 'Kodagu' }], a: 0, why: { kn: 'ಇಳಕಲ್ ಬಾಗಲಕೋಟೆ ಜಿಲ್ಲೆಯಲ್ಲಿದೆ.', en: 'Ilkal is in Bagalkote district.' } },
      { q: { kn: 'ಬಟ್ಟೆ ತಯಾರಿಯ ಮೊದಲ ಹಂತ ಯಾವುದು?', en: 'What is the first stage of making cloth from cotton?' }, opts: [{ kn: 'ಹತ್ತಿ ಬೆಳೆಯುವುದು', en: 'Growing cotton' }, { kn: 'ಹೊಕ್ಕು ನೇಯುವುದು', en: 'Weaving the weft' }, { kn: 'ಬಣ್ಣ ಹಾಕುವುದು', en: 'Dyeing' }, { kn: 'ಹೊಲಿಯುವುದು', en: 'Stitching' }], a: 0, why: { kn: 'ಮೊದಲು ಹತ್ತಿ, ನಂತರ ನೂಲು, ಬಣ್ಣ, ಮಗ್ಗ, ಬಟ್ಟೆ.', en: 'Cotton first, then yarn, dye, loom, cloth.' } },
      { q: { kn: 'ಕುಂಬಾರ ಚಕ್ರ ಯಾವ ಕೆಲಸಕ್ಕೆ ಬಳಸುತ್ತಾರೆ?', en: 'What is the potter\'s wheel used for?' }, opts: [{ kn: 'ಮಣ್ಣಿಗೆ ದುಂಡು ರೂಪ ಕೊಡಲು', en: 'To give clay a round shape' }, { kn: 'ನೂಲು ತಿರುಗಿಸಲು', en: 'To spin yarn' }, { kn: 'ಬಟ್ಟೆ ಒಣಗಿಸಲು', en: 'To dry cloth' }, { kn: 'ಹತ್ತಿ ಬೆಳೆಯಲು', en: 'To grow cotton' }], a: 0, why: { kn: 'ತಿರುಗುವ ಚಕ್ರದ ಮೇಲೆ ಕೈಯಿಂದ ಮಡಕೆಯ ಆಕಾರ ಮಾಡುತ್ತಾರೆ.', en: 'The pot is shaped by hand on the spinning wheel.' } },
      { q: { kn: 'ನೂಲಿಗೆ ಬಣ್ಣ ಹಾಕುವುದು ಯಾವ ಹಂತದಲ್ಲಿ?', en: 'At which stage is yarn dyed?' }, opts: [{ kn: 'ನೂಲು ತಯಾರಾದ ನಂತರ, ನೇಯ್ಗೆಗೆ ಮೊದಲು', en: 'After spinning, before weaving' }, { kn: 'ಹತ್ತಿ ಬೆಳೆಯುವ ಮೊದಲು', en: 'Before the cotton grows' }, { kn: 'ಬಟ್ಟೆ ಹೊಲಿದ ನಂತರ ಮಾತ್ರ', en: 'Only after stitching' }, { kn: 'ಮಡಕೆ ಸುಡುವಾಗ', en: 'While firing a pot' }], a: 0, why: { kn: 'ಹತ್ತಿ → ನೂಲು → ಬಣ್ಣ → ಮಗ್ಗ → ಬಟ್ಟೆ.', en: 'Cotton → yarn → dye → loom → cloth.' } },
      { q: { kn: 'ಮೊಳಕಾಲ್ಮೂರು ರೇಷ್ಮೆ ಸೀರೆ ಯಾವ ಜಿಲ್ಲೆಯಲ್ಲಿ ಪ್ರಸಿದ್ಧ?', en: 'Molakalmuru silk sarees are famous in which district?' }, opts: [{ kn: 'ಚಿತ್ರದುರ್ಗ', en: 'Chitradurga' }, { kn: 'ಉಡುಪಿ', en: 'Udupi' }, { kn: 'ಬೀದರ್', en: 'Bidar' }, { kn: 'ಕೊಡಗು', en: 'Kodagu' }], a: 0, why: { kn: 'ಮೊಳಕಾಲ್ಮೂರು ಚಿತ್ರದುರ್ಗ ಜಿಲ್ಲೆಯಲ್ಲಿದೆ.', en: 'Molakalmuru is in Chitradurga district.' } },
      { q: { kn: 'ಹಣತೆ (ದೀಪ) ಯಾವುದರಿಂದ ಮಾಡುತ್ತಾರೆ?', en: 'What is a traditional clay lamp made from?' }, opts: [{ kn: 'ಮಣ್ಣು', en: 'Clay' }, { kn: 'ಹತ್ತಿ', en: 'Cotton' }, { kn: 'ರೇಷ್ಮೆ', en: 'Silk' }, { kn: 'ಕಾಗದ', en: 'Paper' }], a: 0, why: { kn: 'ಹಣತೆ ಕುಂಬಾರರು ಮಣ್ಣಿನಿಂದ ಮಾಡುತ್ತಾರೆ.', en: 'Potters make lamps from clay.' } },
      { q: { kn: 'ಬೇಗ ಒಣಗಿಸಿದರೆ ಹಸಿ ಮಡಕೆಗೆ ಏನಾಗುತ್ತದೆ?', en: 'What happens if a wet pot is dried too quickly?' }, opts: [{ kn: 'ಬಿರುಕು ಬಿಡುತ್ತದೆ', en: 'It cracks' }, { kn: 'ದೊಡ್ಡದಾಗುತ್ತದೆ', en: 'It grows bigger' }, { kn: 'ಬಣ್ಣ ಬದಲಾಗುತ್ತದೆ ಮಾತ್ರ', en: 'Only the colour changes' }, { kn: 'ಏನೂ ಆಗುವುದಿಲ್ಲ', en: 'Nothing happens' }], a: 0, why: { kn: 'ಅದಕ್ಕೆ ನೆರಳಲ್ಲಿ ನಿಧಾನವಾಗಿ ಒಣಗಿಸುತ್ತಾರೆ.', en: 'That is why it is dried slowly in the shade.' } }
    ]).slice(0, n));
  }

  KL.modules.push({ id: 'crafts', icon: '🏺', cat: 'culture', title: { kn: 'ಕುಂಬಾರಿಕೆ ಮತ್ತು ನೇಕಾರಿಕೆ', en: 'Pottery and Weaving' },
    blurb: { kn: 'ಕುಂಬಾರ ಚಕ್ರದಲ್ಲಿ ಮಡಕೆ, ಮಗ್ಗದಲ್ಲಿ ಬಟ್ಟೆ', en: 'Shape a pot on the wheel, weave cloth on the loom' },
    tabs: [{ id: 'learn', render: learn }, { id: 'pot', render: pottery, label: { kn: 'ಮಡಕೆ', en: 'Pottery' } }, { id: 'weave', render: weaving, label: { kn: 'ನೇಯ್ಗೆ', en: 'Weaving' } }, { id: 'play', render: play }, { id: 'test', render: test }] });
})();
