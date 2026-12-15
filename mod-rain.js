/* Module 6: How rain forms, and relief rain in the Western Ghats */
(function () {
  const KL = window.KL, h = KL.h;
  const STEPS = [
    { t: { kn: 'ಸೂರ್ಯನ ಶಾಖ', en: 'Sun heats the water' }, p: { kn: 'ಸೂರ್ಯನ ಬಿಸಿಗೆ ಸಮುದ್ರ, ನದಿ, ಕೆರೆಗಳ ನೀರು ಆವಿಯಾಗುತ್ತದೆ (ಬಾಷ್ಪೀಕರಣ). ಸಸ್ಯಗಳೂ ಎಲೆಗಳಿಂದ ನೀರಿನ ಆವಿ ಬಿಡುತ್ತವೆ.', en: 'The Sun heats water in seas, rivers and lakes and it evaporates. Plants also release water vapour from their leaves.' } },
    { t: { kn: 'ಆವಿ ಮೇಲೇರುತ್ತದೆ', en: 'Vapour rises' }, p: { kn: 'ಬಿಸಿಯಾದ ತೇವಾಂಶದ ಗಾಳಿ ಹಗುರವಾಗಿ ಮೇಲೇರುತ್ತದೆ. ಮೇಲೆ ಹೋದಂತೆ ಗಾಳಿ ತಣ್ಣಗಾಗುತ್ತದೆ.', en: 'Warm moist air is light and rises. The higher it goes, the colder it gets.' } },
    { t: { kn: 'ಮೋಡ ಆಗುತ್ತದೆ', en: 'Clouds form' }, p: { kn: 'ತಣ್ಣಗಾದ ನೀರಿನ ಆವಿ ಸಣ್ಣ ನೀರಿನ ಹನಿಗಳಾಗಿ ಮಾರ್ಪಡುತ್ತದೆ (ಸಾಂದ್ರೀಕರಣ). ಇಂತಹ ಕೋಟ್ಯಂತರ ಹನಿಗಳು ಸೇರಿ ಮೋಡವಾಗುತ್ತದೆ.', en: 'Cooled vapour turns into tiny water droplets (condensation). Millions of droplets together make a cloud.' } },
    { t: { kn: 'ಮಳೆ ಬೀಳುತ್ತದೆ', en: 'Rain falls' }, p: { kn: 'ಹನಿಗಳು ಒಂದಾಗಿ ದೊಡ್ಡದಾಗಿ ಭಾರವಾದಾಗ ಗಾಳಿಗೆ ತಡೆಯಲಾಗದೆ ಮಳೆಯಾಗಿ ಭೂಮಿಗೆ ಬೀಳುತ್ತವೆ (ಅವಕ್ಷೇಪಣ).', en: 'When droplets join and grow heavy, the air can no longer hold them and they fall as rain (precipitation).' } },
    { t: { kn: 'ನೀರು ಮತ್ತೆ ಸಮುದ್ರಕ್ಕೆ', en: 'Water returns' }, p: { kn: 'ಮಳೆ ನೀರು ಹಳ್ಳ, ನದಿಗಳ ಮೂಲಕ ಹರಿದು ಮತ್ತೆ ಸಮುದ್ರ ಸೇರುತ್ತದೆ. ಇದನ್ನು ಜಲಚಕ್ರ ಎನ್ನುತ್ತಾರೆ; ಇದು ಮತ್ತೆ ಮತ್ತೆ ನಡೆಯುತ್ತದೆ.', en: 'Rain water flows through streams and rivers back to the sea. This is the water cycle and it repeats again and again.' } }
  ];

  function cycleSvg(step) {   // step 0..4, elements appear progressively
    const on = k => step >= k;
    let s = '<svg viewBox="0 0 400 220" role="img" aria-label="water cycle">';
    s += '<rect width="400" height="220" fill="#e0f2fe"/><circle cx="350" cy="36" r="22" fill="#fbbf24"/>';
    for (let a = 0; a < 8; a++) { const r = a * Math.PI / 4; s += '<line x1="' + (350 + Math.cos(r) * 27) + '" y1="' + (36 + Math.sin(r) * 27) + '" x2="' + (350 + Math.cos(r) * 36) + '" y2="' + (36 + Math.sin(r) * 36) + '" stroke="#fbbf24" stroke-width="3"/>'; }
    s += '<path d="M0 170 L70 170 L120 90 L160 130 L200 70 L250 170 L400 170 L400 220 L0 220Z" fill="#86a361"/>';
    s += '<rect x="0" y="170" width="400" height="50" fill="#3b82f6"/><path d="M0 172 Q50 164 100 172 T200 172 T300 172 T400 172" stroke="#93c5fd" fill="none" stroke-width="3"/>';
    s += '<text x="8" y="206" font-size="13" fill="#fff" font-weight="700">~ ~ ~</text>';
    if (on(0)) for (let k = 0; k < 4; k++) s += '<path d="M' + (270 + k * 22) + ' 160 q-5 -10 0 -20 q5 -10 0 -20" stroke="#ef4444" fill="none" stroke-width="2.4" stroke-linecap="round" style="animation:rise 2.4s ' + (k * .5) + 's infinite"/>';
    if (on(1)) s += '<path d="M300 120 L300 70" stroke="#f97316" stroke-width="3" marker-end="url(#ar)"/><defs><marker id="ar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#f97316"/></marker></defs>';
    if (on(2)) s += '<g fill="#fff" stroke="#9ca3af"><ellipse cx="230" cy="52" rx="48" ry="20"/><ellipse cx="270" cy="46" rx="38" ry="18"/><ellipse cx="195" cy="58" rx="32" ry="15"/></g>';
    if (on(3)) for (let k = 0; k < 9; k++) s += '<line x1="' + (190 + k * 11) + '" y1="80" x2="' + (186 + k * 11) + '" y2="94" stroke="#2563eb" stroke-width="2.4" stroke-linecap="round" style="animation:fall 1.2s ' + (k % 3 * .35) + 's infinite"/>';
    if (on(4)) s += '<path d="M175 120 Q190 150 140 168" stroke="#1d4ed8" stroke-width="3.5" fill="none" stroke-dasharray="6 4"/><text x="60" y="30" font-size="12" fill="#1e3a8a" font-weight="700">' + (KL.lang === 'kn' ? 'ನದಿ → ಸಮುದ್ರ' : 'river → sea') + '</text>';
    return s + '</svg>';
  }

  function cycle(box) {
    let step = 0, timer = null;
    const stage = h('div', { class: 'stage' }), card = h('div', { class: 'stepcard' }), bar = h('div', { class: 'stepbar' });
    const play = h('button', { class: 'btn sec', type: 'button' }, KL.ui('play_s'));
    function draw() {
      stage.innerHTML = cycleSvg(step);
      card.innerHTML = '<b>' + KL.ui('step') + ' ' + (step + 1) + ': ' + KL.esc(KL.tx(STEPS[step].t)) + '</b><br>' + KL.esc(KL.tx(STEPS[step].p));
      [...bar.children].forEach((b, k) => { b.className = k === step ? 'on' : k < step ? 'past' : ''; });
    }
    STEPS.forEach((s, k) => bar.append(h('button', { type: 'button', onclick: () => { stop(); step = k; draw(); } }, String(k + 1))));
    function stop() { clearInterval(timer); timer = null; play.textContent = KL.ui('play_s'); }
    play.addEventListener('click', () => {
      if (timer) return stop();
      play.textContent = KL.ui('pause_s'); if (step >= 4) step = 0; draw();
      timer = setInterval(() => { if (!document.body.contains(stage)) return stop(); step++; if (step > 4) { step = 4; stop(); } draw(); }, 3200);
    });
    draw();
    box.append(h('div', { class: 'panel' }, stage, bar, card, h('div', { class: 'row', style: 'margin-top:10px' }, play,
      h('button', { class: 'btn sec', type: 'button', onclick: () => { stop(); step = Math.max(0, step - 1); draw(); } }, KL.ui('prev')),
      h('button', { class: 'btn', type: 'button', onclick: () => { stop(); step = Math.min(4, step + 1); draw(); } }, KL.ui('next')))));
  }

  /* Relief rain lab: qualitative model, not a measurement */
  function lab(box) {
    const v = { heat: 7, mtn: 7, wind: 6 };
    const stage = h('div', { class: 'stage' }), bars = h('div', { class: 'bars' }), note = h('div', { class: 'info' });
    const defs = [['heat', { kn: 'ಸೂರ್ಯನ ಶಾಖ (ಬಾಷ್ಪೀಕರಣ)', en: 'Heat (evaporation)' }], ['wind', { kn: 'ಸಮುದ್ರದಿಂದ ಗಾಳಿಯ ಬಲ', en: 'Wind from the sea' }], ['mtn', { kn: 'ಪರ್ವತದ ಎತ್ತರ', en: 'Mountain height' }]];
    const ctl = h('div', { class: 'ctl' });
    defs.forEach(([k, t]) => {
      const out = h('span', null, String(v[k]));
      ctl.append(h('label', null, KL.tx(t), h('input', { type: 'range', min: 1, max: 10, value: v[k], oninput: e => { v[k] = +e.target.value; out.textContent = v[k]; draw(); } }), out));
    });
    function calc() {
      const moist = (v.heat * 0.55 + v.wind * 0.45);               // 0..10 moisture carried inland
      const lift = v.mtn / 10;                                       // how strongly the air is forced up
      const coast = Math.round(moist * 6 + 8);
      const wind = Math.round(Math.min(100, moist * (3 + lift * 7)));
      const lee = Math.round(Math.max(4, wind * (0.5 - lift * 0.4)));
      return { coast: Math.min(100, coast), wind, lee };
    }
    function draw() {
      const r = calc(), mh = 20 + v.mtn * 11, px = 200;
      let s = '<svg viewBox="0 0 400 220" role="img"><rect width="400" height="220" fill="#e0f2fe"/><rect x="0" y="180" width="70" height="40" fill="#3b82f6"/>';
      s += '<path d="M70 180 L' + px + ' ' + (180 - mh) + ' L330 180 L400 180 L400 220 L70 220Z" fill="#6b8f4e"/><path d="M70 180 L70 220 L0 220 L0 180Z" fill="#3b82f6" opacity="0"/>';
      s += '<path d="M' + px + ' ' + (180 - mh) + ' L330 180" stroke="#a3a3a3" stroke-width="0"/>';
      s += '<circle cx="30" cy="30" r="16" fill="#fbbf24"/>';
      const nvap = Math.round(v.heat / 2) + 1;
      for (let k = 0; k < nvap; k++) s += '<path d="M' + (10 + k * 12) + ' 176 q-4 -8 0 -16" stroke="#ef4444" fill="none" stroke-width="2" style="animation:rise 2.2s ' + (k * .3) + 's infinite"/>';
      const ar = Math.round(v.wind / 3) + 1;
      for (let k = 0; k < ar; k++) s += '<text x="' + (50 + k * 4) + '" y="' + (150 - k * 12) + '" font-size="14" fill="#1d4ed8">➜</text>';
      const cy = Math.max(30, 180 - mh - 38);
      s += '<g fill="#fff" stroke="#9ca3af"><ellipse cx="' + (px - 40) + '" cy="' + cy + '" rx="46" ry="19"/><ellipse cx="' + (px - 10) + '" cy="' + (cy - 7) + '" rx="34" ry="16"/></g>';
      const drops = Math.round(r.wind / 8);
      for (let k = 0; k < drops; k++) s += '<line x1="' + (px - 80 + (k % 10) * 8) + '" y1="' + (cy + 18) + '" x2="' + (px - 84 + (k % 10) * 8) + '" y2="' + (cy + 30) + '" stroke="#2563eb" stroke-width="2" style="animation:fall 1.1s ' + (k % 4 * .27) + 's infinite"/>';
      const ld = Math.round(r.lee / 12);
      for (let k = 0; k < ld; k++) s += '<line x1="' + (px + 100 + k * 8) + '" y1="150" x2="' + (px + 97 + k * 8) + '" y2="160" stroke="#60a5fa" stroke-width="1.6" style="animation:fall 1.4s ' + (k * .3) + 's infinite"/>';
      s += '<text x="6" y="212" font-size="11" fill="#fff" font-weight="700">' + (KL.lang === 'kn' ? 'ಸಮುದ್ರ' : 'Sea') + '</text><text x="' + (px - 52) + '" y="' + (205) + '" font-size="11" fill="#fff" font-weight="700">' + (KL.lang === 'kn' ? 'ಗಾಳಿ ಬೀಸುವ ಇಳಿಜಾರು' : 'Windward slope') + '</text><text x="288" y="205" font-size="11" fill="#fff" font-weight="700">' + (KL.lang === 'kn' ? 'ಮಳೆ ನೆರಳು' : 'Rain shadow') + '</text></svg>';
      stage.innerHTML = s;
      const lv = x => KL.tx(x < 25 ? { kn: 'ಕಡಿಮೆ', en: 'low' } : x < 55 ? { kn: 'ಮಧ್ಯಮ', en: 'medium' } : { kn: 'ಹೆಚ್ಚು', en: 'high' });
      bars.innerHTML = '';
      [[{ kn: 'ಕರಾವಳಿ', en: 'Coast' }, r.coast], [{ kn: 'ಗಾಳಿ ಬೀಸುವ ಇಳಿಜಾರು', en: 'Windward slope' }, r.wind], [{ kn: 'ಮಳೆ ನೆರಳಿನ ಪ್ರದೇಶ', en: 'Leeward plain' }, r.lee]].forEach(([t, x]) =>
        bars.append(h('div', { class: 'bar' }, h('span', null, KL.tx(t)), h('div', { class: 't' }, h('i', { style: 'width:' + x + '%' })), h('span', null, lv(x)))));
      note.textContent = KL.tx(v.mtn <= 3 ? { kn: 'ಪರ್ವತ ಕಡಿಮೆ ಎತ್ತರ: ಮೋಡಗಳು ಮೇಲೇರದೆ ಮುಂದೆ ಹೋಗುತ್ತವೆ, ಎರಡೂ ಕಡೆ ಸ್ವಲ್ಪ ಮಳೆ.', en: 'Low mountain: clouds pass over without being forced up, so both sides get little rain.' }
        : v.wind <= 3 ? { kn: 'ಗಾಳಿ ದುರ್ಬಲ: ತೇವಾಂಶ ಪರ್ವತ ತಲುಪುವುದಿಲ್ಲ, ಮಳೆ ಕಡಿಮೆ.', en: 'Weak wind: little moisture reaches the mountain, so rain is low.' }
        : { kn: 'ತೇವಾಂಶದ ಗಾಳಿ ಪರ್ವತದ ಇಳಿಜಾರಿನಲ್ಲಿ ಮೇಲೇರಿ ತಣ್ಣಗಾಗಿ ಮಳೆ ಸುರಿಸುತ್ತದೆ. ಆಚೆ ಬದಿಗೆ ಹೋಗುವಾಗ ಗಾಳಿ ಒಣಗಿರುತ್ತದೆ, ಅದು ಮಳೆ ನೆರಳು.', en: 'Moist air is forced up the slope, cools and drops its rain. On the far side the air is dry: that is the rain shadow.' });
    }
    draw();
    box.append(h('div', { class: 'panel' }, h('p', { class: 'note' }, KL.lang === 'kn' ? 'ಸ್ಲೈಡರ್‌ಗಳನ್ನು ಬದಲಿಸಿ ಮಳೆ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ ನೋಡಿ. (ಇದು ಕಲಿಕೆಗಾಗಿ ಸರಳ ಮಾದರಿ; ನಿಜವಾದ ಮಳೆಯ ಅಳತೆಯಲ್ಲ.)' : 'Move the sliders to see how rain changes. (A simple learning model, not a real measurement.)'), stage, ctl, bars, note));
  }

  function learn(box) {
    KL.learnCards(box, [
      { h: { kn: 'ಜಲಚಕ್ರದ ಮೂರು ಮುಖ್ಯ ಹಂತಗಳು', en: 'Three key steps of the water cycle' }, p: { kn: 'ಬಾಷ್ಪೀಕರಣ (ನೀರು ಆವಿಯಾಗುವುದು) → ಸಾಂದ್ರೀಕರಣ (ಆವಿ ಹನಿಯಾಗಿ ಮೋಡವಾಗುವುದು) → ಅವಕ್ಷೇಪಣ (ಮಳೆ ಬೀಳುವುದು).', en: 'Evaporation (water becomes vapour) → condensation (vapour becomes droplets and clouds) → precipitation (rain falls).' } },
      { h: { kn: 'ಮಳೆಯ ಮೂರು ವಿಧಗಳು', en: 'Three kinds of rain' }, p: { kn: '1) ಸಂವಹನ ಮಳೆ: ಬಿಸಿಯಾಗಿ ಮೇಲೇರಿದ ಗಾಳಿಯಿಂದ. 2) ಪರ್ವತ (ಭೂಸ್ತರ) ಮಳೆ: ಗಾಳಿ ಪರ್ವತದ ಇಳಿಜಾರಿನಲ್ಲಿ ಮೇಲೇರಿದಾಗ. 3) ಚಂಡಮಾರುತ ಮಳೆ: ಬೆಚ್ಚಗಿನ ಮತ್ತು ತಂಪು ಗಾಳಿ ಸಂಧಿಸಿದಾಗ. ಕರ್ನಾಟಕದ ಪಶ್ಚಿಮ ಘಟ್ಟದಲ್ಲಿ ಪರ್ವತ ಮಳೆ ಮುಖ್ಯ.', en: '1) Convectional rain: from air that is heated and rises. 2) Relief (orographic) rain: when air is forced up a mountain slope. 3) Cyclonic rain: when warm and cold air masses meet. Relief rain is the main type on the Western Ghats of Karnataka.' } },
      { h: { kn: 'ನೈಋತ್ಯ ಮಾನ್ಸೂನ್', en: 'South-west monsoon' }, cls: 'hl', p: { kn: 'ಜೂನ್‌ನಿಂದ ಸೆಪ್ಟೆಂಬರ್ ವರೆಗೆ ಅರಬ್ಬೀ ಸಮುದ್ರದಿಂದ ತೇವದ ಗಾಳಿ ಬೀಸಿ ಕರ್ನಾಟಕಕ್ಕೆ ಹೆಚ್ಚಿನ ಮಳೆ ತರುತ್ತದೆ. ಪಶ್ಚಿಮ ಘಟ್ಟದ ಪಶ್ಚಿಮ ಇಳಿಜಾರು ಮತ್ತು ಕರಾವಳಿಯಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ಮಳೆ; ಆಗುಂಬೆ ಅತಿ ಮಳೆಯ ಸ್ಥಳಗಳಲ್ಲಿ ಒಂದು.', en: 'From June to September moist winds from the Arabian Sea bring most of Karnataka\'s rain. The western slope of the Ghats and the coast get the most; Agumbe is one of the rainiest places.' } },
      { h: { kn: 'ಮಳೆ ನೆರಳು ಪ್ರದೇಶ', en: 'Rain shadow region' }, p: { kn: 'ಘಟ್ಟದ ಪೂರ್ವಕ್ಕೆ ಇರುವ ಒಳನಾಡು (ಉದಾ. ಚಿತ್ರದುರ್ಗ, ಬಳ್ಳಾರಿ, ವಿಜಯಪುರ) ಒಣ ಗಾಳಿ ಬರುವುದರಿಂದ ಕಡಿಮೆ ಮಳೆ ಪಡೆಯುತ್ತದೆ.', en: 'Inland areas east of the Ghats (such as Chitradurga, Ballari, Vijayapura) get dry air and therefore little rain.' } }
    ]);
  }

  function play(box) {
    const modes = [{ id: 'order', t: { kn: '🔢 ಹಂತಗಳ ಕ್ರಮ', en: '🔢 Order the steps' } }, { id: 'place', t: { kn: '🌧 ಹೆಚ್ಚು ಮಳೆ / ಕಡಿಮೆ ಮಳೆ', en: '🌧 Heavy / Little rain' } }, { id: 'word', t: { kn: '🔤 ಪದ ಜೋಡಿಸಿ', en: '🔤 Match the terms' } }];
    KL.modeChips(box, modes, (id, body) => {
      if (id === 'order') KL.orderGame(body, () => STEPS.map((s, k) => ({ t: s.t, key: k, note: s.p })), { hint: { kn: 'ಮಳೆ ಆಗುವ ಕ್ರಮದಲ್ಲಿ ಒತ್ತಿ', en: 'Tap in the order in which rain forms' } });
      if (id === 'place') KL.bucketGame(body, () => KL.shuffle([
        ['ಆಗುಂಬೆ', 'Agumbe', 'h'], ['ಮಂಗಳೂರು', 'Mangaluru', 'h'], ['ಕಾರವಾರ', 'Karwar', 'h'], ['ಮಡಿಕೇರಿ', 'Madikeri', 'h'],
        ['ಚಿತ್ರದುರ್ಗ', 'Chitradurga', 'l'], ['ಬಳ್ಳಾರಿ', 'Ballari', 'l'], ['ವಿಜಯಪುರ', 'Vijayapura', 'l'], ['ಕೊಪ್ಪಳ', 'Koppal', 'l']].map(([k, e, b]) => ({ t: { kn: k, en: e }, b,
        why: b === 'h' ? { kn: k + ' ಪಶ್ಚಿಮ ಘಟ್ಟ/ಕರಾವಳಿಯ ಬಳಿ ಇದೆ; ಮಾನ್ಸೂನ್ ಗಾಳಿ ನೇರವಾಗಿ ಬಡಿಯುವುದರಿಂದ ಹೆಚ್ಚು ಮಳೆ.', en: e + ' is on or near the windward Ghats/coast, so it gets heavy rain.' }
          : { kn: k + ' ಘಟ್ಟದ ಪೂರ್ವದ ಒಳನಾಡು (ಮಳೆ ನೆರಳು); ಮಳೆ ಕಡಿಮೆ.', en: e + ' is inland east of the Ghats (rain shadow), so rain is low.' } }))),
        [{ id: 'h', t: { kn: 'ಹೆಚ್ಚು ಮಳೆ', en: 'Heavy rain' } }, { id: 'l', t: { kn: 'ಕಡಿಮೆ ಮಳೆ', en: 'Little rain' } }]);
      if (id === 'word') KL.pairGame(body, () => [
        { l: { kn: 'ಬಾಷ್ಪೀಕರಣ', en: 'Evaporation' }, r: { kn: 'ನೀರು ಆವಿಯಾಗುವುದು', en: 'Water turns to vapour' } },
        { l: { kn: 'ಸಾಂದ್ರೀಕರಣ', en: 'Condensation' }, r: { kn: 'ಆವಿ ಹನಿಗಳಾಗುವುದು', en: 'Vapour turns to droplets' } },
        { l: { kn: 'ಅವಕ್ಷೇಪಣ', en: 'Precipitation' }, r: { kn: 'ಮಳೆ ಬೀಳುವುದು', en: 'Rain falls' } },
        { l: { kn: 'ಮಳೆ ನೆರಳು', en: 'Rain shadow' }, r: { kn: 'ಪರ್ವತದ ಆಚೆ ಬದಿಯ ಒಣ ಪ್ರದೇಶ', en: 'Dry area on the far side of a mountain' } },
        { l: { kn: 'ಮಾನ್ಸೂನ್', en: 'Monsoon' }, r: { kn: 'ಋತುಮಾನಕ್ಕೆ ತಕ್ಕ ಗಾಳಿ', en: 'Seasonal wind' } }]);
    });
  }

  function test(box) {
    KL.quiz(box, n => KL.shuffle([
      { q: { kn: 'ನೀರು ಆವಿಯಾಗುವ ಕ್ರಿಯೆಯ ಹೆಸರೇನು?', en: 'What is the process of water turning into vapour called?' }, opts: [{ kn: 'ಬಾಷ್ಪೀಕರಣ', en: 'Evaporation' }, { kn: 'ಸಾಂದ್ರೀಕರಣ', en: 'Condensation' }, { kn: 'ಅವಕ್ಷೇಪಣ', en: 'Precipitation' }, { kn: 'ಘನೀಕರಣ', en: 'Freezing' }], a: 0, why: { kn: 'ನೀರು ಆವಿಯಾಗುವುದು ಬಾಷ್ಪೀಕರಣ.', en: 'Water becoming vapour is evaporation.' } },
      { q: { kn: 'ಮೋಡ ಹೇಗೆ ಆಗುತ್ತದೆ?', en: 'How is a cloud formed?' }, opts: [{ kn: 'ನೀರಿನ ಆವಿ ತಣ್ಣಗಾಗಿ ಹನಿಗಳಾಗುವುದರಿಂದ', en: 'Water vapour cools into droplets' }, { kn: 'ಗಾಳಿ ಬಿಸಿಯಾಗುವುದರಿಂದ', en: 'Air gets hotter' }, { kn: 'ಸೂರ್ಯ ಬೆಳಕು ಕಡಿಮೆ ಆಗುವುದರಿಂದ', en: 'Sunlight lessens' }, { kn: 'ನದಿ ಮೇಲೇರುವುದರಿಂದ', en: 'Rivers rise into the sky' }], a: 0, why: { kn: 'ಇದು ಸಾಂದ್ರೀಕರಣ.', en: 'This is condensation.' } },
      { q: { kn: 'ಗಾಳಿ ಪರ್ವತದ ಇಳಿಜಾರಿನಲ್ಲಿ ಮೇಲೇರಿ ಸುರಿಸುವ ಮಳೆಗೆ ಏನೆನ್ನುತ್ತಾರೆ?', en: 'What is rain caused by air rising up a mountain slope called?' }, opts: [{ kn: 'ಪರ್ವತ (ಭೂಸ್ತರ) ಮಳೆ', en: 'Relief (orographic) rain' }, { kn: 'ಸಂವಹನ ಮಳೆ', en: 'Convectional rain' }, { kn: 'ಚಂಡಮಾರುತ ಮಳೆ', en: 'Cyclonic rain' }, { kn: 'ಆಲಿಕಲ್ಲು ಮಳೆ', en: 'Hail' }], a: 0, why: { kn: 'ಪಶ್ಚಿಮ ಘಟ್ಟದಲ್ಲಿ ಇದೇ ಮುಖ್ಯ.', en: 'This is the main type on the Western Ghats.' } },
      { q: { kn: 'ಪಶ್ಚಿಮ ಘಟ್ಟದ ಪೂರ್ವದ ಒಳನಾಡಿಗೆ ಏಕೆ ಕಡಿಮೆ ಮಳೆ?', en: 'Why does the interior east of the Ghats get little rain?' }, opts: [{ kn: 'ಘಟ್ಟ ದಾಟಿ ಬರುವ ಗಾಳಿ ಒಣಗಿರುತ್ತದೆ (ಮಳೆ ನೆರಳು)', en: 'Air crossing the Ghats is dry (rain shadow)' }, { kn: 'ಅಲ್ಲಿ ಸೂರ್ಯನೇ ಇಲ್ಲ', en: 'There is no sun there' }, { kn: 'ಅಲ್ಲಿ ಸಮುದ್ರ ಇದೆ', en: 'The sea is there' }, { kn: 'ನದಿಗಳಿಲ್ಲ', en: 'There are no rivers' }], a: 0, why: { kn: 'ಗಾಳಿ ತನ್ನ ತೇವಾಂಶವನ್ನು ಪಶ್ಚಿಮ ಇಳಿಜಾರಿನಲ್ಲೇ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ.', en: 'The air loses its moisture on the western slope.' } },
      { q: { kn: 'ಕರ್ನಾಟಕಕ್ಕೆ ಹೆಚ್ಚು ಮಳೆ ತರುವ ಗಾಳಿ ಯಾವುದು?', en: 'Which wind brings most of Karnataka\'s rain?' }, opts: [{ kn: 'ನೈಋತ್ಯ ಮಾನ್ಸೂನ್', en: 'South-west monsoon' }, { kn: 'ಈಶಾನ್ಯ ಚಳಿಗಾಳಿ', en: 'North-east cold wind' }, { kn: 'ಲೂ ಗಾಳಿ', en: 'Loo' }, { kn: 'ಸಮುದ್ರ ಬಿರುಗಾಳಿ ಮಾತ್ರ', en: 'Only sea storms' }], a: 0, why: { kn: 'ಜೂನ್-ಸೆಪ್ಟೆಂಬರ್ ಮಾನ್ಸೂನ್ ಮುಖ್ಯ ಮಳೆಗಾಲ.', en: 'The June–September monsoon is the main rainy season.' } },
      { q: { kn: 'ಜಲಚಕ್ರದ ಸರಿಯಾದ ಕ್ರಮ ಯಾವುದು?', en: 'Which is the correct order in the water cycle?' }, opts: [{ kn: 'ಆವಿಯಾಗುವಿಕೆ → ಮೋಡ → ಮಳೆ', en: 'Evaporation → cloud → rain' }, { kn: 'ಮಳೆ → ಮೋಡ → ಆವಿಯಾಗುವಿಕೆ', en: 'Rain → cloud → evaporation' }, { kn: 'ಮೋಡ → ಆವಿಯಾಗುವಿಕೆ → ಮಳೆ', en: 'Cloud → evaporation → rain' }, { kn: 'ಮಳೆ → ಆವಿಯಾಗುವಿಕೆ → ಮೋಡ', en: 'Rain → evaporation → cloud' }], a: 0, why: { kn: 'ಮೊದಲು ಆವಿಯಾಗುತ್ತದೆ, ನಂತರ ಮೋಡ, ಕೊನೆಗೆ ಮಳೆ.', en: 'First evaporation, then cloud, then rain.' } },
      { q: { kn: 'ಮಳೆಯಾಗಿ ಬೀಳುವ ಕ್ರಿಯೆಗೆ ಏನೆನ್ನುತ್ತಾರೆ?', en: 'What is the falling of rain called?' }, opts: [{ kn: 'ಅವಕ್ಷೇಪಣ', en: 'Precipitation' }, { kn: 'ಬಾಷ್ಪೀಕರಣ', en: 'Evaporation' }, { kn: 'ಸಾಂದ್ರೀಕರಣ', en: 'Condensation' }, { kn: 'ಹೆಪ್ಪುಗಟ್ಟುವಿಕೆ', en: 'Freezing' }], a: 0, why: { kn: 'ಮಳೆ, ಹಿಮ, ಆಲಿಕಲ್ಲು ಬೀಳುವುದು ಅವಕ್ಷೇಪಣ.', en: 'Rain, snow and hail falling is precipitation.' } },
      { q: { kn: 'ನೀರಿನ ಆವಿ ಮೇಲೇರಿದಂತೆ ಗಾಳಿಗೆ ಏನಾಗುತ್ತದೆ?', en: 'What happens to air as it rises higher?' }, opts: [{ kn: 'ತಣ್ಣಗಾಗುತ್ತದೆ', en: 'It gets colder' }, { kn: 'ಹೆಚ್ಚು ಬಿಸಿಯಾಗುತ್ತದೆ', en: 'It gets hotter' }, { kn: 'ಏನೂ ಆಗುವುದಿಲ್ಲ', en: 'Nothing happens' }, { kn: 'ಭಾರವಾಗಿ ಕೆಳಗಿಳಿಯುತ್ತದೆ', en: 'It sinks at once' }], a: 0, why: { kn: 'ತಣ್ಣಗಾದಾಗ ಆವಿ ಹನಿಗಳಾಗಿ ಮೋಡವಾಗುತ್ತದೆ.', en: 'When it cools, vapour turns into droplets and clouds.' } },
      { q: { kn: 'ಜಲಚಕ್ರದಲ್ಲಿ ಮಳೆನೀರು ಕೊನೆಗೆ ಎಲ್ಲಿಗೆ ಸೇರುತ್ತದೆ?', en: 'Where does rain water finally flow back to?' }, opts: [{ kn: 'ನದಿಗಳ ಮೂಲಕ ಸಮುದ್ರಕ್ಕೆ', en: 'To the sea through rivers' }, { kn: 'ಮೋಡಗಳಿಗೆ ಮಾತ್ರ', en: 'Only to clouds' }, { kn: 'ಸೂರ್ಯನಿಗೆ', en: 'To the Sun' }, { kn: 'ಪರ್ವತದ ತುದಿಗೆ', en: 'To the mountain top' }], a: 0, why: { kn: 'ಆಮೇಲೆ ಮತ್ತೆ ಆವಿಯಾಗಿ ಚಕ್ರ ಮುಂದುವರಿಯುತ್ತದೆ.', en: 'Then it evaporates again and the cycle continues.' } },
      KL.mcq({ kn: 'ಇವುಗಳಲ್ಲಿ ಮಳೆ ನೆರಳು ಪ್ರದೇಶದ ಜಿಲ್ಲೆ ಯಾವುದು?', en: 'Which of these lies in the rain shadow?' }, { kn: 'ಚಿತ್ರದುರ್ಗ', en: 'Chitradurga' }, [{ kn: 'ಉಡುಪಿ', en: 'Udupi' }, { kn: 'ಉತ್ತರ ಕನ್ನಡ', en: 'Uttara Kannada' }, { kn: 'ದಕ್ಷಿಣ ಕನ್ನಡ', en: 'Dakshina Kannada' }], { kn: 'ಚಿತ್ರದುರ್ಗ ಘಟ್ಟದ ಪೂರ್ವದ ಒಳನಾಡು; ಉಳಿದವು ಕರಾವಳಿ ಜಿಲ್ಲೆಗಳು.', en: 'Chitradurga is inland east of the Ghats; the others are coastal districts.' }),
      KL.mcq({ kn: 'ಇವುಗಳಲ್ಲಿ ಹೆಚ್ಚು ಮಳೆ ಬರುವ ಸ್ಥಳ ಯಾವುದು?', en: 'Which of these gets heavy rain?' }, { kn: 'ಆಗುಂಬೆ', en: 'Agumbe' }, [{ kn: 'ಚಿತ್ರದುರ್ಗ', en: 'Chitradurga' }, { kn: 'ಬಳ್ಳಾರಿ', en: 'Ballari' }, { kn: 'ವಿಜಯಪುರ', en: 'Vijayapura' }], { kn: 'ಆಗುಂಬೆ ಪಶ್ಚಿಮ ಘಟ್ಟದಲ್ಲಿದೆ.', en: 'Agumbe is on the Western Ghats.' })
    ]).slice(0, n));
  }

  KL.modules.push({ id: 'rain', icon: '🌧️', cat: 'geo', title: { kn: 'ಮಳೆ ಹೇಗೆ ಆಗುತ್ತದೆ?', en: 'How does rain form?' },
    blurb: { kn: 'ಜಲಚಕ್ರ ಮತ್ತು ಪಶ್ಚಿಮ ಘಟ್ಟದ ಪರ್ವತ ಮಳೆ', en: 'The water cycle and relief rain on the Western Ghats' },
    tabs: [{ id: 'learn', render: learn }, { id: 'cycle', render: cycle, label: { kn: 'ಜಲಚಕ್ರ', en: 'Cycle' } }, { id: 'lab', render: lab, label: { kn: 'ಪ್ರಯೋಗ', en: 'Lab' } }, { id: 'play', render: play }, { id: 'test', render: test }] });
})();
