/* Module 5: Latitude and longitude */
(function () {
  const KL = window.KL, h = KL.h, NS = 'http://www.w3.org/2000/svg';
  const nm = c => c[KL.lang];
  const fmtLat = v => Math.abs(v).toFixed(1) + '°' + (v >= 0 ? (KL.lang === 'kn' ? ' ಉ' : ' N') : (KL.lang === 'kn' ? ' ದ' : ' S'));
  const fmtLon = v => Math.abs(v).toFixed(1) + '°' + (v >= 0 ? (KL.lang === 'kn' ? ' ಪೂ' : ' E') : (KL.lang === 'kn' ? ' ಪ' : ' W'));
  const km = (a, b) => { const R = 6371, r = Math.PI / 180, dl = (b.lat - a.lat) * r, dn = (b.lon - a.lon) * r;
    const x = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
  const off = lon => Math.round(lon / 15);   // simple rule: 15 degrees = 1 hour
  const hh = t => { t = ((t % 24) + 24) % 24; const hr = Math.floor(t), mn = Math.round((t - hr) * 60); return (hr < 10 ? '0' : '') + hr + ':' + (mn < 10 ? '0' : '') + mn; };

  function worldSvg(box, onTap) {
    const W = GEO.world;
    let s = '<svg class="map" viewBox="0 0 360 180" role="img" style="cursor:crosshair">';
    Object.keys(W.continents).forEach(k => { s += '<path d="' + W.continents[k] + '" fill="#d9e8d0" stroke="#fff" stroke-width=".4"/>'; });
    for (let lon = -180; lon <= 180; lon += 30) s += '<line x1="' + (lon + 180) + '" y1="0" x2="' + (lon + 180) + '" y2="180" stroke="' + (lon === 0 ? '#b91c1c' : '#64748b') + '" stroke-width="' + (lon === 0 ? .7 : .25) + '"/>';
    for (let lat = -90; lat <= 90; lat += 30) s += '<line x1="0" y1="' + (90 - lat) + '" x2="360" y2="' + (90 - lat) + '" stroke="' + (lat === 0 ? '#b91c1c' : '#64748b') + '" stroke-width="' + (lat === 0 ? .7 : .25) + '"/>';
    s += '<line x1="0" y1="' + (90 - 23.5) + '" x2="360" y2="' + (90 - 23.5) + '" stroke="#f59e0b" stroke-width=".4" stroke-dasharray="3 2"/>';
    s += '<line x1="' + (82.5 + 180) + '" y1="0" x2="' + (82.5 + 180) + '" y2="180" stroke="#16a34a" stroke-width=".5" stroke-dasharray="3 2"/>';
    s += '<text x="182" y="8" font-size="5" fill="#b91c1c">0° Greenwich</text><text x="3" y="88" font-size="5" fill="#b91c1c">0° Equator</text>';
    s += '<g class="pin"></g></svg>';
    const wrap = h('div', { class: 'mapwrap', html: s, style: 'overflow-x:auto' });
    box.append(wrap);
    const svg = wrap.querySelector('svg');
    svg.style.minWidth = '640px'; svg.style.touchAction = 'pan-x pan-y';
    svg.addEventListener('click', e => {
      const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
      const q = p.matrixTransform(svg.getScreenCTM().inverse());
      const lon = Math.max(-180, Math.min(180, q.x - 180)), lat = Math.max(-90, Math.min(90, 90 - q.y));
      onTap(lat, lon);
    });
    const api = {
      pin(lat, lon, color, label) {
        const g = svg.querySelector('.pin');
        const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', lon + 180); c.setAttribute('cy', 90 - lat); c.setAttribute('r', 2.6);
        c.setAttribute('fill', color || '#dc2626'); c.setAttribute('stroke', '#fff'); c.setAttribute('stroke-width', .8); g.append(c);
        if (label) { const t = document.createElementNS(NS, 'text'); t.setAttribute('x', lon + 180 + 4); t.setAttribute('y', 90 - lat + 1.5); t.setAttribute('font-size', 6); t.setAttribute('font-weight', 700); t.setAttribute('fill', '#111'); t.setAttribute('paint-order', 'stroke'); t.setAttribute('stroke', '#fff'); t.setAttribute('stroke-width', 1.6); t.textContent = label; g.append(t); }
      },
      clear() { svg.querySelector('.pin').innerHTML = ''; },
      line(a, b, color) { const g = svg.querySelector('.pin'); const l = document.createElementNS(NS, 'line');
        l.setAttribute('x1', a.lon + 180); l.setAttribute('y1', 90 - a.lat); l.setAttribute('x2', b.lon + 180); l.setAttribute('y2', 90 - b.lat);
        l.setAttribute('stroke', color || '#111'); l.setAttribute('stroke-width', .8); l.setAttribute('stroke-dasharray', '2 1.5'); g.append(l); }
    };
    return api;
  }

  function learn(box) {
    KL.learnCards(box, [
      { h: { kn: 'ಅಕ್ಷಾಂಶ (ಲ್ಯಾಟಿಟ್ಯೂಡ್)', en: 'Latitude' }, p: { kn: 'ಭೂಮಧ್ಯರೇಖೆಗೆ (0°) ಸಮಾನಾಂತರವಾಗಿ ಪೂರ್ವ-ಪಶ್ಚಿಮ ಕಲ್ಪಿತ ರೇಖೆಗಳು. ಭೂಮಧ್ಯರೇಖೆಯಿಂದ ಉತ್ತರಕ್ಕೆ 90° ವರೆಗೆ (ಉತ್ತರ ಧ್ರುವ), ದಕ್ಷಿಣಕ್ಕೆ 90° ವರೆಗೆ (ದಕ್ಷಿಣ ಧ್ರುವ). ಇವು ಸ್ಥಳ ಉತ್ತರ-ದಕ್ಷಿಣದಲ್ಲಿ ಎಲ್ಲಿದೆ ಎಂದು ಹೇಳುತ್ತವೆ.', en: 'Imaginary east-west lines parallel to the Equator (0°), measured up to 90° north (North Pole) and 90° south (South Pole). They tell how far north or south a place is.' } },
      { h: { kn: 'ರೇಖಾಂಶ (ಲಾಂಗಿಟ್ಯೂಡ್)', en: 'Longitude' }, p: { kn: 'ಉತ್ತರ ಧ್ರುವದಿಂದ ದಕ್ಷಿಣ ಧ್ರುವಕ್ಕೆ ಹೋಗುವ ಕಲ್ಪಿತ ರೇಖೆಗಳು. ಇಂಗ್ಲೆಂಡಿನ ಗ್ರೀನ್‌ವಿಚ್ ಮೂಲಕ ಹಾದುಹೋಗುವ ರೇಖೆ 0° (ಪ್ರಧಾನ ಮಧ್ಯಾಹ್ನ ರೇಖೆ). ಇದರಿಂದ ಪೂರ್ವಕ್ಕೆ 180° ವರೆಗೆ, ಪಶ್ಚಿಮಕ್ಕೆ 180° ವರೆಗೆ.', en: 'Imaginary lines from the North Pole to the South Pole. The line through Greenwich in England is 0° (the Prime Meridian), measured up to 180° east and 180° west.' } },
      { h: { kn: 'ಬೆಂಗಳೂರಿನ ಸ್ಥಾನ', en: 'Where is Bengaluru?' }, cls: 'hl', p: { kn: 'ಬೆಂಗಳೂರು ಸುಮಾರು 12.97° ಉತ್ತರ, 77.59° ಪೂರ್ವದಲ್ಲಿದೆ. ಅಂದರೆ ಭೂಮಧ್ಯರೇಖೆಯ ಉತ್ತರಕ್ಕೆ ಮತ್ತು ಗ್ರೀನ್‌ವಿಚ್‌ನ ಪೂರ್ವಕ್ಕೆ.', en: 'Bengaluru is at about 12.97°N, 77.59°E: north of the Equator and east of Greenwich.' } },
      { h: { kn: 'ರೇಖಾಂಶ ಮತ್ತು ಸಮಯ', en: 'Longitude and time' }, p: { kn: 'ಭೂಮಿ 24 ಗಂಟೆಯಲ್ಲಿ 360° ತಿರುಗುತ್ತದೆ. ಹಾಗಾಗಿ 15° ರೇಖಾಂಶಕ್ಕೆ 1 ಗಂಟೆ ವ್ಯತ್ಯಾಸ (1° ಗೆ 4 ನಿಮಿಷ). ಪೂರ್ವಕ್ಕೆ ಹೋದಂತೆ ಸಮಯ ಮುಂದಿರುತ್ತದೆ.', en: 'The Earth turns 360° in 24 hours, so every 15° of longitude means 1 hour (4 minutes per degree). The further east, the later the time.' } },
      { h: { kn: 'ಭಾರತದ ಪ್ರಮಾಣ ಕಾಲ', en: 'Indian Standard Time' }, cls: 'new', p: { kn: 'ಭಾರತದ ಪ್ರಮಾಣ ಕಾಲ 82.5° ಪೂರ್ವ ರೇಖಾಂಶವನ್ನು ಆಧರಿಸಿದೆ (ನಕ್ಷೆಯಲ್ಲಿ ಹಸಿರು ಚುಕ್ಕೆ ರೇಖೆ). ಇದು ಗ್ರೀನ್‌ವಿಚ್ ಸಮಯಕ್ಕಿಂತ 5 ಗಂಟೆ 30 ನಿಮಿಷ ಮುಂದೆ.', en: 'Indian Standard Time is based on 82.5°E (green dashed line on the map). It is 5 hours 30 minutes ahead of Greenwich time.' } },
      { h: { kn: 'ಕರ್ಕಾಟಕ ಸಂಕ್ರಾಂತಿ ವೃತ್ತ', en: 'Tropic of Cancer' }, p: { kn: '23½° ಉತ್ತರ ಅಕ್ಷಾಂಶ (ನಕ್ಷೆಯಲ್ಲಿ ಹಳದಿ ಚುಕ್ಕೆ ರೇಖೆ) ಭಾರತದ ಮಧ್ಯದ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ.', en: 'The 23½°N line (yellow dashed on the map) passes through the middle of India.' } }
    ]);
  }

  function explore(box) {
    const info = h('div', { class: 'info' }, KL.lang === 'kn' ? 'ನಕ್ಷೆಯ ಯಾವುದೇ ಜಾಗದಲ್ಲಿ ಒತ್ತಿ' : 'Tap anywhere on the map');
    const m = worldSvg(box, (lat, lon) => {
      m.clear(); m.pin(lat, lon);
      const ist = 5.5 - off(lon);   // IST relative to local rule-time
      const diff = off(lon) - 5.5;
      info.innerHTML = '<b>' + fmtLat(lat) + ', ' + fmtLon(lon) + '</b><br>' + (KL.lang === 'kn' ? 'ಹಂತ: ' : 'Hemispheres: ') +
        (lat >= 0 ? (KL.lang === 'kn' ? 'ಉತ್ತರ ಗೋಳಾರ್ಧ' : 'Northern') : (KL.lang === 'kn' ? 'ದಕ್ಷಿಣ ಗೋಳಾರ್ಧ' : 'Southern')) + ' · ' + (lon >= 0 ? (KL.lang === 'kn' ? 'ಪೂರ್ವ ಗೋಳಾರ್ಧ' : 'Eastern') : (KL.lang === 'kn' ? 'ಪಶ್ಚಿಮ ಗೋಳಾರ್ಧ' : 'Western')) +
        '<br>' + (KL.lang === 'kn' ? 'ಗ್ರೀನ್‌ವಿಚ್ ಸಮಯಕ್ಕಿಂತ ಸುಮಾರು ' : 'About ') + Math.abs(lon / 15).toFixed(1) + (KL.lang === 'kn' ? ' ಗಂಟೆ ' + (lon >= 0 ? 'ಮುಂದೆ' : 'ಹಿಂದೆ') : ' h ' + (lon >= 0 ? 'ahead of' : 'behind') + ' Greenwich') +
        '<br><span class="note">' + (KL.lang === 'kn' ? 'ಸೂರ್ಯನ ಸ್ಥಾನದ ಲೆಕ್ಕ (15° = 1 ಗಂಟೆ). ದೇಶಗಳ ನಿಜವಾದ ಸಮಯ ವಲಯಗಳು ಸ್ವಲ್ಪ ಬೇರೆ ಇರಬಹುದು.' : 'A sun-position estimate (15° = 1 h). Real national time zones can differ.') + '</span>';
    });
    DATA.cities.forEach(c => m.pin(c.lat, c.lon, '#0f766e'));
    box.append(h('div', { class: 'legend' }, h('span', null, h('i', { style: 'background:#b91c1c' }), KL.lang === 'kn' ? 'ಭೂಮಧ್ಯರೇಖೆ / ಗ್ರೀನ್‌ವಿಚ್' : 'Equator / Greenwich'), h('span', null, h('i', { style: 'background:#f59e0b' }), KL.lang === 'kn' ? 'ಕರ್ಕಾಟಕ ವೃತ್ತ' : 'Tropic of Cancer'), h('span', null, h('i', { style: 'background:#16a34a' }), KL.lang === 'kn' ? 'ಭಾರತದ ಪ್ರಮಾಣ ರೇಖಾಂಶ 82.5°ಪೂ' : 'IST meridian 82.5°E'), h('span', null, h('i', { style: 'background:#0f766e' }), KL.lang === 'kn' ? 'ನಗರಗಳು' : 'Cities')), info,
      h('div', { class: 'panel' }, h('h3', null, KL.lang === 'kn' ? 'ನಗರಗಳ ಸ್ಥಾನ (ಸುಮಾರು)' : 'City coordinates (approx.)'),
        h('div', { class: 'cards' }, DATA.cities.map(c => h('div', { class: 'lcard' }, h('b', null, nm(c)), ' — ' + fmtLat(c.lat) + ', ' + fmtLon(c.lon))))));
  }

  function whereGame(box) {
    let list, i, score, busy, total;
    const prompt = h('div', { class: 'prompt' }), msg = h('div', { class: 'info', style: 'margin-top:8px' });
    box.append(prompt);
    const m = worldSvg(box, (lat, lon) => {
      if (busy || i >= list.length) return; busy = true;
      const c = list[i], d = Math.round(km({ lat, lon }, c)), pts = d < 500 ? 3 : d < 1500 ? 2 : d < 3000 ? 1 : 0; score += pts; total += 3;
      m.pin(lat, lon, '#dc2626'); m.pin(c.lat, c.lon, '#16a34a', nm(c)); m.line({ lat, lon }, c, '#111');
      msg.innerHTML = '<b>' + nm(c) + '</b>: ' + fmtLat(c.lat) + ', ' + fmtLon(c.lon) + '<br>' + (KL.lang === 'kn' ? 'ನಿಮ್ಮ ಉತ್ತರ ' + d + ' ಕಿ.ಮೀ. ದೂರ — ' : 'Your tap was ' + d + ' km away — ') + pts + ' / 3 ' + (KL.lang === 'kn' ? 'ಅಂಕ' : 'points');
      setTimeout(() => { i++; round(); }, 2300);
    });
    box.append(msg);
    function round() {
      busy = false; m.clear(); msg.innerHTML = '&nbsp;'; prompt.innerHTML = '';
      if (i >= list.length) { prompt.append(h('span', null, KL.ui('done') + ' ' + score + ' / ' + total), h('button', { class: 'btn', type: 'button', onclick: start }, KL.ui('playagain'))); return; }
      prompt.append(h('span', null, nm(list[i]) + ' — ' + (KL.lang === 'kn' ? 'ನಕ್ಷೆಯಲ್ಲಿ ಎಲ್ಲಿದೆ?' : 'where is it?')), h('span', { class: 'note' }, (i + 1) + '/' + list.length));
    }
    function start() { list = KL.pick(DATA.cities, 6); i = 0; score = 0; total = 0; round(); }
    start();
  }

  function timeGame(box) {
    KL.quiz(box, n => timeQs(n));
  }
  function timeQs(n) {
    const Q = [];
    for (let k = 0; k < n; k++) {
      const [a, b] = KL.pick(DATA.cities.filter(c => c.en !== 'Delhi' && c.en !== 'Mumbai' && c.en !== 'Kolkata' && c.en !== 'Chennai'), 2);
      const start = 6 + KL.rnd(12);
      const diff = off(b.lon) - off(a.lon), t = start + diff;
      const right = hh(t);
      const opts = [right];
      [1, -1, 2, -2, 3, 5, -5].forEach(d => { if (opts.length < 4 && !opts.includes(hh(t + d))) opts.push(hh(t + d)); });
      Q.push({ q: { kn: nm(a) + 'ದಲ್ಲಿ ಸಮಯ ' + hh(start) + ' ಆದಾಗ, ' + nm(b) + 'ದಲ್ಲಿ ಸಮಯ ಎಷ್ಟು? (15° = 1 ಗಂಟೆ ಲೆಕ್ಕ)', en: 'When it is ' + hh(start) + ' in ' + a.en + ', what time is it in ' + b.en + '? (15° = 1 hour rule)' },
        opts: opts.map(o => ({ kn: o, en: o })), a: 0,
        why: { kn: a.kn + ' ' + fmtLon(a.lon) + ' → ' + off(a.lon) + ' ಗಂಟೆ; ' + b.kn + ' ' + fmtLon(b.lon) + ' → ' + off(b.lon) + ' ಗಂಟೆ. ವ್ಯತ್ಯಾಸ ' + (diff >= 0 ? '+' : '') + diff + ' ಗಂಟೆ.', en: a.en + ' ' + fmtLon(a.lon) + ' → ' + off(a.lon) + ' h; ' + b.en + ' ' + fmtLon(b.lon) + ' → ' + off(b.lon) + ' h. Difference ' + (diff >= 0 ? '+' : '') + diff + ' h.' } });
    }
    return Q;
  }

  function play(box) {
    const modes = [{ id: 'where', t: { kn: '📍 ನಗರ ಎಲ್ಲಿದೆ?', en: '📍 Where is the city?' } }, { id: 'hemi', t: { kn: '🧭 ಗೋಳಾರ್ಧ', en: '🧭 Hemispheres' } }, { id: 'time', t: { kn: '🕐 ಸಮಯ ಲೆಕ್ಕ', en: '🕐 Time sums' } }];
    KL.modeChips(box, modes, (id, body) => {
      if (id === 'where') whereGame(body);
      if (id === 'time') timeGame(body);
      if (id === 'hemi') KL.bucketGame(body, () => KL.pick(DATA.cities, 10).map(c => ({ t: { kn: c.kn + ' (' + fmtLat(c.lat) + ', ' + fmtLon(c.lon) + ')', en: c.en + ' (' + fmtLat(c.lat) + ', ' + fmtLon(c.lon) + ')' }, b: (c.lat >= 0 ? 'N' : 'S') + (c.lon >= 0 ? 'E' : 'W'),
        why: { kn: c.kn + ': ' + (c.lat >= 0 ? 'ಉತ್ತರ' : 'ದಕ್ಷಿಣ') + ' ಮತ್ತು ' + (c.lon >= 0 ? 'ಪೂರ್ವ' : 'ಪಶ್ಚಿಮ') + ' ಗೋಳಾರ್ಧ.', en: c.en + ' is in the ' + (c.lat >= 0 ? 'northern' : 'southern') + ' and ' + (c.lon >= 0 ? 'eastern' : 'western') + ' hemispheres.' } })),
        [{ id: 'NE', t: { kn: 'ಉತ್ತರ-ಪೂರ್ವ', en: 'North-East' } }, { id: 'NW', t: { kn: 'ಉತ್ತರ-ಪಶ್ಚಿಮ', en: 'North-West' } }, { id: 'SE', t: { kn: 'ದಕ್ಷಿಣ-ಪೂರ್ವ', en: 'South-East' } }, { id: 'SW', t: { kn: 'ದಕ್ಷಿಣ-ಪಶ್ಚಿಮ', en: 'South-West' } }]);
    });
  }

  function test(box) {
    KL.quiz(box, n => {
      const Q = timeQs(2);
      Q.push(
        { q: { kn: 'ಭೂಮಧ್ಯರೇಖೆಯ ಅಕ್ಷಾಂಶ ಎಷ್ಟು?', en: 'What is the latitude of the Equator?' }, opts: [{ kn: '0°', en: '0°' }, { kn: '23½°', en: '23½°' }, { kn: '66½°', en: '66½°' }, { kn: '90°', en: '90°' }], a: 0, why: { kn: 'ಭೂಮಧ್ಯರೇಖೆ 0° ಅಕ್ಷಾಂಶ.', en: 'The Equator is 0° latitude.' } },
        { q: { kn: 'ಪ್ರಧಾನ ಮಧ್ಯಾಹ್ನ ರೇಖೆ (0° ರೇಖಾಂಶ) ಯಾವ ಸ್ಥಳದ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ?', en: 'The Prime Meridian (0° longitude) passes through which place?' }, opts: [{ kn: 'ಗ್ರೀನ್‌ವಿಚ್ (ಇಂಗ್ಲೆಂಡ್)', en: 'Greenwich (England)' }, { kn: 'ದೆಹಲಿ', en: 'Delhi' }, { kn: 'ನ್ಯೂಯಾರ್ಕ್', en: 'New York' }, { kn: 'ಟೋಕಿಯೊ', en: 'Tokyo' }], a: 0, why: { kn: 'ಗ್ರೀನ್‌ವಿಚ್ ಮೂಲಕ ಹಾದುಹೋಗುವ ರೇಖೆ 0°.', en: 'The line through Greenwich is 0°.' } },
        { q: { kn: '15° ರೇಖಾಂಶದ ವ್ಯತ್ಯಾಸಕ್ಕೆ ಸಮಯದ ವ್ಯತ್ಯಾಸ ಎಷ್ಟು?', en: 'How much time difference is there for 15° of longitude?' }, opts: [{ kn: '1 ಗಂಟೆ', en: '1 hour' }, { kn: '4 ಗಂಟೆ', en: '4 hours' }, { kn: '15 ನಿಮಿಷ', en: '15 minutes' }, { kn: '24 ಗಂಟೆ', en: '24 hours' }], a: 0, why: { kn: '360° ÷ 24 ಗಂಟೆ = 15° ಪ್ರತಿ ಗಂಟೆಗೆ.', en: '360° ÷ 24 hours = 15° per hour.' } },
        { q: { kn: 'ಭಾರತದ ಪ್ರಮಾಣ ಕಾಲ ಯಾವ ರೇಖಾಂಶವನ್ನು ಆಧರಿಸಿದೆ?', en: 'IST is based on which meridian?' }, opts: [{ kn: '82½° ಪೂರ್ವ', en: '82½° East' }, { kn: '77½° ಪೂರ್ವ', en: '77½° East' }, { kn: '90° ಪೂರ್ವ', en: '90° East' }, { kn: '0°', en: '0°' }], a: 0, why: { kn: 'IST = 82½° ಪೂರ್ವ, ಗ್ರೀನ್‌ವಿಚ್‌ಗಿಂತ 5½ ಗಂಟೆ ಮುಂದೆ.', en: 'IST = 82½°E, 5½ hours ahead of Greenwich.' } },
        { q: { kn: 'ಉತ್ತರ ಧ್ರುವದ ಅಕ್ಷಾಂಶ ಎಷ್ಟು?', en: 'What is the latitude of the North Pole?' }, opts: [{ kn: '90° ಉತ್ತರ', en: '90°N' }, { kn: '0°', en: '0°' }, { kn: '180°', en: '180°' }, { kn: '23½° ಉತ್ತರ', en: '23½°N' }], a: 0, why: { kn: 'ಧ್ರುವಗಳು 90° ಅಕ್ಷಾಂಶದಲ್ಲಿವೆ.', en: 'The poles are at 90° latitude.' } });
      const c = KL.pick(DATA.cities, 1)[0];
      Q.push(KL.mcq({ kn: c.kn + ' ಯಾವ ಗೋಳಾರ್ಧಗಳಲ್ಲಿದೆ?', en: 'In which hemispheres is ' + c.en + '?' }, { kn: (c.lat >= 0 ? 'ಉತ್ತರ' : 'ದಕ್ಷಿಣ') + ' ಮತ್ತು ' + (c.lon >= 0 ? 'ಪೂರ್ವ' : 'ಪಶ್ಚಿಮ'), en: (c.lat >= 0 ? 'Northern' : 'Southern') + ' and ' + (c.lon >= 0 ? 'Eastern' : 'Western') },
        [{ kn: 'ಉತ್ತರ ಮತ್ತು ಪೂರ್ವ', en: 'Northern and Eastern' }, { kn: 'ಉತ್ತರ ಮತ್ತು ಪಶ್ಚಿಮ', en: 'Northern and Western' }, { kn: 'ದಕ್ಷಿಣ ಮತ್ತು ಪೂರ್ವ', en: 'Southern and Eastern' }, { kn: 'ದಕ್ಷಿಣ ಮತ್ತು ಪಶ್ಚಿಮ', en: 'Southern and Western' }],
        { kn: c.kn + ': ' + fmtLat(c.lat) + ', ' + fmtLon(c.lon), en: c.en + ': ' + fmtLat(c.lat) + ', ' + fmtLon(c.lon) }));
      return KL.shuffle(Q).slice(0, n);
    });
  }

  KL.modules.push({ id: 'latlong', icon: '🧭', cat: 'geo', title: { kn: 'ಅಕ್ಷಾಂಶ ಮತ್ತು ರೇಖಾಂಶ', en: 'Latitude and Longitude' },
    blurb: { kn: 'ನಕ್ಷೆಯಲ್ಲಿ ಒತ್ತಿ ಸ್ಥಾನ ತಿಳಿಯಿರಿ, ಸಮಯ ಲೆಕ್ಕ ಮಾಡಿ', en: 'Tap the map to read coordinates, work out time differences' },
    tabs: [{ id: 'learn', render: learn }, { id: 'see', render: explore }, { id: 'play', render: play }, { id: 'test', render: test }] });
})();
