'use strict';
// Interactive drawings for the Idea step. V['subject.item'] = { h, c: controls, draw(v), out(v), fix?(v), play?, handle?(v), drag?(v, x, y) }.
// v = the current values; draw returns SVG (380 wide, h high), out returns the line of numbers under it.
// Colours as in the lecture sketches: σ, ε, N, M red; τ, γ, T green. Compression blue, displacement orange.
window.VIZ = (() => {
  const C = { ink: '#1c232d', soft: '#566173', line: '#b9c3cf', body: '#f6e7c8', edge: '#8a7446', sig: '#c8372a', neg: '#2f6db5', tau: '#4b8412', mov: '#b86400', plas: '#7a3fa0' };
  const V = {}, W = 380;
  let lang = 'en';
  const t = (en, ro) => lang === 'ro' ? ro : en, at = x => typeof x === 'function' ? x : Array.isArray(x) ? t(...x) : x;
  const nf = (x, d = 0, sign) => { const s = Math.abs(x).toLocaleString(lang === 'ro' ? 'ro-RO' : 'en-GB', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: false }); return (Number(Math.abs(x).toFixed(d)) === 0 ? '' : x < 0 ? '−' : sign ? '+' : '') + s; };
  const sub = (a, b) => `${a}<sub>${b}</sub>`, rad = a => a * Math.PI / 180, tan = a => Math.tan(rad(a)), mix = (a, b, k) => a + (b - a) * k;

  // ---------- drawing ----------
  const r = x => Math.round(x * 10) / 10, P = pts => pts.map(p => r(p[0]) + ' ' + r(p[1])).join('L');
  const line = (x1, y1, x2, y2, c = C.ink, w = 1.6, dash = '') => `<path d="M${r(x1)} ${r(y1)}L${r(x2)} ${r(y2)}" stroke="${c}" stroke-width="${w}" ${dash && `stroke-dasharray="${dash}"`} fill="none"/>`;
  const path = (pts, c = C.ink, w = 1.6, dash = '') => `<path d="M${P(pts)}" stroke="${c}" stroke-width="${w}" ${dash && `stroke-dasharray="${dash}"`} fill="none" stroke-linejoin="round"/>`;
  const poly = (pts, fill = C.body, c = C.edge, w = 1.6, dash = '', o = 1) => `<path d="M${P(pts)}Z" fill="${fill}" fill-opacity="${o}" stroke="${c}" stroke-width="${w}" ${dash && `stroke-dasharray="${dash}"`} stroke-linejoin="round"/>`;
  const rect = (x, y, w, h, ...a) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], ...a);
  const dot = (x, y, R, c, fill = c) => `<circle cx="${r(x)}" cy="${r(y)}" r="${r(R)}" fill="${fill}" stroke="${c}" stroke-width="2"/>`;
  const head = (x, y, a, c, k = 10) => { const p = (d, s) => [x - d * Math.cos(a) + s * Math.sin(a), y - d * Math.sin(a) - s * Math.cos(a)]; return `<path d="M${P([[x, y], p(k, k * .45), p(k, -k * .45)])}Z" fill="${c}"/>`; };
  const arrow = (x1, y1, x2, y2, c, w = 2.6) => { const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1), k = Math.min(5 + w * 2, L * .7); return L < 2.5 ? '' : line(x1, y1, x2 - k * .8 * Math.cos(a), y2 - k * .8 * Math.sin(a), c, w) + head(x2, y2, a, c, k); };
  const arc = (x, y, R, a0, a1, c, w = 2, tip) => { // degrees, 0 = right, growing upwards on the screen
    const n = 24, pts = Array.from({ length: n + 1 }, (_, i) => { const a = rad(mix(a0, a1, i / n)); return [x + R * Math.cos(a), y - R * Math.sin(a)]; }), a = Math.atan2(pts[n][1] - pts[n - 3][1], pts[n][0] - pts[n - 3][0]);
    return Math.abs(a1 - a0) < 1 ? '' : path(tip ? pts.slice(0, -2) : pts, c, w) + (tip ? head(...pts[n], a, c, 6 + w * 1.6) : ''); };
  const say = (x, y, s, c = C.ink, a = 'middle', size = 15, b = 600) => `<text x="${r(x)}" y="${r(y)}" fill="${c}" text-anchor="${a}" font-size="${size}" font-weight="${b}">${String(s).replace(/_([a-z]+)/g, '<tspan dy="4" font-size="72%">$1</tspan><tspan dy="-4">&#8203;</tspan>')}</text>`;
  const wall = (x, y1, y2) => line(x, y1, x, y2, C.ink, 2.4) + Array.from({ length: Math.floor((y2 - y1) / 9) }, (_, i) => line(x, y1 + 9 * i + 4, x - 8, y1 + 9 * i + 12, C.ink, 1.1)).join('');
  const dim = (x1, x2, y, s, c = C.soft) => line(x1, y, x2, y, c, 1.3) + line(x1, y - 5, x1, y + 5, c, 1.3) + line(x2, y - 5, x2, y + 5, c, 1.3) + say((x1 + x2) / 2, y + 17, s, c, 'middle', 14);
  const mesh = (f, nx, ny, fill = C.body) => { const row = (j, k = 24) => Array.from({ length: k + 1 }, (_, i) => f(i / k, j)), col = i => Array.from({ length: 9 }, (_, j) => f(i, j / 8)); let g = poly([...row(0), ...col(1), ...row(1).reverse(), ...col(0).reverse()], fill, C.edge, 1.8); for (let i = 1; i < nx; i++) g += path(col(i / nx), C.edge, .8); for (let j = 1; j < ny; j++) g += path(row(j / ny), C.edge, .8); return g; };
  const axes = (x0, y0, x1, y1, sx, sy) => arrow(x0, y0, x1, y0, C.ink, 1.4) + arrow(x0, y0, x0, y1, C.ink, 1.4) + say(x1, y0 + 17, sx, C.ink, 'end', 13) + say(x0 + 7, y1 + 8, sy, C.ink, 'start', 13);
  const range = (k, l, min, max, step, v, show) => ({ k, l, min, max, step, v, show }), pick = (k, l, o) => ({ k, l, o, v: o[0][0] }), push = (l, to) => ({ l, to });

  // ---------- subject 1 ----------
  V['1.1'] = {
    h: 165, c: [pick('see', '', [['out', 'Outside', 'Exterior'], ['in', 'Inside', 'Interior']]), range('F', ['Pull', 'Trage'], 0, 100, 5, 60, v => nf(v.F) + ' kN')],
    play: [{ see: 'out', F: 0 }, { F: 100 }, { F: 60 }, { see: 'in', F: 60 }, { F: 100 }, { F: 60 }],
    draw(v) {
      const x0 = 34, L = 210, e = v.F * .5, H = 58 - v.F * .06, y = 70 - H / 2, X = s => x0 + s * (L + e); let g = wall(x0, 34, 106);
      if (v.see === 'out') g += mesh((s, q) => [X(s), y + q * H], 8, 3) + rect(x0, 41, L, 58, 'none', C.soft, 1.3, '5 4') + (e > 6 ? dim(x0 + L, X(1), 118, 'Δl', C.sig) : '');
      else { g += rect(x0, y, L + e, H, '#fbf5e8'); for (const s of [.27, .53, .79]) { const x = X(s), k = v.F * .24; g += line(x, y - 7, x, y + H + 7, C.soft, 1.3, '4 3'); for (const j of [0, 1]) g += arrow(x, y + 11 + j * 27, x + k, y + 11 + j * 27, C.sig, 2) + arrow(x, y + 23 + j * 27, x - k, y + 23 + j * 27, C.sig, 2); } }
      return g + arrow(X(1), 70, X(1) + 12 + v.F * .38, 70, C.ink, 3) + say(X(1) + 16, 54, 'F', C.ink, 'start');
    },
    out: v => v.see === 'out' ? t(`You can measure it: Δl = ${nf(v.F * .01, 2)} mm`, `Se poate măsura: Δl = ${nf(v.F * .01, 2)} mm`) : t(`You can't see it: at every cut the two sides pull on each other with ${nf(v.F)} kN`, `Nu se vede: în orice tăietură, cele două părți se trag una pe alta cu ${nf(v.F)} kN`),
  };
  V['1.2'] = {
    h: 205, c: [pick('how', '', [['bend', 'Bend', 'Îndoaie'], ['slide', 'Slide', 'Alunecă']]), range('a', ['How much', 'Cât'], 0, 1, .02, .7, v => nf(v.a * 100) + ' %')],
    play: [{ how: 'bend', a: 0 }, { a: 1 }, { a: .7 }, { how: 'slide', a: 0 }, { a: 1 }, { a: .7 }],
    at(v, s, q) { const L = 230, z = (q - .5) * 56; if (v.how === 'slide') return [36 + s * L + v.a * 72, 62 + z]; const w = v.a * 76 * s * s, f = v.a * 152 * s / L; return [36 + s * L - z * Math.sin(f) - v.a * 12 * s * s * s, 62 + w + z * Math.cos(f)]; },
    draw(v) {
      const a = this.at({ how: 'slide', a: 0 }, .875, 0), b = this.at(v, .875, 0), far = Math.hypot(b[0] - a[0], b[1] - a[1]) > 8;
      return (v.how === 'bend' ? wall(36, 26, 98) : line(20, 91, 372, 91, C.ink, 2)) + rect(36, 34, 230, 56, 'none', C.soft, 1.3, '5 4') + mesh((s, q) => this.at(v, s, q), 8, 2)
        + dot(...a, 5, C.mov, '#fff') + (far ? path([a, [b[0], a[1]], b], C.mov, 1.2, '3 3') + arrow(...a, ...b, C.mov) : '') + dot(...b, 5, C.mov)
        + arrow(312, 150, 352, 150, C.soft, 1.4) + say(360, 155, 'x', C.soft) + arrow(312, 150, 312, 188, C.soft, 1.4) + say(312, 202, 'z', C.soft);
    },
    out(v) { const a = this.at({ how: 'slide', a: 0 }, .875, 0), b = this.at(v, .875, 0), k = 60 / 230; return `u = ${nf((b[0] - a[0]) * k, 1)} mm · w = ${nf((b[1] - a[1]) * k, 1)} mm · ${v.a < .02 ? t('nothing moved yet', 'încă nu s-a mișcat nimic') : v.how === 'slide' ? t('squares unchanged', 'pătrățele neschimbate') : t('squares deformed', 'pătrățele deformate')}`; },
  };
  V['1.3'] = {
    h: 150, c: [range('l', ['Length l', 'Lungimea l'], 50, 200, 10, 100, v => nf(v.l) + ' mm'), range('d', ['Stretch Δl', 'Alungirea Δl'], -2, 2, .1, 1, v => nf(v.d, 1, 1) + ' mm')],
    play: [{ l: 100, d: 0 }, { d: 2 }, { d: -2 }, { d: 1 }, { l: 200 }, { l: 50 }, { l: 100 }],
    draw(v) {
      const x0 = 34, k = 1.4, x1 = x0 + v.l * k, x2 = x1 + v.d * 14, H = 46 - v.d * 3, n = Math.round(v.l / 10); let g = wall(x0, 28, 92) + mesh((s, q) => [mix(x0, x2, s), 60 + (q - .5) * H], n, 1);
      g += line(x1, 26, x1, 112, C.soft, 1.3, '5 4') + (Math.abs(v.d) > .04 ? rect(Math.min(x1, x2), 60 - H / 2, Math.abs(x2 - x1), H, v.d > 0 ? C.sig : C.neg, 'none', 0, '', .4) + arrow(x1, 18, x2 + (v.d > 0 ? 8 : -8), 18, v.d > 0 ? C.sig : C.neg, 2.2) + say(x1 + (v.d > 0 ? -7 : 7), 23, 'Δl', v.d > 0 ? C.sig : C.neg, v.d > 0 ? 'end' : 'start') : '');
      return g + dim(x0, x1, 116, `l = ${nf(v.l)} mm`);
    },
    out: v => `ε = Δl / l = ${nf(v.d, 1)} / ${nf(v.l)} = <b>${nf(v.d / v.l, 3, 1)}</b> · ${Math.abs(v.d) < .05 ? t('no change', 'nicio schimbare') : v.d > 0 ? t('longer', 'alungire') : t('shorter', 'scurtare')}`,
  };
  V['1.4'] = {
    h: 172, c: [range('g', ['Push', 'Împinge'], -20, 20, 1, 12, v => nf(v.g, 0, 1) + '°')],
    play: [{ g: 0 }, { g: 20 }, { g: -20 }, { g: 12 }],
    draw(v) {
      const x = 115, b = 142, H = 108, w = 130, n = 9, k = tan(v.g); let g = '';
      for (let i = 0; i < n; i++) g += rect(x + (i + .5) * H / n * k, b - (i + 1) * H / n, w, H / n, C.body, C.edge, 1);
      g += rect(x, b - H, w, H, 'none', C.soft, 1.3, '5 4') + poly([[x, b], [x + w, b], [x + w + H * k, b - H], [x + H * k, b - H]], 'none', C.tau, 2.4);
      if (Math.abs(v.g) > 1) g += arrow(x + w / 2 - (v.g > 0 ? 40 : -40), b - H - 13, x + w / 2 + (v.g > 0 ? 40 : -40), b - H - 13, C.tau, 3) + arc(x, b, 78, 90, 90 - v.g, C.tau, 3) + say(x + (v.g > 0 ? -13 : 14), b - 72, 'γ', C.tau, 'middle', 19);
      return g + arc(x, b, 26, 0, 90 - v.g, C.ink, 1.8) + say(x + 46, b - 20, nf(90 - v.g) + '°', C.ink) + line(70, b, 330, b, C.ink, 1.6);
    },
    out: v => `90° − ${nf(90 - v.g)}° → γ = <b>${nf(v.g, 0, 1)}°</b> (${nf(rad(v.g), 2, 1)} rad) · ${!Math.round(v.g) ? t('right angle kept', 'unghi drept păstrat') : v.g > 0 ? t('smaller corner', 'colț mai mic') : t('larger corner', 'colț mai mare')}`,
  };
  { // the bar gets thinner: ε(s) = k / (1.25 − s), s = 0…1 along 500 mm; the point is at s = 0.4
    const k = .00425, e = s => k / (1.25 - s), avg = l => k * Math.log(.85 / (.85 - l)) / l;
    V['1.5'] = {
      h: 226, c: [range('l', ['Piece l', 'Bucata l'], 5, 300, 5, 300, v => nf(v.l) + ' mm')], play: [{ l: 300 }, { l: 5 }, { l: 300 }],
      draw(v) {
        const x0 = 40, X = s => x0 + s * 300, h = s => 34 * (1.25 - s) / 1.25, a = .4, b = a + v.l / 500, Y = y => 200 - y * 4700, m = avg(v.l / 500);
        return wall(x0, 6, 82) + poly([[X(0), 44 - h(0)], [X(1), 44 - h(1)], [X(1), 44 + h(1)], [X(0), 44 + h(0)]]) + poly([[X(a), 44 - h(a)], [X(b), 44 - h(b)], [X(b), 44 + h(b)], [X(a), 44 + h(a)]], C.sig, C.sig, 1.4, '', .3) + arrow(X(1), 44, X(1) + 32, 44, C.ink, 3) + dot(X(a), 44, 4, C.ink) + say((X(a) + X(b)) / 2 + (v.l < 40 ? 12 : 0), 86, 'l', C.sig)
          + line(X(a), 44, X(a), 200, C.soft, 1.2, '4 3') + line(X(b), 44 + h(b), X(b), 200, C.soft, 1.2, '4 3') + axes(x0, 200, 372, 104, 'x', 'ε')
          + rect(X(a), Y(m), X(b) - X(a), 200 - Y(m), C.sig, C.sig, 1.6, '', .2) + path(Array.from({ length: 41 }, (_, i) => [X(i / 40), Y(e(i / 40))]), C.ink, 2) + dot(X(a), Y(e(a)), 4.5, C.ink) + say(X(b) + 6 > 300 ? X(a) - 8 : X(b) + 7, Y(m) + 1, 'Δl / l', C.sig, X(b) + 6 > 300 ? 'end' : 'start', 14);
      },
      out: v => `Δl / l = <b>${nf(avg(v.l / 500), 4)}</b> · ${t('at the point', 'în punct')}: ε = ${nf(e(.4), 4)}`,
    };
  }
  V['1.6'] = {
    h: 190, c: [range('e', 'ε', -30, 30, 1, 20, v => nf(v.e, 0, 1) + ' %'), range('g', 'γ', 0, 25, 1, 0, v => nf(v.g, 0, 1) + '°')],
    play: [{ e: 0, g: 0 }, { e: 30 }, { e: -30 }, { e: 0 }, { g: 25 }, { g: 0 }, { e: 20 }],
    draw(v) {
      const S = 100, f = (e, g) => { const L = S * (1 + e / 100), k = S * tan(g), q = (x, y, d) => [105 + x + d * 42, 172 - y - d * 30]; return { front: [q(0, 0, 0), q(L, 0, 0), q(L + k, S, 0), q(k, S, 0)], top: [q(k, S, 0), q(L + k, S, 0), q(L + k, S, 1), q(k, S, 1)], side: [q(L, 0, 0), q(L, 0, 1), q(L + k, S, 1), q(L + k, S, 0)] }; };
      const a = f(v.e, v.g), b = f(0, 0);
      return poly(a.top, '#fbf2de') + poly(a.side, '#e9d6ad') + poly(a.front) + ['front', 'top', 'side'].map(k => poly(b[k], 'none', C.soft, 1.1, '4 4')).join('');
    },
    out: v => `${t('Volume', 'Volum')}: <b class="${Math.round(v.e) ? 'on' : ''}">${nf(100 + v.e)} %</b> · ${t('corner', 'colț')}: <b class="${Math.round(v.g) ? 'on2' : ''}">${nf(90 - v.g)}°</b>`,
  };
  V['1.7'] = { // elastic up to 60, then plastic; the way back is always parallel to the elastic line
    h: 215, c: [range('F', ['Pull', 'Trage'], 0, 100, 1, 0, v => nf(v.F)), push(['Let go', 'Dă drumul'], [{ F: 0 }]), push(['New piece', 'Piesă nouă'], [{ F: 0, max: 0 }])], more: { max: 0 },
    play: [{ F: 0, max: 0 }, { F: 50 }, { F: 0 }, { F: 92 }, { F: 0 }],
    fix(v) { v.max = Math.max(v.max, v.F); }, e: F => F <= 60 ? F / 60 : 1 + (F - 60) / 10, stay(v) { return v.max <= 60 ? 0 : this.e(v.max) - v.max / 60; },
    draw(v) {
      const ep = this.stay(v), e = ep + v.F / 60, X = a => 158 + a * 38, Y = F => 180 - F * 1.45, top = Math.min(v.max, 60), y1 = 104 + e * 13;
      let g = line(26, 14, 98, 14, C.ink, 2.4) + rect(46, 14, 32, y1 - 14, C.body) + line(28, 104, 96, 104, C.soft, 1.3, '5 4') + (ep > .05 ? rect(46, 104, 32, ep * 13, C.plas, 'none', 0, '', .45) : '') + arrow(62, y1, 62, y1 + v.F * .3, C.ink, 3);
      g += rect(158, Y(60), 210, 180 - Y(60), C.tau, 'none', 0, '', .1) + say(366, Y(60) - 6, t('limit', 'limita'), C.tau, 'end', 13) + line(158, Y(60), 368, Y(60), C.tau, 1.2, '5 4') + path([[X(0), Y(0)], [X(1), Y(60)], [X(5), Y(100)]], C.line, 2) + axes(158, 180, 374, 14, t('stretch', 'alungire'), t('pull', 'forță'));
      g += path([[X(0), Y(0)], [X(top / 60), Y(top)], ...(v.max > 60 ? [[X(this.e(v.max)), Y(v.max)]] : []), [X(e), Y(v.F)]], C.sig, 3) + (ep > .05 ? line(X(0), 180, X(ep), 180, C.plas, 5) + say(X(ep / 2), 198, t('stays', 'rămâne'), C.plas, 'middle', 13) : '');
      return g + dot(X(e), Y(v.F), 5, C.sig);
    },
    out(v) { const p = v.max > 60; return v.F > .5 ? (p ? t('Past the limit: part of the stretch will stay.', 'Peste limită: o parte din alungire va rămâne.') : t('Below the limit: let go and it springs back.', 'Sub limită: dai drumul și își revine.')) : p ? t('Let go, but it stays longer: <b>plastic</b>.', 'Ai dat drumul, dar rămâne mai lungă: <b>plastic</b>.') : v.max > 1 ? t('Back to the start: <b>elastic</b>.', 'A revenit la început: <b>elastic</b>.') : t('Start pulling.', 'Începe să tragi.'); },
  };
  V['1.8'] = {
    h: 122, c: [range('z', ['Zoom', 'Mărire'], 1, 100, 1, 1, v => '×' + nf(v.z))], play: [{ z: 1 }, { z: 100 }, { z: 1 }],
    draw: v => { const e = v.z * .3; return wall(34, 14, 82) + rect(34, 28, 300 + e, 40) + rect(334, 28, e, 40, C.sig, 'none', 0, '', .75) + line(334, 14, 334, 80, C.soft, 1.2, '4 3') + dim(34, 334, 90, '1000 mm') + (v.z > 25 ? say(338, 88, '1 mm', C.sig, 'start', 14) : ''); },
    out: v => `1 + ε = 1 + 1/1000 = ${nf(1.001, 3)} ≅ 1${v.z < 2 ? ` · ${t('the stretch is there, but you cannot see it', 'alungirea există, dar nu se vede')}` : ''}`,
  };
  V['1.9'] = {
    h: 232, c: [range('a', ['u of A', 'u în A'], 0, 5, .5, 1, v => nf(v.a, 1) + ' mm'), range('b', ['u of B', 'u în B'], 0, 5, .5, 3, v => nf(v.b, 1) + ' mm')],
    play: [{ a: 1, b: 1 }, { a: 4, b: 4 }, { a: 1, b: 1 }, { b: 5 }, { b: 3 }],
    draw(v) {
      const A = 84, B = 264, k = 13, a = A + v.a * k, b = B + v.b * k, Y = u => 208 - u * 17;
      return mesh((s, q) => [mix(a, b, s), 38 + q * 34], 5, 1) + line(A, 22, A, 208, C.soft, 1.2, '4 3') + line(B, 22, B, 208, C.soft, 1.2, '4 3') + arrow(A, 24, a, 24, C.mov) + arrow(B, 24, b, 24, C.mov) + dot(a, 55, 5, C.mov) + dot(b, 55, 5, C.mov) + say(A - 10, 29, 'A', C.ink, 'end') + say(B - 10, 29, 'B', C.ink, 'end')
        + axes(40, 208, 372, 100, 'x', 'u') + say((A + B) / 2, 225, '100 mm', C.soft, 'middle', 13) + path([[A, Y(v.a)], [B, Y(v.a)]], C.soft, 1.3, '4 3') + (Math.abs(v.b - v.a) > .1 ? arrow(B + 9, Y(v.a), B + 9, Y(v.b), C.sig, 2) + say(B + 18, Y((v.a + v.b) / 2) + 5, nf(v.b - v.a, 1, 1), C.sig, 'start', 14) : '') + line(A, Y(v.a), B, Y(v.b), C.sig, 3) + dot(A, Y(v.a), 4.5, C.mov) + dot(B, Y(v.b), 4.5, C.mov);
    },
    out: v => `ε = (${nf(v.b, 1)} − ${nf(v.a, 1)}) / 100 = <b>${nf((v.b - v.a) / 100, 3, 1)}</b>${Math.abs(v.a - v.b) < .05 ? ` · ${v.a > .05 ? t('moved, but not stretched', 's-a mutat, dar nu s-a lungit') : t('nothing moved', 'nimic nu s-a mișcat')}` : ''}`,
  };
  V['1.10'] = {
    h: 205, c: [range('a', ['Bottom side', 'Latura de jos'], -15, 15, 1, 10, v => nf(v.a, 0, 1) + '°'), range('b', ['Left side', 'Latura din stânga'], -15, 15, 1, 6, v => nf(v.b, 0, 1) + '°')],
    play: [{ a: 0, b: 0 }, { a: 12 }, { b: 12 }, { a: 12, b: -12 }, { a: 10, b: 6 }],
    draw(v) {
      const S = 118, q = (x, y) => [130 + x * Math.cos(rad(v.a)) + y * Math.sin(rad(v.b)), 168 - y * Math.cos(rad(v.b)) - x * Math.sin(rad(v.a))], c = [q(0, 0), q(S, 0), q(S, S), q(0, S)];
      return axes(130, 168, 300, 18, 'x', 'y') + rect(130, 168 - S, S, S, 'none', C.soft, 1.3, '5 4') + poly(c, C.body, C.edge, 1.8, '', .85) + line(...c[0], ...c[1], C.tau, 3.2) + line(...c[0], ...c[3], C.tau, 3.2)
        + arc(130, 168, 84, 0, v.a, C.tau, 3) + arc(130, 168, 84, 90, 90 - v.b, C.tau, 3) + arc(130, 168, 24, v.a, 90 - v.b, C.ink, 1.8) + say(168, 140, nf(90 - v.a - v.b) + '°', C.ink)
        + (Math.abs(v.a) > 2 ? say(262, 168 - 125 * Math.sin(rad(v.a)) + (v.a > 0 ? 14 : 2), '∂v/∂x', C.tau, 'start', 14) : '') + (Math.abs(v.b) > 2 ? say(122 + Math.min(0, 125 * Math.sin(rad(v.b))), 58, '∂u/∂y', C.tau, 'end', 14) : '');
    },
    out: v => `γ = ${nf(v.a)}° + ${v.b < -.5 ? `(${nf(v.b)}°)` : nf(v.b) + '°'} = <b>${nf(v.a + v.b, 0, 1)}°</b>${Math.abs(v.a + v.b) < .5 && Math.abs(v.a) > .5 ? ` · ${t('only turned, same shape', 'doar rotit, aceeași formă')}` : ''}`,
  };
  V['1.11'] = {
    h: 130, c: [range('g', ['Open the cut', 'Deschide tăietura'], 0, 80, 1, 0, v => '')], play: [{ g: 0 }, { g: 80 }],
    draw(v) {
      const a = 190 - v.g / 2, b = 190 + v.g / 2, k = Math.min(32, v.g * .5); let g = rect(a - 100, 32, 100, 66) + rect(b, 32, 100, 66) + arrow(a - 100, 65, a - 138, 65, C.ink, 3) + arrow(b + 100, 65, b + 138, 65, C.ink, 3) + say(a - 122, 54, 'F') + say(b + 122, 54, 'F');
      if (v.g < 3) g += line(190, 22, 190, 108, C.sig, 1.6, '5 4');
      for (let i = 0; i < 3; i++) g += arrow(a, 42 + i * 22, a + k, 42 + i * 22, C.sig, 2.4) + arrow(b, 53 + i * 20, b - k, 53 + i * 20, C.sig, 2.4);
      return g + (v.g > 30 ? say(a - 50, 118, t('left half', 'stânga'), C.soft, 'middle', 13) + say(b + 50, 118, t('right half', 'dreapta'), C.soft, 'middle', 13) : '');
    },
    out: v => v.g < 3 ? t('Closed: the forces are there, but hidden.', 'Închis: forțele există, dar nu se văd.') : t('Left face: F → · right face: ← F · equal and opposite', 'Fața din stânga: F → · fața din dreapta: ← F · egale și opuse'),
  };
  V['1.12'] = {
    h: 196, c: [range('F', ['Weight', 'Greutate'], 0, 2000, 100, 1000, v => nf(v.F) + ' N'), range('A', ['Rope area', 'Aria sforii'], 20, 200, 10, 50, v => nf(v.A) + ' mm²')],
    play: [{ F: 0, A: 50 }, { F: 2000 }, { F: 1000 }, { A: 200 }, { A: 20 }, { A: 50 }],
    draw(v) {
      const s = v.F / v.A, hot = Math.min(1, s / 50), w = Math.sqrt(v.A) * 2.6, b = 26 + v.F * .02, col = n => `rgb(${[246, 231, 200].map((c, i) => Math.round(mix(c, [200, 55, 42][i], n)))})`, n = Math.round(v.A / 10);
      let g = line(30, 14, 140, 14, C.ink, 2.6) + rect(85 - w / 2, 14, w, 104, col(hot), C.edge) + rect(85 - b / 2, 118, b, b * .8, '#cdd5df', C.ink) + say(85, 122 + b * .4 + 2, b > 38 ? nf(v.F) + ' N' : '', C.ink, 'middle', b > 55 ? 14 : 10);
      g += say(272, 22, t('the cut, seen from the front', 'tăietura, văzută din față'), C.soft, 'middle', 13);
      for (let i = 0; i < n; i++) { const x = 212 + i % 5 * 24, y = 34 + Math.floor(i / 5) * 24; g += rect(x, y, 24, 24, col(hot), C.edge, 1) + (s > .5 ? dot(x + 12, y + 12, Math.min(9, 1 + Math.sqrt(s) * .85), C.sig) : ''); }
      return g + say(272, 150, t('1 square = 10 mm²', '1 pătrățel = 10 mm²'), C.soft, 'middle', 13) + say(272, 176, `${nf(s, s < 10 ? 1 : 0)} MPa`, C.sig, 'middle', 20);
    },
    out: v => `${t('stress', 'tensiune')} = ${nf(v.F)} N ÷ ${nf(v.A)} mm² = <b>${nf(v.F / v.A, 1)} MPa</b>`,
  };
  V['1.13'] = {
    h: 128, c: [range('s', 'σ', -100, 100, 5, 60, v => nf(v.s, 0, 1) + ' MPa')], play: [{ s: 0 }, { s: 100 }, { s: -100 }, { s: 60 }],
    draw(v) {
      const c = v.s > 0 ? C.sig : C.neg, G = 27, H = 62 - v.s * .08, L = 92 + v.s * .1, a = 190 - G, b = 190 + G, k = Math.abs(v.s) * .22, y = 60 - H / 2, o = 10 + Math.abs(v.s) * .28; let g = rect(a - L, y, L, H) + rect(b, y, L, H);
      for (let i = 0; i < 3; i++) { const y1 = 40 + i * 20, y2 = v.s > 0 ? y1 + 10 : y1; g += v.s > 0 ? arrow(a, y1 - 5, a + k * 1.8, y1 - 5, c) + arrow(b, y2 - 5, b - k * 1.8, y2 - 5, c) : arrow(a + k, y1, a, y1, c) + arrow(b - k, y1, b, y1, c); }
      if (Math.abs(v.s) > 2) g += v.s > 0 ? arrow(a - L, 60, a - L - o, 60, C.ink, 3) + arrow(b + L, 60, b + L + o, 60, C.ink, 3) : arrow(a - L - o, 60, a - L, 60, C.ink, 3) + arrow(b + L + o, 60, b + L, 60, C.ink, 3);
      return g + say(190, 118, Math.abs(v.s) < 3 ? 'σ = 0' : v.s > 0 ? t('σ + tension', 'σ + întindere') : t('σ − compression', 'σ − compresiune'), Math.abs(v.s) < 3 ? C.soft : c, 'middle', 16);
    },
    out: v => Math.abs(v.s) < 3 ? t('no stress', 'fără tensiune') : v.s > 0 ? t('The faces are pulled apart. The bar gets longer and thinner.', 'Fețele sunt trase una de alta. Bara se lungește și se subțiază.') : t('The faces are pressed together. The bar gets shorter and thicker.', 'Fețele sunt apăsate una pe alta. Bara se scurtează și se îngroașă.'),
  };
  V['1.14'] = {
    h: 165, c: [range('s', 'τ', 0, 100, 5, 50, v => nf(v.s) + ' MPa')], play: [{ s: 0 }, { s: 100 }, { s: 50 }],
    draw(v) {
      const d = v.s * .34, k = v.s * .5, y = 32, H = 74, a = 180, b = 200, o = 8 + v.s * .24;
      return rect(a - 110, y, 110, H) + rect(b, y + d, 110, H) + (v.s > 3 ? arrow(a + 5, y + H / 2 - k / 2, a + 5, y + H / 2 + k / 2, C.tau, 3) + arrow(b - 5, y + d + H / 2 + k / 2, b - 5, y + d + H / 2 - k / 2, C.tau, 3) + arrow(125, y + H + o, 125, y + H, C.ink, 3) + arrow(255, y + d - o, 255, y + d, C.ink, 3) + say(a - 9, y + H / 2 + 5, 'τ', C.tau, 'end', 18) + say(b + 9, y + d + H / 2 + 5, 'τ', C.tau, 'start', 18) : '');
    },
    out: v => v.s < 3 ? t('no stress', 'fără tensiune') : t('The right half slides down, the left half holds it back.', 'Jumătatea din dreapta alunecă în jos, cea din stânga o ține.'),
  };
  V['1.15'] = {
    h: 215, c: [range('s', 'σ', -80, 100, 5, 60, v => nf(v.s, 0, 1) + ' MPa'), range('q', 'τ', -80, 80, 5, 45, v => nf(v.q, 0, 1) + ' MPa')], play: [{ s: 100, q: 0 }, { s: 60, q: 45 }, { s: 0, q: 80 }, { s: -60, q: 45 }, { s: 60, q: 45 }],
    handle: v => [160 + v.s * 1.6, 105 + v.q * 1.15], drag(v, x, y) { v.s = Math.max(-80, Math.min(100, Math.round((x - 160) / 8) * 5)); v.q = Math.max(-80, Math.min(80, Math.round((y - 105) / 5.75) * 5)); },
    draw(v) {
      const [x, y] = this.handle(v), c = v.s < 0 ? C.neg : C.sig, big = Math.abs(v.s) > 9 && Math.abs(v.q) > 9;
      return poly([[20, 12], [160, 12], [160, 203], [20, 203]], C.body, 'none') + line(160, 8, 160, 207, C.ink, 2.4) + say(30, 32, t('body', 'corp'), C.edge, 'start', 13) + (big ? path([[x, 105], [x, y], [160, y]], C.soft, 1.3, '4 3') + path([[160 + Math.sign(v.s) * 11, 105], [160 + Math.sign(v.s) * 11, 105 + Math.sign(v.q) * 11], [160, 105 + Math.sign(v.q) * 11]], C.soft, 1.2) : '')
        + arrow(160, 105, x, 105, c, 3) + arrow(160, 105, 160, y, C.tau, 3.4) + arrow(160, 105, x, y, C.ink, 3.4) + (Math.abs(v.s) > 9 ? say(mix(160, x, .6), v.q > 0 ? 97 : 122, 'σ', c, 'middle', 18) : '') + (Math.abs(v.q) > 9 ? say(v.s < 0 ? 174 : 148, mix(105, y, .6) + 5, 'τ', C.tau, 'middle', 18) : '') + (big ? say(mix(160, x, .55) + (v.s > 0 ? 14 : -14), mix(105, y, .55) + (v.q > 0 ? -4 : 16), 'p', C.ink, 'middle', 18) : '');
    },
    out: v => `p = √(${nf(Math.abs(v.s))}² + ${nf(Math.abs(v.q))}²) = <b>${nf(Math.hypot(v.s, v.q), 1)} MPa</b>`,
  };
  V['1.16'] = {
    h: 224, c: [pick('n', ['Face ⟂', 'Fața ⟂'], ['x', 'y', 'z'].map(a => [a, a, a])), Object.assign(pick('d', ['Direction', 'Direcția'], ['x', 'y', 'z'].map(a => [a, a, a])), { v: 'y' })],
    draw(v) {
      const U = { x: [104, 0], y: [-40, 30], z: [0, 104] }, q = (x, y, z) => [148 + x * U.x[0] + y * U.y[0] + z * U.z[0], 34 + x * U.x[1] + y * U.y[1] + z * U.z[1]], same = v.n === v.d, c = same ? C.sig : C.tau;
      const cor = (a, b) => v.n === 'x' ? q(1, a, b) : v.n === 'y' ? q(a, 1, b) : q(a, b, 1), m = cor(.5, .5), d = U[v.d], k = 62 / Math.hypot(...d), E = (a, b) => line(...q(...a), ...q(...b), C.edge, 1.5), tip = [m[0] + d[0] * k, m[1] + d[1] * k];
      let g = poly([cor(0, 0), cor(1, 0), cor(1, 1), cor(0, 1)], '#f3c98a', C.edge, 1.5, '', .75); for (const a of [0, 1]) for (const b of [0, 1]) g += E([0, a, b], [1, a, b]) + E([a, 0, b], [a, 1, b]) + E([a, b, 0], [a, b, 1]);
      for (const a of ['x', 'y', 'z']) { const [i, j] = U[a], w = 40 / Math.hypot(i, j); g += arrow(312, 60, 312 + i * w, 60 + j * w, C.soft, 1.6) + say(312 + i * w * 1.3, 65 + j * w * 1.3, a, C.soft); }
      return g + arrow(...m, ...tip, c, 4) + dot(...m, 3.5, c) + say(312, 160, (same ? 'σ_' + v.n : 'τ_' + v.n + v.d), c, 'middle', 30);
    },
    out: v => `${t('face perpendicular to', 'fața perpendiculară pe')} ${v.n}, ${t('stress along', 'tensiunea după')} ${v.d} → <b>${v.n === v.d ? sub('σ', v.n) : sub('τ', v.n + v.d)}</b>`,
  };
  V['1.17'] = {
    h: 190, c: [range('m', ['Add up', 'Adună'], 0, 100, 1, 0, v => nf(v.m) + ' %')], play: [{ m: 0 }, { m: 100 }],
    draw(v) {
      const x = 150, G = 95, n = 8, k = v.m / 100; let g = rect(24, 25, 126, 140) + line(24, G, 350, G, C.soft, 1, '10 4 2 4');
      for (let i = 0; i < n; i++) { const y = 34 + i * 17.4, L = 18 + i * 9; g += `<g opacity="${r(1 - k * .85)}">${arrow(x, mix(y, G, k), x + L, mix(y, G, k), C.sig, 2.2)}</g>`; }
      if (k > .15) g += `<g opacity="${r(k)}">${arrow(x, G, x + 40 + k * 110, G, C.sig, 5.5)}${say(x + 50 + k * 110, G - 13, 'N', C.sig, 'middle', 19)}${arc(x, G, 48, -72, 144 * k - 72, C.sig, 4, 1)}${say(x + 60, G + 48, 'M', C.sig, 'middle', 19)}</g>`;
      return g + dot(x, G, 4.5, C.ink) + say(x - 9, G - 8, 'G', C.ink, 'end');
    },
    out: v => v.m < 50 ? t('8 small forces, each one different', '8 forțe mici, fiecare alta') : t('1 force N + 1 moment M in G: the same effect', '1 forță N + 1 moment M în G: același efect'),
  };
  V['1.18'] = { // section 100 × 100 mm: N = average · 10 kN per MPa, M = half the difference · 1/6 kN·m per MPa
    h: 185, c: [pick('w', '', [['y', 'From the side: M<sub>y</sub>', 'Din lateral: M<sub>y</sub>'], ['z', 'From above: M<sub>z</sub>', 'De sus: M<sub>z</sub>']]), range('a', v => v.w === 'y' ? t('σ at the top', 'σ sus') : t('σ at the back', 'σ în spate'), -100, 100, 5, -40, v => nf(v.a, 0, 1) + ' MPa'), range('b', v => v.w === 'y' ? t('σ at the bottom', 'σ jos') : t('σ at the front', 'σ în față'), -100, 100, 5, 100, v => nf(v.b, 0, 1) + ' MPa')],
    play: [{ a: 0, b: 0 }, { a: 80, b: 80 }, { a: 0, b: 0 }, { a: -100, b: 100 }, { a: 100, b: -100 }, { a: -40, b: 100 }],
    draw(v) {
      const x = 100, y0 = 32, H = 110, k = .58, Y = q => y0 + q * H, s = q => mix(v.a, v.b, q), z = v.a * v.b < 0 ? v.a / (v.a - v.b) : null, part = (p, q) => poly([[x, Y(p)], [x + s(p) * k, Y(p)], [x + s(q) * k, Y(q)], [x, Y(q)]], s((p + q) / 2) >= 0 ? C.sig : C.neg, 'none', 0, '', .22) + line(x + s(p) * k, Y(p), x + s(q) * k, Y(q), s((p + q) / 2) >= 0 ? C.sig : C.neg, 2.4);
      let g = rect(18, y0, x - 18, H) + (z === null ? part(0, 1) : part(0, z) + part(z, 1)) + line(x, y0 - 8, x, y0 + H + 8, C.ink, 2.2);
      for (let i = 0; i < 7; i++) { const q = i / 6; g += arrow(x, Y(q), x + s(q) * k, Y(q), s(q) >= 0 ? C.sig : C.neg, 1.8); }
      const L = 134 + (v.a + v.b) * .05, f = (v.b - v.a) * .12, B = (e, c, l) => mesh((p, q) => { const u = 2 * p - 1, w = (q - .5) * 46, fi = -4 * f * u / L * 1.5; return [280 + u * l / 2 - w * fi, 87 + f * (.4 - u * u) + w]; }, 6, 2, c);
      g += rect(280 - 67, 64, 134, 46, 'none', C.soft, 1.2, '5 4') + B(0, C.body, L);
      return g + say(59, 172, t('the cut', 'tăietura'), C.soft, 'middle', 13) + say(280, 172, t('what the bar does', 'ce face bara'), C.soft, 'middle', 13);
    },
    out(v) { const N = (v.a + v.b) * 5, M = (v.b - v.a) / 12; return `N = <b>${nf(N, 0, 1)} kN</b> · ${sub('M', v.w)} = <b>${nf(M, 1, 1)} kN·m</b> · ${Math.abs(M) < .1 ? Math.abs(N) < 1 ? t('nothing', 'nimic') : N > 0 ? t('only stretched', 'doar întinsă') : t('only pressed', 'doar comprimată') : Math.abs(N) < 1 ? t('only bent', 'doar îndoită') : t('bent + ', 'îndoită + ') + (N > 0 ? t('stretched', 'întinsă') : t('pressed', 'comprimată'))}`; },
  };
  V['1.19'] = { // the section is seen from the front, x towards you, y to the left, z down, as in the lecture sketch
    h: 190, c: [pick('w', '', [['z', 'T<sub>z</sub>', 'T<sub>z</sub>'], ['y', 'T<sub>y</sub>', 'T<sub>y</sub>'], ['t', 'M<sub>t</sub>', 'M<sub>t</sub>']]), range('s', 'τ', 0, 100, 5, 60, v => nf(v.s) + ' MPa')],
    play: [{ w: 'z', s: 0 }, { s: 100 }, { w: 'y', s: 0 }, { s: 100 }, { w: 't', s: 0 }, { s: 100 }, { w: 'z', s: 60 }],
    draw(v) {
      const x = 94, y = 88, R = 66, k = v.s / 100, dir = v.w === 'z' ? [0, 1] : [-1, 0], disc = (a, b, turn, fill) => `<ellipse cx="${r(a)}" cy="${r(b)}" rx="46" ry="46" fill="${fill}" stroke="${C.edge}" stroke-width="1.8"/>` + [0, 90].map(d => { const q = rad(d + turn); return line(a - 46 * Math.cos(q), b + 46 * Math.sin(q), a + 46 * Math.cos(q), b - 46 * Math.sin(q), C.edge, 1.3); }).join('');
      let g = `<circle cx="${x}" cy="${y}" r="${R}" fill="${C.body}" stroke="${C.edge}" stroke-width="1.8"/>`;
      if (v.w === 't') for (const [q, n] of [[.45, 6], [.82, 10]]) for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, L = 30 * k * q, X = x + R * q * Math.cos(a), Y = y - R * q * Math.sin(a); g += arrow(X + L / 2 * Math.sin(a), Y + L / 2 * Math.cos(a), X - L / 2 * Math.sin(a), Y - L / 2 * Math.cos(a), C.tau, 2); }
      else for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (Math.hypot(i, j) < 2.4) { const X = x + i * 24, Y = y + j * 24, L = 20 * k; g += arrow(X - dir[0] * L / 2, Y - dir[1] * L / 2, X + dir[0] * L / 2, Y + dir[1] * L / 2, C.tau, 2); }
      const d = 30 * k, X = 262 + (v.w === 'y' ? -d : 0), Y = 96 + (v.w === 'z' ? d : 0); g += disc(292, 70, 0, '#e9d6ad') + disc(X, Y, v.w === 't' ? 34 * k : 0, C.body);
      if (k > .04) g += v.w === 't' ? arc(X, Y, 57, 200, 200 + 90 * (.3 + .7 * k), C.tau, 4, 1) + say(X - 62, Y - 38, 'M_t', C.tau, 'middle', 18) : arrow(X, Y, X + dir[0] * (16 + 46 * k), Y + dir[1] * (16 + 34 * k), C.tau, 5) + say(X + (v.w === 'y' ? -24 : 22), Y + (v.w === 'y' ? -12 : 30), 'T_' + v.w, C.tau, 'middle', 18);
      return g + say(94, 180, t('the cut', 'tăietura'), C.soft, 'middle', 13) + say(330, 180, t('two slices', 'două felii'), C.soft, 'middle', 13);
    },
    out: v => v.s < 3 ? t('no stress', 'fără tensiune') : v.w === 'z' ? t(`All τ point down → they add up to ${sub('T', 'z')}. The front slice slides down.`, `Toate τ sunt în jos → se adună în ${sub('T', 'z')}. Felia din față alunecă în jos.`) : v.w === 'y' ? t(`All τ point sideways → they add up to ${sub('T', 'y')}. The front slice slides sideways.`, `Toate τ sunt laterale → se adună în ${sub('T', 'y')}. Felia din față alunecă lateral.`) : t(`τ goes around the centre: the forces cancel, but together they twist → ${sub('M', 't')}.`, `τ merge în jurul centrului: forțele se anulează, dar împreună răsucesc → ${sub('M', 't')}.`),
  };
  V['1.20'] = {
    h: 196, c: [range('o', ['The outer two carry', 'Cei de la margini duc'], 0, 200, 10, 100, v => nf(v.o) + ' kg')], play: [{ o: 100 }, { o: 200 }, { o: 0 }, { o: 100 }],
    draw(v) {
      let g = poly([[60, 44], [60, 22], [92, 10], [300, 10], [320, 22], [320, 44]], '#3a3f4a', C.ink) + rect(88, 26, 204, 8, '#fff', C.ink, 1) + Array.from({ length: 16 }, (_, i) => line(100 + i * 12, 26, 100 + i * 12, 34, C.ink, 1)).join('') + rect(40, 44, 300, 8, '#cdb27a', C.edge);
      [62, 148, 232, 318].forEach((x, i) => { const m = i % 3 ? 200 - v.o : v.o, c = C.sig, k = m / 200, y = 100; g += `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${C.ink}" stroke-width="2.2"/>` + path([[x, y + 9], [x, y + 40], [x - 9, y + 62]], C.ink, 2.4) + line(x, y + 40, x + 9, y + 62, C.ink, 2.4) + path([[x - 13, 54], [x - 13, y + 8], [x, y + 18], [x + 13, y + 8], [x + 13, 54]], C.ink, 2.2) + (m > 4 ? arrow(x + 24, 60 + k * 62, x + 24, 56, c, 1.6 + k * 3.4) : '') + say(x, 184, nf(m) + ' kg', m > 4 ? c : C.soft, 'middle', 14); });
      return g;
    },
    out: v => `${[v.o, 200 - v.o, 200 - v.o, v.o].map(m => nf(m)).join(' + ')} = <b>400 kg</b> · ${t('always in balance', 'mereu în echilibru')}`,
  };

  // ---------- controls ----------
  const state = {}, seen = new Set(), calm = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches; let run = {}, eye;
  const start = d => Object.assign({}, d.more, ...d.c.filter(c => c.k).map(c => ({ [c.k]: c.v })));
  const paint = (el, id) => {
    const d = V[id], v = state[id]; if (d.fix) d.fix(v);
    el.querySelector('.d').innerHTML = d.draw(v); el.querySelector('.out').innerHTML = d.out(v);
    if (d.handle) { const [x, y] = d.handle(v), h = el.querySelector('.hd'); h.setAttribute('cx', x); h.setAttribute('cy', y); }
    d.c.forEach((c, i) => {
      if (c.o) el.querySelectorAll(`[data-ch="${i}"]`).forEach(b => b.setAttribute('aria-pressed', b.value === v[c.k]));
      else if (c.k) { const x = el.querySelector(`[data-rg="${i}"]`); x.value = v[c.k]; const s = c.show(v); el.querySelector(`[data-val="${i}"]`).textContent = s; if (s) x.setAttribute('aria-valuetext', s); if (typeof c.l === 'function') el.querySelector(`[data-lab="${i}"]`).textContent = c.l(v); }
    });
  };
  const stop = id => { cancelAnimationFrame(run[id]); delete run[id]; const b = document.querySelector(`[data-viz="${id}"] .pl`); if (b) b.classList.remove('on'); };
  const go = (el, id, frames) => { // each frame: numbers glide to the new value, choices switch at once
    stop(id); const v = state[id]; let i = 0, t0 = null, from; const b = el.querySelector('.pl'); if (b && frames.length > 1) b.classList.add('on');
    const next = () => { from = { ...v }; t0 = null; const f = frames[i], num = Object.keys(f).filter(k => typeof f[k] === 'number' && Math.abs(f[k] - v[k]) > 1e-9); if ('max' in f) { Object.assign(v, f); return 0; } for (const k in f) if (typeof f[k] !== 'number') v[k] = f[k]; return calm || !num.length || (i === 0 && frames.length > 1) ? 0 : 1; };
    let glide = next();
    const step = now => {
      if (!el.isConnected) { stop(id); return; } if (t0 === null) t0 = now; const p = glide ? Math.min(1, (now - t0) / 1100) : 1, k = p < .5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p), f = frames[i];
      for (const a in f) if (typeof f[a] === 'number') v[a] = p === 1 ? f[a] : mix(from[a], f[a], k); paint(el, id);
      if (now - t0 >= (glide ? 1100 : 0) + (i ? 350 : 150)) { if (++i >= frames.length) { stop(id); return; } glide = next(); }
      run[id] = requestAnimationFrame(step);
    }; run[id] = requestAnimationFrame(step);
  };
  const mount = (root, l, playText) => {
    lang = l; Object.keys(run).forEach(stop); if (eye) eye.disconnect();
    eye = new IntersectionObserver(es => es.forEach(e => { const id = e.target.dataset.viz; if (e.isIntersecting && !seen.has(id)) { seen.add(id); if (V[id].play && !calm && !document.hidden) go(e.target, id, V[id].play); } }), { threshold: .85 });
    root.querySelectorAll('[data-viz]').forEach(el => {
      const id = el.dataset.viz, d = V[id], v = state[id] = state[id] || start(d);
      el.innerHTML = `<svg viewBox="0 0 ${W} ${d.h}" aria-hidden="true"><g class="d"></g>${d.handle ? '<circle class="hd" r="17"/>' : ''}</svg><p class="out"></p><div class="ctl">${d.c.map((c, i) => c.o ? `<div class="seg" role="group">${c.l ? `<span>${at(c.l)}</span>` : ''}${c.o.map(o => `<button type="button" data-ch="${i}" value="${o[0]}">${t(o[1], o[2])}</button>`).join('')}</div>` : c.k ? `<label class="rg"><span data-lab="${i}">${typeof c.l === 'function' ? c.l(v) : at(c.l)}</span><input type="range" data-rg="${i}" min="${c.min}" max="${c.max}" step="${c.step}"><output data-val="${i}"></output></label>` : `<button type="button" data-push="${i}">${at(c.l)}</button>`).join('')}${d.play ? `<button type="button" class="pl"><i></i>${playText}</button>` : ''}</div>`;
      paint(el, id);
      el.addEventListener('input', e => { const c = d.c[+e.target.dataset.rg]; if (!c) return; stop(id); v[c.k] = +e.target.value; paint(el, id); });
      el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.ch) { stop(id); v[d.c[+b.dataset.ch].k] = b.value; paint(el, id); } else if (b.dataset.push) go(el, id, d.c[+b.dataset.push].to); else if (run[id]) stop(id); else go(el, id, d.play); });
      if (d.handle) { const s = el.querySelector('svg'), h = el.querySelector('.hd'), move = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); d.drag(v, p.x, p.y); paint(el, id); }; h.addEventListener('pointerdown', e => { stop(id); h.setPointerCapture(e.pointerId); h.onpointermove = move; e.preventDefault(); }); h.onpointerup = h.onpointercancel = () => { h.onpointermove = null; }; }
      if (d.play) eye.observe(el);
    });
  };
  return { has: id => id in V, mount, ids: () => Object.keys(V), V, state, seen };
})();
