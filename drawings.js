'use strict';
VIZ.add((V, { C, r, t, nf, sub, rad, tan, mix, line, path, poly, rect, circle, dot, arrow, arc, say, wall, dim, mesh, stress, turn, axes, range, pick, push }) => {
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
});
VIZ.add((V, { C, r, t, nf, sub, rad, mix, line, path, poly, rect, circle, dot, arrow, arc, couple, say, wall, floor, pin, roller, dim, mesh, beam, udl, curve, diagram, fade, range, pick }) => {
  const sup = (x0, x1, y) => pin(x0, y) + roller(x1, y), bar = (x0, x1, y, h = 10) => rect(x0, y - h / 2, x1 - x0, h);
  const lab = (s, y, x = 18, c = C.sig) => say(x, y + 5, s, c, 'middle', 16);
  { // one beam for 2.1 and 2.3: l = 6 m, P = 12 kN at 2 m, V1 = 8 kN, V2 = 4 kN
    const T = x => x < 2 ? 8 : -4, M = x => x < 2 ? 8 * x : 4 * (6 - x);
    V['2.1'] = {
      h: 214, c: [range('x', ['Cut at x', 'Tăietura x'], 0, 6, .1, 3.5, v => nf(v.x, 1) + ' m')], play: [{ x: 0 }, { x: 6 }, { x: 3.5 }],
      draw(v) {
        const X = x => 40 + x * 50;
        let g = bar(40, 340, 36) + sup(40, 340, 41) + arrow(140, 2, 140, 31, C.ink) + say(150, 17, 'P', C.ink, 'start');
        g += path([[40, 112], [40, 84], [140, 84], [140, 126], [340, 126], [340, 112]], C.line, 1.4, '4 3') + path([[40, 145], [140, 202.6], [340, 145]], C.line, 1.4, '4 3') + line(40, 112, 340, 112, C.line, 1.2) + line(40, 145, 340, 145, C.line, 1.2);
        if (v.x > .05) g += diagram(s => T(s * v.x), 40, X(v.x), 112, 3.5, { c: C.tau, n: 300 }) + diagram(s => M(s * v.x), 40, X(v.x), 145, 3.6, { down: true });
        return g + line(X(v.x), 18, X(v.x), 208, C.ink, 1.4, '5 4') + lab('T', 100, 18, C.tau) + lab('M', 160);
      },
      out: v => `x = ${nf(v.x, 1)} m · ${Math.abs(v.x - 2) < .05 ? t('under P, T jumps from +8 to −4 kN', 'sub P, T sare de la +8 la −4 kN') : `T = <b>${nf(T(v.x), 0, 1)} kN</b>`} · M = <b>${nf(M(v.x), 1)} kN·m</b>`,
    };
    V['2.2'] = {
      h: 184, c: [range('a', ['Person at', 'Omul la'], 0, 3, .1, .8, v => nf(v.a, 1) + ' m')], play: [{ a: 1.5 }, { a: 0 }, { a: 3 }, { a: .8 }],
      draw(v) {
        const x = 70 + v.a * 80, V1 = 20 * (3 - v.a), V2 = 60 - V1;
        let g = rect(56, 78, 268, 9) + circle(x, 20, 10, '#fff', C.ink, 2) + line(x, 30, x, 56, C.ink, 2.4) + path([[x - 14, 46], [x, 36], [x + 14, 46]], C.ink, 2.2) + path([[x - 10, 78], [x, 56], [x + 10, 78]], C.ink, 2.4) + say(x + (v.a > 1.5 ? -22 : 22), 24, '60 kg', C.ink, v.a > 1.5 ? 'end' : 'start', 14);
        for (const [X, m, n] of [[70, V1, 'V_1'], [310, V2, 'V_2']]) g += rect(X - 34, 87, 68, 30, '#e4e9f0', C.ink, 1.6) + say(X, 107, nf(m) + ' kg', C.ink, 'middle', 15) + floor(X - 34, X + 34, 117) + (m > 1 ? arrow(X - 52 * (X < 190 ? 1 : -1), 118, X - 52 * (X < 190 ? 1 : -1), 118 - m * .9, C.ink, 3) : '') + say(X, 146, n, C.ink, 'middle', 16);
        return g + dim(70, x, 160, v.a > .35 ? 'a' : '') + (v.a < 2.4 ? say(190, 141, 'l = 3 m', C.soft, 'middle', 13) : '');
      },
      out: v => `V<sub>1</sub> + V<sub>2</sub> = ${nf(20 * (3 - v.a))} + ${nf(20 * v.a)} = <b>60 kg</b>${Math.abs(v.a - 1.5) < .05 ? ` · ${t('in the middle: half each', 'la mijloc: câte jumătate')}` : ''}`,
    };
    V['2.3'] = {
      h: 172, c: [pick('k', ['Keep', 'Păstrează'], [['l', 'left', 'stânga'], ['r', 'right', 'dreapta']]), range('x', ['Cut at x', 'Tăietura x'], .6, 5.4, .4, 1.4, v => nf(v.x, 1) + ' m')],
      play: [{ k: 'l', x: .6 }, { x: 1.8 }, { x: 4.6 }, { k: 'r', x: 4.6 }, { x: 1.4 }],
      draw(v) {
        const X = x => 52 + x * 44, x = X(v.x), y = 70, L = v.k === 'l', s = L ? 1 : -1;
        const piece = left => bar(left ? 52 : x, left ? x : 316, y, 20) + ((v.x > 2) === left ? arrow(140, 14, 140, y - 10, C.ink, 3) + say(150, 26, 'P = 12', C.ink, 'start', 14) : '')
          + (left ? arrow(52, 140, 52, y + 10, C.ink, 3) + say(44, 157, 'V_1 = 8', C.ink, 'start', 14) : arrow(316, 120, 316, y + 10, C.ink, 3) + say(316, 137, 'V_2 = 4', C.ink, 'middle', 14));
        const Tv = T(v.x), h = Tv * 4.5, tx = x + s * 9;
        return `<g transform="translate(${36 * s} 0)" opacity="0.18">${piece(!L)}</g>` + piece(L) + line(x, y - 14, x, y + 14, C.ink, 2.4)
          + arrow(tx, y - s * h / 2, tx, y + s * h / 2, C.tau, 3.2) + (L ? arc(x, y, 25, -75, 75, C.sig, 3, 1) : arc(x, y, 25, 255, 105, C.sig, 3, 1))
          + say(x + s * 14, y + 42, 'T', C.tau, 'middle', 17) + say(x + s * 20, y - 30, 'M', C.sig, 'middle', 17);
      },
      out: v => `N = 0 · T = <b>${nf(T(v.x), 0, 1)} kN</b> · M = <b>${nf(M(v.x), 1)} kN·m</b> · ${t('both pieces agree', 'ambele coincid')}`,
    };
  }
  V['2.4'] = {
    h: 218, c: [pick('w', '', [['in', 'In the plane', 'În plan'], ['off', 'Beside it', 'Lângă plan'], ['side', 'Sideways', 'Lateral']]), range('P', ['Force', 'Forța'], 0, 10, 1, 7, v => nf(v.P) + ' kN')],
    play: [{ w: 'in', P: 0 }, { P: 10 }, { w: 'off', P: 0 }, { P: 10 }, { w: 'side', P: 0 }, { P: 10 }, { w: 'in', P: 7 }],
    draw(v) {
      const k = v.P / 10, cx = 190, cy = 108, dx = v.w === 'side' ? -40 * k : 0, dy = v.w === 'in' ? 28 * k : v.w === 'off' ? 22 * k : 0, a = v.w === 'off' ? rad(18 * k) : 0;
      const q = (X, Y) => [cx + dx + X * Math.cos(a) - Y * Math.sin(a), cy + dy + X * Math.sin(a) + Y * Math.cos(a)], I = (f, c, dash) => poly([[-40, -52], [40, -52], [40, -36], [8, -36], [8, 36], [40, 36], [40, 52], [-40, 52], [-40, 36], [-8, 36], [-8, -36], [-40, -36]].map(p => f(...p)), dash ? 'none' : C.body, c, 1.6, dash);
      let g = line(cx, 24, cx, 196, C.soft, 1.4, '7 5') + I((X, Y) => [cx + X, cy + Y], C.soft, '4 4') + I(q, C.edge, '');
      if (v.P) { const p = q(...(v.w === 'in' ? [0, -52] : v.w === 'off' ? [34, -52] : [8, 0])), L = 16 + 30 * k; g += v.w === 'side' ? arrow(p[0] + L + 14, p[1], p[0], p[1], C.ink, 3.2) + say(p[0] + L + 22, p[1] + 5, 'P', C.ink, 'start') : arrow(p[0], p[1] - L, p[0], p[1], C.ink, 3.2) + say(p[0] + 8, p[1] - L + 8, 'P', C.ink, 'start'); }
      g += v.w === 'side' ? arrow(cx, cy + 66, cx + dx, cy + 66, C.mov) : arrow(cx - 58, cy, cx - 58, cy + dy, C.mov);
      if (a > .03) g += arc(cx, cy + dy, 68, 25, -20, C.mov, 2.6, 1);
      return g + say(190, 213, t('plane of symmetry', 'plan de simetrie'), C.soft, 'middle', 13);
    },
    out: v => !v.P ? t('No load: nothing moves.', 'Fără forță: nimic nu se mișcă.') : v.w === 'in' ? t('Bends down only, in the plane: <b>T and M</b>.', 'Se îndoaie doar în jos, în plan: <b>T și M</b>.') : v.w === 'off' ? t(`Bends down and also twists: a ${sub('M', 't')} appears.`, `Se îndoaie și se și răsucește: apare ${sub('M', 't')}.`) : t(`Bends sideways: ${sub('T', 'y')} and ${sub('M', 'z')} appear.`, `Se îndoaie lateral: apar ${sub('T', 'y')} și ${sub('M', 'z')}.`),
  };
  V['2.5'] = {
    h: 172, c: [pick('w', '', [['N', 'N', 'N'], ['T', 'T', 'T'], ['M', 'M', 'M']]), pick('s', ['Sign', 'Semn'], [['1', '+', '+'], ['-1', '−', '−']]), range('k', ['Size', 'Mărime'], 0, 100, 5, 80, v => nf(v.k) + ' %')],
    play: [{ w: 'N', s: '1', k: 0 }, { k: 100 }, { w: 'T', k: 0 }, { k: 100 }, { w: 'M', k: 0 }, { k: 100 }],
    draw(v) {
      const k = v.k / 100, s = +v.s, th = .42 * k * s;
      const f = (u, q) => { const z = q - .5, d = u - .5;
        if (v.w === 'N') return [190 + d * 140 * (1 + .25 * k * s), 84 + z * 56 * (1 - .14 * k * s)];
        if (v.w === 'T') return [190 + d * 140, 84 + z * 56 + s * k * 40 * d];
        if (Math.abs(th) < .002) return [190 + d * 140, 84 + z * 56];
        const R = 140 / (2 * th), a = 2 * th * d; return [190 + (R + z * 56) * Math.sin(a), 84 - R * (1 - Math.cos(a)) + z * 56 * Math.cos(a)]; };
      let g = rect(120, 56, 140, 56, 'none', C.soft, 1.3, '5 4') + mesh(f, 6, 2);
      const a = f(0, .5), b = f(1, .5);
      if (v.w === 'M') g += path(Array.from({ length: 25 }, (_, i) => f(i / 24, 1)), s > 0 ? C.sig : C.neg, 3.4) + path(Array.from({ length: 25 }, (_, i) => f(i / 24, 0)), s > 0 ? C.neg : C.sig, 3.4);
      if (v.k < 3) return g;
      if (v.w === 'N') { const c = s > 0 ? C.sig : C.neg, L = 18 + 30 * k; for (const [p, d] of [[a, -1], [b, 1]]) g += s > 0 ? arrow(p[0], p[1], p[0] + d * L, p[1], c, 3.4) : arrow(p[0] + d * L, p[1], p[0], p[1], c, 3.4); g += say(b[0] + 30, b[1] - 20, 'N', c, 'middle', 18); }
      if (v.w === 'T') { const L = 18 + 30 * k; g += arrow(a[0] - 11, a[1] + s * L / 2, a[0] - 11, a[1] - s * L / 2, C.tau, 3.4) + arrow(b[0] + 11, b[1] - s * L / 2, b[0] + 11, b[1] + s * L / 2, C.tau, 3.4) + say(b[0] + 30, b[1] + 5, 'T', C.tau, 'middle', 18) + say(a[0] - 30, a[1] + 5, 'T', C.tau, 'middle', 18) + arc(190, 84, 58, s > 0 ? 125 : 55, s > 0 ? 55 : 125, C.ink, 2, 1); }
      if (v.w === 'M') g += (s > 0 ? arc(b[0], b[1], 36, -62, 62, C.sig, 3.2, 1) + arc(a[0], a[1], 36, 242, 118, C.sig, 3.2, 1) : arc(b[0], b[1], 36, 62, -62, C.sig, 3.2, 1) + arc(a[0], a[1], 36, 118, 242, C.sig, 3.2, 1)) + say(b[0] + 52, b[1] + 5, 'M', C.sig, 'middle', 18);
      return g;
    },
    out: v => `${v.w} ${v.s === '1' ? '+' : '−'} : ${v.k < 3 ? t('nothing acts', 'nu acționează nimic') : { N1: t('stretched, the piece gets longer', 'întinsă, bucata se lungește'), 'N-1': t('pressed, the piece gets shorter', 'comprimată, bucata se scurtează'), T1: t('the piece is turned clockwise', 'bucata este rotită orar'), 'T-1': t('the piece is turned counterclockwise', 'bucata este rotită antiorar'), M1: t('bottom stretched (red), top pressed (blue)', 'jos întinsă (roșu), sus comprimată (albastru)'), 'M-1': t('top stretched (red), bottom pressed (blue)', 'sus întinsă (roșu), jos comprimată (albastru)') }[v.w + v.s]}`,
  };
  V['2.6'] = {
    h: 202, c: [range('x', ['Cut at x', 'Tăietura x'], 0, 4, .5, 1, v => nf(v.x, 1) + ' m'), range('p', ['Load p', 'Sarcina p'], 0, 5, .5, 4, v => nf(v.p, 1) + ' kN/m')],
    play: [{ x: 0, p: 4 }, { x: 4 }, { x: 1 }, { p: 1 }, { p: 5 }, { p: 4 }],
    draw(v) {
      const X = x => 44 + x * 70, x = X(v.x), N = v.p * (4 - v.x);
      let g = wall(44, 26, 80) + bar(44, 324, 58, 16);
      for (let i = 0; i < 8; i++) { const a = X(i * .5 + .08), L = v.p ? 8 + v.p * 4.8 : 0; if (L) g += fade(i * .5 + .25 > v.x ? 1 : .2, arrow(a, 34, a + L, 34, C.ink, 2.2)); }
      g += say(344, 39, 'p', C.ink, 'start', 16) + line(x, 24, x, 190, C.soft, 1.3, '5 4') + line(x, 46, x, 70, C.ink, 2.6);
      if (N > .1) g += arrow(x, 58, x + 8 + N * 2, 58, C.sig, 4) + say(x + 4, 87, 'N', C.sig, 'start', 17);
      g += diagram(s => v.p * 4 * (1 - s), 44, 324, 180, 4, { lines: 8 }) + lab('N', 164) + say(324, 195, 'l = 4 m', C.soft, 'end', 13);
      return g + dot(x, 180 - N * 4, 5, C.sig);
    },
    out: v => `N = p·(l − x) = ${nf(v.p, 1)} · (4 − ${nf(v.x, 1)}) = <b>${nf(v.p * (4 - v.x), 1)} kN</b>`,
  };
  V['2.7'] = { // q = 6 kN/m on 4 m, cut into n point loads: V = 12 kN
    h: 214, c: [range('n', ['Slices', 'Felii'], 2, 40, 1, 4, v => nf(v.n))], play: [{ n: 2 }, { n: 4 }, { n: 8 }, { n: 40 }, { n: 4 }],
    draw(v) {
      const n = v.n, L = 14 + 60 / n, X = i => 40 + (i + .5) * 300 / n; let g = bar(40, 340, 66) + sup(40, 340, 71);
      for (let i = 0; i < n; i++) g += arrow(X(i), 61 - L, X(i), 61, C.ink, n > 20 ? 1.2 : 2);
      if (n <= 6) g += dim(40, 40 + 300 / n, 90, 'dx') + say(X(0) + 8, 66 - L, 'q·dx', C.ink, 'start', 14);
      g += diagram(s => 12 - 24 / n * Math.min(n, Math.max(0, Math.ceil(s * n - .5))), 40, 340, 165, 3, { c: C.tau, n: 900 }) + line(40, 129, 340, 201, C.ink, 1.3, '5 4') + lab('T', 148, 18, C.tau);
      return g + say(46, 124, '+12', C.tau, 'start', 13) + say(353, 190, '−12', C.tau, 'start', 13);
    },
    out: v => `${t('each slice', 'fiecare felie')}: dx = ${nf(4 / v.n, 2)} m, T ${t('drops', 'scade cu')} q·dx = <b>${nf(24 / v.n, 1)} kN</b>`,
  };
  V['2.8'] = { // q = 6 kN/m, l = 4 m
    h: 212, c: [range('x', ['Point x', 'Punctul x'], 0, 4, .2, 1, v => nf(v.x, 1) + ' m')], play: [{ x: 0 }, { x: 2 }, { x: 4 }, { x: 1 }],
    draw(v) {
      const X = 40 + v.x * 75, T = 12 - 6 * v.x, M = 12 * v.x - 3 * v.x * v.x, y = 112 + M * 7.5, s = T / 10;
      return diagram(q => 12 - 24 * q, 40, 340, 52, 2.4, { c: C.tau }) + diagram(q => 48 * q * (1 - q), 40, 340, 112, 7.5, { down: true, signs: false }) + lab('T', 36, 18, C.tau) + lab('M', 130)
        + line(X, 52 - T * 2.4, X, y, C.soft, 1.2, '4 3') + line(X - 32, y - 32 * s, X + 32, y + 32 * s, C.ink, 3) + dot(X, 52 - T * 2.4, 5, C.tau) + dot(X, y, 5, C.sig);
    },
    out: v => { const T = 12 - 6 * v.x; return `T = <b>${nf(T, 1, 1)} kN</b> · ${Math.abs(T) < .05 ? t('M is flat: the largest value, 12 kN·m', 'M orizontal: valoarea maximă, 12 kN·m') : `M ${T > 0 ? t('grows', 'crește cu') : t('drops', 'scade cu')} ${nf(Math.abs(T), 1)} ${t('kN·m per metre', 'kN·m pe metru')}`}`; },
  };
  { // l = 4 m: force 12 kN in the middle, q = 6 kN/m, or q growing from 0 to 12 kN/m
    const F = { no: [x => x < 2 ? 6 : -6, x => 6 * Math.min(x, 4 - x)], co: [x => 12 - 6 * x, x => 12 * x - 3 * x * x], li: [x => 8 - 1.5 * x * x, x => 8 * x - .5 * x * x * x] };
    V['2.9'] = {
      h: 220, c: [pick('q', '', [['no', 'q = 0', 'q = 0'], ['co', 'even q', 'q uniform'], ['li', 'growing q', 'q liniar']]), range('x', ['Point x', 'Punctul x'], 0, 4, .1, 1, v => nf(v.x, 1) + ' m')],
      play: [{ q: 'no', x: 0 }, { x: 4 }, { q: 'co', x: 0 }, { x: 4 }, { q: 'li', x: 0 }, { x: 4 }, { x: 1 }],
      draw(v) {
        const [T, M] = F[v.q], X = 40 + v.x * 75;
        let g = bar(40, 340, 50, 8) + sup(40, 340, 54);
        if (v.q === 'no') g += arrow(190, 8, 190, 46, C.ink, 3) + say(199, 22, 'P', C.ink, 'start');
        else if (v.q === 'co') g += udl(40, 340, 46, 24);
        else { g += line(40, 46, 340, 10, C.ink, 1.6); for (let i = 2; i <= 10; i++) g += arrow(40 + i * 30, 46 - 3.6 * i, 40 + i * 30, 46, C.ink, 1.6); }
        g += diagram(s => T(4 * s), 40, 340, 118, 2, { c: C.tau, n: 300 }) + diagram(s => M(4 * s), 40, 340, 162, 4, { down: true, signs: false });
        return g + lab('q', 28, 18, C.ink) + lab('T', 108, 18, C.tau) + lab('M', 180) + line(X, 46, X, 214, C.soft, 1.2, '4 3') + dot(X, 118 - 2 * T(v.x), 4.5, C.tau) + dot(X, 162 + 4 * M(v.x), 4.5, C.sig);
      },
      out: v => { const [T, M] = F[v.q]; return `${v.q === 'no' ? t('T flat, M straight', 'T constant, M drepte') : v.q === 'co' ? t('T straight, M parabola (2nd)', 'T dreaptă, M parabolă (gr. 2)') : t('T parabola, M 3rd degree', 'T parabolă, M de gradul 3')} · T = ${v.q === 'no' && Math.abs(v.x - 2) < .05 ? '+6 / −6' : nf(T(v.x), 1, 1)}, M = ${nf(M(v.x), 1)}`; },
    };
  }
  V['2.10'] = { // two forces of 10 kN, l = 4 m
    h: 212, c: [range('a', ['Distance a', 'Distanța a'], .5, 2, .25, 1, v => nf(v.a, 2) + ' m')], play: [{ a: .5 }, { a: 2 }, { a: 1 }],
    draw(v) {
      const a = v.a, X = x => 40 + x * 75, w = x => { const u = Math.min(x, 4 - x); return (u < a ? u * (12 * a - 3 * a * a - u * u) : a * (12 * u - 3 * u * u - a * a)) * .9; };
      let g = rect(X(a), 8, X(4 - a) - X(a), 200, C.sig, 'none', 0, '', .07) + beam(s => w(4 * s), 40, 340, 40, 10, 16) + sup(40, 340, 45);
      for (const x of [a, 4 - a]) g += arrow(X(x), 4, X(x), 35 + w(x), C.ink, 3);
      g += say(X(a) - 8, 17, 'P', C.ink, 'end') + say(X(4 - a) + 8, 17, 'P', C.ink, 'start');
      g += diagram(s => { const x = 4 * s; return x < a ? 10 : x > 4 - a ? -10 : 0; }, 40, 340, 104, 2.6, { c: C.tau, n: 400 }) + diagram(s => 10 * Math.min(4 * s, a, 4 - 4 * s), 40, 340, 140, 3.2, { down: true });
      if (a < 1.6) g += say(190, 98, 'T = 0', C.tau, 'middle', 14);
      return g + lab('T', 92, 18, C.tau) + lab('M', 158);
    },
    out: v => v.a > 1.9 ? t('The forces meet in the middle: no part with T = 0.', 'Forțele se întâlnesc la mijloc: nu mai există porțiune cu T = 0.') : `${t('between them', 'între ele')}: T = 0, M = P·a = 10 · ${nf(v.a, 2)} = <b>${nf(10 * v.a, 1)} kN·m</b>`,
  };
  { // q = 6 kN/m from the left support up to c, span 6 m
    const V1 = c => c * (6 - c / 2), T = (v, x) => V1(v.c) - 6 * Math.min(x, v.c), M = (v, x) => x < v.c ? V1(v.c) * x - 3 * x * x : (6 * v.c - V1(v.c)) * (6 - x);
    V['2.11'] = {
      h: 214, c: [range('x', ['Point x', 'Punctul x'], 0, 6, .1, 1, v => nf(v.x, 1) + ' m'), range('c', ['q up to', 'q până la'], 2, 6, 1, 4, v => nf(v.c) + ' m')],
      play: [{ x: 0, c: 4 }, { x: 6 }, { x: 2.7 }, { c: 6, x: 3 }],
      draw(v) {
        const X = x => 40 + x * 50, x0 = V1(v.c) / 6, Tx = T(v, v.x), y = 140 + 2.3 * M(v, v.x), sl = Tx * 2.3 / 50, n = Math.hypot(1, sl);
        let g = bar(40, 340, 40) + sup(40, 340, 45) + udl(40, X(v.c), 35, 24, C.ink, v.c * 2 + 1) + say(X(v.c) + 8, 22, 'q', C.ink, 'start', 16);
        g += diagram(s => T(v, 6 * s), 40, 340, 100, 1.8, { c: C.tau }) + diagram(s => M(v, 6 * s), 40, 340, 140, 2.3, { down: true, signs: false });
        g += line(X(x0), 52, X(x0), 140 + 2.3 * M(v, x0), C.plas, 1.6, '5 4') + say(X(x0) + 6, 66, 'T = 0', C.plas, 'start', 14) + lab('T', 82, 18, C.tau) + lab('M', 158);
        return g + line(X(v.x), 100 - 1.8 * Tx, X(v.x), y, C.soft, 1.2, '4 3') + arrow(X(v.x), y, X(v.x) + 30 / n, y + 30 * sl / n, C.ink, 3) + dot(X(v.x), 100 - 1.8 * Tx, 5, C.tau) + dot(X(v.x), y, 5, C.sig);
      },
      out: v => { const Tx = T(v, v.x), top = Math.abs(v.x - V1(v.c) / 6) < .05; return `T ${top ? '≈ 0' : `= ${nf(Tx, 1, 1)} kN`} · M = <b>${nf(M(v, v.x), 1)} kN·m</b> · ${top ? t('M is largest here', 'M este maxim aici') : Tx > 0 ? t('M is growing', 'M crește') : t('M is getting smaller', 'M scade')}`; },
    };
  }
  V['2.12'] = { // load at 2 m on a 6 m beam: force F, or a clockwise couple
    h: 214, c: [pick('w', '', [['F', 'Force', 'Forță'], ['C', 'Couple', 'Cuplu']]), range('s', ['Size', 'Mărime'], 3, 12, 3, 9, v => v.w === 'F' ? nf(v.s) + ' kN' : nf(2 * v.s) + ' kN·m')],
    play: [{ w: 'F', s: 3 }, { s: 12 }, { w: 'C', s: 3 }, { s: 12 }, { s: 9 }],
    draw(v) {
      const F = v.w === 'F', s = v.s, T = x => F ? (x < 2 ? s * 2 / 3 : -s / 3) : -s / 3, M = x => F ? (x < 2 ? s * 2 / 3 * x : s / 3 * (6 - x)) : -s / 3 * x + (x < 2 ? 0 : 2 * s);
      let g = bar(40, 340, 44) + sup(40, 340, 49);
      if (F) g += arrow(140, 4, 140, 39, C.ink, 3) + say(150, 18, 'P', C.ink, 'start');
      else g += arc(140, 44, 24, 200, -20, C.ink, 3, 1) + say(170, 24, t('couple', 'cuplu'), C.ink, 'start', 14);
      g += diagram(q => T(6 * q), 40, 340, 108, 2.6, { c: C.tau, n: 300 }) + diagram(q => M(6 * q), 40, 340, 152, 2.5, { down: true, n: 300 });
      g += line(140, 66, 140, 210, C.soft, 1.2, '4 3');
      const a = F ? 108 - 2.6 * T(1) : 152 + 2.5 * M(1.999), b = F ? 108 - 2.6 * T(3) : 152 + 2.5 * M(2);
      g += line(133, a, 147, a, C.plas, 2) + line(133, b, 147, b, C.plas, 2) + line(140, a, 140, b, C.plas, 4) + say(132, F ? 128 : 174, t('jump', 'salt') + ' ' + nf(F ? s : 2 * s) + (F ? ' kN' : ' kN·m'), C.plas, 'end', 14);
      return g + lab('T', 94, 18, C.tau) + lab('M', 172);
    },
    out: v => v.w === 'F' ? t(`T jumps by <b>${nf(v.s)} kN</b>, the force. M only gets a corner.`, `T sare cu <b>${nf(v.s)} kN</b>, cât forța. M are doar un colț.`) : t(`M jumps by <b>${nf(2 * v.s)} kN·m</b>, the couple. T does not jump.`, `M sare cu <b>${nf(2 * v.s)} kN·m</b>, cât cuplul. T nu are salt.`),
  };
  V['2.13'] = { // l = 4 m, force P in the middle (down +): M = P·l/4 = P
    h: 196, c: [range('P', ['Force', 'Forța'], -10, 10, 1, 8, v => `${nf(Math.abs(v.P))} kN ${v.P < 0 ? '↑' : v.P > 0 ? '↓' : ''}`)], play: [{ P: 0 }, { P: 10 }, { P: -10 }, { P: 8 }],
    draw(v) {
      const f = s => { const u = Math.min(s, 1 - s); return v.P * 2 * (3 * u - 4 * u * u * u); }, w = f(.5), a = Math.abs(v.P);
      let g = beam(f, 60, 320, 60, 18, 14) + sup(60, 320, 69);
      if (a) g += v.P > 0 ? arrow(190, 51 + w - 14 - a * 3, 190, 51 + w, C.ink, 3) : arrow(190, 69 + w + 14 + a * 3, 190, 69 + w, C.ink, 3);
      if (a > 1) for (const [x, k] of [[168, .7], [190, 1], [212, .7]]) { const s = Math.sign(v.P), y = 60 + f((x - 60) / 260) + 9 * s, L = a * 1.6 * k; g += path([[x, y], [x + 3, y - s * L * .4], [x - 1, y - s * L * .7], [x + 2, y - s * L]], C.plas, 2.8); }
      g += diagram(s => v.P * 2 * Math.min(s, 1 - s), 60, 320, 154, 3.6, { down: true }) + lab('M', 154, 30);
      return g;
    },
    out: v => !v.P ? t('No load: no moment, no cracks.', 'Fără forță: nici moment, nici fisuri.') : v.P > 0 ? t(`M = <b>+${nf(v.P)} kN·m</b>: bottom stretched, cracks below, M drawn below.`, `M = <b>+${nf(v.P)} kN·m</b>: jos întins, fisuri jos, M desenat jos.`) : t(`M = <b>${nf(v.P)} kN·m</b>: top stretched, cracks above, M drawn above.`, `M = <b>${nf(v.P)} kN·m</b>: sus întins, fisuri sus, M desenat sus.`),
  };
  V['2.14'] = { // l = 6 m, forces at 1.5 m and 4.5 m
    h: 208, c: [range('a', ['Left force', 'Forța stângă'], 0, 12, 1, 9, v => nf(v.a) + ' kN'), range('b', ['Right force', 'Forța dreaptă'], 0, 12, 1, 3, v => nf(v.b) + ' kN')],
    play: [{ a: 9, b: 3 }, { a: 3, b: 12 }, { a: 8, b: 8 }],
    draw(v) {
      const V1 = .75 * v.a + .25 * v.b, T = x => x < 1.5 ? V1 : x < 4.5 ? V1 - v.a : V1 - v.a - v.b, M = x => V1 * x - v.a * Math.max(0, x - 1.5) - v.b * Math.max(0, x - 4.5);
      let g = bar(40, 340, 40) + sup(40, 340, 45);
      for (const [x, p] of [[115, v.a], [265, v.b]]) if (p) g += arrow(x, 35 - 10 - p * 2, x, 35, C.ink, 3);
      g += diagram(s => T(6 * s), 40, 340, 100, 2.4, { c: C.tau, n: 400 }) + diagram(s => M(6 * s), 40, 340, 142, 2.6, { down: true });
      g += curve(x => 100 + 2.4 * T(6 - (x - 40) / 50), 40, 340, C.ink, 1.4, '4 3', 150) + curve(x => 142 + 2.6 * M(6 - (x - 40) / 50), 40, 340, C.ink, 1.4, '4 3', 150);
      return g + line(190, 16, 190, 204, C.plas, 1.4, '9 4 2 4') + lab('T', 82, 18, C.tau) + lab('M', 162);
    },
    out: v => v.a === v.b ? t('Equal forces: M is a mirror image, T mirrored with sign changed.', 'Forțe egale: M în oglindă, T în oglindă cu semn schimbat.') : t('Not symmetric: the dashed mirror copy does not fit.', 'Nesimetric: copia în oglindă (întreruptă) nu se potrivește.'),
  };
  V['2.15'] = { // P = 10 kN or q = 5 kN/m
    h: 218, c: [pick('w', '', [['P', 'Force P', 'Forța P'], ['q', 'Load q', 'Sarcina q']]), range('l', ['Span l', 'Deschiderea l'], 2, 8, 1, 4, v => nf(v.l) + ' m')],
    play: [{ w: 'P', l: 4 }, { l: 8 }, { w: 'q', l: 4 }, { l: 8 }, { l: 4 }],
    draw(v) {
      const P = v.w === 'P', a = 190 - v.l * 20, b = 190 + v.l * 20, M = P ? 2.5 * v.l : .625 * v.l * v.l, d = 3 + 1.6 * v.l;
      const f = s => { if (!P) return d * 3.2 * (s - 2 * s ** 3 + s ** 4); const u = Math.min(s, 1 - s); return d * (3 * u - 4 * u ** 3); };
      let g = beam(f, a, b, 52, 10, 12) + sup(a, b, 57);
      if (P) g += arrow(190, 6, 190, 47 + d, C.ink, 3) + say(200, 20, 'P = 10 kN', C.ink, 'start', 14);
      else { for (let i = 0; i <= v.l * 2; i++) { const s = i / v.l / 2; g += arrow(mix(a, b, s), 22 + f(s), mix(a, b, s), 47 + f(s), C.ink, 1.6); } g += path(Array.from({ length: 41 }, (_, i) => [mix(a, b, i / 40), 22 + f(i / 40)]), C.ink, 1.6) + say(190, 15, 'q = 5 kN/m', C.ink, 'middle', 14); }
      g += diagram(s => P ? M * 2 * Math.min(s, 1 - s) : M * 4 * s * (1 - s), a, b, 118, 2, { down: true, signs: false }) + say(190, 134 + 2 * M, nf(M, 1) + ' kN·m', C.sig, 'middle', 15);
      return g + lab('M', 130, 14);
    },
    out: v => v.w === 'P' ? `M = P·l/4 = 10 · ${nf(v.l)} / 4 = <b>${nf(2.5 * v.l, 1)} kN·m</b>` : `M = q·l²/8 = 5 · ${nf(v.l)}² / 8 = <b>${nf(.625 * v.l * v.l, 1)} kN·m</b>`,
  };
  V['2.16'] = { // force 5 kN at the end, or q = 5 kN/m
    h: 206, c: [pick('w', '', [['P', 'Bag at the end', 'Sacoșă la capăt'], ['q', 'Even load q', 'Sarcină q']]), range('l', ['Length l', 'Lungimea l'], 1, 4, .5, 3, v => nf(v.l, 1) + ' m')],
    play: [{ w: 'P', l: 1 }, { l: 4 }, { w: 'q', l: 1 }, { l: 4 }, { w: 'P', l: 3 }],
    draw(v) {
      const P = v.w === 'P', x0 = 56, x1 = x0 + v.l * 70, M = P ? 5 * v.l : 2.5 * v.l * v.l, d = 3 + 5 * v.l, f = s => d * s * s * (3 - s) / 2;
      let g = circle(36, 106, 12, '#fff', C.ink, 2) + path([[36, 118], [56, 124], [36, 134], [36, 164], [26, 196]], C.ink, 2.6) + line(36, 164, 46, 196, C.ink, 2.6) + beam(f, x0, x1, 124, 10, 10);
      if (P) { const y = 129 + d; g += path([[x1 - 8, y + 14], [x1, y], [x1 + 8, y + 14]], C.ink, 2) + poly([[x1 - 13, y + 14], [x1 + 13, y + 14], [x1 + 17, y + 38], [x1 - 17, y + 38]], '#cdd5df', C.ink) + say(x1 + 22, y + 30, 'P', C.ink, 'start'); }
      else { for (let i = 1; i <= v.l * 4; i++) { const s = i / v.l / 4; g += arrow(mix(x0, x1, s), 99 + f(s), mix(x0, x1, s), 119 + f(s), C.ink, 1.5); } g += path(Array.from({ length: 33 }, (_, i) => [mix(x0, x1, i / 32), 99 + f(i / 32)]), C.ink, 1.5) + say(x1 + 6, 104 + d, 'q', C.ink, 'start'); }
      g += diagram(s => P ? -M * (1 - s) : -M * (1 - s) * (1 - s), x0, x1, 86, 1.6, { down: true });
      return g + say(x0 + 6, 80 - 1.6 * M, nf(M, 1) + ' kN·m', C.sig, 'start', 15) + lab('M', 70, 26);
    },
    out: v => v.w === 'P' ? `M = P·l = 5 · ${nf(v.l, 1)} = <b>${nf(5 * v.l, 1)} kN·m</b> ${t('at the shoulder', 'la umăr')}` : `M = q·l²/2 = 5 · ${nf(v.l, 1)}² / 2 = <b>${nf(2.5 * v.l * v.l, 1)} kN·m</b> ${t('at the shoulder', 'la umăr')}`,
  };
});
VIZ.add((V, { C, r, t, nf, sub, rad, tan, mix, line, path, poly, rect, circle, dot, arrow, arc, say, wall, mesh, curve, sec, axes, range, pick, push }) => {
  const pc = () => range('s', ['In the zone', 'În zonă'], 0, 100, 5, 50, v => nf(v.s) + ' %');
  { // mild steel, schematic strain axis: X = pixels from the origin of the graph, e = strain in %, S = MPa
    const Z = [[0, 50, s => .095 * s, s => 200 * s], [50, 66, s => .095 + .045 * s, s => 200 + 35 * (1 - (1 - s) ** 2)], [66, 130, s => .14 + 1.36 * s, () => 235], [130, 210, s => 1.5 + 18.5 * s, s => 235 + 125 * (1 - (1 - s) ** 2)], [210, 245, s => 20 + 6 * s, s => 360 - 90 * s * s]];
    const at = X => { const z = Z.find(q => X <= q[1]) || Z[4], s = (X - z[0]) / (z[1] - z[0]); return { e: z[2](s), S: z[3](s) }; };
    const px = X => 36 + X, py = S => 190 - S * .4, part = (a, b, c, w) => curve(x => py(at(x - 36).S), px(a), px(b), c, w, '', Math.max(12, Math.round(b - a)));
    const graph = (X, zone, names = true) => {
      let g = axes(36, 190, 292, 18, 'ε', 'σ') + part(0, 245, C.line, 2.4);
      if (zone >= 0) g += part(Z[zone][0], Z[zone][1], C.sig, 5);
      else if (X > 0) g += part(0, X, C.sig, 3);
      if (names) for (const [n, x, dx, dy, a] of [['O', 0, -4, 16, 'end'], ['A', 50, -6, 2, 'end'], ['C', 66, -3, -8, 'end'], ['D', 130, 0, -8, 'middle'], ['E', 210, 0, -8, 'middle'], ['F', 245, 8, 6, 'start']]) g += dot(px(x), py(at(x).S), 2.5, C.ink) + say(px(x) + dx, py(at(x).S) + dy, n, C.ink, a, 13);
      return g + dot(px(X), py(at(X).S), 5.5, C.sig);
    };
    const spec = X => { // specimen next to the graph: longer, then a neck, then two pieces
      const d = X <= 66 ? X / 22 : X <= 130 ? 3 + (X - 66) / 8 : 11 + (X - 130) / 6, n = Math.max(0, (X - 210) / 35), broke = n > .98, L = 90 + d, x = 340, w = 9 - d * .04, S = at(X).S;
      const half = y => w - n * 6 * Math.exp(-(((y - L / 2) / 13) ** 2)), side = (a, b) => { const p = Array.from({ length: 13 }, (_, i) => mix(a, b, i / 12)); return poly([...p.map(y => [x - half(y), 30 + y + (y > L / 2 && broke ? 8 : 0)]), ...p.reverse().map(y => [x + half(y), 30 + y + (y > L / 2 && broke ? 8 : 0)])]); };
      const B = 30 + L + (broke ? 8 : 0);
      return rect(x - 22, 14, 44, 16, '#cdd5df', C.ink) + (broke ? side(0, L / 2 - .5) + side(L / 2 + .5, L) : side(0, L)) + rect(x - 22, B, 44, 16, '#cdd5df', C.ink) + line(x - 30, 136, x - 14, 136, C.soft, 1.2, '3 3') + (S > 5 && !broke ? arrow(x, B + 16, x, B + 18 + S * .09, C.ink, 3) + say(x + 9, B + 32, 'P', C.ink, 'start') : '');
    };
    const vals = X => `σ = <b>${nf(at(X).S)} MPa</b> · ε = ${nf(at(X).e, at(X).e < 1 ? 3 : 1)} %`;
    V['3.1'] = {
      h: 220, c: [range('X', ['Stretch', 'Alungește'], 0, 245, 5, 150, v => nf(v.X / 2.45) + ' %')], play: [{ X: 0 }, { X: 245 }, { X: 175 }],
      draw: v => graph(v.X, -1, false) + spec(v.X) + say(200, 212, t('sketch, not to scale', 'schiță, nu la scară'), C.soft, 'middle', 13),
      out: v => v.X >= 244 ? t('The specimen has broken.', 'Epruveta s-a rupt.') : v.X < 3 ? t('Not pulled yet.', 'Încă nu se trage.') : vals(v.X),
    };
    V['3.2'] = { // same steel: σ = 200 MPa is reached at ε = 0.095 % by every specimen
      h: 224, c: [pick('d', ['Bar', 'Bara'], [['1', 'thin', 'subțire'], ['2', 'thick', 'groasă']]), pick('l', '', [['1', 'short', 'scurtă'], ['2', 'long', 'lungă']]), range('s', 'σ', 0, 200, 10, 150, v => nf(v.s) + ' MPa')],
      play: [{ d: '1', l: '1', s: 0 }, { s: 150 }, { d: '2', s: 150 }, { l: '2', s: 150 }],
      draw(v) {
        const A = v.d === '1' ? 100 : 200, l = +v.l * 100, P = v.s * A / 1000, dl = v.s / 210000 * l, H = A / 10, L = l * .9, e = dl * 90;
        let g = wall(24, 14, 56) + rect(24, 35 - H / 2, L + e, H) + rect(24, 35 - H / 2, L, H, 'none', C.soft, 1.2, '4 3') + arrow(24 + L + e, 35, 24 + L + e + 8 + P * 1.3, 35, C.ink, 3) + say(330, 40, `A = ${A} mm²`, C.soft, 'middle', 13);
        g += axes(30, 196, 176, 76, 'Δl', 'P') + line(30, 196, 30 + .19 * 600, 196 - 40 * 2.5, C.line, 1.2, '3 3') + line(30, 196, 30 + dl * 600, 196 - P * 2.5, C.ink, 2.4) + dot(30 + dl * 600, 196 - P * 2.5, 5, C.ink);
        g += axes(224, 196, 368, 76, 'ε', 'σ') + line(224, 196, 224 + 120, 196 - 100, C.sig, 2.4) + dot(224 + v.s * .6, 196 - v.s * .5, 5.5, C.sig);
        return g + say(100, 219, t('depends on the bar', 'depinde de bară'), C.soft, 'middle', 13) + say(296, 219, t('same for all', 'la fel pentru toate'), C.soft, 'middle', 13);
      },
      out: v => { const A = v.d === '1' ? 100 : 200, l = +v.l * 100; return `P = ${nf(v.s * A / 1000, 1)} kN · Δl = ${nf(v.s / 210000 * l, 3)} mm<br>σ = <b>${nf(v.s)} MPa</b>, ε = ${nf(v.s / 2100, 3)} %`; },
    };
    V['3.3'] = {
      h: 220, c: [pc()], play: [{ s: 0 }, { s: 50 }, { s: 100 }],
      draw: v => graph(v.s / 2, 0) + spec(v.s / 2),
      out: v => `${vals(v.s / 2)} · ${t('both grow together', 'cresc împreună')}`,
    };
    V['3.4'] = {
      h: 220, c: [range('s', ['Pull up to', 'Trage până la'], 0, 100, 5, 100, v => nf(at(50 + .16 * v.s).S) + ' MPa'), push(['Let go', 'Dă drumul'], [{ k: 0 }]), push(['Pull', 'Trage'], [{ k: 1 }])], more: { k: 1 },
      play: [{ s: 100, k: 0 }, { k: 1 }, { k: 0 }, { k: 1 }],
      draw: v => { const X = v.k * (50 + .16 * v.s); return graph(X, 1) + spec(X); },
      out: v => v.k < .02 ? t('Let go: ε = 0, back to the first length. <b>Elastic</b>.', 'Drumul dat: ε = 0, lungimea inițială. <b>Elastic</b>.') : vals(v.k * (50 + .16 * v.s)),
    };
    const zone = (id, i, extra) => { V[id] = { h: 220, c: [pc()], play: [{ s: 0 }, { s: 100 }], draw: v => { const X = mix(Z[i][0], Z[i][1], v.s / 100); return graph(X, i) + spec(X); }, out: v => { const X = mix(Z[i][0], Z[i][1], v.s / 100); return `${vals(X)} · ${extra(v.s)}`; } }; };
    zone('3.5', 2, () => t('same pull', 'aceeași forță'));
    zone('3.6', 3, s => s > 97 ? sub('σ', 'u') : t('stronger', 'mai rezistent'));
    zone('3.7', 4, s => s > 97 ? t('broken', 'rupt') : t('neck', 'gâtuire'));
  }
  { // tension and compression: a = |strain position| in pixels
    const S = (a, c) => a <= 30 ? 200 * a / 30 : a <= 40 ? 200 + 35 * (1 - (1 - (a - 30) / 10) ** 2) : a <= 70 ? 235 : c ? 235 + (a - 70) * 2.3 : 235 + 125 * (1 - (1 - (a - 70) / 60) ** 2);
    const e = a => a <= 30 ? .095 * a / 30 : a <= 40 ? .095 + .0045 * (a - 30) : a <= 70 ? .14 + 1.36 * (a - 40) / 30 : 1.5 + (a - 70) * .31;
    V['3.8'] = {
      h: 232, c: [range('v', ['Push ↔ pull', 'Apasă ↔ trage'], -100, 100, 5, 40, v => v.v < 0 ? t('push', 'apasă') : v.v > 0 ? t('pull', 'trage') : '0')], play: [{ v: 0 }, { v: 100 }, { v: 0 }, { v: -100 }],
      draw(v) {
        const br = (c, a, col, w) => { const k = c ? -1 : 1; const n = Math.max(2, Math.round(a / 2)); return path(Array.from({ length: n + 1 }, (_, i) => { const q = a * i / n; return [142 + k * q, 116 - k * S(q, c) * .27]; }), col, w); };
        const a = Math.abs(v.v) * 1.3, c = v.v < 0, k = v.v / 100, x = 336;
        let g = arrow(8, 116, 284, 116, C.ink, 1.4) + arrow(142, 228, 142, 6, C.ink, 1.4) + say(284, 134, 'ε', C.ink, 'end', 13) + say(150, 14, 'σ', C.ink, 'start', 13) + br(0, 130, C.line, 2.4) + br(1, 130, C.line, 2.4) + br(c, a, c ? C.neg : C.sig, 3.4) + dot(142 + (c ? -a : a), 116 + (c ? 1 : -1) * S(a, c) * .27, 5.5, c ? C.neg : C.sig);
        g += say(132, 36, t('tension', 'întindere'), C.sig, 'end', 14) + say(154, 200, t('compression', 'compresiune'), C.neg, 'start', 14) + say(150, 116 - 66, '+σ_y'.replace('y', t('y', 'c')), C.ink, 'start', 13) + say(134, 116 + 75, '−σ_y'.replace('y', t('y', 'c')), C.ink, 'end', 13);
        const h = 70 * (1 + k * .35), w = 40 * (1 - k * .18), bulge = c ? -k * 9 : 0, y0 = 118 - h / 2, ys = Array.from({ length: 13 }, (_, i) => i / 12), hw = q => w / 2 + bulge * Math.sin(Math.PI * q);
        g += poly([...ys.map(q => [x - hw(q), y0 + q * h]), ...ys.slice().reverse().map(q => [x + hw(q), y0 + q * h])]) + rect(x - 20, 83, 40, 70, 'none', C.soft, 1.2, '4 3');
        if (Math.abs(v.v) > 4) for (const [y, d] of [[y0, -1], [y0 + h, 1]]) g += c ? arrow(x, y + d * 30, x, y + d * 2, C.ink, 3) : arrow(x, y, x, y + d * 28, C.ink, 3);
        return g;
      },
      out: v => { const a = Math.abs(v.v) * 1.3, s = v.v < 0 ? -1 : 1; return `σ = <b>${nf(s * S(a, s < 0), 0, 1)} MPa</b> · ε = ${nf(s * e(a), a < 45 ? 3 : 1, 1)} % · ${!v.v ? t('not loaded', 'neîncărcată') : s < 0 ? t('shorter, fatter', 'mai scurtă, mai groasă') : t('longer, thinner', 'mai lungă, mai subțire')}`; },
    };
  }
  { const M = { s: [210000, 'steel', 'oțel'], c: [30000, 'concrete', 'beton'], w: [10000, 'wood', 'lemn'] };
    V['3.9'] = {
      h: 232, c: [pick('m', '', Object.entries(M).map(([k, m]) => [k, m[1], m[2]])), range('s', 'σ', 0, 20, 1, 15, v => nf(v.s) + ' MPa')],
      play: [{ m: 'w', s: 0 }, { s: 15 }, { m: 'c', s: 15 }, { m: 's', s: 15 }],
      draw(v) {
        const X = e => 44 + e * 140, Y = s => 168 - s * 7, E = M[v.m][0], e = v.s / E * 1000; let g = axes(44, 168, 368, 14, 'ε', 'σ');
        for (const [k, m] of Object.entries(M)) { const x = X(20 / m[0] * 1000), on = k === v.m; g += line(44, 168, x, Y(20), on ? C.sig : C.line, on ? 3 : 2) + say(x + (k === 's' ? 12 : 5), k === 's' ? 24 : 22, t(m[1], m[2]), on ? C.sig : C.soft, k === 'w' ? 'end' : 'start', 14); }
        g += line(44, Y(v.s), X(e), Y(v.s), C.soft, 1.2, '4 3') + line(X(e), Y(v.s), X(e), 168, C.soft, 1.2, '4 3') + dot(X(e), Y(v.s), 5.5, C.sig);
        const d = e * 40;
        return g + wall(44, 190, 224) + rect(44, 198, 200 + d, 18) + rect(44, 198, 200, 18, 'none', C.soft, 1.2, '4 3') + (d > 2 ? rect(244, 198, d, 18, C.sig, 'none', 0, '', .5) : '') + say(346, 212, t('stretch', 'alungire'), C.soft, 'middle', 13);
      },
      out: v => `ε = σ / E = ${nf(v.s)} / ${nf(M[v.m][0])} = <b>${nf(v.s / M[v.m][0] * 1000, 2)} ‰</b> (${t('mm per metre', 'mm pe metru')})`,
    };
  }
  V['3.10'] = { // steel: G = 81 000 MPa
    h: 200, c: [range('q', 'τ', 0, 100, 5, 60, v => nf(v.q) + ' MPa')], play: [{ q: 0 }, { q: 100 }, { q: 60 }],
    draw(v) {
      const g1 = v.q / 100 * 18, k = tan(g1), x = 40, b = 160, S = 100;
      let g = rect(x, b - S, S, S, 'none', C.soft, 1.3, '5 4') + poly([[x, b], [x + S, b], [x + S + S * k, b - S], [x + S * k, b - S]], C.body, C.edge, 1.8, '', .85) + line(20, b, 180, b, C.ink, 2);
      if (v.q > 3) { const L = 20 + v.q * .7; g += arrow(x + 50 + S * k - L / 2, b - S - 12, x + 50 + S * k + L / 2, b - S - 12, C.tau, 3) + say(x + 50 + S * k, b - S - 22, 'τ', C.tau, 'middle', 17) + arrow(x + 50 + L / 2, b + 12, x + 50 - L / 2, b + 12, C.tau, 3); }
      if (g1 > 2) g += arc(x, b, 62, 90, 90 - g1, C.tau, 2.6) + say(x - 12, b - 52, 'γ', C.tau, 'middle', 18);
      return g + axes(232, 160, 368, 34, 'γ', 'τ') + line(232, 160, 342, 56, C.ink, 2) + dot(232 + v.q * 1.1, 160 - v.q * 1.04, 5.5, C.tau) + say(318, 114, t('slope = G', 'panta = G'), C.soft, 'middle', 14) + say(110, 193, t('angle drawn much larger', 'unghi mult mărit'), C.soft, 'middle', 13);
    },
    out: v => `γ = τ / G = ${nf(v.q)} / 81000 = <b>${nf(v.q / 81000, 5)} rad</b> ${t('(steel)', '(oțel)')}`,
  };
  V['3.11'] = { // steel: transverse strain = −0.3 · longitudinal strain
    h: 196, c: [range('e', 'ε', -1, 1, .1, .8, v => nf(v.e, 1, 1) + ' ‰')], play: [{ e: 0 }, { e: 1 }, { e: -1 }, { e: .8 }],
    draw(v) {
      const L = 190 + v.e * 50, H = 100 - v.e * 14, x = 190 - L / 2, y = 90 - H / 2, c = v.e > 0 ? C.sig : C.neg;
      let g = mesh((s, q) => [x + s * L, y + q * H], 8, 4) + rect(95, 40, 190, 100, 'none', C.soft, 1.4, '5 4');
      if (Math.abs(v.e) > .05) { const o = 12 + Math.abs(v.e) * 16; for (const [a, d] of [[x, -1], [x + L, 1]]) g += v.e > 0 ? arrow(a, 90, a + d * o, 90, C.ink, 3.4) : arrow(a + d * o, 90, a, 90, C.ink, 3.4);
        for (const [a, d] of [[y, -1], [y + H, 1]]) g += v.e > 0 ? arrow(190, a + d * 20, 190, a, C.mov, 3) : arrow(190, a, 190, a + d * 18, C.mov, 3); }
      return g + say(190, 178, Math.abs(v.e) < .05 ? '' : v.e > 0 ? t('longer and thinner', 'mai lungă și mai subțire') : t('shorter and thicker', 'mai scurtă și mai groasă'), c, 'middle', 15) + say(190, 16, t('changes drawn much larger', 'schimbările sunt mult mărite'), C.soft, 'middle', 13);
    },
    out: v => `ε = ${nf(v.e, 1, 1)} ‰ → ${sub('ε', 't')} = −0${t('.', ',')}3 · ε = <b>${nf(-.3 * v.e, 2, 1)} ‰</b>`,
  };
  V['3.12'] = {
    h: 196, c: [range('n', v => t('ν', 'μ'), 0, .5, .05, .3, v => nf(v.n, 2))], play: [{ n: 0 }, { n: .5 }, { n: .3 }],
    draw(v) {
      const G = 210 / (2 * (1 + v.n)), Y = q => 160 - q * .6;
      let g = line(20, 160, 190, 160, C.ink, 1.6) + rect(36, Y(210), 46, 126, '#cdd5df', C.ink) + rect(116, Y(G), 46, G * .6, C.body, C.edge) + say(59, 178, 'E = 210', C.ink, 'middle', 14) + say(139, 178, 'G = ' + nf(G, 1), C.ink, 'middle', 14) + say(139, Y(G) - 7, nf(G / 210, 2) + ' E', C.edge, 'middle', 14);
      const w = 92, h = 80 - v.n * 44;
      g += rect(294 - w / 2, 88 - h / 2, w, h) + rect(259, 48, 70, 80, 'none', C.soft, 1.3, '5 4') + arrow(340, 88, 372, 88, C.ink, 3) + arrow(248, 88, 216, 88, C.ink, 3);
      if (v.n > .01) g += arrow(294, 44, 294, 88 - h / 2, C.mov) + arrow(294, 132, 294, 88 + h / 2, C.mov);
      return g + say(294, 162, t('ν = sideways / along', 'μ = lateral / în lung'), C.soft, 'middle', 13) + say(105, 14, 'GPa', C.soft, 'middle', 13);
    },
    out: v => `G = E / (2(1+${t('ν', 'μ')})) = 210 / (2 · ${nf(1 + v.n, 2)}) = <b>${nf(105 / (1 + v.n), 1)} GPa</b>`,
  };
  V['3.13'] = { // the lift could carry 10 people; allowed = 10 / c
    h: 226, c: [range('c', 'c', 1, 2, .05, 1.5, v => nf(v.c, 2))], play: [{ c: 1 }, { c: 2 }, { c: 1.5 }],
    draw(v) {
      const R = 235 / v.c, X = s => 30 + s * 1.25, n = Math.floor(10 / v.c + 1e-9);
      let g = rect(30, 34, R * 1.25, 24, C.tau, 'none', 0, '', .35) + rect(X(R), 34, (235 - R) * 1.25, 24, C.mov, 'none', 0, '', .22) + rect(30, 34, 235 * 1.25, 24, 'none', C.ink, 1.4) + line(X(235), 26, X(235), 66, C.sig, 3) + line(X(R), 26, X(R), 66, C.tau, 3);
      g += say(X(R), 20, 'R', C.tau, 'middle', 16) + say(X(235), 80, t('σ_y', 'σ_c') + ' = 235', C.sig, 'middle', 14) + say(30, 78, '0', C.soft, 'middle', 13) + (R < 190 ? say((X(R) + X(235)) / 2, 51, t('reserve', 'rezervă'), C.mov, 'middle', 13) : '');
      g += line(190, 86, 190, 102, C.ink, 2) + rect(70, 102, 240, 92, '#fff', C.ink, 2);
      for (let i = 0; i < 10; i++) { const x = 86 + i * 23, on = i < n, c = on ? C.ink : C.line; g += circle(x, 132, 7, on ? C.body : '#fff', c, 2) + path([[x, 139], [x, 164], [x - 7, 184]], c, 2.2) + line(x, 164, x + 7, 184, c, 2.2) + path([[x - 8, 154], [x, 145], [x + 8, 154]], c, 2); }
      return g + say(190, 214, t(`allowed ${n} of the 10 it could carry`, `admise ${n} din 10 câte ar putea duce`), C.soft, 'middle', 14);
    },
    out: v => `R = ${t(sub('σ', 'y'), sub('σ', 'c'))} / c = 235 / ${nf(v.c, 2)} = <b>${nf(235 / v.c)} MPa</b>`,
  };
  { // zones 4 (s 0…1) and 5 (s 1…2). Area ratio A/A0: constant volume before the neck, then the neck
    const eng = s => s <= 1 ? 235 + 125 * (1 - (1 - s) ** 2) : 360 - 90 * (s - 1) ** 2, ratio = s => s <= 1 ? 1 / (1 + .015 + .185 * s) : 1 / 1.2 - (1 / 1.2 - .45) * (s - 1) ** 1.3;
    V['3.14'] = {
      h: 222, c: [pick('a', ['P divided by', 'P împărțit la'], [['0', 'first A₀', 'A₀ inițială'], ['1', 'real A', 'A reală']]), range('s', ['Stretch', 'Alungire'], 0, 2, .05, 1.6, v => v.s > 1 ? t('neck', 'gâtuire') : '')],
      play: [{ a: '0', s: 0 }, { s: 2 }, { a: '1', s: 0 }, { s: 2 }],
      draw(v) {
        const X = s => 46 + s * 100, Y = q => 192 - q * .28, real = v.a === '1', f = s => real ? eng(s) / ratio(s) : eng(s), d = 54 * Math.sqrt(ratio(v.s));
        let g = axes(36, 192, 272, 10, 'ε', 'σ') + line(X(1), 192, X(1), 40, C.soft, 1.2, '4 3') + say(X(1), 207, 'E', C.ink, 'middle', 13) + curve(x => Y(eng((x - 46) / 100)), X(0), X(2), real ? C.line : C.sig, real ? 2 : 3) + curve(x => Y(eng((x - 46) / 100) / ratio((x - 46) / 100)), X(0), X(2), real ? C.sig : C.line, real ? 3 : 2) + dot(X(v.s), Y(f(v.s)), 5.5, C.sig);
        g += say(236, Y(600), 'P / A', real ? C.sig : C.soft, 'end', 14) + say(246, Y(270) + 20, 'P / A₀', real ? C.soft : C.sig, 'end', 14);
        g += circle(342, 72, d / 2) + circle(342, 72, 27, 'none', C.soft, 1.4, '4 3') + say(342, 136, t('cross-section', 'secțiunea'), C.soft, 'middle', 13);
        return g + say(342, 118, 'A = ' + nf(ratio(v.s), 2) + ' A₀', C.ink, 'middle', 13);
      },
      out: v => v.a === '1' ? `P / A = <b>${nf(eng(v.s) / ratio(v.s))} MPa</b> · ${t('keeps growing', 'crește mereu')}` : `P / A₀ = <b>${nf(eng(v.s))} MPa</b> · ${v.s > 1.05 ? t('seems to drop', 'pare că scade') : t('growing', 'crește')}`,
    };
  }
});
VIZ.add((V, { C, r, t, nf, sub, mix, line, path, poly, rect, dot, arrow, say, wall, pin, roller, beam, curve, stress, axes, range, pick, push }) => {
  const E = 210000, sy = 235, ey = sy / E * 1000; // steel; strains in ‰
  const su = () => t('σ_y', 'σ_c');
  const crack = (pts, w = 2) => path(pts, C.plas, w);
  const conc = e => e <= .6 ? 30 * e : 18 + 9 * (1 - (1 - (e - .6) / .6) ** 2); // concrete in compression: E = 30 GPa, σ_u = 27 MPa at 1.2 ‰
  const cube = (x, y, a, d, k, broke) => { // pressed block: d = shortening in px, k = crack growth 0…1
    const top = y + d, h = a - d; let g = rect(x - a / 2 - 8, top - 10, a + 16, 10, '#cdd5df', C.ink) + rect(x - a / 2 - 8, y + a, a + 16, 10, '#cdd5df', C.ink);
    if (broke) return g + poly([[x - a / 2, top], [x - 8, top], [x + 4, top + h * .5], [x - 10, y + a], [x - a / 2 - 7, y + a], [x - a / 2 - 2, top + h * .5]]) + poly([[x + 4, top], [x + a / 2, top], [x + a / 2 + 9, top + h * .55], [x + a / 2 + 2, y + a], [x + 4, y + a], [x + 16, top + h * .5]]) + crack([[x - 4, top + 14], [x + 9, top + h * .45], [x - 3, top + h * .75]], 2.4);
    g += rect(x - a / 2, top, a, h);
    if (k > 0) for (const [dx, q, s] of [[-18, .15, 1], [14, .35, -1], [-4, .55, 1], [24, .1, 1], [-26, .5, -1]]) g += crack([[x + dx, top + h * q], [x + dx + 5 * s * k, top + h * q + 14 * k], [x + dx - 2 * s * k, top + h * q + 30 * k]], 1.4 + k);
    return g;
  };
  V['4.1'] = {
    h: 230, c: [range('s', ['Press', 'Apasă'], 0, 100, 5, 40, v => nf(v.s) + ' %')], play: [{ s: 0 }, { s: 50 }, { s: 85 }, { s: 100 }],
    draw(v) {
      const e = v.s * .012, X = q => 36 + q * 150, Y = q => 190 - q * 5.4, broke = v.s > 99;
      let g = axes(36, 190, 236, 24, 'ε', 'σ') + curve(x => Y(conc((x - 36) / 150)), X(0), X(1.2), C.line, 2.4) + (v.s ? curve(x => Y(conc((x - 36) / 150)), X(0), X(e), C.neg, 3.2) : '');
      g += dot(X(.6), Y(18), 3, C.ink) + dot(X(1.2), Y(27), 3, C.ink) + say(X(1.2), Y(27) - 9, 'σ_u', C.ink, 'middle', 14) + (broke ? say(X(e) + 12, Y(27) + 6, '✕', C.plas, 'start', 18) : dot(X(e), Y(conc(e)), 5.5, C.neg));
      const d = v.s * .08;
      g += cube(322, 70, 80, d, Math.max(0, (e - .6) / .6), broke);
      if (v.s && !broke) g += arrow(322, 26, 322, 58 + d, C.ink, 3) + arrow(322, 194, 322, 162, C.ink, 3);
      return g + say(150, 222, t('pressed: stress and strain', 'comprimat: tensiune și deformație'), C.soft, 'middle', 13);
    },
    out: v => { const e = v.s * .012; return v.s > 99 ? t('It breaks suddenly at σ_u = <b>27 MPa</b>.', 'Se rupe brusc la σ_u = <b>27 MPa</b>.').replace('σ_u', sub('σ', 'u')) : `σ = <b>${nf(conc(e), 1)} MPa</b> · ${e <= .6 ? t('straight line', 'dreaptă') : t('bends over, cracks start', 'se curbează, apar fisuri')}`; },
  };
  V['4.2'] = {
    h: 224, c: [pick('w', '', [['p', 'Pull', 'Întindere'], ['c', 'Press', 'Compresiune']]), range('s', 'σ', 0, 30, 1, 2, v => nf(v.s) + ' MPa')],
    play: [{ w: 'p', s: 0 }, { s: 3 }, { w: 'c', s: 3 }, { s: 27 }],
    draw(v) {
      const p = v.w === 'p', lim = p ? 3 : 27, broke = v.s >= lim, col = p ? C.sig : C.neg; let g = '';
      if (p) { const gap = broke ? 14 : 0; g += broke ? poly([[40, 40], [177, 40], [170, 58], [181, 72], [173, 96], [40, 96]]) + poly([[320 + gap, 40], [177 + gap, 40], [170 + gap, 58], [181 + gap, 72], [173 + gap, 96], [320 + gap, 96]]) : rect(40, 40, 280, 56);
        if (v.s && !broke) g += arrow(40, 68, 12, 68, C.ink, 3) + arrow(320, 68, 348, 68, C.ink, 3); }
      else { g += cube(190, 30, 66, broke ? 6 : v.s * .2, Math.max(0, (v.s - 18) / 9), broke); if (v.s && !broke) g += arrow(120, 26, 120, 58, C.ink, 3) + arrow(120, 100, 120, 68, C.ink, 3); }
      const X = s => 70 + s * 9;
      for (const [y, l, m, c, on] of [[132, t('pull', 'întindere'), 3, C.sig, p], [168, t('press', 'compresiune'), 27, C.neg, !p]]) g += say(70, y - 4, l, on ? c : C.soft, 'start', 13) + rect(70, y, m * 9, 14, 'none', on ? c : C.line, 1.6) + (on && v.s ? rect(70, y, Math.min(v.s, m) * 9, 14, c, 'none', 0, '', .4) : '') + line(X(m), y - 5, X(m), y + 19, C.plas, 3) + say(X(m) + 8, y + 12, nf(m), C.plas, 'start', 14);
      return g + say(190, 214, t('the stress at which it breaks, MPa', 'tensiunea la care se rupe, MPa'), C.soft, 'middle', 13);
    },
    out: v => { const p = v.w === 'p', lim = p ? 3 : 27; return v.s >= lim ? `${t('Broken at', 'Rupt la')} <b>${nf(lim)} MPa</b> · ${p ? t('pulled, it is weak', 'întins, e slab') : t('9 times more than pulled', 'de 9 ori mai mult ca întins')}` : `σ = <b>${nf(v.s)} MPa</b> · ${t('it still holds', 'încă rezistă')}`; },
  };
  V['4.3'] = {
    h: 168, c: [pick('w', ['Steel', 'Oțel'], [['no', 'none', 'fără'], ['bot', 'bottom', 'jos'], ['top', 'top', 'sus']]), range('F', ['Load', 'Sarcina'], 0, 100, 5, 15, v => nf(v.F) + ' %')],
    play: [{ w: 'no', F: 0 }, { F: 20 }, { F: 30 }, { w: 'bot', F: 0 }, { F: 100 }],
    draw(v) {
      const bot = v.w === 'bot', broke = !bot && v.F >= 25, y = 62, H = 44; let g = '', d;
      if (broke) { d = 34;
        for (const s of [-1, 1]) { const x = 190 + s * 140, m = 190 + s * 3; g += poly([[x, y], [m, y + d], [m + s * 6, y + d + H], [x, y + H]]) + (v.w === 'top' ? line(x, y + 8, m, y + d + 8, C.ink, 3.5) : ''); } }
      else { d = v.F * (bot ? .14 : .08); const f = s => d * 4 * s * (1 - s); g += beam(f, 50, 330, y + H / 2, H, 1);
        if (v.w !== 'no') g += curve(x => y + f((x - 50) / 280) + (bot ? H - 8 : 8), 58, 322, C.ink, 3.5);
        const n = bot ? v.F >= 25 ? Math.min(7, 1 + Math.floor((v.F - 25) / 12)) : 0 : v.F >= 15 ? 1 : 0, len = bot ? 6 + v.F * .12 : (v.F - 10) * 1.6;
        for (let i = 0; i < n; i++) { const x = 190 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 26, b = y + f((x - 50) / 280) + H; g += crack([[x, b], [x + 3, b - len * .4], [x - 2, b - len * .7], [x + 1, b - len]], bot ? 1.6 : 2.6); } }
      g += pin(50, y + H) + roller(330, y + H);
      if (v.F) g += arrow(190, y + d - 14 - v.F * .4, 190, y + d, C.ink, 3.4);
      return g;
    },
    out: v => v.w === 'bot' ? v.F < 25 ? t('Steel at the bottom: no cracks yet.', 'Oțel jos: încă fără fisuri.') : t('Fine cracks, but the <b>steel holds</b> the bottom together.', 'Fisuri fine, dar <b>oțelul ține</b> partea de jos.') : v.F >= 25 ? (v.w === 'top' ? t('Steel on top does not help: <b>broken</b>.', 'Oțelul sus nu ajută: <b>rupt</b>.') : t('No steel: <b>broken</b> at a small load.', 'Fără oțel: <b>rupt</b> la sarcină mică.')) : v.F >= 15 ? t('A crack starts at the bottom, the stretched side.', 'Apare o fisură jos, pe partea întinsă.') : t('Small load: the concrete still holds.', 'Sarcină mică: betonul încă rezistă.'),
  };
  { const X = e => 44 + e * 51, Y = s => 156 - s * .48;
    const now = v => { const el = Math.min(v.e, ey), pl = v.e - el, s = E * el / 1000; return { pl, el: el * v.k, s: s * v.k, e: pl + el * v.k, B: s }; };
    V['4.4'] = {
      h: 222, c: [range('e', ['Stretch', 'Alungire'], 0, 6, .2, 4, v => nf(v.e, 1) + ' ‰'), push(['Unload', 'Descarcă'], [{ k: 0 }]), push(['Load', 'Încarcă'], [{ k: 1 }])], more: { k: 1 },
      play: [{ e: 0, k: 1 }, { e: 4 }, { k: 0 }, { k: 1 }, { k: 0 }],
      draw(v) {
        const n = now(v), el = Math.min(v.e, ey);
        let g = axes(44, 156, 372, 20, 'ε', 'σ') + path([[X(0), Y(0)], [X(ey), Y(sy)], [X(6.1), Y(sy)]], C.line, 2.4) + path([[X(0), Y(0)], [X(Math.min(v.e, ey)), Y(n.B)], ...(v.e > ey ? [[X(v.e), Y(sy)]] : [])], C.sig, 3);
        g += line(X(n.pl), Y(0), X(v.e), Y(n.B), C.mov, 1.8, '6 4') + say(X(0) - 6, Y(sy) + 5, su(), C.ink, 'end', 14) + say(X(0) - 8, 172, 'O', C.ink, 'end', 13);
        if (v.e > ey + .1) g += say(X(v.e) + 4, Y(sy) - 8, 'B', C.ink, 'start', 13) + say(X(n.pl), 172, 'D', C.ink, 'middle', 13);
        for (const [a, b, lab, c] of [[0, n.pl, 'ε_{pl}', C.plas], [n.pl, n.pl + el, 'ε_{el}', C.mov]]) if (b - a > .05) g += line(X(a), 184, X(b), 184, c, 5) + say((X(a) + X(b)) / 2 + (b - a < .6 ? (c === C.plas ? -12 : 12) : 0), 204, lab, c, 'middle', 15);
        return g + dot(X(n.e), Y(n.s), 5.5, C.sig);
      },
      out: v => { const n = now(v); return v.k < .02 ? `${t('unloaded', 'descărcat')}: ${sub('ε', 'pl')} = <b>${nf(n.pl, 2)} ‰</b> ${n.pl > .01 ? t('stays', 'rămâne') : t('(all came back)', '(a revenit tot)')}` : `${sub('ε', 'tot')} = ${sub('ε', 'el')} + ${sub('ε', 'pl')} = ${nf(n.el, 2)} + ${nf(n.pl, 2)} = <b>${nf(n.e, 2)} ‰</b>`; },
    };
  }
  V['4.5'] = { // bending a paper clip wire and a stick of chalk by the same amount
    h: 206, c: [range('d', ['Bend', 'Îndoaie'], 0, 100, 1, 10, v => nf(v.d) + ' %')], play: [{ d: 0 }, { d: 14 }, { d: 15 }, { d: 100 }],
    draw(v) {
      const d = v.d, broke = d >= 15, Fd = x => x <= 12 ? 80 * x / 12 : 80 + 20 * (1 - (1 - (x - 12) / 88) ** 2), Fb = x => 60 * x / 15;
      const X = x => 226 + x * 1.35, Y = F => 170 - F * 1.3, f = s => d * .42 * Math.sin(Math.PI * s);
      let g = say(100, 20, t('paper clip wire', 'sârmă de agrafă'), C.ink, 'middle', 14) + curve(x => 34 + f((x - 20) / 160), 20, 180, '#8a97a8', 6) + say(100, 118, t('chalk', 'cretă'), C.ink, 'middle', 14);
      if (!broke) g += curve(x => 138 + f((x - 20) / 160), 20, 180, C.edge, 16) + curve(x => 138 + f((x - 20) / 160), 21, 179, '#fff', 13);
      else for (const s of [-1, 1]) { const x = 100 + s * 80, m = 100 + s * 7; g += line(x, 138, m, 166, C.edge, 16) + line(x - s, 138.4, m + s, 165.6, '#fff', 13); }
      for (const y of [34, 138]) for (const x of [20, 180]) g += dot(x, y + 14, 6, C.ink, '#fff');
      g += axes(226, 170, 372, 20, t('bend', 'săgeată'), 'F') + curve(x => Y(Fd((x - 226) / 1.35)), X(0), X(100), C.line, 2) + line(X(0), Y(0), X(15), Y(60), C.line, 2);
      g += curve(x => Y(Fd((x - 226) / 1.35)), X(0), X(d), C.sig, 3) + line(X(0), Y(0), X(Math.min(15, d)), Y(Fb(Math.min(15, d))), C.neg, 3) + dot(X(d), Y(Fd(d)), 5, C.sig);
      g += broke ? say(X(15), Y(60) - 2, '✕', C.plas, 'middle', 18) : dot(X(d), Y(Fb(d)), 5, C.neg);
      return g + say(330, Y(100) - 8, t('ductile', 'ductil'), C.sig, 'middle', 13) + say(X(15) + 10, Y(60) + 18, t('brittle', 'casant'), C.neg, 'start', 13);
    },
    out: v => v.d >= 15 ? t('Chalk: <b>snapped</b> with no warning. Wire: only bent.', 'Creta: <b>ruptă</b> fără avertisment. Sârma: doar îndoită.') : t('Both hold. The bend is still small.', 'Ambele țin. Îndoirea e încă mică.'),
  };
  V['4.6'] = { // steel S235 and concrete
    h: 196, c: [pick('m', '', [['d', 'Steel', 'Oțel'], ['b', 'Concrete', 'Beton']]), range('c', 'c', 1, 3, .1, 1.5, v => nf(v.c, 1))], play: [{ m: 'd', c: 1 }, { c: 2 }, { m: 'b', c: 1 }, { c: 2 }, { c: 1.5 }],
    draw(v) {
      const d = v.m === 'd', lim = d ? sy : 27, R = lim / v.c, Y = s => 170 - s * (d ? .34 : 4.6), name = d ? su() : 'σ_u';
      let g = axes(44, 170, 352, 16, 'ε', 'σ');
      if (d) g += path([[44, 170], [84, Y(235)], [160, Y(235)]], C.ink, 2.6) + curve(x => Y(235 + 125 * (1 - (1 - (x - 160) / 130) ** 2)), 160, 290, C.ink, 2.6) + say(152, 188, t('flat part', 'platou'), C.soft, 'middle', 13);
      else g += curve(x => Y(conc((x - 44) / 140)), 44, 212, C.ink, 2.6) + say(222, Y(27) + 6, '✕', C.plas, 'start', 18);
      g += line(44, Y(lim), 322, Y(lim), C.sig, 1.6, '6 4') + say(330, Y(lim) + 5, name, C.sig, 'start', 15) + line(44, Y(R), 322, Y(R), C.tau, 2.6) + rect(44, Y(R), 278, 170 - Y(R), C.tau, 'none', 0, '', .1) + say(330, Y(R) + (v.c < 1.15 ? 29 : v.c < 1.25 ? 16 : 5), 'R', C.tau, 'start', 16);
      return g + dot(d ? 84 : 212, Y(lim), 6, C.sig);
    },
    out: v => { const d = v.m === 'd', lim = d ? sy : 27; return `R = ${d ? t(sub('σ', 'y'), sub('σ', 'c')) : sub('σ', 'u')} / c = ${nf(lim)} / ${nf(v.c, 1)} = <b>${nf(lim / v.c, d ? 0 : 1)} MPa</b>`; },
  };
  V['4.7'] = {
    h: 196, c: [range('k', ['Simplify', 'Simplifică'], 0, 100, 5, 0, v => nf(v.k) + ' %')], play: [{ k: 0 }, { k: 100 }],
    draw(v) {
      const real = e => e <= 0 ? 0 : sy * Math.tanh((e / ey) ** 3) ** (1 / 3) + 22 * Math.exp(-(((e - 1.55) / .28) ** 2)) + (e > 2.6 ? 9 * (e - 2.6) : 0) + (e > 1.9 ? 3 * Math.sin(e * 9) : 0), ideal = e => Math.min(E * e / 1000, sy);
      const X = e => 44 + e * 51, Y = s => 170 - s * .5, f = x => { const e = (x - 44) / 51; return Y(mix(real(e), ideal(e), v.k / 100)); };
      let g = axes(44, 170, 372, 18, 'ε', 'σ') + curve(x => Y(real((x - 44) / 51)), 44, X(6), C.line, 2, '', 200) + curve(f, 44, X(6), C.sig, 3, '', 200);
      g += line(44, Y(sy), X(6), Y(sy), C.soft, 1, '3 4') + say(38, Y(sy) + 5, su(), C.ink, 'end', 14);
      return g + say(250, 120, v.k > 95 ? t('two straight lines', 'două drepte') : v.k < 5 ? t('measured curve', 'curba măsurată') : '', C.sig, 'middle', 15);
    },
    out: v => v.k > 95 ? `${t('Easy: σ = E·ε, then σ =', 'Ușor: σ = E·ε, apoi σ =')} <b>${t(sub('σ', 'y'), sub('σ', 'c'))} = 235 MPa</b>` : v.k < 5 ? t('Real test: bumps and bends, hard to write as a formula.', 'Încercarea reală: cocoașe și curburi, greu de scris.') : t('Straighter and straighter, but still close to the test.', 'Tot mai drept, dar tot aproape de încercare.'),
  };
  V['4.8'] = { // brittle: E = 30 GPa, σ_u = 27 MPa at 0.9 ‰
    h: 204, c: [range('e', 'ε', 0, 1.2, .05, .5, v => nf(v.e, 2) + ' ‰')], play: [{ e: 0 }, { e: .9 }, { e: 1.2 }, { e: .6 }],
    draw(v) {
      const X = e => 44 + e * 170, Y = s => 172 - s * 5, broke = v.e > .9 + 1e-6, e = Math.min(v.e, .9);
      let g = axes(44, 172, 262, 16, 'ε', 'σ') + line(X(0), Y(0), X(.9), Y(27), C.line, 2.4) + line(X(0), Y(0), X(e), Y(30 * e), C.sig, 3.2) + say(X(.9) - 14, Y(27) - 4, 'σ_u', C.ink, 'end', 14) + say(X(.45) + 14, Y(13.5) + 14, t('slope E', 'panta E'), C.soft, 'start', 14);
      g += broke ? say(X(.9) + 2, Y(27) + 7, '✕', C.plas, 'middle', 22) + line(X(.9), Y(27) + 10, X(.9), 172, C.plas, 1.4, '4 3') : dot(X(e), Y(30 * e), 5.5, C.sig);
      g += cube(330, 70, 70, broke ? 7 : v.e * 7, 0, broke);
      if (v.e && !broke) g += arrow(330, 30, 330, 58 + v.e * 7, C.ink, 3) + arrow(330, 184, 330, 152, C.ink, 3);
      return g;
    },
    out: v => v.e > .9 + 1e-6 ? t('<b>Broken</b>: past ε = 0.90 ‰ the block carries nothing.', '<b>Rupt</b>: peste ε = 0,90 ‰ blocul nu mai duce nimic.') : `σ = E·ε = 30000 · ${nf(v.e / 1000, 5)} = <b>${nf(30 * v.e, 1)} MPa</b>`,
  };
  { // ideal steel: the plastic strain only grows; the way back is parallel to the first line
    const pl = v => Math.max(0, v.max - ey), sig = v => Math.min(sy, E * (v.e - pl(v)) / 1000), X = e => 44 + e * 46, Y = s => 136 - s * .44;
    V['4.9'] = {
      h: 206, c: [range('e', ['Stretch', 'Alungire'], 0, 6, .1, 4, v => nf(v.e, 1) + ' ‰'), push(['Unload', 'Descarcă'], [{ e: 0 }]), push(['New piece', 'Piesă nouă'], [{ e: 0, max: 0 }])], more: { max: 0 },
      fix(v) { v.max = Math.max(v.max, v.e); v.e = Math.max(v.e, pl(v)); }, play: [{ e: 0, max: 0 }, { e: 1 }, { e: 0 }, { e: 4 }, { e: 0 }],
      draw(v) {
        const p = pl(v), s = Math.max(0, sig(v));
        let g = axes(44, 136, 360, 14, 'ε', 'σ') + path([[X(0), Y(0)], [X(ey), Y(sy)], [X(6), Y(sy)]], C.line, 2.4) + say(38, Y(sy) + 5, su(), C.ink, 'end', 14);
        g += say(X(ey) + 4, Y(100), t('slope E', 'panta E'), C.soft, 'start', 13) + say(X(4), Y(sy) - 8, t('flat: E = 0', 'orizontal: E = 0'), C.soft, 'middle', 13);
        g += path([[X(0), Y(0)], [X(Math.min(v.max, ey)), Y(Math.min(v.max, ey) * E / 1000)], ...(p > 0 ? [[X(v.max), Y(sy)]] : [])], C.sig, 3) + (p > .05 ? line(X(p), Y(0), X(p + ey), Y(sy), C.mov, 1.8, '6 4') : '') + dot(X(v.e), Y(s), 5.5, C.sig);
        const L = 180, d = v.e * 18;
        g += wall(44, 154, 194) + rect(44, 164, L + d, 20) + (p > .01 ? rect(44 + L, 164, p * 18, 20, C.plas, 'none', 0, '', .55) : '') + line(44 + L, 156, 44 + L, 192, C.soft, 1.3, '4 3') + (s > 2 ? arrow(44 + L + d, 174, 44 + L + d + 8 + s * .1, 174, C.ink, 3) : '');
        return g + (p > .3 ? say(44 + L + p * 9, 202, t('stays', 'rămâne'), C.plas, 'middle', 13) : '');
      },
      out: v => `σ = <b>${nf(Math.max(0, sig(v)))} MPa</b> · ε = ${nf(v.e, 2)} ‰ · ${t('permanent', 'permanentă')}: ${nf(pl(v), 2)} ‰`,
    };
  }
  V['4.10'] = {
    h: 204, c: [range('k', 'E₂ / E₁', 0, .2, .01, .1, v => nf(v.k, 2)), range('e', 'ε', 0, 6, .2, 4, v => nf(v.e, 1) + ' ‰')], play: [{ k: 0, e: 0 }, { e: 6 }, { k: .2 }, { k: .05 }, { k: .1, e: 4 }],
    draw(v) {
      const X = e => 44 + e * 51, Y = s => 180 - s * .36, S = e => e <= ey ? E * e / 1000 : sy + v.k * E * (e - ey) / 1000;
      let g = axes(44, 180, 372, 12, 'ε', 'σ') + line(X(ey), Y(sy), X(6), Y(sy), C.soft, 1.4, '5 4') + say(38, Y(sy) + 5, su(), C.ink, 'end', 14);
      g += path([[X(0), Y(0)], [X(ey), Y(sy)], [X(6), Y(S(6))]], C.line, 2.4) + path([[X(0), Y(0)], ...(v.e > ey ? [[X(ey), Y(sy)]] : []), [X(v.e), Y(S(v.e))]], C.sig, 3.2);
      return g + say(X(ey) + 6, Y(90), 'E_1', C.ink, 'start', 15) + say(X(3.6), Y(S(3.6)) - 9, 'E_2', C.ink, 'middle', 15) + dot(X(v.e), Y(S(v.e)), 5.5, C.sig);
    },
    out: v => `${sub('E', '2')} = ${nf(v.k, 2)} · ${sub('E', '1')} = ${nf(v.k * 210, 1)} GPa · σ = <b>${nf(v.e <= ey ? E * v.e / 1000 : sy + v.k * E * (v.e - ey) / 1000)} MPa</b>`,
  };
});
VIZ.add((V, { C, r, t, nf, sub, rad, mix, line, path, poly, rect, circle, dot, arrow, arc, say, wall, dim, dimV, beam, curve, stress, sec, turn, axes, range, pick }) => {
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), axis = (x1, y1, x2, y2, c = C.ink) => line(x1, y1, x2, y2, c, 1.4, '12 4 2 4');
  V['5.1'] = {
    h: 190, c: [range('b', ['Width b', 'Lățimea b'], 1, 10, 1, 6, v => nf(v.b) + ' cm'), range('h', ['Height h', 'Înălțimea h'], 1, 6, 1, 4, v => nf(v.h) + ' cm')],
    play: [{ b: 1, h: 1 }, { b: 6 }, { h: 4 }, { b: 10, h: 6 }, { b: 6, h: 4 }],
    draw(v) {
      const s = 22, x = 170 - v.b * s / 2, y = 20; let g = '';
      for (let i = 0; i < Math.round(v.b); i++) for (let j = 0; j < Math.round(v.h); j++) g += rect(x + i * s, y + j * s, s, s, C.body, C.edge, 1.2);
      g += rect(x, y, v.b * s, v.h * s, 'none', C.ink, 2);
      return g + dim(x, x + v.b * s, y + v.h * s + 10, `b = ${nf(v.b)} cm`) + dimV(y, y + v.h * s, x + v.b * s + 10, `h = ${nf(v.h)} cm`);
    },
    out: v => `${t('rows', 'rânduri')}: ${nf(v.h)} · ${t('squares in a row', 'pătrate pe rând')}: ${nf(v.b)} → A = b · h = <b>${nf(v.b * v.h)} cm²</b>`,
  };
  V['5.2'] = { // 6 × 4 cm rectangle, z down; zG = centre measured from the axis
    h: 240, c: [range('z', ['Move figure', 'Mută figura'], -3, 3, .5, 1, v => 'z_G = ' + nf(v.z, 1, 1))], play: [{ z: 0 }, { z: 3 }, { z: -3 }, { z: 1 }],
    parts: z => z >= 2 ? [24 * z, 0] : z <= -2 ? [0, 24 * z] : [3 * (2 + z) ** 2, -3 * (2 - z) ** 2],
    draw(v) {
      const s = 22, Y = 120, top = Y + (v.z - 2) * s, bot = top + 4 * s, [p, m] = this.parts(v.z), k = 1.3; let g = '';
      if (top < Y) g += rect(50, top, 132, Math.min(bot, Y) - top, C.neg, 'none', 0, '', .3); if (bot > Y) g += rect(50, Math.max(top, Y), 132, bot - Math.max(top, Y), C.sig, 'none', 0, '', .3);
      g += rect(50, top, 132, 4 * s, 'none', C.edge, 2) + axis(14, Y, 368, Y) + say(16, Y - 7, t('axis', 'axă'), C.ink, 'start', 13);
      g += dot(116, Y + v.z * s, 4.5, C.ink) + say(107, Y + v.z * s - (v.z < 0 ? 5 : -15), 'G', C.ink, 'end') + (Math.abs(v.z) > .2 ? arrow(136, Y, 136, Y + v.z * s, C.ink, 2) + say(142, Y + v.z * s / 2 + (v.z > 0 ? 10 : 0), 'z_G', C.ink, 'start', 14) : '');
      g += rect(232, Y, 34, p * k, C.sig, C.sig, 1.4, '', .4) + rect(302, Y + m * k, 34, -m * k, C.neg, C.neg, 1.4, '', .4);
      return g + say(249, p > .5 ? Y + p * k + 17 : Y + 17, nf(p, 0, 1), C.sig) + say(319, Y + m * k - 7, nf(m, 0, 1), C.neg) + say(249, Y - 26, t('below', 'jos'), C.sig, 'middle', 13) + say(319, Y + 20, t('above', 'sus'), C.neg, 'middle', 13);
    },
    out(v) { const [p, m] = this.parts(v.z); return `${sub('S', 'y')} = ${nf(p, 1)} − ${nf(-m, 1)} = <b>${nf(p + m, 0, 1)} cm³</b> = A · ${sub('z', 'G')} = 24 · ${v.z < 0 ? `(${nf(v.z, 1)})` : nf(v.z, 1)}`; },
  };
  V['5.3'] = { // two strips 6 × 1 cm, centres at ±d
    h: 240, c: [range('d', ['Distance d', 'Distanța d'], .5, 5, .5, 2, v => nf(v.d, 1) + ' cm')], play: [{ d: .5 }, { d: 5 }, { d: 2 }],
    draw(v) {
      const Y = 116, D = v.d * 20, I = 12 * v.d * v.d + 1, k = .62; let g = '';
      for (const s of [-1, 1]) g += rect(24, Y + s * D - 10, 120, 20) + dot(84, Y + s * D, 3, C.ink) + line(144, Y + s * D, 176, Y + s * D, C.soft, 1.2, '4 3') + rect(176, Math.min(Y, Y + s * D), D, D, C.sig, C.sig, 1.4, '', .18) + (D > 25 ? say(176 + D / 2, Y + s * D / 2 + 5, 'd²', C.sig) : '');
      g += axis(12, Y, 290, Y) + arrow(48, Y, 48, Y - D, C.ink, 2) + say(42, Y - D / 2 + 5, D > 24 ? 'd' : '', C.ink, 'end');
      return g + rect(314, 218 - I * k, 36, I * k, C.sig, C.sig, 1.4, '', .45) + line(304, 218, 362, 218, C.ink, 1.6) + say(332, 212 - I * k, 'I', C.sig, 'middle', 18) + say(332, 234, nf(I) + ' cm⁴', C.sig, 'middle', 13);
    },
    out: v => `A = 12 cm² · I = A·d² + ${t('own part', 'partea proprie')} = 12·${nf(v.d, 1)}² + 1 = <b>${nf(12 * v.d * v.d + 1)} cm⁴</b>`,
  };
  V['5.4'] = { // L made of a 2 × 8 web and a foot e × 2; y right, z down, axes through G
    h: 230, c: [range('e', ['Foot', 'Talpa'], -4, 4, .5, 4, v => nf(v.e, 1, 1) + ' cm')], play: [{ e: 0 }, { e: 4 }, { e: -4 }, { e: 4 }],
    geo(e) {
      const a = Math.abs(e), s = Math.sign(e), A = 16 + 2 * a, yf = s * (1 + a / 2), yG = 2 * a * yf / A, zG = (64 + 14 * a) / A, I = 16 * -yG * (4 - zG) + 2 * a * (yf - yG) * (7 - zG);
      return { yG, zG, I, rects: [[-1, 1, 0, 8], ...(a ? [s > 0 ? [1, 1 + a, 6, 8] : [-1 - a, -1, 6, 8]] : [])] };
    },
    draw(v) {
      const X = 190, Y = 115, s = 20, q = this.geo(v.e); let g = '';
      for (const [sy, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const p = sy * sz > 0, c = p ? C.sig : C.neg; g += rect(sy < 0 ? 14 : X, sz < 0 ? 8 : Y, sy < 0 ? X - 14 : 366 - X, 107, c, 'none', 0, '', .06) + say(X + sy * 145, Y + sz * 78 + 9, p ? '+' : '−', c, 'middle', 28); }
      for (const [y1, y2, z1, z2] of q.rects) { const a = y1 - q.yG, b = y2 - q.yG, c = z1 - q.zG, d = z2 - q.zG; for (const [p, o] of [[a, Math.min(b, 0)], [Math.max(a, 0), b]]) for (const [m, n] of [[c, Math.min(d, 0)], [Math.max(c, 0), d]]) if (o > p && n > m) g += rect(X + p * s, Y + m * s, (o - p) * s, (n - m) * s, (p + o) * (m + n) > 0 ? C.sig : C.neg, 'none', 0, '', .55); }
      const a = Math.abs(v.e), o = v.e >= 0 ? [[-1, 0], [1, 0], [1, 6], [1 + a, 6], [1 + a, 8], [-1, 8]] : [[-1, 0], [1, 0], [1, 8], [-1 - a, 8], [-1 - a, 6], [-1, 6]];
      g += poly(o.map(([y, z]) => [X + (y - q.yG) * s, Y + (z - q.zG) * s]), 'none', C.ink, 2);
      return g + arrow(30, Y, 362, Y, C.ink, 1.4) + arrow(X, 14, X, 216, C.ink, 1.4) + say(362, Y - 7, 'y') + say(X + 12, 220, 'z') + dot(X, Y, 4, C.ink) + say(X + 9, Y - 7, 'G', C.ink, 'start', 14);
    },
    out(v) { const I = this.geo(v.e).I; return `${sub('I', 'yz')} = <b>${nf(I, 0, 1)} cm⁴</b> · ${!v.e ? t('symmetric: + and − cancel', 'simetrică: + și − se anulează') : I > 0 ? t('more area in +', 'mai multă arie în +') : t('more area in −', 'mai multă arie în −')}`; },
  };
  V['5.5'] = {
    h: 236, c: [range('y', 'y', 1, 4, .5, 3, v => nf(v.y, 1) + ' cm'), range('z', 'z', 1, 4, .5, 2, v => nf(v.z, 1) + ' cm')], play: [{ y: 4, z: 1 }, { y: 1, z: 4 }, { y: 3, z: 2 }],
    handle: v => [150 + v.y * 18, 80 + v.z * 18], drag(v, x, y) { v.y = clamp(Math.round((x - 150) / 9) / 2, 1, 4); v.z = clamp(Math.round((y - 80) / 9) / 2, 1, 4); },
    draw(v) {
      const Y = v.y * 18, Z = v.z * 18, x = 150, y = 80;
      return rect(x, y - Y, Y, Y, C.neg, C.neg, 1.4, '', .16) + rect(x + Y, y, Z, Z, C.tau, C.tau, 1.4, '', .16) + poly([[x, y], [x + Y, y + Z], [x + Y - Z, y + Z + Y], [x - Z, y + Y]], C.sig, C.sig, 1.6, '', .18)
        + arrow(30, y, 362, y, C.ink, 1.4) + arrow(x, 8, x, 232, C.ink, 1.4) + say(362, y - 7, 'y') + say(x - 11, 230, 'z') + line(x, y, x + Y, y, C.neg, 3) + line(x + Y, y, x + Y, y + Z, C.tau, 3) + line(x, y, x + Y, y + Z, C.sig, 3)
        + say(x + Y / 2, y - Y / 2 + 5, 'y²', C.neg) + say(x + Y + Z / 2, y + Z / 2 + 5, 'z²', C.tau) + say(x + (Y - Z) / 2, y + (Y + Z) / 2 + 5, 'r²', C.sig) + rect(x + Y - 6, y + Z - 6, 12, 12, C.body, C.ink, 1.8);
    },
    out: v => `r² = y² + z² = ${nf(v.y * v.y, 2)} + ${nf(v.z * v.z, 2)} = <b>${nf(v.y * v.y + v.z * v.z, 2)} cm²</b>`,
  };
  V['5.6'] = { // flange 2 × 8 and stem 8 × 2: z_G = (16·1 + 16·6) / 32 = 3.5 cm from the flange face
    h: 232, c: [range('a', ['Finger at', 'Degetul la'], 2.5, 8, .5, 6, v => nf(v.a, 1) + ' cm')], play: [{ a: 7 }, { a: 2.5 }, { a: 3.5 }],
    draw(v) {
      const s = 20, x0 = 90, y = 96, px = x0 + v.a * s, py = y + 20, d = v.a - 3.5, ang = Math.abs(d) < .05 ? 0 : Math.sign(d) * Math.min(12, 3 + Math.abs(d) * 4) * Math.min(1, Math.abs(d) * 2), q = rad(ang);
      const R = (X, Y) => [px + (X - px) * Math.cos(q) + (Y - py) * Math.sin(q), py - (X - px) * Math.sin(q) + (Y - py) * Math.cos(q)], G = R(x0 + 3.5 * s, y), c = Math.abs(d) < .05 ? C.tau : C.body;
      let g = poly([[x0, y - 80], [x0 + 40, y - 80], [x0 + 40, y - 20], [x0 + 200, y - 20], [x0 + 200, y + 20], [x0 + 40, y + 20], [x0 + 40, y + 80], [x0, y + 80]].map(p => R(...p)));
      g += path([[px - 11, 228], [px - 8, py + 8], [px, py], [px + 8, py + 8], [px + 11, 228]], C.ink, 2.4);
      g += arrow(G[0], G[1], G[0], G[1] + 62, C.ink, 3) + dot(...G, 5, C.sig) + say(G[0] + 2, G[1] - 10, 'G', C.sig, 'middle', 17);
      return g + (c === C.tau ? say(300, 190, t('balanced', 'în echilibru'), C.tau) : arc(px, py, 92, d > 0 ? 160 : 20, d > 0 ? 184 : -4, C.mov, 3, 1));
    },
    out: v => `${sub('z', 'G')} = S / A = (16·1 + 16·6) / 32 = <b>${nf(3.5, 1)} cm</b> · ${Math.abs(v.a - 3.5) < .05 ? t('it balances', 'stă în echilibru') : v.a > 3.5 ? t('left side falls', 'cade partea stângă') : t('right side falls', 'cade partea dreaptă')}`,
  };
  V['5.7'] = { // T: flange 8 × 2, stem 2 × 8; G at 3.5 cm from the top
    h: 244, c: [range('a', ['Axis at', 'Axa la'], 0, 10, .5, 1, v => nf(v.a, 1) + ' cm')], play: [{ a: 0 }, { a: 10 }, { a: 3.5 }],
    draw(v) {
      const s = 20, y0 = 24, Y = y0 + v.a * s, G = y0 + 70, k = .35, X = a => 300 + 32 * (3.5 - a) * k; let g = '';
      for (const [x, w, z1, z2] of [[22, 160, 0, 2], [82, 40, 2, 10]]) { if (v.a > z1) g += rect(x, y0 + z1 * s, w, (Math.min(v.a, z2) - z1) * s, C.neg, 'none', 0, '', .35); if (v.a < z2) g += rect(x, y0 + Math.max(v.a, z1) * s, w, (z2 - Math.max(v.a, z1)) * s, C.sig, 'none', 0, '', .35); }
      g += sec('T', 102, y0, 160, 200, 40, 40, 'none') + axis(10, Y, 196, Y) + line(102, G, 345, G, C.soft, 1.2, '4 3') + dot(102, G, 4.5, C.ink) + say(130, G + 16, 'G', C.ink);
      g += poly([[300, y0], [X(0), y0], [300, G]], C.sig, 'none', 0, '', .2) + poly([[300, G], [X(10), 224], [300, 224]], C.neg, 'none', 0, '', .2) + line(300, 16, 300, 232, C.ink, 1.4) + line(X(0), y0, X(10), 224, C.ink, 2.2) + line(300, Y, X(v.a), Y, v.a < 3.5 ? C.sig : C.neg, 3) + dot(X(v.a), Y, 5, v.a < 3.5 ? C.sig : C.neg);
      return g + say(290, 20, 'S', C.ink, 'end') + say(332, 20, '+', C.sig, 'middle', 18) + say(284, 208, '−', C.neg, 'middle', 18) + say(352, G + 5, '0');
    },
    out: v => `${sub('S', 'y')} = A · ${sub('z', 'G')} = 32 · (${nf(3.5, 1)} − ${nf(v.a, 1)}) = <b>${nf(32 * (3.5 - v.a), 0, 1)} cm³</b>${v.a === 3.5 ? ' · ' + t('axis through G', 'axa trece prin G') : ''}`,
  };
  V['5.8'] = { // 3 × 6 cm rectangle: I_y0 = 54, I_z0 = 13.5 cm⁴; turned counterclockwise by α
    h: 222, c: [range('a', ['Turn α', 'Rotire α'], 0, 180, 5, 30, v => nf(v.a) + '°')], play: [{ a: 0 }, { a: 90 }, { a: 180 }, { a: 0 }],
    I: a => [54 * Math.cos(rad(a)) ** 2 + 13.5 * Math.sin(rad(a)) ** 2, 40.5 * Math.sin(rad(a)) * Math.cos(rad(a))],
    draw(v) {
      const x = 92, y = 108, I = this.I(v.a)[0], X = a => 214 + a * .8, Yv = i => 180 - i * 2.4;
      let g = turn(v.a, x, y, rect(x - 33, y - 66, 66, 132) + line(x, y - 80, x, y + 80, C.tau, 1.8, '10 4 2 4'));
      g += arrow(x - 80, y, x + 85, y, C.ink, 1.6) + arrow(x, y - 92, x, y + 98, C.ink, 1.6) + say(x + 86, y - 7, 'y') + say(x + 12, y + 100, 'z') + dot(x, y, 4, C.ink) + say(x - 9, y - 8, 'G', C.ink, 'end', 14);
      g += axes(214, 180, 374, 26, 'α', 'I_y') + curve(px => Yv(this.I((px - 214) / .8)[0]), X(0), X(180), C.sig, 2.4) + line(X(v.a), 180, X(v.a), Yv(I), C.sig, 1.4, '4 3') + dot(X(v.a), Yv(I), 5, C.sig);
      return g + [0, 90, 180].map(a => line(X(a), 177, X(a), 183, C.ink, 1.4) + say(X(a) - (a === 180 ? 8 : 0), 197, a + '°', C.soft, 'middle', 13)).join('') + say(X(38), Yv(54) - 3, 'max', C.sig, 'middle', 13) + say(X(90), Yv(13.5) + 18, 'min', C.sig, 'middle', 13);
    },
    out(v) { const [I, P] = this.I(v.a); return `${sub('I', 'y')} = <b>${nf(I, 1)}</b> cm⁴ · ${sub('I', 'yz')} = <b>${nf(P, 1, 1)}</b> cm⁴${Math.abs(P) < .05 ? ' · ' + t('principal axes', 'axe principale') : ''}`; },
  };
  V['5.9'] = {
    h: 205, c: [pick('turn', '', [['n', 'As it is', 'Cum este'], ['t', 'Turned 90°', 'Rotită 90°']]), range('b', ['Side b', 'Latura b'], 3, 6, .5, 4, v => nf(v.b, 1) + ' cm'), range('h', ['Side h', 'Latura h'], 1, 3, .5, 1, v => nf(v.h, 1) + ' cm')],
    play: [{ turn: 'n', b: 4, h: 1 }, { turn: 't' }, { turn: 'n' }, { h: 3 }, { h: 1 }],
    dims: v => { const B = v.turn === 't' ? v.h : v.b, H = v.turn === 't' ? v.b : v.h; return [B, H, B * H ** 3 / 12]; },
    draw(v) {
      const [B, H, I] = this.dims(v), s = 13, x = 62, y = 92, th = H * 12, w = 20 / I, x0 = 150, x1 = 340, f = q => w * (3 * q * q - q * q * q) / 2;
      let g = rect(x - B * s / 2, y - H * s / 2, B * s, H * s) + axis(x - 50, y, x + 50, y) + say(x, 152, `${nf(B, 1)} × ${nf(H, 1)}`, C.ink, 'middle', 14) + say(x, 172, t('the section', 'secțiunea'), C.soft, 'middle', 13);
      g += wall(x0, 24, 140) + line(x0, 76 - th / 2, x1, 76 - th / 2, C.soft, 1.2, '5 4') + beam(f, x0, x1, 76, th, 8, 1);
      return g + arrow(x1 - 2, 76 + w - th / 2 - 28, x1 - 2, 76 + w - th / 2, C.ink, 3) + say(x1 + 14, 76 + w - th / 2 - 14, 'P') + (w > 12 ? arrow(362, 76 - th / 2 + 2, 362, 76 - th / 2 + w, C.mov) : '');
    },
    out(v) { const [B, H, I] = this.dims(v), k = (H / B) ** 2; return `I = ${nf(B, 1)}·${nf(H, 1)}³/12 = <b>${nf(I, 2)} cm⁴</b> · ${k > 1.05 ? t(`${nf(k, 1)}× stiffer than turned`, `de ${nf(k, 1)} ori mai rigidă decât rotită`) : k < .95 ? t(`bends ${nf(1 / k, 1)}× more than turned`, `se îndoaie de ${nf(1 / k, 1)} ori mai mult decât rotită`) : t('square: both ways the same', 'pătrat: la fel în ambele poziții')}`; },
  };
  V['5.10'] = { // 3 × 4 cm: strips of height 4/n, each gives z²·b·dz
    h: 222, c: [range('n', ['Strips', 'Fâșii'], 2, 40, 2, 6, v => nf(v.n))], play: [{ n: 2 }, { n: 10 }, { n: 40 }, { n: 8 }],
    draw(v) {
      const n = Math.max(2, Math.round(v.n / 2) * 2), s = 44, Y = 102, H = 4 * s / n; let g = '';
      for (let i = 0; i < n; i++) { const z = -2 + (i + .5) * 4 / n, y = Y + z * s - H / 2; g += rect(22, y, 132, H, C.body, C.edge, n > 24 ? .6 : 1) + rect(22, y, 132, H, C.sig, 'none', 0, '', .65 * z * z / 4) + rect(212, y, z * z * 34, H, C.sig, C.sig, n > 24 ? .5 : 1, '', .35); }
      const z = -2 + 2 / n;
      return g + axis(10, Y, 368, Y) + line(212, 8, 212, 196, C.ink, 1.6) + arrow(178, Y, 178, Y + z * s, C.ink, 2) + say(186, Y + z * s / 2 + 5, 'z', C.ink, 'start') + say(88, 214, t('strips, area dA', 'fâșii, arie dA'), C.soft, 'middle', 13) + say(290, 214, 'z² · dA', C.sig, 'middle', 14);
    },
    out: v => { const n = Math.max(2, Math.round(v.n / 2) * 2); return `${t('sum of the bars', 'suma barelor')} = <b>${nf(16 * (1 - 1 / n / n), 2)}</b> cm⁴ · b·h³/12 = ${nf(16, 2)} cm⁴`; },
  };
  V['5.11'] = { // 4 × 4 cm: I_G = 21.33 cm⁴, A = 16 cm²
    h: 236, c: [range('a', ['Move axis a', 'Mută axa a'], -4, 4, .5, 2, v => nf(v.a, 1, 1) + ' cm')], play: [{ a: 0 }, { a: 4 }, { a: -4 }, { a: 2 }],
    draw(v) {
      const s = 24, Y = 120, y = Y + v.a * s, k = .55, IG = 256 / 12, I = IG + 16 * v.a * v.a, x0 = 200;
      let g = rect(44, Y - 48, 96, 96) + axis(20, Y, 160, Y, C.soft) + dot(92, Y, 4.5, C.ink) + say(82, Y - 8, 'G') + axis(12, y, 196, y);
      if (Math.abs(v.a) > .2) g += arrow(162, Y, 162, y, C.mov, 2.4) + say(170, (Y + y) / 2 + 5, 'a', C.mov, 'start');
      g += line(x0, 12, x0, 222, C.ink, 1.6) + path(Array.from({ length: 41 }, (_, i) => { const a = -4 + i / 5; return [x0 + (IG + 16 * a * a) * k, Y + a * s]; }), C.soft, 1.6, '5 4');
      g += rect(x0, y - 7, IG * k, 14, C.edge, C.edge, 1, '', .8) + rect(x0 + IG * k, y - 7, 16 * v.a * v.a * k, 14, C.mov, C.mov, 1, '', .7) + dot(x0 + I * k, y, 4.5, C.sig);
      return g + say(372, 232, 'I →', C.ink, 'end', 13) + say(x0 + 2, y - 9, 'I_G', C.edge, 'start', 14) + (Math.abs(v.a) > 1.4 ? say(x0 + IG * k + 8 * v.a * v.a * k + 6, y - 9, 'a²A', C.mov, 'middle', 14) : '');
    },
    out: v => `I = ${sub('I', 'G')} + a²·A = ${nf(256 / 12, 1)} + ${nf(v.a * v.a, 2)}·16 = <b>${nf(256 / 12 + 16 * v.a * v.a, 1)}</b> cm⁴`,
  };
  V['5.12'] = { // 6 × 2 cm: I_G = 4 cm⁴, A = 12; axis 1 is 2 cm below G, axis 2 is d below axis 1
    h: 232, c: [range('d', ['From 1 to 2: d', 'De la 1 la 2: d'], -4, 3, .5, 2, v => nf(v.d, 1, 1) + ' cm')], play: [{ d: 0 }, { d: 3 }, { d: -4 }, { d: -2 }, { d: 2 }],
    draw(v) {
      const s = 22, G = 90, y1 = G + 2 * s, y2 = y1 + v.d * s, good = 4 + 12 * (2 + v.d) ** 2, bad = 52 + 12 * v.d * v.d, k = .54;
      let g = rect(26, G - 22, 132, 44) + axis(22, G, 172, G) + axis(22, y1, 172, y1) + axis(22, y2, 172, y2, C.mov) + dot(92, G, 4.5, C.ink) + say(182, G + 5, 'G', C.ink) + say(182, y1 + 5, '1', C.ink) + say(12, y2 + 5, '2', C.mov);
      g += arrow(140, G, 140, y1, C.ink, 2) + say(146, (G + y1) / 2 + 16, '2 cm', C.ink, 'start', 13) + (v.d ? arrow(50, y1, 50, y2, C.mov, 2.4) + say(58, (y1 + y2) / 2 + (Math.abs((y1 + y2) / 2 - G) < 12 ? 19 : 5), 'd', C.mov, 'start') : '');
      g += line(208, 200, 374, 200, C.ink, 1.6) + rect(222, 200 - good * k, 44, good * k, C.tau, C.tau, 1.4, '', .4) + rect(310, 200 - bad * k, 44, bad * k, C.plas, C.plas, 1.4, '', .3);
      return g + say(244, 193 - good * k, nf(good), C.tau) + say(332, 193 - bad * k, nf(bad), C.plas) + say(244, 218, t('✓ via G', '✓ prin G'), C.tau, 'middle', 14) + say(332, 218, t('✗ straight', '✗ direct'), C.plas, 'middle', 14);
    },
    out: v => `✓ 4 + ${nf((2 + v.d) ** 2, 2)}·12 = <b>${nf(4 + 12 * (2 + v.d) ** 2)}</b> · ✗ 52 + ${nf(v.d * v.d, 2)}·12 = ${nf(52 + 12 * v.d * v.d)}`,
  };
  V['5.13'] = { // T: flange bf × 2, web 2 × 8 cm
    h: 218, c: [range('f', ['Flange width', 'Lățimea tălpii'], 2, 10, 1, 8, v => nf(v.f) + ' cm')], play: [{ f: 2 }, { f: 10 }, { f: 8 }],
    geo: f => { const A = 2 * f + 16, zG = (2 * f + 96) / A, I = f * 8 / 12 + 2 * f * (zG - 1) ** 2 + 1024 / 12 + 16 * (6 - zG) ** 2, z = 10 - zG; return { zG, I, z, W: I / z }; },
    draw(v) {
      const s = 17, y0 = 24, q = this.geo(v.f), G = y0 + q.zG * s, B = y0 + 10 * s, two = q.z - q.zG < .05;
      let g = sec('T', 92, y0, v.f * s, 10 * s, 2 * s, 2 * s) + axis(10, G, 372, G) + dot(92, G, 4, C.ink) + say(78, G - 7, 'G', C.ink, 'end');
      g += dimV(y0, G, 186, '', two ? C.sig : C.soft) + dimV(G, B, 186, '', C.sig) + line(186, G, 186, B, C.sig, 3.4) + say(194, (G + B) / 2 + 5, 'z_max', C.sig, 'start') + say(194, (y0 + G) / 2 + 5, nf(q.zG, 1), two ? C.sig : C.soft, 'start', 14) + say(194, (G + B) / 2 + 23, nf(q.z, 1), C.sig, 'start', 14);
      g += stress(295, y0, B, p => (p * 10 - q.zG) / q.I, 2000) + say(295, 14, t('σ for the same M', 'σ la același M'), C.soft, 'middle', 13);
      return g + circle(92, B, 5, C.sig, C.sig) + say(92, 212, t('farthest fibre', 'fibra cea mai depărtată'), C.sig, 'middle', 13);
    },
    out(v) { const q = this.geo(v.f); return `W = I / ${sub('z', 'max')} = ${nf(q.I)} / ${nf(q.z, 2)} = <b>${nf(q.W, 1)} cm³</b>`; },
  };
  V['5.14'] = { // rectangle 4 × h
    h: 216, c: [range('s', ['Squeeze', 'Strânge'], 0, 100, 5, 100, v => nf(v.s) + ' %'), range('h', ['Height h', 'Înălțimea h'], 3, 8, .5, 6, v => nf(v.h, 1) + ' cm')],
    play: [{ s: 0, h: 6 }, { s: 100 }, { h: 8 }, { h: 3 }, { h: 6 }],
    draw(v) {
      const p = 23, Y = 108, H = v.h * p, k = v.s / 100, i = v.h / Math.sqrt(12) * p, c = mix(H / 4, i, k), th = mix(H / 2, 6, k);
      let g = rect(66, Y - H / 2, 92, H, 'none', C.soft, 1.3, '5 4');
      for (const s of [-1, 1]) g += rect(66, Y + s * c - th / 2, 92, th, C.body, C.edge, 1.4) + rect(66, Y + s * c - th / 2, 92, th, C.edge, 'none', 0, '', k * .85);
      g += axis(60, Y, 192, Y) + dimV(Y - H / 2, Y + H / 2, 50, 'h', C.soft, 'end');
      if (k > .99) g += dimV(Y - i, Y, 172, 'i', C.sig) + dimV(Y, Y + i, 172, 'i', C.sig);
      return g + say(290, 76, t('same area A', 'aceeași arie A'), C.ink) + say(290, 100, k > .99 ? t('two strips at ± i', 'două fâșii la ± i') : k < .01 ? t('whole rectangle', 'dreptunghiul întreg') : t('squeezing…', 'se strânge…'), C.soft, 'middle', 14) + (k > .99 ? say(290, 132, t('same I', 'același I'), C.sig, 'middle', 18) : '');
    },
    out: v => v.s < 100 ? `${t('rectangle 4 cm wide', 'dreptunghi lat de 4 cm')} · I = b·h³/12 = <b>${nf(4 * v.h ** 3 / 12, 1)}</b> cm⁴` : `i = h/√12 = <b>${nf(v.h / Math.sqrt(12), 2)} cm</b> · A·i² = ${nf(4 * v.h)}·${nf(v.h * v.h / 12, 2)} = ${nf(4 * v.h ** 3 / 12, 1)} cm⁴ = I`,
  };
  V['5.15'] = {
    h: 224, c: [pick('k', '', [['s', 'Standing', 'În picioare'], ['l', 'Lying', 'Culcat'], ['c', 'Circle', 'Cerc']])],
    val: k => k === 's' ? [243, 54] : k === 'l' ? [48, 24] : [1296 / (4 * Math.PI), 1296 / (4 * Math.PI) / (Math.sqrt(144 / Math.PI) / 2)],
    draw(v) {
      const s = 19, x = 100, y = 106, [I, W] = this.val(v.k), b = v.k === 's' ? 4 : 9, h = v.k === 's' ? 9 : 4;
      let g = v.k === 'c' ? circle(x, y, Math.sqrt(144 / Math.PI) / 2 * s) : rect(x - b * s / 2, y - h * s / 2, b * s, h * s);
      g += axis(6, y, 195, y) + say(x, y - 9, 'A = 36 cm²', C.ink, 'middle', 14) + say(x, 216, v.k === 'c' ? `D = ${nf(Math.sqrt(144 / Math.PI), 2)} cm` : `${b} × ${h} cm`, C.soft, 'middle', 14);
      g += line(214, 190, 372, 190, C.ink, 1.6) + rect(228, 190 - I * .65, 44, I * .65, C.sig, C.sig, 1.4, '', .4) + rect(312, 190 - W * 2.9, 44, W * 2.9, C.neg, C.neg, 1.4, '', .35);
      return g + say(250, 183 - I * .65, nf(I), C.sig) + say(334, 183 - W * 2.9, nf(W, 1), C.neg) + say(250, 208, 'I (cm⁴)', C.sig, 'middle', 14) + say(334, 208, 'W (cm³)', C.neg, 'middle', 14);
    },
    out: v => v.k === 's' ? `I = 4·9³/12 = <b>243</b> cm⁴ · W = 4·9²/6 = <b>54</b> cm³` : v.k === 'l' ? `I = 9·4³/12 = <b>48</b> cm⁴ · W = 9·4²/6 = <b>24</b> cm³` : `I = π·D⁴/64 = <b>${nf(1296 / (4 * Math.PI))}</b> cm⁴ · W = π·D³/32 = <b>${nf(30.47, 1)}</b> cm³`,
  };
  V['5.16'] = { // 8 × 10 cm rectangle minus two holes 3 × k: I = (8·1000 − 6·k³)/12, z_max = 5 cm
    h: 222, c: [range('k', ['Hole height', 'Înălțimea golului'], 0, 8, .5, 6, v => nf(v.k, 1) + ' cm')], play: [{ k: 0 }, { k: 8 }, { k: 6 }],
    draw(v) {
      const s = 9, y = 62, K = v.k * s, holes = (x, f, c, d) => v.k ? rect(x - 4 * s, y - K / 2, 3 * s, K, f, c, 1.4, d) + rect(x + s, y - K / 2, 3 * s, K, f, c, 1.4, d) : '';
      const big = 8000 / 12, hi = v.k ** 3 / 2, I = big - hi, col = [72, 190, 316];
      let g = rect(36, 17, 72, 90) + rect(154, 17, 72, 90, 'none', C.soft, 1, '3 3') + holes(190, C.body, C.edge, '') + rect(280, 17, 72, 90) + holes(316, '#f8fafc', C.edge, '');
      g += axis(26, y, 366, y) + say(131, y - 6, '−', C.ink, 'middle', 24) + say(253, y - 6, '=', C.ink, 'middle', 24);
      g += say(16, 142, 'I', C.sig, 'middle', 18) + [big, hi, I].map((q, i) => say(col[i], 142, nf(q) + (i === 2 ? ' ✓' : ''), C.sig, 'middle', 17)).join('') + line(8, 156, 372, 156, C.line, 1.2);
      const bad = 400 / 3 - v.k * v.k, good = I / 5;
      return g + say(16, 182, 'W', C.neg, 'middle', 18) + say(72, 182, nf(400 / 3), C.neg, 'middle', 17) + say(190, 182, nf(v.k * v.k), C.neg, 'middle', 17) + say(316, 182, nf(bad) + (v.k ? ' ✗' : ' ✓'), v.k ? C.plas : C.tau, 'middle', 17) + (v.k ? say(316, 208, `${nf(good)} ✓`, C.tau, 'middle', 18) + say(190, 208, t('true W = I / 5 cm →', 'W corect = I / 5 cm →'), C.tau, 'middle', 14) : '');
    },
    out: v => `I: ${nf(8000 / 12)} − ${nf(v.k ** 3 / 2)} = <b>${nf(8000 / 12 - v.k ** 3 / 2)}</b> cm⁴ · W = I / ${sub('z', 'max')} = <b>${nf((8000 / 12 - v.k ** 3 / 2) / 5)}</b> cm³`,
  };
});
VIZ.add((V, { C, r, t, nf, sub, rad, mix, line, path, poly, rect, circle, dot, head, arrow, arc, couple, say, wall, ceil, floor, pin, roller, dim, dimV, mesh, beam, curve, diagram, stress, sec, turn, axes, range, pick }) => {
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  // segment bent to an arc: u along the axis from its middle, z down from the axis; k = curvature, k > 0 bottom stretched
  const bent = (cx, cy, k) => (u, z) => { const a = k * u, s = Math.abs(k) < 1e-6; return [cx + (s ? u : Math.sin(a) / k) + z * Math.sin(a), cy - (s ? 0 : (1 - Math.cos(a)) / k) + z * Math.cos(a)]; };
  const band = (f, L, th, fill = C.body) => mesh((s, q) => f((s - .5) * L, (q - .5) * th), 1, 1, fill);
  V['6.1'] = { // piece 100 mm long drawn 150 px; grains of steel about 0.05 mm
    h: 205, c: [range('z', ['Zoom', 'Mărire'], 0, 2.7, .1, 0, v => { const W = 50 / 10 ** v.z; return nf(W, W < 1 ? 2 : W < 10 ? 1 : 0) + ' mm'; })], play: [{ z: 0 }, { z: 2.7 }, { z: 0 }],
    draw(v) {
      const W = 50 / 10 ** v.z, S = 156, x = 212, y = 16, cell = .05 * S / W, m = Math.max(3, W * 1.5), bx = 14 + 75;
      let g = rect(14, 40, 150, 46) + rect(bx - m / 2, 63 - Math.min(46, m) / 2, m, Math.min(46, m), 'none', C.ink, 1.6) + line(bx + m / 2, 63 - Math.min(46, m) / 2, x, y, C.soft, 1, '4 3') + line(bx + m / 2, 63 + Math.min(46, m) / 2, x, y + S, C.soft, 1, '4 3');
      if (cell < 6) g += rect(x, y, S, S, C.body, C.ink, 1.6);
      else {
        g += rect(x, y, S, S, '#6b5a35', C.ink, 1.6); const n = Math.ceil(S / cell) + 1, h = (i, j) => { const a = Math.sin(i * 127.1 + j * 311.7) * 43758.5; return a - Math.floor(a) - .5; };
        const P = (i, j) => [x + clamp((i - .5 + h(i, j) * .6) * cell, 0, S), y + clamp((j - .5 + h(j + 5, i) * .6) * cell, 0, S)];
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], cx = (q[0][0] + q[2][0]) / 2, cy = (q[0][1] + q[2][1]) / 2; g += poly(q.map(p => [mix(cx, p[0], .94), mix(cy, p[1], .94)]), ['#f6e7c8', '#ecd8ab', '#f2dfb9'][Math.abs(i * 7 + j * 3) % 3], 'none', 0); }
      }
      g += axes(20, 180, 168, 108, 'x', 'u') + curve(p => 180 - 56 * Math.pow((p - 20) / 140, 1.3), 20, 160, C.mov, 2.6);
      return g + say(89, 30, t('a steel bar', 'o bară de oțel'), C.soft, 'middle', 13) + say(290, 192, t('seen in the lens', 'văzut prin lupă'), C.soft, 'middle', 13);
    },
    out: v => 50 / 10 ** v.z > .8 ? t('Looks full everywhere: the graph of u has <b>no jumps</b>.', 'Pare plin peste tot: graficul lui u <b>nu are salturi</b>.') : t('Grains and gaps. We never calculate on pieces this small.', 'Grăunți și goluri. Nu calculăm niciodată pe bucăți atât de mici.'),
  };
  V['6.2'] = {
    h: 205, c: [pick('k', '', [['a', 'Plain cake', 'Chec simplu'], ['b', 'Plum cake', 'Chec cu prune']]), range('x', ['Probe', 'Sonda'], 40, 340, 5, 80, v => '')], play: [{ k: 'a', x: 40 }, { x: 340 }, { k: 'b', x: 40 }, { x: 340 }, { x: 215 }],
    plums: [[90, 17], [158, 13], [215, 20], [296, 15]],
    draw(v) {
      const hit = v.k === 'b' && this.plums.some(([x, R]) => Math.abs(v.x - x) < R);
      let g = poly([[24, 118], [24, 40], [44, 22], [336, 22], [356, 40], [356, 118]]);
      if (v.k === 'b') { for (const [x, R] of this.plums) g += circle(x, 70, R, '#7d4b83', '#4e2b54'); for (const [x, y, R] of [[55, 98, 9], [125, 42, 10], [187, 101, 9], [258, 44, 11], [330, 96, 10]]) g += circle(x, y, R, '#7d4b83', '#4e2b54'); }
      g += line(36, 70, 344, 70, C.soft, 1.2, '5 4') + circle(v.x, 70, 8, 'none', C.ink, 3) + line(v.x, 78, v.x, 185, C.soft, 1, '3 3');
      const pts = []; for (let x = 40; x <= 340; x += 2) pts.push([x, v.k === 'b' && this.plums.some(([c, R]) => Math.abs(x - c) < R) ? 144 : 168]);
      g += axes(30, 186, 366, 132, 'x', '') + path(pts, C.sig, 2.6) + dot(v.x, hit ? 144 : 168, 5, C.sig);
      return g + say(366, 134, t('what the probe finds', 'ce găsește sonda'), C.soft, 'end', 13);
    },
    out(v) { const hit = v.k === 'b' && this.plums.some(([x, R]) => Math.abs(v.x - x) < R); return v.k === 'a' ? t('The same everywhere: <b>homogeneous</b>.', 'La fel peste tot: <b>omogen</b>.') : (hit ? t('Here: plum.', 'Aici: prună.') : t('Here: dough.', 'Aici: aluat.')) + ' ' + t('It changes from point to point.', 'Diferă de la un punct la altul.'); },
  };
  V['6.3'] = { // wood: how much it stretches rises from the grain direction to across it (picture only)
    h: 196, c: [pick('m', '', [['s', 'Steel', 'Oțel'], ['w', 'Wood', 'Lemn']]), range('a', ['Direction', 'Direcția'], 0, 90, 5, 0, v => nf(v.a) + '°')], play: [{ m: 's', a: 0 }, { a: 90 }, { m: 'w', a: 0 }, { a: 90 }, { a: 45 }],
    draw(v) {
      const x = 92, y = 92, wood = v.m === 'w', k = wood ? 1 + 8 * Math.sin(rad(v.a)) ** 2 : 1, D = 6 * k, L = 90;
      let g = rect(16, 16, 152, 152, wood ? '#e9cc92' : '#cdd5df', wood ? C.edge : C.soft);
      if (wood) for (let i = 0; i < 13; i++) g += curve(p => 24 + i * 11.3 + 2.5 * Math.sin(p / 23 + i), 17, 167, '#a9803f', 1.4);
      g += turn(v.a, x, y, rect(x - 38, y - 13, 76, 26, '#fff', C.ink, 2) + arrow(x + 38, y, x + 66, y, C.ink, 3) + arrow(x - 38, y, x - 66, y, C.ink, 3));
      g += rect(212, 76, L + D, 32, wood ? '#e9cc92' : '#cdd5df', wood ? C.edge : C.soft) + rect(212, 76, L, 32, 'none', C.soft, 1.3, '5 4') + rect(212 + L, 76, D, 32, C.sig, 'none', 0, '', .45) + arrow(212 + L + D, 92, 212 + L + D + 24, 92, C.ink, 3) + arrow(212, 92, 188, 92, C.ink, 3);
      return g + say(92, 188, t('the sample cut out', 'proba decupată'), C.soft, 'middle', 13) + say(272, 60, t('same pull', 'aceeași forță'), C.soft, 'middle', 13) + say(Math.min(356, 212 + L + D / 2), 128, t('stretch', 'alungire'), C.sig, 'middle', 13);
    },
    out: v => v.m === 's' ? t('Steel: same stretch in every direction: <b>isotropic</b>.', 'Oțel: aceeași alungire pe orice direcție: <b>izotrop</b>.') : v.a < 20 ? t('Along the grain: wood stretches little.', 'În lungul fibrelor: lemnul se întinde puțin.') : v.a > 70 ? t('Across the grain: it stretches much more. <b>Not isotropic</b>.', 'Perpendicular pe fibre: se întinde mult mai mult. <b>Neizotrop</b>.') : t('At an angle to the grain: in between.', 'Înclinat față de fibre: între cele două.'),
  };
  V['6.4'] = {
    h: 172, c: [range('P', ['Load', 'Încărcarea'], 0, 100, 5, 70, v => nf(v.P) + ' %')], play: [{ P: 0 }, { P: 100 }, { P: 0 }],
    draw(v) {
      const k = v.P / 100, x0 = 40, L = 300, y0 = 80, f = s => { const a = Math.min(s, 1 - s); return k * 22 * (3 * a - 4 * a ** 3); }, p = (s, q) => [x0 + s * L, y0 + f(s) + (q - .5) * 50]; let g = '';
      for (let i = 0; i < 20; i++) for (let j = 0; j < 6; j++) { const s = (i + .5) / 20, z = (j + .5) / 6 - .5, m = 2 * Math.min(s, 1 - s) * z * 2, q = [p(i / 20, j / 6), p((i + 1) / 20, j / 6), p((i + 1) / 20, (j + 1) / 6), p(i / 20, (j + 1) / 6)]; g += poly(q, C.body, 'none', 0) + poly(q, z > 0 ? C.sig : C.neg, 'none', 0, '', Math.abs(m) * k); }
      g += path(Array.from({ length: 41 }, (_, i) => p(i / 40, 0)), C.edge, 1.8) + path(Array.from({ length: 41 }, (_, i) => p(i / 40, 1)), C.edge, 1.8) + line(...p(0, 0), ...p(0, 1), C.edge, 1.8) + line(...p(1, 0), ...p(1, 1), C.edge, 1.8);
      g += pin(x0 + 6, y0 + 25 + f(0)) + roller(x0 + L - 6, y0 + 25) + arrow(190, y0 + f(.5) - 26 - k * 40, 190, y0 + f(.5) - 25, C.ink, 3);
      return g + (v.P ? say(204, y0 + f(.5) - 36, 'P', C.ink, 'start') : '') + say(300, 156, t('pressed', 'comprimat'), C.neg, 'middle', 13) + say(92, 156, t('pulled', 'întins'), C.sig, 'middle', 13) + rect(48, 146, 12, 12, C.sig, 'none', 0, '', .7) + rect(248, 146, 12, 12, C.neg, 'none', 0, '', .7);
    },
    out: v => v.P === 0 ? t('No load → σ = <b>0</b> at every point: the natural state.', 'Fără încărcare → σ = <b>0</b> în orice punct: starea naturală.') : `${t('load', 'încărcarea')} ${nf(v.P)} % → ${t('every stress is at', 'fiecare tensiune e la')} <b>${nf(v.P)} %</b>`,
  };
  V['6.5'] = {
    h: 178, c: [pick('w', '', [['F', 'Push: ΣF', 'Împinge: ΣF'], ['M', 'Turn: ΣM', 'Rotește: ΣM']]), range('F', ['Right force', 'Forța dreaptă'], 0, 100, 5, 50, v => nf(v.F) + ' N')],
    play: [{ w: 'F', F: 50 }, { F: 100 }, { F: 0 }, { F: 50 }, { w: 'M', F: 50 }, { F: 90 }, { F: 10 }, { F: 50 }],
    draw(v) {
      const ok = v.F === 50;
      if (v.w === 'F') { const d = (50 - v.F) * 1.1, x = 150 + d; return floor(20, 360, 130) + rect(150, 70, 80, 60, 'none', C.soft, 1.3, '5 4') + rect(x, 70, 80, 60, ok ? C.body : '#f3d3a0') + arrow(x - 50, 100, x, 100, C.ink, 3.5) + arrow(x + 80 + v.F, 100, x + 80, 100, C.ink, 3.5) + say(x - 30, 90, '50 N') + (v.F > 0 ? say(x + 80 + Math.max(30, v.F / 2), 90, nf(v.F) + ' N') : '') + (ok ? say(190, 40, t('stays still', 'stă pe loc'), C.tau) : arrow(190 - Math.sign(d) * 20, 40, 190 + Math.sign(d) * 30, 40, C.mov, 3.5)); }
      const a = clamp((50 - v.F) * .35, -15, 15), q = rad(a), end = s => [190 + s * 100 * Math.cos(q), 104 - s * 100 * Math.sin(q)];
      let g = poly([[190, 108], [172, 140], [208, 140]], '#fff', C.ink, 2) + floor(150, 230, 140) + turn(a, 190, 104, rect(70, 100, 240, 8));
      for (const [s, F] of [[-1, 50], [1, v.F]]) { const [x, y] = end(s), L = F * .6; g += arrow(x, y - 4 - L, x, y - 4, C.ink, 3.5) + say(x, y - 10 - L, nf(F) + ' N'); }
      return g + dim(90, 190, 154, '2 m') + dim(190, 290, 154, '2 m') + (ok ? say(190, 40, t('stays level', 'stă orizontal'), C.tau) : '');
    },
    out: v => v.w === 'F' ? `ΣF = 50 − ${nf(v.F)} = <b>${nf(50 - v.F, 0, 1)} N</b> · ${v.F === 50 ? t('equilibrium', 'echilibru') : v.F < 50 ? t('moves right', 'se mută la dreapta') : t('moves left', 'se mută la stânga')}` : `ΣM = 50·2 − ${nf(v.F)}·2 = <b>${nf(100 - 2 * v.F, 0, 1)} N·m</b> · ${v.F === 50 ? t('equilibrium', 'echilibru') : v.F > 50 ? t('right end goes down', 'coboară capătul drept') : t('left end goes down', 'coboară capătul stâng')}`,
  };
  V['6.6'] = { // bag of 100 N on a spring; let go at the moment of touching, it reaches twice the static force
    h: 228, c: [pick('how', '', [['s', 'Put down slowly', 'Pus încet'], ['d', 'Let go suddenly', 'Lăsat brusc']]), range('t', ['Time', 'Timp'], 0, 100, 1, 100, v => '')],
    play: [{ how: 's', t: 0 }, { t: 100 }, { how: 'd', t: 0 }, { t: 20 }, { t: 100 }],
    F: (how, t) => how === 's' ? 100 * Math.min(1, t / 80) : 100 * (1 - Math.cos(Math.PI * t / 20) * Math.exp(-Math.max(0, t - 20) / 30)),
    draw(v) {
      const F = this.F(v.how, v.t), y = 108 + F * .3, X = a => 196 + a * 1.7, Y = f => 196 - f * .72;
      let g = floor(30, 150, 204) + path([[90, y + 6], ...Array.from({ length: 9 }, (_, i) => [90 + (i % 2 ? 22 : -22), y + 6 + (198 - y - 6) * (i + .5) / 9]), [90, 204]], C.ink, 2.2) + rect(46, y, 88, 6, '#cdd5df', C.ink) + line(28, 108, 152, 108, C.soft, 1.2, '4 3');
      g += poly([[58, y], [66, y - 36], [80, y - 44], [74, y - 54], [106, y - 54], [100, y - 44], [114, y - 36], [122, y]]) + say(90, y - 16, '100 N', C.ink, 'middle', 14);
      if (v.how === 's' && F < 99) g += arrow(90, y - 54, 90, y - 56 - (100 - F) * .4, C.mov, 3) + say(98, y - 66, t('hand', 'mâna'), C.mov, 'start', 13);
      g += axes(196, 196, 372, 30, t('time', 'timp'), '') + line(196, Y(100), 370, Y(100), C.soft, 1.2, '5 4') + say(191, Y(100) + 5, '100 N', C.soft, 'end', 13) + line(196, Y(200), 370, Y(200), C.line, 1, '3 3') + say(191, Y(200) + 5, '200 N', C.soft, 'end', 13);
      return g + path(Array.from({ length: Math.round(v.t) + 1 }, (_, i) => [X(i), Y(this.F(v.how, i))]), C.sig, 2.6) + dot(X(v.t), Y(F), 5, C.sig) + say(204, 28, t('force in the spring', 'forța în arc'), C.sig, 'start', 13);
    },
    out(v) { return v.how === 's' ? `${t('now', 'acum')}: <b>${nf(this.F('s', v.t))} N</b> · ${t('never more than the weight', 'niciodată peste greutate')}` : `${t('now', 'acum')}: <b>${nf(this.F('d', v.t))} N</b> · ${t('up to 200 N: the moving bag adds inertia forces', 'până la 200 N: mișcarea adaugă forțe de inerție')}`; },
  };
  V['6.7'] = { // steel, E = 210 000 MPa; ε in ‰
    h: 222, c: [range('e', 'ε', -1, 1, .1, .6, v => nf(v.e, 1, 1) + ' ‰')], play: [{ e: 0 }, { e: 1 }, { e: -1 }, { e: 0 }, { e: .6 }],
    draw(v) {
      const e = v.e, c = e >= 0 ? C.sig : C.neg, L = 80 + e * 20, H = 44 - e * 5, o = 8 + Math.abs(e) * 30, X = a => 265 + a * 85, Y = a => 111 - a * 90;
      let g = wall(26, 74, 148) + rect(26, 111 - H / 2, L, H) + line(106, 62, 106, 162, C.soft, 1.3, '5 4') + (e ? (e > 0 ? arrow(26 + L, 111, 26 + L + o, 111, C.ink, 3) : arrow(26 + L + o, 111, 26 + L, 111, C.ink, 3)) : '');
      g += arrow(170, 111, 368, 111, C.ink, 1.4) + arrow(265, 214, 265, 10, C.ink, 1.4) + say(368, 128, 'ε', C.ink, 'end') + say(275, 18, 'σ', C.ink, 'start') + line(X(-1), Y(-1), X(1), Y(1), C.line, 3);
      if (e) g += line(X(0), Y(0), X(e), Y(e), c, 3.4) + line(X(e), 111, X(e), Y(e), C.soft, 1.2, '4 3') + line(265, Y(e), X(e), Y(e), C.soft, 1.2, '4 3');
      return g + dot(X(e), Y(e), 5.5, c) + say(82, 190, e > 0 ? t('pulled', 'întinsă') : e < 0 ? t('pressed', 'comprimată') : t('free', 'liberă'), e ? c : C.soft);
    },
    out: v => `σ = E · ε = 210000 · ${v.e < 0 ? `(${nf(v.e / 1000, 4)})` : nf(v.e / 1000, 4)} = <b>${nf(210 * v.e, 0, 1)} MPa</b>`,
  };
  V['6.8'] = { // drawn to scale: l = 2000 mm; the axis keeps its length, so l' = l − 0.6 w² / l
    h: 228, c: [range('w', ['Tip goes down', 'Capătul coboară'], 0, 600, 10, 100, v => nf(v.w) + ' mm')], play: [{ w: 0 }, { w: 600 }, { w: 20 }, { w: 100 }],
    draw(v) {
      const k = .14, x0 = 34, L = 2000 * k, w = v.w * k, y = 56, x = s => x0 + s * L - w * w / (8 * L) * (12 * s ** 3 - 9 * s ** 4 + 1.8 * s ** 5), W = s => y + w * (3 * s * s - s ** 3) / 2;
      const p = (s, q) => { const a = Math.atan(w * (6 * s - 3 * s * s) / 2 / L), z = (q - .5) * 16; return [x(s) - z * Math.sin(a), W(s) + z * Math.cos(a)]; };
      let g = wall(x0, 28, 96) + rect(x0, y - 8, L, 16, 'none', C.soft, 1.2, '5 4') + mesh(p, 10, 1) + arrow(x(1), W(1) - 42, x(1), W(1) - 9, C.ink, 3) + say(x(1) - 12, W(1) - 30, 'P', C.ink, 'end');
      g += line(x(1), W(1) + 8, x(1), 170, C.soft, 1, '3 3') + line(x0 + L, y + 8, x0 + L, 206, C.soft, 1, '3 3') + (w > 6 ? dimV(y, W(1), 340, 'w', C.mov) : '');
      return g + dim(x0, x(1), 166, `l′ = ${nf(2000 - .0003 * v.w * v.w)} mm`, C.sig) + dim(x0, x0 + L, 202, 'l = 2000 mm');
    },
    out: v => { const l = 2000 - .0003 * v.w * v.w, d = (2000 - l) / 20; return `l′ / l = ${nf(l / 2000, 3)} · ${t('difference', 'diferență')} <b>${nf(d, d < 1 ? 2 : 1)} %</b>${d < .5 ? t(': use l', ': folosim l') : ''}`; },
  };
  V['6.9'] = { // simply supported, loads at l/3 and 2l/3; each gives 0.4 mm per kN at mid-span
    h: 222, c: [range('a', 'P₁', 0, 20, 2, 10, v => nf(v.a) + ' kN'), range('b', 'P₂', 0, 20, 2, 16, v => nf(v.b) + ' kN')], play: [{ a: 0, b: 0 }, { a: 20 }, { b: 20 }, { a: 10, b: 16 }],
    draw(v) {
      const x0 = 70, x1 = 270, f = (s, a) => (s <= a ? (1 - a) * s * (1 - (1 - a) ** 2 - s * s) : a * (1 - s) * (1 - a * a - (1 - s) ** 2)) / 6, one = (s, a, P) => .4 * P * f(s, a) / (23 / 1296); let g = '';
      [[v.a, 0, 'w_1'], [0, v.b, 'w_2'], [v.a, v.b, 'w']].forEach(([a, b, name], i) => {
        const y = [44, 112, 184][i], w = s => 1.5 * (one(s, 1 / 3, a) + one(s, 2 / 3, b));
        g += line(x0, y, x1, y, C.soft, 1.1, '5 4') + beam(w, x0, x1, y, 8, 1, 1) + pin(x0, y + 4) + roller(x1, y + 4);
        for (const [s, P] of [[1 / 3, a], [2 / 3, b]]) if (P) g += arrow(x0 + s * 200, y + w(s) - 6 - P * 1.5, x0 + s * 200, y + w(s) - 4, C.ink, 2.6);
        const m = .4 * (a + b); g += arrow(170, y, 170, y + w(.5), C.mov, 2.4) + say(292, y + 6, `${name} = ${nf(m, 1)}`, i === 2 ? C.mov : C.ink, 'start', 14);
      });
      return g + say(30, 49, 'P_1') + say(30, 117, 'P_2') + say(30, 189, 'P_1+P_2', C.ink, 'middle', 14) + say(30, 83, '+', C.soft, 'middle', 22) + say(30, 154, '=', C.soft, 'middle', 22);
    },
    out: v => `${t('at the middle', 'la mijloc')}: w = ${nf(.4 * v.a, 1)} + ${nf(.4 * v.b, 1)} = <b>${nf(.4 * (v.a + v.b), 1)} mm</b>`,
  };
  V['6.10'] = {
    h: 196, c: [range('b', ['Bend', 'Îndoaie'], -10, 10, 1, 7, v => nf(v.b * 10, 0, 1) + ' %')], play: [{ b: 0 }, { b: 10 }, { b: -10 }, { b: 7 }],
    draw(v) {
      const L = 270, k = v.b * .1 / L, f = bent(190, 100, k); let g = rect(55, 70, L, 60, 'none', C.soft, 1.2, '5 4') + mesh((s, q) => f((s - .5) * L, (q - .5) * 60), 1, 1);
      g += path(Array.from({ length: 41 }, (_, i) => f((i / 40 - .5) * L, 0)), C.ink, 1.4, '10 4 2 4');
      for (let i = 0; i < 7; i++) { const u = (i - 3) * 40; g += line(...f(u, -44), ...f(u, 44), C.tau, 2.8) + path([f(u + 8, 0), f(u + 8, -8), f(u, -8)], C.ink, 1.2); }
      if (v.b) { const [ax, ay] = f(-L / 2 - 18, 0), [bx, by] = f(L / 2 + 18, 0); g += couple(ax, ay, 19, -v.b, C.sig) + couple(bx, by, 19, v.b, C.sig); }
      return g + say(190, 184, v.b > 0 ? t('bottom longer, top shorter', 'jos mai lungă, sus mai scurtă') : v.b < 0 ? t('top longer, bottom shorter', 'sus mai lungă, jos mai scurtă') : t('before bending', 'înainte de îndoire'), C.soft, 'middle', 14);
    },
    out: v => v.b ? t('Each card stays <b>flat</b> and at <b>90°</b> to the bent axis.', 'Fiecare secțiune rămâne <b>plană</b> și la <b>90°</b> față de axa curbată.') : t('The green lines are sections of the bar, like stiff cards.', 'Liniile verzi sunt secțiuni ale barei, ca niște cartonașe.'),
  };
  V['6.11'] = { // point force on a strip of width b: stress peaks from the wedge solution (2.57, 1.39, 1.03 × average)
    h: 182, c: [range('x', ['Cut at', 'Tăietura la'], .25, 1.5, .05, .25, v => nf(v.x, 2) + ' b')], play: [{ x: .25 }, { x: 1.5 }, { x: .25 }, { x: 1 }],
    peak(x) { const T = [[.25, 2.575], [.5, 1.387], [.75, 1.11], [1, 1.027], [1.5, 1.003]]; let i = 0; while (i < 3 && x > T[i + 1][0]) i++; return mix(T[i][1], T[i + 1][1], (x - T[i][0]) / (T[i + 1][0] - T[i][0])); },
    draw(v) {
      const x0 = 52, b = 100, y0 = 34, X = x0 + v.x * b, w = v.x < .5 ? mix(.19, .27, (v.x - .25) * 4) : v.x < .75 ? mix(.27, .31, (v.x - .5) * 4) : .31, h = q => Math.exp(-(((q - .5) / w) ** 2)), H = Array.from({ length: 100 }, (_, i) => h((i + .5) / 100)).reduce((a, c) => a + c) / 100, P = this.peak(v.x);
      let g = rect(X, y0, 262 - X, b, C.body, C.edge, 1.2, '', .35) + rect(x0, y0, X - x0, b) + wall(262, 26, 142, 1) + line(X, 24, X, 144, C.ink, 2.4, '6 3');
      g += arrow(4, 84, x0, 84, C.ink, 4) + say(20, 72, 'F') + stress(366, y0, y0 + b, q => -(1 + (P - 1) * (h(q) - H) / (1 - H)), 27, { n: 9 }) + line(339, 24, 339, 144, C.ink, 1.2, '4 3');
      return g + dim(x0, X, 147, 'x') + dimV(y0, y0 + b, 274, 'b') + say(332, 16, t('σ on the cut', 'σ pe tăietură'), C.soft, 'middle', 13) + say(337, 162, t('average', 'media'), C.soft, 'middle', 13);
    },
    out(v) { const p = this.peak(v.x); return `x = ${nf(v.x, 2)} b: ${sub('σ', 'max')} = <b>${nf(p, 2)}</b> × ${t('average', 'media')} · ${p > 1.1 ? t('uneven', 'neuniformă') : t('practically even', 'practic uniformă')}`; },
  };
  V['6.12'] = { // section 10 × 10 cm: σ from N = N/100 cm², from M = ±M/W, W = 166.7 cm³
    h: 212, c: [range('N', 'N', -200, 200, 10, 100, v => nf(v.N, 0, 1) + ' kN'), range('M', 'M', -5, 5, .5, 3, v => nf(v.M, 1, 1) + ' kN·m')], play: [{ N: 0, M: 0 }, { N: 200 }, { M: 3 }, { N: -200 }, { N: 100 }],
    draw(v) {
      const a = v.N / 10, b = 6 * v.M, k = 1.05, y0 = 40, y1 = 160;
      let g = stress(62, y0, y1, () => a, k) + stress(186, y0, y1, q => b * (2 * q - 1), k) + stress(314, y0, y1, q => a + b * (2 * q - 1), k);
      g += say(124, 106, '+', C.ink, 'middle', 26) + say(248, 106, '=', C.ink, 'middle', 26);
      return g + say(62, 22, t('from N', 'din N')) + say(186, 22, t('from M', 'din M')) + say(314, 22, 'N + M') + say(62, 182, 'N / A', C.soft, 'middle', 14) + say(186, 182, 'M / I · z', C.soft, 'middle', 14) + say(190, 206, t('one cut, section 10 × 10 cm', 'o tăietură, secțiune 10 × 10 cm'), C.soft, 'middle', 13);
    },
    out: v => `σ ${t('top', 'sus')} = <b>${nf(v.N / 10 - 6 * v.M, 0, 1)}</b> MPa · σ ${t('bottom', 'jos')} = <b>${nf(v.N / 10 + 6 * v.M, 0, 1)}</b> MPa`,
  };
  V['6.13'] = {
    h: 180, c: [range('N', 'N', -100, 100, 5, 60, v => nf(v.N, 0, 1) + ' kN'), range('A', ['Area A', 'Aria A'], 5, 30, 1, 10, v => nf(v.A) + ' cm²')], play: [{ N: 0, A: 10 }, { N: 100 }, { N: -100 }, { N: 60 }, { A: 30 }, { A: 5 }, { A: 10 }],
    draw(v) {
      const s = 10 * v.N / v.A, H = v.A * 3.6, y = 84, o = Math.abs(v.N) * .6;
      let g = rect(78, y - H / 2, 106, H) + (v.N > 0 ? arrow(78, y, 78 - o, y, C.ink, 3.5) : v.N < 0 ? arrow(78 - o, y, 78, y, C.ink, 3.5) : '') + stress(184, y - H / 2, y + H / 2, () => s, .45, { n: Math.max(3, Math.round(H / 14)) });
      const a = Math.sqrt(v.A) * 13; g += rect(330 - a / 2, y - a / 2, a, a) + say(330, y + 5, 'A') + say(330, 168, t('the section', 'secțiunea'), C.soft, 'middle', 13);
      return g + say(46, y - 12, v.N ? 'N' : '') + say(166, 168, t('the cut: all arrows equal', 'tăietura: săgeți egale'), C.soft, 'middle', 13);
    },
    out: v => `σ = N / A = ${nf(v.N)} kN / ${nf(v.A)} cm² = <b>${nf(10 * v.N / v.A, 0, 1)} MPa</b>`,
  };
  V['6.14'] = { // R = 220 MPa, R_s = 0.6 R = 132 MPa
    h: 222, c: [range('T', 'T', 0, 100, 5, 40, v => nf(v.T) + ' kN'), range('A', ['Area A', 'Aria A'], 4, 12, 1, 6, v => nf(v.A) + ' cm²')], play: [{ T: 0, A: 6 }, { T: 75 }, { T: 100 }, { A: 12 }, { T: 40, A: 6 }],
    draw(v) {
      const s = 10 * v.T / v.A, cut = s > 132, H = v.A * 6, y = 92 - H / 2, d = cut ? 26 : s * .03, o = v.T * .25;
      let g = rect(30, y, 120, H) + rect(150, y + d, 112, H) + (cut ? line(150, y, 150, y + H, C.plas, 3) + line(150, y + d, 150, y + d + H, C.plas, 3) : line(150, y - 6, 150, y + H + 6, C.tau, 1.4, '4 3'));
      g += poly([[152, y + d], [206, y + d], [206, y + d - 20], [152, y + d - 20]], '#cdd5df', C.ink) + poly([[94, y + H], [148, y + H], [148, y + H + 20], [94, y + H + 20]], '#cdd5df', C.ink);
      if (v.T) g += arrow(180, y + d - 22 - o, 180, y + d - 20, C.ink, 3.5) + arrow(121, y + H + 22 + o, 121, y + H + 20, C.ink, 3.5) + say(195, y + d - 26, 'T', C.ink, 'start') + say(107, y + H + 40, 'T', C.ink, 'end');
      g += rect(292, 40, 72, 96, C.body, C.edge); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) if (v.T) g += arrow(304 + i * 24, 66 + j * 46 - s * .11, 304 + i * 24, 66 + j * 46 + s * .11, C.tau, 2.4);
      return g + say(328, 30, t('the cut face', 'fața tăiată'), C.soft, 'middle', 13) + say(328, 156, `τ = ${nf(s)}`, cut ? C.plas : C.tau) + (cut ? say(328, 176, t('cut through', 's-a forfecat'), C.plas, 'middle', 14) : '');
    },
    out: v => { const s = 10 * v.T / v.A; return `τ = T / A = <b>${nf(s)} MPa</b> ${s > 132 ? '&gt;' : '≤'} ${sub('R', t('s', 'f'))} = 0${t('.', ',')}6·220 = 132 · ${s > 132 ? t('it shears off', 'cedează') : t('it holds', 'rezistă')}`; },
  };
  V['6.15'] = { // section 10 × 20 cm, I = 6667 cm⁴: σ = 0.15 · M(kN·m) · z(cm) MPa
    h: 222, c: [range('M', 'M', -100, 100, 5, 60, v => nf(v.M, 0, 1) + ' kN·m'), range('z', ['Point z', 'Punctul z'], -10, 10, 1, 10, v => nf(v.z, 0, 1) + ' cm')], play: [{ M: 0, z: 10 }, { M: 100 }, { z: -10 }, { z: 0 }, { z: 10 }, { M: 60 }],
    draw(v) {
      const L = 110, k = v.M * .008 / L, f = bent(104, 110, k), c = v.M * v.z > 0 ? C.sig : v.M * v.z < 0 ? C.neg : C.ink, s = .15 * v.M * v.z;
      let g = band(f, L, 80) + path(Array.from({ length: 21 }, (_, i) => f((i / 20 - .5) * L, v.z * 4)), c, 3.4) + path([f(-L / 2, 0), f(-L / 4, 0), f(0, 0), f(L / 4, 0), f(L / 2, 0)], C.ink, 1.2, '8 4 2 4') + line(...f(0, -46), ...f(0, 46), C.soft, 1.4, '5 4');
      if (v.M) { const [ax, ay] = f(-L / 2 - 16, 0), [bx, by] = f(L / 2 + 16, 0); g += couple(ax, ay, 19, -v.M, C.sig) + couple(bx, by, 19, v.M, C.sig) + say(ax, ay + 40, 'M', C.sig) + say(bx, by + 40, 'M', C.sig); }
      g += stress(295, 30, 190, q => .15 * v.M * (20 * q - 10), .4, { n: 9 }) + line(225, 110, 370, 110, C.soft, 1, '8 4 2 4') + dot(295 + s * .4, 110 + v.z * 8, 5.5, c);
      return g + say(104, 210, t('the beam', 'grinda'), C.soft, 'middle', 13) + say(295, 214, t('σ on the cut', 'σ pe tăietură'), C.soft, 'middle', 13);
    },
    out: v => `σ = M / I · z = <b>${nf(.15 * v.M * v.z, 0, 1)} MPa</b> · ${v.z === 0 || !v.M ? t('zero', 'zero') : v.M * v.z > 0 ? t('pulled', 'întinsă') : t('pressed', 'comprimată')}${Math.abs(v.z) === 10 && v.M ? ' · ' + t('edge: M / W', 'marginea: M / W') : ''}`,
  };
  V['6.16'] = { // solid shaft D = 5 cm: I_p = 61.36 cm⁴
    h: 210, c: [range('M', 'M_t', 0, 3, .1, 2, v => nf(v.M, 1) + ' kN·m'), range('r', ['Point r', 'Punctul r'], 0, 2.5, .1, 2.5, v => nf(v.r, 1) + ' cm')], play: [{ M: 0, r: 2.5 }, { M: 3 }, { r: 0 }, { r: 2.5 }, { M: 2 }],
    tau: (M, r) => M * 1e6 * r * 10 / (Math.PI * 50 ** 4 / 32),
    draw(v) {
      const cy = 105, R = 36; let g = wall(32, 56, 154) + rect(32, cy - R, 128, 2 * R);
      for (let j = 0; j < 12; j++) { let pts = []; for (let i = 0; i <= 30; i++) { const s = i / 30, a = j * Math.PI / 6 + .12 + v.M * .45 * s; if (Math.cos(a) > 0) pts.push([32 + 128 * s, cy + R * Math.sin(a)]); else { if (pts.length > 1) g += path(pts, C.edge, 1.4); pts = []; } } if (pts.length > 1) g += path(pts, C.edge, 1.4); }
      if (v.M) g += path(Array.from({ length: 19 }, (_, i) => { const a = rad(100 - i * 10.5); return [164 + 15 * Math.cos(a), cy - 50 * Math.sin(a)]; }), C.tau, 3) + head(164, cy + 49, rad(170), C.tau, 11) + say(184, 62, 'M_t', C.tau);
      const x = 285, Rs = 68, at = q => this.tau(v.M, 2.5 * q) * .42;
      g += circle(x, cy, Rs) + line(x - Rs, cy, x + Rs, cy, C.soft, 1.2);
      for (let i = -5; i <= 5; i++) if (i) g += arrow(x + i / 5 * Rs, cy, x + i / 5 * Rs, cy - Math.sign(i) * at(Math.abs(i) / 5), C.tau, 2);
      g += line(x - Rs, cy + at(1), x + Rs, cy - at(1), C.tau, 2) + dot(x, cy, 3.5, C.ink) + dot(x + v.r / 2.5 * Rs, cy, 5.5, C.ink, '#fff') + (v.M ? arc(x, cy, 82, 55, 125, C.tau, 3, 1) : '');
      return g + say(96, 180, t('the bar, twisted', 'bara răsucită'), C.soft, 'middle', 13) + say(285, 200, t('the cut', 'tăietura'), C.soft, 'middle', 13);
    },
    out(v) { return `r = ${nf(v.r, 1)} cm: τ = ${sub('M', 't')} / ${sub('I', 'p')} · r = <b>${nf(this.tau(v.M, v.r), 1)} MPa</b>${v.r === 2.5 ? ` = ${sub('M', 't')} / ${sub('W', 'p')}` : ''}`; },
  };
  V['6.17'] = { // l = 4 m, P in the middle, section 10 × 20 cm
    h: 232, c: [range('x', ['Cut at x', 'Tăietura x'], .3, 3.7, .2, 1.1, v => nf(v.x, 1) + ' m'), range('P', 'P', 10, 80, 5, 40, v => nf(v.P) + ' kN')], play: [{ x: .3, P: 40 }, { x: 1.9 }, { x: 3.7 }, { x: 1.1 }, { P: 80 }, { P: 40 }],
    val: v => ({ M: v.P / 2 * Math.min(v.x, 4 - v.x), T: v.x < 2 ? v.P / 2 : -v.P / 2 }),
    draw(v) {
      const { M, T } = this.val(v), x = 60 + v.x * 65, f = s => v.P * .15 * (3 * Math.min(s, 1 - s) - 4 * Math.min(s, 1 - s) ** 3), w = f(v.x / 4);
      let g = beam(f, 60, 320, 46, 16, 1, 1) + pin(60, 54) + roller(320, 54) + arrow(190, f(.5) + 38 - 12 - v.P * .2, 190, f(.5) + 38, C.ink, 3) + say(204, 22, 'P', C.ink, 'start') + line(x, 46 + w - 18, x, 46 + w + 18, C.ink, 2.4, '5 3');
      g += stress(100, 118, 200, q => 1.5 * M * (2 * q - 1), .45) + stress(268, 118, 200, q => .075 * Math.abs(T) * 4 * q * (1 - q), 18, { tau: true });
      g += arrow(348, T > 0 ? 130 : 188, 348, T > 0 ? 188 : 130, C.tau, 4) + say(348, T > 0 ? 122 : 206, 'T', C.tau);
      return g + say(100, 100, t('σ from M', 'σ din M'), C.sig) + say(276, 100, t('τ from T', 'τ din T'), C.tau) + say(100, 222, 'σ_max = ' + nf(1.5 * M), C.sig, 'middle', 14) + say(276, 222, 'τ_max = ' + nf(.075 * Math.abs(T), 2), C.tau, 'middle', 14);
    },
    out(v) { const { M, T } = this.val(v); return `M = <b>${nf(M)}</b> kN·m ${t('gives', 'dă')} σ · T = <b>${nf(T, 0, 1)}</b> kN ${t('gives', 'dă')} τ (MPa)`; },
  };
  V['6.18'] = { // steel bar, R = 220 MPa; N in kN, A in cm²: σ = 10 N / A
    h: 222, c: [pick('k', '', [['v', 'Does it hold?', 'Rezistă?'], ['d', 'How thick?', 'Cât de gros?'], ['c', 'How much load?', 'Cât duce?']]), range('N', 'N', 30, 220, 5, 100, v => nf(v.N) + ' kN'), range('A', ['Area A', 'Aria A'], 1, 10, .1, 6, v => nf(v.A, 1) + ' cm²')],
    fix(v) { if (v.k === 'd') v.A = v.N / 22; if (v.k === 'c') v.N = 22 * v.A; },
    play: [{ k: 'v', N: 100, A: 6 }, { N: 200 }, { N: 100 }, { k: 'd' }, { N: 200 }, { k: 'c', A: 4 }, { A: 9 }],
    draw(v) {
      const s = 10 * v.N / v.A, bad = s > 220.01, w = Math.sqrt(v.A) * 14, box = 52 + v.N * .08, d = bad ? 10 : 0;
      let g = ceil(30, 150, 16) + (bad ? poly([[90 - w / 2, 16], [90 + w / 2, 16], [90 + w / 2, 66], [90, 74], [90 - w / 2, 68]]) + poly([[90 - w / 2, 68 + d], [90, 74 + d], [90 + w / 2, 66 + d], [90 + w / 2, 122 + d], [90 - w / 2, 122 + d]], C.body, C.plas, 2.4) : rect(90 - w / 2, 16, w, 106));
      g += rect(90 - box / 2, 122 + d, box, box, '#cdd5df', C.ink) + say(90, 127 + d + box / 2, nf(v.N) + ' kN', C.ink, 'middle', 13);
      const Y = a => 190 - Math.min(a, 320) * .5;
      g += rect(228, Y(s), 30, 190 - Y(s), bad ? C.plas : C.sig, 'none', 0, '', .55) + rect(228, 30, 30, 160, 'none', C.soft, 1.2) + line(214, Y(220), 272, Y(220), C.ink, 2.4) + say(278, Y(220) + 5, 'R = 220', C.ink, 'start', 14) + say(243, 210, `σ = ${nf(s)}`, bad ? C.plas : C.sig);
      return g + say(330, 130, v.k === 'v' ? (bad ? '✗' : '✓') : '', bad ? C.plas : C.tau, 'middle', 40) + say(326, 160, v.k === 'd' ? `A = ${nf(v.A, 2)}` : v.k === 'c' ? `N = ${nf(v.N)}` : '', C.mov, 'middle', 17) + say(326, 182, v.k === 'd' ? 'cm²' : v.k === 'c' ? 'kN' : '', C.mov, 'middle', 14);
    },
    out: v => v.k === 'd' ? `A ≥ N / R = ${nf(v.N)} kN / 220 MPa = <b>${nf(v.N / 22, 2)} cm²</b>` : v.k === 'c' ? `N ≤ A · R = ${nf(v.A, 1)} cm² · 220 MPa = <b>${nf(22 * v.A)} kN</b>` : `σ = N / A = <b>${nf(10 * v.N / v.A)} MPa</b> ${10 * v.N / v.A > 220.01 ? '&gt; 220 · ' + t('it does not hold', 'nu rezistă') : '≤ 220 · ' + t('it holds', 'rezistă')}`,
  };
  V['6.19'] = { // l = 4 m, P = 80 kN in the middle, section 10 × 20 cm: σ = 0.15 · M · z
    h: 205, c: [range('x', ['Section x', 'Secțiunea x'], 0, 4, .2, .8, v => nf(v.x, 1) + ' m'), range('z', ['Point z', 'Punctul z'], -10, 10, 1, 4, v => nf(v.z, 0, 1) + ' cm')], play: [{ x: 0, z: 4 }, { x: 2 }, { z: 10 }],
    draw(v) {
      const M = s => 160 * Math.min(s, 1 - s), m = M(v.x / 4), x = 24 + v.x * 52, s = .15 * m * v.z, top = v.x === 2 && Math.abs(v.z) === 10;
      let g = rect(24, 42, 208, 14) + pin(24, 56) + roller(232, 56) + arrow(128, 8, 128, 41, C.ink, 3) + say(140, 22, '80 kN', C.ink, 'start', 14);
      g += diagram(M, 24, 232, 108, .7, { down: true, signs: false }) + line(x, 34, x, 108 + m * .7, C.ink, 2, '5 3') + dot(x, 108 + m * .7, 4.5, C.sig) + say(30, 134, 'M', C.sig, 'start') + say(128, 188, 'M_max = 80 kN·m', C.sig, 'middle', 14);
      g += stress(318, 40, 168, q => .15 * m * (20 * q - 10), .38, { n: 9 }) + dot(318 + s * .38, 104 + v.z * 6.4, top ? 8 : 5.5, C.ink, top ? C.mov : '#fff');
      return g + say(318, 24, t('σ in that section', 'σ în secțiune'), C.soft, 'middle', 13) + say(318, 195, nf(s, 0, 1) + ' MPa', s > 0 ? C.sig : s < 0 ? C.neg : C.soft, 'middle', 17);
    },
    out: v => { const s = .15 * 160 * Math.min(v.x / 4, 1 - v.x / 4) * v.z; return `σ = <b>${nf(s, 0, 1)} MPa</b> · ${Math.abs(s) > 119.9 ? t('the worst section and point', 'secțiunea și punctul cele mai solicitate') : v.x !== 2 ? t('a section nearer the middle is worse', 'o secțiune mai spre mijloc e mai rea') : t('worst section; now go to the edge', 'secțiunea cea mai rea; acum mergi la margine')}`; },
  };
});
VIZ.add((V, { C, r, t, nf, sub, rad, tan, mix, line, path, poly, rect, dot, arrow, arc, say, wall, ceil, dim, mesh, beam, curve, sec, fade, axes, range, pick }) => {
  V['7.1'] = {
    h: 140, c: [range('N', 'N', -100, 100, 5, 60, v => nf(v.N, 0, 1) + ' kN'), pick('b', ['Bar', 'Bara'], [['thin', 'Thin', 'Subțire'], ['thick', 'Thick', 'Groasă']])],
    play: [{ b: 'thin', N: 0 }, { N: 100 }, { N: -40 }, { N: -100 }],
    bow: v => v.b === 'thin' ? Math.max(0, -v.N - 50) * .8 : 0,
    draw(v) {
      const e = v.N * .2, w = this.bow(v), H0 = v.b === 'thin' ? 14 : 46, H = H0 * (1 - v.N * .001), a = 70 - e / 2, b = 310 + e / 2, y = 56, c = v.N > 0 ? C.sig : C.neg, L = 8 + Math.abs(v.N) * .4;
      let g = rect(70, y - H0 / 2, 240, H0, 'none', C.soft, 1.2, '5 4') + beam(s => w * Math.sin(Math.PI * s), a, b, y, H, 1, 1, v.N > 0 ? '#f3d2c9' : v.N < 0 ? '#d2e0f1' : C.body);
      if (v.N) g += (v.N > 0 ? arrow(a, y, a - L, y, C.ink, 3) + arrow(b, y, b + L, y, C.ink, 3) : arrow(a - L, y, a, y, C.ink, 3) + arrow(b + L, y, b, y, C.ink, 3)) + say(a - L / 2, y - 12, 'N') + say(b + L / 2, y - 12, 'N');
      return g + say(190, 132, w > 2 ? t('buckling', 'flambaj') : !v.N ? 'N = 0' : v.N > 0 ? t('N > 0: tension', 'N > 0: întindere') : t('N < 0: compression', 'N < 0: compresiune'), v.N ? c : C.soft);
    },
    out(v) { return `N = <b>${nf(v.N, 0, 1)} kN</b> · ${this.bow(v) > 2 ? t('the thin bar bends sideways', 'bara subțire se îndoaie lateral') : !v.N ? t('nothing happens', 'nu se întâmplă nimic') : v.N > 0 ? t('pulled, a little longer', 'trasă, puțin mai lungă') : t('pressed, a little shorter', 'apăsată, puțin mai scurtă')}`; },
  };
  V['7.2'] = {
    h: 150, c: [range('d', ['Stretch Δl', 'Alungirea Δl'], 0, 1, .05, .6, v => nf(v.d, 2) + ' mm')], play: [{ d: 0 }, { d: 1 }, { d: .6 }],
    draw(v) {
      const e = v.d * 60; let g = wall(40, 16, 112) + mesh((s, q) => [40 + s * (240 + e), 24 + q * 80], 8, 4) + line(280, 12, 280, 116, C.soft, 1.3, '5 4');
      for (const y of [34, 64, 94]) { g += line(40, y, 280, y, C.edge, 2.4); if (e > 1) g += line(280, y, 280 + e, y, C.sig, 4.5) + say(288 + e, y + 5, 'Δl', C.sig, 'start', 14); }
      return g + dim(40, 280, 124, 'l = 500 mm');
    },
    out: v => `${t('every fibre', 'fiecare fibră')}: ε = Δl / l = ${nf(v.d, 2)} / 500 = <b>${nf(v.d / 500, 4)}</b>`,
  };
  V['7.3'] = {
    h: 160, c: [range('e', 'ε', -1, 1, .1, .6, v => nf(v.e, 1, 1) + ' ‰')], play: [{ e: 0 }, { e: 1 }, { e: -1 }, { e: .6 }],
    draw(v) {
      const x = 240 + v.e * 40, c = v.e > .04 ? C.sig : v.e < -.04 ? C.neg : C.edge, k = v.e * 44; let g = wall(40, 10, 150) + line(240, 6, 240, 154, C.soft, 1.2, '4 3');
      for (let i = 0; i < 5; i++) { const y = 24 + i * 28, L = x - 40; g += path([[40, y], [52, y], ...Array.from({ length: 14 }, (_, j) => [52 + (L - 24) * (j + .5) / 14, y + (j % 2 ? 7 : -7)]), [x - 12, y], [x, y]], c, 1.8); if (Math.abs(v.e) > .04) g += (k > 0 ? arrow(x + 7, y, x + 7 + k, y, c, 2.4) : arrow(x + 7 - k, y, x + 7, y, c, 2.4)) + say(x + 16 + Math.abs(k), y + 5, 'σ', c, 'start', 14); }
      return g + rect(x, 12, 7, 136, '#cdd5df', C.ink);
    },
    out: v => { const s = 210 * v.e; return `σ = E ε = 210 000 · ${nf(v.e / 1000, 4)} = <b>${nf(s, 0, 1)} MPa</b>`; },
  };
  V['7.4'] = {
    h: 175, c: [range('m', ['Add up', 'Adună'], 0, 100, 1, 0, v => nf(v.m) + ' %'), range('N', 'N', 10, 100, 5, 60, v => nf(v.N) + ' kN'), range('A', ['Area A', 'Aria A'], 400, 1000, 50, 500, v => nf(v.A) + ' mm²')],
    play: [{ m: 0, N: 60, A: 500 }, { m: 100 }, { m: 0 }, { A: 1000 }, { A: 400 }, { A: 500 }, { m: 100 }],
    draw(v) {
      const s = v.N * 1000 / v.A, h = Math.sqrt(v.A) * 2.8, y = 76, k = v.m / 100, L = s * .3;
      let g = rect(62 - h / 2, y - h / 2, h, h) + say(62, 163, t('the cut, from front', 'secțiunea, din față'), C.soft, 'middle', 13) + rect(132, y - h / 2, 70, h) + line(202, y - h / 2 - 5, 202, y + h / 2 + 5, C.ink, 2.2);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) g += dot(62 + (i - 1.5) * h / 4, y + (j - 1.5) * h / 4, 1 + s / 60, C.sig);
      for (let i = 0; i < 7; i++) { const Y = mix(y - h / 2 + 4, y + h / 2 - 4, i / 6); g += fade(1 - k * .9, arrow(202, mix(Y, y, k), 202 + L, mix(Y, y, k), C.sig, 2)); }
      if (k > .15) g += fade(k, arrow(202, y, 202 + 20 + v.N * 1.1, y, C.sig, 5.5) + say(236 + v.N * 1.1, y + 6, 'N', C.sig, 'middle', 19));
      return g + say(262, 163, k < .5 ? t('σ on every mm²', 'σ pe fiecare mm²') : t('one force N', 'o singură forță N'), C.sig, 'middle', 14);
    },
    out: v => `σ = N / A = ${nf(v.N * 1000)} N / ${nf(v.A)} mm² = <b>${nf(v.N * 1000 / v.A, 1)} MPa</b>`,
  };
  V['7.5'] = {
    h: 190, c: [pick('w', '', [['ver', 'Verify', 'Verificare'], ['des', 'Design', 'Dimensionare'], ['cap', 'Capacity', 'Capabil']]), range('N', 'N', 10, 200, 5, 120, v => nf(v.N) + ' kN'), range('A', ['Area A', 'Aria A'], 200, 1200, 50, 600, v => nf(v.A) + ' mm²')],
    play: [{ w: 'ver', N: 60, A: 600 }, { N: 180 }, { w: 'des', A: 600 }, { A: 800 }, { w: 'cap', N: 100 }, { N: 180 }],
    draw(v) {
      const side = A => Math.sqrt(A) * 2.8, a = side(v.A);
      if (v.w === 'ver') {
        const s = v.N * 1000 / v.A, ok = s <= 235, c = ok ? C.tau : C.sig, H = Math.min(150, s * .4);
        return rect(75 - a / 2, 80 - a / 2, a, a) + say(75, 85, 'A') + arrow(146, 80, 158 + v.N * .35, 80, C.ink, 4) + say(150, 68, 'N', C.ink, 'start') + rect(266, 166 - H, 36, H, c, c, 1.4, '', .35) + line(256, 72, 312, 72, C.ink, 2, '6 4') + say(318, 77, 'R', C.ink, 'start') + line(250, 166, 318, 166, C.ink, 1.6) + say(284, 184, 'σ = N/A', c);
      }
      if (v.w === 'des') {
        const need = v.N * 1000 / 235, b = side(need), ok = v.A >= need, c = ok ? C.tau : C.sig;
        return rect(110 - a / 2, 154 - a, a, a, ok ? '#dcecc9' : '#f3d2c9', c, 2) + rect(270 - b / 2, 154 - b, b, b, 'none', C.ink, 2, '6 4') + rect(110 - b / 2, 154 - b, b, b, 'none', C.ink, 1.3, '5 4') + say(110, 176, t('chosen A', 'A ales'), c) + say(270, 176, sub('A', 'nec').replace(/<sub>|<\/sub>/g, m => m === '<sub>' ? '_{' : '}')) + say(190, 24, ok ? t('big enough', 'ajunge') : t('too small', 'prea mic'), c, 'middle', 17);
      }
      const cap = v.A * .235, ok = v.N <= cap, c = ok ? C.tau : C.sig;
      return rect(54 - a / 2, 92 - a / 2, a, a) + say(54, 97, 'A') + arrow(108, 62, 108 + cap * .95, 62, C.soft, 6) + say(110, 46, t('it can carry N_cap', 'poate duce N_cap'), C.soft, 'start') + arrow(108, 122, 108 + v.N * .95, 122, c, 6) + say(110, 148, t('the load N', 'forța N'), c, 'start') + line(108 + cap * .95, 70, 108 + cap * .95, 136, C.soft, 1.3, '4 3');
    },
    out(v) {
      const s = v.N * 1000 / v.A, need = v.N * 1000 / 235, cap = v.A * .235, ok = t('safe', 'sigur'), no = t('not safe', 'nu rezistă');
      return v.w === 'ver' ? `σ = ${nf(v.N * 1000)} / ${nf(v.A)} = <b>${nf(s)} MPa</b> ${s <= 235 ? '≤' : '>'} R = 235 · ${s <= 235 ? ok : no}` : v.w === 'des' ? `${sub('A', 'nec')} = ${nf(v.N * 1000)} / 235 = <b>${nf(need)} mm²</b> · A = ${nf(v.A)} ${v.A >= need ? '✓' : '✗'}` : `${sub('N', 'cap')} = ${nf(v.A)} · 235 = <b>${nf(cap)} kN</b> · N = ${nf(v.N)} ${v.N <= cap ? '✓ ' + ok : '✗ ' + no}`;
    },
  };
  V['7.6'] = {
    h: 140, c: [range('N', 'N', 0, 100, 5, 60, v => nf(v.N) + ' kN'), range('l', ['Length l', 'Lungimea l'], 500, 3000, 100, 1500, v => nf(v.l) + ' mm'), range('A', ['Area A', 'Aria A'], 200, 1000, 50, 400, v => nf(v.A) + ' mm²')],
    play: [{ N: 0, l: 1500, A: 400 }, { N: 60 }, { l: 3000 }, { l: 1500 }, { A: 800 }, { A: 400 }],
    d: v => v.N * 1000 * v.l / (210000 * v.A),
    draw(v) {
      const L = v.l * .06, d = this.d(v), e = d * 18, H = Math.sqrt(v.A) * 1.6, y = 64, x1 = 34 + L;
      return wall(34, 30, 98) + rect(34, y - H / 2, L + e, H) + (e > 1 ? rect(x1, y - H / 2, e, H, C.sig, 'none', 0, '', .4) : '') + line(x1, 26, x1, 104, C.soft, 1.3, '5 4') + (v.N ? arrow(x1 + e, y, x1 + e + 8 + v.N * .2, y, C.ink, 3) : '') + (e > 1 ? say(x1 + e / 2 + 4, 22, 'Δl', C.sig) : '') + dim(34, x1, 112, 'l');
    },
    out(v) { return `Δl = ${nf(v.N * 1000)} · ${nf(v.l)} / (210 000 · ${nf(v.A)}) = <b>${nf(this.d(v), 2)} mm</b>`; },
  };
  V['7.7'] = {
    h: 178, c: [range('N', 'N', 0, 20, 1, 14, v => nf(v.N) + ' kN'), range('A', ['Area 2', 'Aria 2'], 200, 800, 50, 400, v => nf(v.A) + ' mm²'), pick('m', ['Bar 2', 'Bara 2'], [['s', 'Steel', 'Oțel'], ['a', 'Aluminium', 'Aluminiu']])],
    play: [{ m: 's', N: 0, A: 200 }, { N: 20 }, { A: 800 }, { A: 200 }, { m: 'a' }, { A: 600 }],
    draw(v) {
      const E2 = v.m === 's' ? 210 : 70; let g = ceil(60, 320, 18);
      [[120, 200, 210, '#cbd3dc', -1, '1'], [260, v.A, E2, v.m === 's' ? '#cbd3dc' : '#eef1f4', 1, '2']].forEach(([x, A, E, fill, side, n]) => {
        const d = v.N * 1000 / (E * A), e = d * 34, w = Math.sqrt(A) * 1.4, y = 88 + e, a = side < 0 ? 'end' : 'start', X = x + side * 30;
        g += rect(x - w / 2, 18, w, 70 + e, fill, C.ink) + (e > 1 ? rect(x - w / 2, 88, w, e, C.sig, 'none', 0, '', .45) : '') + (v.N ? arrow(x, y, x, y + 10 + v.N, C.ink, 3.4) : '') + say(X, 44, t('bar ', 'bara ') + n, C.ink, a) + say(X, 64, `EA = ${nf(E * A / 1000)} MN`, C.soft, a, 14) + say(X, 112, `Δl = ${nf(d, 2)}`, C.sig, a, 14);
      });
      return g + line(70, 88, 310, 88, C.soft, 1.3, '5 4');
    },
    out: v => { const E2 = v.m === 's' ? 210 : 70, a = v.N * 1000 / (210 * 200), b = v.N * 1000 / (E2 * v.A); return `${t('same', 'același')} N · Δl₁ = ${nf(a, 2)} mm · Δl₂ = <b>${nf(b, 2)} mm</b>`; },
  };
  V['7.8'] = { // l = 1000 mm, ε = 0.001 (N = 84 kN, A = 400 mm², steel)
    h: 212, c: [range('x', ['Point x', 'Punctul x'], 0, 1000, 50, 600, v => nf(v.x) + ' mm'), pick('s', ['Support', 'Reazem'], [['l', 'Left', 'Stânga'], ['r', 'Right', 'Dreapta']])],
    play: [{ s: 'l', x: 0 }, { x: 1000 }, { x: 600 }, { s: 'r', x: 600 }, { x: 0 }, { x: 400 }],
    u: v => (v.x - (v.s === 'r' ? 1000 : 0)) / 1000,
    draw(v) {
      const X = x => 70 + x * .24, u = this.u(v), L = v.s === 'l', a = L ? 70 : 30, b = L ? 350 : 310, P = X(v.x) + u * 40, Y = w => 144 - w * 52;
      let g = rect(a, 28, b - a, 32) + rect(70, 28, 240, 32, 'none', C.soft, 1.2, '5 4') + (L ? wall(70, 20, 68) + arrow(b, 44, b + 24, 44, C.ink, 3) : wall(310, 20, 68, 1) + arrow(a, 44, a - 22, 44, C.ink, 3)) + say(L ? 362 : 18, 30, 'N');
      g += (Math.abs(u) > .06 ? arrow(X(v.x), 14, P, 14, C.mov, 2.6) + say((X(v.x) + P) / 2, 10, '', C.mov) : '') + line(X(v.x), 14, X(v.x), 44, C.soft, 1.1, '3 3') + dot(X(v.x), 44, 4, C.mov, '#fff') + dot(P, 44, 4.5, C.mov);
      g += axes(70, 144, 340, 82, 'x', 'u') + line(70, 144, 70, 200, C.ink, 1.4) + path([[X(0), Y(L ? 0 : -1)], [X(1000), Y(L ? 1 : 0)]], C.mov, 3) + line(X(v.x), 144, X(v.x), Y(u), C.mov, 1.4, '4 3') + dot(X(v.x), Y(u), 5, C.mov);
      return g + say(62, Y(1) + 5, '+1', C.soft, 'end', 13) + say(62, Y(-1) + 5, '−1 mm', C.soft, 'end', 13);
    },
    out(v) { return `u = 0.001·x ${v.s === 'l' ? '+ 0' : '− 1'} = <b>${nf(this.u(v), 2, 1)} mm</b> (C = ${v.s === 'l' ? '0' : '−1 mm'})`.replace('0.001', nf(.001, 3)); },
  };
  V['7.9'] = {
    h: 205, c: [range('a', 'α', 0, 70, 5, 45, v => nf(v.a) + '°')], play: [{ a: 0 }, { a: 70 }, { a: 45 }],
    draw(v) {
      const x = 110, y = 52, R = 30, k = R * tan(v.a), c = Math.cos(rad(v.a)), s = Math.sin(rad(v.a)), skin = '#6f8f4a';
      let g = `<rect x="14" y="${y - R}" width="240" height="${2 * R}" rx="24" fill="#dcebc4" stroke="${skin}" stroke-width="2.4"/>` + poly([[x - k, y - R], [x + k, y + R], [x + k + 4, y + R], [x - k + 4, y - R]], C.ink, C.ink, 1);
      g += line(x, y, x + 96, y, C.soft, 1.3, '5 4') + arrow(x, y, x + 48 * c, y - 48 * s, C.ink, 2) + (v.a > 9 ? arc(x, y, 40, 0, v.a, C.ink, 1.8) + say(x + 54 * Math.cos(rad(v.a / 2)), y - 54 * Math.sin(rad(v.a / 2)) + 5, 'α') : '') + say(x + 104, y + 5, 'x', C.soft, 'start');
      const slice = (cx, rx) => `<ellipse cx="${cx}" cy="138" rx="${r(rx)}" ry="${R}" fill="#eef5df" stroke="${skin}" stroke-width="2.4"/>` + [-1, 0, 1].map(i => dot(cx + i * rx * .42, 138 + (i ? 7 : -8), 2.5, skin)).join('');
      return g + slice(66, R) + slice(252, R / c) + say(66, 196, t('straight: A', 'drept: A')) + say(252, 196, t('slanted: A_α', 'oblic: A_α'), C.sig);
    },
    out: v => `${sub('A', 'α')} = A / cos ${nf(v.a)}° = <b>${nf(1 / Math.cos(rad(v.a)), 2)} · A</b>`,
  };
  V['7.10'] = { // left piece, x to the right; n = normal of the cut, α counterclockwise; τ > 0 = n turned clockwise
    h: 200, c: [range('a', 'α', -60, 60, 5, 30, v => nf(v.a, 0, 1) + '°'), pick('w', ['Show', 'Arată'], [['F', 'Forces', 'Forțe'], ['s', 'Stresses', 'Tensiuni']])],
    play: [{ w: 'F', a: 0 }, { a: 50 }, { a: -40 }, { a: 30 }, { w: 's', a: 30 }, { a: 0 }, { a: 45 }],
    draw(v) {
      const x = 180, y = 100, k = tan(v.a), c = Math.cos(rad(v.a)), s = Math.sin(rad(v.a)), F = v.w === 'F', L = 130 * (F ? 1 : c), N = [x + L * c * c, y - L * c * s], T = [x + L * s * s, y + L * s * c], E = [x + L, y], big = Math.abs(v.a) > 9;
      let g = poly([[50, y - 50], [x - 50 * k, y - 50], [x + 50 * k, y + 50], [50, y + 50]]) + arrow(50, y, 12, y, C.ink, 3) + say(30, y - 12, 'N') + line(x - 50 * k, y - 50, x + 50 * k, y + 50, C.ink, 2.6);
      if (big) g += path([N, E, T], C.soft, 1.2, '4 3');
      g += arrow(x, y, ...E, C.ink, 3) + arrow(x, y, ...N, C.sig, 3.4) + (big ? arrow(x, y, ...T, C.tau, 3.4) : '') + dot(x, y, 3.5, C.ink);
      if (big) g += say(N[0] + 4, N[1] + (v.a > 0 ? -9 : 19), F ? 'N cos α' : 'σ_α', C.sig) + say(T[0] + 2, T[1] + (v.a > 0 ? 18 : -10), F ? 'N sin α' : 'τ_α', C.tau);
      return g + say(E[0] + 8, y + 5, F ? 'N' : big ? '' : 'σ_α = σ_x', big ? C.ink : F ? C.ink : C.sig, 'start') + say(86, y + 5, F ? 'N = 10 kN' : 'σ_x = 100', C.soft, 'middle', 13);
    },
    out: v => { const c = Math.cos(rad(v.a)), s = Math.sin(rad(v.a)); return v.w === 'F' ? `${t('out of the cut', 'perpendicular')}: <b>${nf(10 * c, 2)} kN</b> · ${t('along it', 'în lungul ei')}: <b>${nf(10 * s, 2)} kN</b>` : `${sub('σ', 'α')} = 100·cos²α = <b>${nf(100 * c * c, 1)} MPa</b> · ${sub('τ', 'α')} = 100·sin α cos α = <b>${nf(100 * s * c, 1)}</b>`; },
  };
  V['7.11'] = {
    h: 222, c: [range('a', 'α', -90, 90, 5, 0, v => nf(v.a, 0, 1) + '°')], play: [{ a: -90 }, { a: 90 }, { a: 45 }],
    draw(v) {
      const c = Math.cos(rad(v.a)), s = Math.sin(rad(v.a)), h = Math.min(20 / Math.max(.001, Math.abs(c)), 90 / Math.max(.001, Math.abs(s))), X = a => 190 + a * 150 / 90, Y = q => 146 - q * .8, S = a => 100 * Math.cos(rad(a)) ** 2, T = a => 50 * Math.sin(rad(2 * a));
      let g = rect(100, 10, 180, 40) + arrow(100, 30, 70, 30, C.ink, 3) + arrow(280, 30, 310, 30, C.ink, 3) + line(190 - h * s, 30 - h * c, 190 + h * s, 30 + h * c, C.ink, 3, '7 4');
      g += line(36, 146, 348, 146, C.ink, 1.4) + line(190, 60, 190, 192, C.soft, 1, '3 3') + [-90, -45, 0, 45, 90].map(a => line(X(a), 142, X(a), 150, C.ink, 1.3) + say(X(a), 212, nf(a) + '°', C.soft, 'middle', 13)).join('');
      g += curve(x => Y(S((x - 190) * .6)), 40, 340, C.sig) + curve(x => Y(T((x - 190) * .6)), 40, 340, C.tau) + say(225, 68, 'σ', C.sig, 'middle', 17) + say(318, 110, 'τ', C.tau, 'middle', 17);
      return g + line(X(v.a), 60, X(v.a), 198, C.ink, 1.2, '4 3') + dot(X(v.a), Y(S(v.a)), 5, C.sig) + dot(X(v.a), Y(T(v.a)), 5, C.tau);
    },
    out: v => `${sub('σ', 'α')} = <b>${nf(100 * Math.cos(rad(v.a)) ** 2, 1)}</b> · ${sub('τ', 'α')} = <b>${nf(50 * Math.sin(rad(2 * v.a)), 1)}</b> MPa (${sub('σ', 'x')} = 100)`,
  };
  V['7.12'] = {
    h: 200, c: [range('s', v => 'σ_x', 0, 280, 5, 150, v => nf(v.s) + ' MPa')], play: [{ s: 0 }, { s: 235 }, { s: 280 }, { s: 235 }],
    draw(v) {
      const Y = q => 170 - q * .5, col = (x, q, lim, name, lab) => { const c = q <= lim + .01 ? C.tau : C.sig; return rect(x, 20, 44, 150, '#fff', C.line) + rect(x, Y(q), 44, q * .5, c, c, 1.4, '', .4) + line(x - 8, Y(lim), x + 52, Y(lim), C.ink, 2.4) + say(x + 56, Y(lim) + 5, name, C.ink, 'start', 14) + say(x + 22, 190, lab, c); };
      return col(70, v.s, 235, 'R = 235', t('largest σ', 'σ maxim')) + col(230, v.s / 2, 141, t('R_s = 141', 'R_f = 141'), t('largest τ', 'τ maxim'));
    },
    out: v => `σ = <b>${nf(v.s)}</b> ${v.s <= 235 ? '≤' : '>'} 235 · τ = ${nf(v.s)} / 2 = <b>${nf(v.s / 2, v.s % 2 ? 1 : 0)}</b> ${v.s / 2 <= 141 ? '≤' : '>'} 141 · ${v.s <= 235 ? t('both safe', 'ambele sigure') : t('σ fails first', 'σ cedează primul')}`,
  };
});
VIZ.add((V, { C, r, t, nf, sub, mix, line, path, poly, rect, dot, head, arrow, say, ceil, diagram, sec, axes, range, pick }) => {
  const RHO = .0785, E = 210000; // steel: ρ in MN/m³, so ρ·x (x in m) is in MPa
  const steel = '#cbd3dc', on = ['w', ['Own weight', 'Greutatea proprie'], [['y', 'With', 'Cu'], ['n', 'Without', 'Fără']]];
  V['8.1'] = { // rope weighs 30 kN
    h: 215, c: [range('P', ['Bucket P', 'Găleata P'], 10, 40, 5, 20, v => nf(v.P) + ' kN'), pick(...on)], play: [{ P: 20, w: 'n' }, { w: 'y' }, { P: 40 }, { P: 20 }],
    draw(v) {
      const G = v.w === 'y' ? 30 : 0; let g = ceil(40, 130, 16) + line(85, 16, 85, 166, C.edge, 5) + poly([[70, 166], [100, 166], [95, 192], [75, 192]], steel, C.ink) + say(85, 210, 'P');
      [[38, G, t('top', 'sus')], [98, G / 2, t('middle', 'mijloc')], [158, 0, t('bottom', 'jos')]].forEach(([y, part, name]) => { const k = 2; g += dot(85, y, 4, C.ink, '#fff') + line(92, y, 148, y, C.soft, 1, '3 3') + say(120, y - 6, name, C.soft, 'middle', 13) + rect(150, y - 9, v.P * k, 18, '#f3d2c9', C.sig) + (part ? rect(150 + v.P * k, y - 9, part * k, 18, C.sig, C.sig) : '') + say(158 + (v.P + part) * k, y + 5, `${nf(v.P + part)} kN`, C.sig, 'start'); });
      return g + say(150, 192, t('light: the bucket', 'deschis: găleata'), C.soft, 'start', 13) + (G ? say(150, 210, t('dark: rope below', 'închis: frânghia de jos'), C.sig, 'start', 13) : '');
    },
    out: v => v.w === 'y' ? `${t('top', 'sus')}: N = ${nf(v.P)} + 30 = <b>${nf(v.P + 30)} kN</b> · ${t('bottom', 'jos')}: N = ${nf(v.P)} kN` : t(`Without own weight: N = P = <b>${nf(v.P)} kN</b> everywhere`, `Fără greutate proprie: N = P = <b>${nf(v.P)} kN</b> peste tot`),
  };
  V['8.2'] = {
    h: 205, c: [range('A', ['Area A', 'Aria A'], 10, 100, 10, 50, v => nf(v.A) + ' cm²'), range('l', ['Length l', 'Lungimea l'], 2, 10, 1, 6, v => nf(v.l) + ' m')],
    play: [{ A: 50, l: 2 }, { l: 10 }, { l: 6 }, { A: 100 }, { A: 10 }, { A: 50 }],
    draw(v) {
      const w = Math.sqrt(v.A) * 2.8, p = 78500 * v.A / 1e4;
      let g = poly([[20, 80], [68, 80], [68, 128], [20, 128]], steel, C.ink) + poly([[20, 80], [36, 66], [84, 66], [68, 80]], '#dde3ea', C.ink) + poly([[68, 80], [84, 66], [84, 114], [68, 128]], '#aab4c0', C.ink) + say(52, 150, '1 m³') + say(52, 172, 'ρ', C.ink, 'middle', 18) + say(52, 194, '78500 N', C.ink, 'middle', 14);
      g += rect(175 - w / 2, 92, w, 18, steel, C.ink) + say(175, 150, t('1 m of bar', '1 m de bară'), C.ink, 'middle', 14) + say(175, 172, 'p', C.ink, 'middle', 18) + say(175, 194, `${nf(p, 1)} N`, C.ink, 'middle', 14);
      g += ceil(270, 330, 12);
      for (let i = 0; i < v.l - .01; i++) g += rect(300 - w / 2, 12 + i * 14, w, 14 * Math.min(1, v.l - i), i % 2 ? '#dde3ea' : steel, C.ink, 1);
      return g + say(300, 172, 'G', C.ink, 'middle', 18) + say(300, 194, `${nf(p * v.l)} N`, C.ink, 'middle', 14) + say(324 + w / 2, 17 + v.l * 7, `${nf(v.l)} m`, C.soft, 'start', 14);
    },
    out: v => `p = 78500 · ${nf(v.A / 1e4, 3)} = <b>${nf(7.85 * v.A, 1)} N/m</b> · G = p·l = <b>${nf(7.85 * v.A * v.l)} N</b>`,
  };
  V['8.3'] = { // l = 100 m, A = 1000 mm², P = 10 kN
    h: 207, c: [range('x', ['Cut at x', 'Tăietura x'], 0, 100, 5, 40, v => nf(v.x) + ' m')], play: [{ x: 0 }, { x: 100 }, { x: 40 }],
    draw(v) {
      const y = x => 180 - x * 1.3, Y = y(v.x), N = 10 + .0785 * v.x, X = n => 270 + n * 4;
      let g = ceil(30, 80, 50) + rect(48, 50, 14, 130, steel, C.ink) + rect(48, Y, 14, 180 - Y, '#e9d6ad', C.ink) + line(42, Y, 70, Y, C.sig, 2.4) + arrow(55, 180, 55, 202, C.ink, 3) + say(66, 201, 'P', C.ink, 'start') + arrow(24, 180, 24, 130, C.ink, 1.4) + say(15, 138, 'x') + say(36, 184, 'O');
      g += rect(143, Y, 14, 180 - Y, '#e9d6ad', C.ink) + arrow(150, Y, 150, Y - N * 2.2, C.sig, 3.4) + say(139, Y - 12, 'N', C.sig, 'end', 17) + arrow(150, 180, 150, 202, C.ink, 3) + say(161, 201, 'P', C.ink, 'start') + (v.x > 4 ? arrow(175, (Y + 180) / 2 - 6, 175, (Y + 180) / 2 - 6 + .0785 * v.x * 4, C.ink, 2.6) + say(182, (Y + 180) / 2 + 4, 'ρAx', C.ink, 'start', 14) : '');
      g += poly([[270, 180], [X(10), 180], [X(17.85), 50], [270, 50]], '#fbeae6', C.sig, 1.2) + poly([[270, 180], [X(10), 180], [X(N), Y], [270, Y]], '#f3d2c9', C.sig, 2) + line(270, 40, 270, 188, C.ink, 1.6) + dot(X(N), Y, 4.5, C.sig) + say(306, 201, t('N diagram', 'diagrama N'), C.soft, 'middle', 13);
      return g;
    },
    out: v => `N = P + ρAx = 10 + ${nf(.0785, 4)} · ${nf(v.x)} = <b>${nf(10 + .0785 * v.x, 2)} kN</b>`,
  };
  V['8.4'] = { // l = 100 m, A = 1000 mm², so P/A in MPa = P in kN
    h: 205, c: [range('P', 'P', 0, 20, 1, 10, v => nf(v.P) + ' kN'), range('x', ['Height x', 'Înălțimea x'], 0, 100, 5, 60, v => nf(v.x) + ' m')],
    play: [{ P: 10, x: 0 }, { x: 100 }, { x: 60 }, { P: 0 }, { P: 20 }, { P: 10 }],
    draw(v) {
      const y = x => 172 - x * 1.4, Y = y(v.x), x0 = 110, k = 8, a = x0 + v.P * k, b = a + 7.85 * k, m = a + .0785 * v.x * k;
      let g = ceil(30, 76, 32) + rect(46, 32, 14, 140, steel, C.ink) + arrow(53, 172, 53, 176 + v.P, C.ink, 3) + say(64, 190, 'P', C.ink, 'start') + line(36, Y, 68, Y, C.ink, 2) + say(30, Y + 5, 'x', C.ink, 'end');
      g += rect(x0, 32, v.P * k, 140, C.sig, C.sig, 1.4, '', .14) + poly([[a, 172], [b, 32], [a, 32]], C.sig, C.sig, 1.4, '', .42) + line(x0, 24, x0, 180, C.ink, 1.8);
      g += line(x0, Y, m, Y, C.sig, 3) + dot(m, Y, 4.5, C.sig) + (v.P > 4 ? say(x0 + v.P * k / 2, 194, 'P/A', C.sig) : '') + say(Math.max(b + 8, 160), 50, 'ρx', C.sig, 'start', 17) + arrow(x0, 16, x0 + 40, 16, C.ink, 1.2) + say(x0 + 48, 21, 'σ', C.ink, 'start', 14);
      return g;
    },
    out: v => `σ = P/A + ρx = ${nf(v.P, 1)} + ${nf(.0785 * v.x, 1)} = <b>${nf(v.P + .0785 * v.x, 1)} MPa</b>`,
  };
  V['8.5'] = { // steel cable, P/A = 50 MPa, R = 235 MPa
    h: 218, c: [range('l', ['Length l', 'Lungimea l'], 100, 3000, 100, 1000, v => nf(v.l) + ' m')], play: [{ l: 100 }, { l: 3000 }, { l: 2300 }],
    draw(v) {
      const L = v.l * .055, s = 50 + RHO * v.l, over = s > 235, col = q => `rgb(${[246, 231, 200].map((c, i) => Math.round(mix(c, [200, 55, 42][i], q)))})`; let g = ceil(60, 140, 16);
      for (let i = 0; i < 20; i++) g += rect(96, 16 + i * L / 20, 8, L / 20, col(Math.min(1, (50 + RHO * v.l * (1 - (i + .5) / 20)) / 285)), 'none', 0);
      g += rect(96, 16, 8, L, 'none', C.ink, 1) + rect(86, 16 + L, 28, 22, steel, C.ink) + say(100, 32 + L, 'P', C.ink, 'middle', 14) + (over ? path([[84, 19], [96, 24], [102, 19], [116, 25]], C.plas, 3.5) : '') + say(124, 36, over ? t('breaks here', 'cedează aici') : 'σ_{max}', over ? C.plas : C.sig, 'start');
      const H = s * .55, c = over ? C.plas : C.sig;
      return g + rect(270, 190 - H, 34, H, c, c, 1.4, '', .4) + line(260, 190 - 235 * .55, 314, 190 - 235 * .55, C.ink, 2.2) + say(320, 190 - 235 * .55 + 5, 'R', C.ink, 'start') + line(256, 190, 320, 190, C.ink, 1.6) + say(287, 210, 'σ_{max}', c);
    },
    out: v => { const s = 50 + RHO * v.l; return `${sub('σ', 'max')} = 50 + ${nf(RHO * v.l, 1)} = <b>${nf(s, 1)} MPa</b> ${s <= 235 ? '≤' : '>'} R = 235`; },
  };
  V['8.6'] = { // P = 100 kN, R = 235 MPa
    h: 208, c: [range('l', ['Length l', 'Lungimea l'], 0, 3100, 50, 1000, v => nf(v.l) + ' m')], play: [{ l: 0 }, { l: 2000 }, { l: 2900 }, { l: 3100 }, { l: 2500 }],
    A: l => 235 - RHO * l > .01 ? 1e5 / (235 - RHO * l) : 1e9,
    draw(v) {
      const A = this.A(v.l), over = 235 - RHO * v.l <= 0, side = Math.min(130, Math.sqrt(A) * .8), X = l => 196 + l * .05, Y = a => 170 - Math.min(a, 15000) * .01;
      let g = over ? rect(20, 26, 130, 130, '#efe3f5', C.plas, 2.4, '7 5') + say(85, 96, t('impossible', 'imposibil'), C.plas, 'middle', 17) : rect(85 - side / 2, 91 - side / 2, side, side, steel, C.ink) ;
      g += say(85, 178, t('needed section', 'secțiunea necesară'), C.soft, 'middle', 13) + axes(196, 170, 374, 14, 'l', 'A_{nec}');
      const lim = 235 / RHO, pts = []; for (let i = 0; i <= 100; i++) { const a = mix(this.A(0), 15000, i / 100); pts.push([X((235 - 1e5 / a) / RHO), Y(a)]); }
      g += path(pts, C.ink, 2.4) + line(X(lim), 22, X(lim), 170, C.plas, 1.8, '6 4') + say(X(lim) - 42, 42, 'ρl = R', C.plas, 'end', 14);
      return g + (over ? '' : dot(X(v.l), Y(A), 5, C.sig));
    },
    out(v) { const d = 235 - RHO * v.l; return d > 0 ? `${sub('A', 'nec')} = 100 000 / (235 − ${nf(RHO * v.l, 1)}) = <b>${nf(this.A(v.l))} mm²</b>` : `ρl = ${nf(RHO * v.l, 1)} > R = 235: <b>${t('no area is enough', 'nicio arie nu ajunge')}</b>`; },
  };
  V['8.7'] = { // l = 1000 m in 5 slices of 200 m; Δ in mm = σ·200/210000·1000
    h: 245, c: [range('s', 'P/A', 0, 100, 10, 50, v => nf(v.s) + ' MPa'), pick(...on)], play: [{ s: 50, w: 'n' }, { w: 'y' }, { s: 0 }, { s: 100 }, { s: 50 }],
    d: (v, i) => (v.s + (v.w === 'y' ? RHO * (900 - 200 * i) : 0)) * 200000 / E, // i = 0 is the top slice
    draw(v) {
      let y = 16, g = ceil(70, 330, 16);
      for (let i = 0; i < 5; i++) { const d = this.d(v, i), e = d * .12; g += rect(150, y, 40, 24, C.body) + rect(150, y + 24, 40, e, C.sig, C.sig, 1, '', .5) + rect(150, y, 40, 24 + e, 'none', C.edge) + rect(80, 16 + i * 24, 40, 24, C.body) + say(200, y + (24 + e) / 2 + 5, `+${nf(d)} mm`, C.sig, 'start', 14); y += 24 + e; }
      return g + (v.s ? arrow(170, y, 170, y + 8 + v.s * .14, C.ink, 3) + say(182, y + 18, 'P', C.ink, 'start') : '') + say(100, 156, t('before', 'înainte'), C.soft, 'middle', 13) + say(290, 38, t('after', 'după'), C.soft, 'middle', 13) + say(290, 56, 'l = 1000 m', C.soft, 'middle', 13);
    },
    out(v) { return `${t('top slice', 'felia de sus')}: +<b>${nf(this.d(v, 0))} mm</b> · ${t('bottom slice', 'felia de jos')}: +<b>${nf(this.d(v, 4))} mm</b>`; },
  };
  V['8.8'] = { // l = 1000 m; u in mm
    h: 228, c: [range('x', ['Point x', 'Punctul x'], 0, 1000, 50, 0, v => nf(v.x) + ' m'), range('s', 'P/A', 0, 100, 10, 50, v => nf(v.s) + ' MPa')],
    play: [{ x: 1000, s: 50 }, { x: 0 }, { x: 500 }, { x: 0 }],
    u: (x, s) => -(s * (1000 - x) + RHO / 2 * (1e6 - x * x)) / E * 1000,
    draw(v) {
      const Y = x => 170 - x * .15, y = Y(v.x), u = this.u(v.x, v.s), d = -u * .08, X = q => 340 + q * .26;
      let g = ceil(30, 90, 20) + rect(52, 20, 16, 150, C.body) + rect(52, 170, 16, -this.u(0, v.s) * .08, C.mov, C.mov, 1, '', .2) + line(34, 170, 90, 170, C.soft, 1.2, '4 3') + say(30, 174, 'O') + dot(60, y, 5, C.mov, '#fff') + (d > 3 ? arrow(78, y, 78, y + d, C.mov, 2.8) + line(60, y, 78, y, C.mov, 1) + say(86, y + d / 2 + 5, 'u', C.mov, 'start') : '') + dot(60, y + d, 4.5, C.mov);
      g += line(340, 14, 340, 176, C.ink, 1.4) + head(340, 12, -Math.PI / 2, C.ink) + say(350, 20, 'x', C.ink, 'start', 14) + arrow(340, 170, 150, 170, C.ink, 1.4) + say(154, 188, 'u < 0', C.ink, 'start', 14);
      g += path(Array.from({ length: 41 }, (_, i) => [X(this.u(i * 25, v.s)), Y(i * 25)]), C.mov, 3) + line(340, y, X(u), y, C.mov, 1.4, '4 3') + dot(X(u), y, 5, C.mov) + say(304, 24, t('support: u = 0', 'reazem: u = 0'), C.soft, 'end', 13);
      return g;
    },
    out(v) { const u = this.u(v.x, v.s); return `u = <b>${nf(u)} mm</b> · ${Math.round(u) ? t(`minus: moved ${nf(-u)} mm down`, `minus: a coborât cu ${nf(-u)} mm`) : t('held: it does not move', 'ținut: nu se mișcă')}`; },
  };
  V['8.9'] = { // A = 1000 mm², P = 0: G = 78.5·l newtons
    h: 228, c: [pick('w', ['Weight G', 'Greutatea G'], [['e', 'All at the end', 'Toată la capăt'], ['s', 'Spread', 'Distribuită']]), range('l', ['Length l', 'Lungimea l'], 300, 1000, 50, 1000, v => nf(v.l) + ' m')],
    play: [{ w: 'e', l: 300 }, { l: 1000 }, { w: 's' }],
    d: v => RHO * v.l * v.l / E * 1000 / (v.w === 's' ? 2 : 1),
    draw(v) {
      const L = v.l * .12, e = this.d(v) * .14, end = v.w === 'e', G = .0785 * v.l, W = G * 1.5, y = 20 + L;
      let g = ceil(50, 130, 20) + rect(82, 20, 16, L + e, end ? '#fff' : steel, C.ink) + rect(82, y, 16, e, C.sig, C.sig, 1, '', .5) + line(60, y, 120, y, C.soft, 1.3, '5 4') + say(124, y + e / 2 + 6, 'Δl', C.sig, 'start');
      if (end) g += rect(72, y + e, 36, 24, steel, C.ink) + say(90, y + e + 17, 'G');
      g += line(210, 14, 210, y + 8, C.ink, 1.8) + (end ? rect(210, 20, W, L, C.sig, C.sig, 2, '', .18) : poly([[210, 20], [210 + W, 20], [210, y]], C.sig, C.sig, 2, '', .18) + line(210 + W / 2, 20, 210 + W / 2, y, C.sig, 1.8, '6 4') + say(214 + W / 2, y + 16, 'G/2', C.sig, 'start', 14));
      return g + say(218 + W, 33, 'G', C.sig, 'start') + say(200, 33, 'N', C.sig, 'end', 17);
    },
    out(v) { return `${v.w === 'e' ? 'Δl = Gl/EA' : 'Δl = ½·Gl/EA'} = <b>${nf(this.d(v))} mm</b> · G = ${nf(.0785 * v.l, 1)} kN`; },
  };
  V['8.10'] = {
    h: 208, c: [pick('w', ['Trap', 'Capcana'], [['m', 'Minus sign', 'Semnul minus'], ['u', 'Units', 'Unitățile']]), range('k', v => v.w === 'm' ? t('Stretch', 'Alungire') : t('Mass', 'Masa'), 0, 10, 1, 5, v => v.w === 'm' ? nf(v.k * 10) + ' mm' : nf(v.k) + ' kg')],
    play: [{ w: 'm', k: 0 }, { k: 10 }, { k: 5 }, { w: 'u', k: 1 }, { k: 10 }, { k: 1 }],
    draw(v) {
      if (v.w === 'm') { const d = v.k * 6; return ceil(130, 250, 16) + rect(182, 16, 16, 100 + d, C.body) + line(150, 116, 232, 116, C.soft, 1.3, '5 4') + arrow(90, 160, 90, 40, C.ink, 2) + say(78, 50, 'x', C.ink, 'end', 18) + arrow(214, 116, 214, 116 + d, C.mov, 3.4) + (v.k ? say(226, 121 + d / 2, `u = −${nf(v.k * 10)} mm`, C.mov, 'start', 16) : say(240, 121, 'u = 0', C.mov, 'start', 16)) + dot(190, 116 + d, 5, C.mov); }
      const s = 80 + v.k * 5, w = 22 + v.k * 3;
      let g = ceil(55, 145, 16) + rect(84, 16, 32, 62, '#fff', C.ink) + path([[100, 24], [92, 30], [108, 36], [92, 42], [108, 48], [100, 54]], C.soft, 1.6) + line(100, 54, 100, s, C.ink, 2) + (v.k ? rect(100 - w / 2, s, w, w * .7, steel, C.ink) + arrow(100, s + w * .7, 100, s + w * .7 + 8 + v.k, C.ink, 3) : '');
      return g + say(100, 202, `${nf(v.k * 9.81, 2)} N`, C.ink, 'middle', 17) + say(265, 60, t('1 m³ of steel', '1 m³ de oțel'), C.ink, 'middle', 15) + say(265, 92, t('mass: 8000 kg', 'masă: 8000 kg'), C.soft, 'middle', 15) + say(265, 114, '× 9.81'.replace('.', t('.', ',')), C.soft, 'middle', 14) + say(265, 140, 'ρ = 78500 N/m³', C.ink, 'middle', 17);
    },
    out: v => v.w === 'm' ? (v.k ? t(`The end moved ${nf(v.k * 10)} mm against x: u is negative`, `Capătul s-a mutat ${nf(v.k * 10)} mm invers față de x: u e negativ`) : t('Nothing moved: u = 0', 'Nimic nu s-a mișcat: u = 0')) : `${nf(v.k)} kg · 9${t('.', ',')}81 = <b>${nf(v.k * 9.81, 2)} N</b> · ${t('newton = weight', 'newton = greutate')}`,
  };
});
VIZ.add((V, { C, r, t, nf, sub, line, path, rect, circle, dot, arrow, say, wall, floor, dim, dimV, range, pick }) => {
  const AE = .000012 * 210000; // steel: αt·E = 2.52 MPa per °C
  const pull = '#f3d2c9', press = '#d2e0f1';
  const thermo = (x, y, h, k, c) => rect(x - 5, y, 10, h, '#fff', C.ink, 1.4) + rect(x - 5, y + h - h * k, 10, h * k, c, 'none', 0) + circle(x, y + h + 7, 9, c, C.ink, 1.4);
  { // l = 1000 mm, A = 500 mm², P = 100 kN at a = 300 mm
    const HA = ['H', 'H_A', 0, 100, 5, 40, v => nf(v.H) + ' kN'];
    V['9.1'] = {
      h: 165, c: [range(...HA)], play: [{ H: 50 }, { H: 90 }, { H: 10 }, { H: 70 }],
      draw(v) {
        const man = (x, d) => circle(x, 66, 9, '#fff', C.ink, 2.2) + path([[x - 8 * d, 133], [x, 106], [x + 8 * d, 133]], C.ink, 2.4) + line(x, 106, x - 3 * d, 76, C.ink, 2.4) + line(x - 2 * d, 86, x + 20 * d, 98, C.ink, 2.4);
        const H = v.H, B = 100 - H;
        return floor(20, 360, 134) + rect(160, 74, 60, 60, C.body) + line(62, 98, 160, 98, C.edge, 3) + man(42, 1) + man(246, -1) + arrow(190, 36, 274, 36, C.ink, 4) + say(282, 41, 'P', C.ink, 'start', 17) + line(190, 36, 190, 74, C.ink, 1.4)
          + (H ? arrow(160, 98, 160 - H * .8, 98, C.sig, 4) : '') + (B ? arrow(222 + B * .8, 98, 222, 98, C.sig, 4) : '') + say(104, 82, `H_A = ${nf(H)}`, C.sig) + say(312, 82, `H_B = ${nf(B)}`, C.sig) + say(190, 158, 'P = 100 kN', C.soft, 'middle', 14);
      },
      out: v => `H_A + H_B = ${nf(v.H)} + ${nf(100 - v.H)} = <b>100 kN</b> = P · ${t('balanced', 'în echilibru')}`.replace('H_A + H_B', sub('H', 'A') + ' + ' + sub('H', 'B')),
    };
    V['9.2'] = {
      h: 130, c: [range(...HA)], play: [{ H: 40 }, { H: 100 }, { H: 0 }, { H: 70 }],
      d: v => (v.H * 300 - (100 - v.H) * 700) / 105000,
      draw(v) {
        const d = this.d(v), e = d * 55, c = 130 + v.H * 300 / 105000 * 55, x = 340 + e, fit = Math.abs(d) < .004;
        return wall(40, 30, 100) + rect(40, 48, c - 40, 34, v.H ? pull : C.body) + rect(c, 48, x - c, 34, v.H < 100 ? press : C.body) + wall(340, 30, 100, 1) + arrow(c, 34, c + 40, 34, C.ink, 3.4) + say(c + 48, 39, 'P', C.ink, 'start') + dot(c, 65, 4.5, C.ink)
          + say(40, 120, 'A', C.ink, 'middle') + say(c, 120, 'C') + say(340, 120, 'B') + (fit ? say(340, 20, t('fits', 'încape'), C.tau, 'end', 17) : say(340, 20, d > 0 ? t('too long', 'prea lungă') : t('gap', 'gol'), C.sig, 'end', 17));
      },
      out(v) { const d = this.d(v); return `Δl = <b>${nf(d, 2, 1)} mm</b> · ${Math.abs(d) < .004 ? t('the right answer: H_A = 70 kN', 'răspunsul corect: H_A = 70 kN') : d > 0 ? t('it would enter the wall', 'ar intra în perete') : t('it would not reach the wall', 'n-ar ajunge la perete')}`.replace('H_A', sub('H', 'A')); },
    };
  }
  V['9.3'] = {
    h: 185, c: [range('P', 'P', 20, 100, 10, 100, v => nf(v.P) + ' kN'), range('s', ['Part to A', 'Partea lui A'], 0, 100, 5, 70, v => nf(v.s) + ' %')],
    play: [{ P: 100, s: 50 }, { s: 90 }, { s: 20 }, { s: 70 }, { P: 40 }, { P: 100 }],
    draw(v) {
      const HA = v.P * v.s / 100, HB = v.P - HA, k = 1.8, x0 = 90, x1 = x0 + v.P * k, m = x0 + HA * k;
      return rect(100, 40, 190, 26) + (HA ? arrow(100, 53, 100 - HA * .7, 53, C.sig, 3.6) : '') + (HB ? arrow(290 + HB * .7, 53, 290, 53, C.sig, 3.6) : '') + arrow(160, 25, 160 + v.P * .9, 25, C.ink, 3.6) + say(150, 30, 'P', C.ink, 'end') + dot(160, 53, 4, C.ink) + say(64, 32, 'H_A', C.sig) + say(326, 32, 'H_B', C.sig)
        + say(190, 98, t('arrows one after another', 'săgețile puse cap la cap'), C.soft, 'middle', 13) + line(x0, 106, x0, 172, C.soft, 1.3, '4 3') + line(x1, 106, x1, 160, C.soft, 1.3, '4 3') + arrow(x0, 122, x1, 122, C.ink, 4) + (HB ? arrow(x1, 146, m, 146, C.sig, 4) : '') + (HA ? arrow(m, 164, x0, 164, C.sig, 4) : '')
        + say(x1 + 8, 127, 'P', C.ink, 'start') + (HB ? say(x1 + 8, 151, 'H_B', C.sig, 'start') : '') + (HA ? say(x0 - 8, 169, 'H_A', C.sig, 'end') : '');
    },
    out: v => `${sub('H', 'A')} + ${sub('H', 'B')} = ${nf(v.P * v.s / 100)} + ${nf(v.P * (100 - v.s) / 100)} = <b>${nf(v.P)} kN</b> = P`,
  };
  V['9.4'] = {
    h: 140, c: [range('d', ['C moves', 'C se mută'], 0, .3, .02, .2, v => nf(v.d, 2) + ' mm')], play: [{ d: 0 }, { d: .3 }, { d: .2 }],
    draw(v) {
      const c = 180 + v.d * 140, on = v.d > .005;
      return wall(40, 34, 100) + wall(340, 34, 100, 1) + rect(40, 46, c - 40, 42, on ? pull : C.body) + rect(c, 46, 340 - c, 42, on ? press : C.body) + line(180, 30, 180, 104, C.soft, 1.3, '5 4') + (on ? arrow(180, 24, c, 24, C.mov, 3) : '') + dot(c, 67, 5, C.mov) + say(c + 8, 62, 'C', C.ink, 'start')
        + say(46, 24, 'A', C.ink, 'start') + say(334, 24, 'B', C.ink, 'end') + say((40 + c) / 2, 72, on ? t('longer', 'mai lungă') : 'AC', on ? C.sig : C.ink) + say((c + 340) / 2 + 4, 72, on ? t('shorter', 'mai scurtă') : 'CB', on ? C.neg : C.ink) + say(105, 124, `+${nf(v.d, 2)} mm`, C.sig) + say(268, 124, `${nf(-v.d, 2)} mm`, C.neg);
    },
    out: v => `${sub('Δl', 'AC')} + ${sub('Δl', 'CB')} = +${nf(v.d, 2)} + (${nf(-v.d, 2)}) = <b>0</b>`,
  };
  V['9.5'] = { // P = 100 kN, l = 1000 mm
    h: 140, c: [range('a', ['Distance a', 'Distanța a'], 100, 900, 50, 300, v => nf(v.a) + ' mm')], play: [{ a: 500 }, { a: 100 }, { a: 900 }, { a: 300 }],
    draw(v) {
      const c = 76 + v.a * .228, HA = (1000 - v.a) / 10, HB = v.a / 10;
      return wall(76, 34, 100) + wall(304, 34, 100, 1) + rect(76, 52, 228, 30) + arrow(c, 36, c + 42, 36, C.ink, 3.6) + say(c - 8, 41, 'P', C.ink, 'end') + line(c, 36, c, 67, C.ink, 1.4) + dot(c, 67, 4, C.ink)
        + arrow(66, 67, 66 - HA * .6, 67, C.sig, 4) + arrow(316 + HB * .6, 67, 316, 67, C.sig, 4) + say(34, 24, `H_A = ${nf(HA)}`, C.sig) + say(346, 24, `H_B = ${nf(HB)}`, C.sig) + dim(76, c, 110, 'a') + dim(c, 304, 110, 'b');
    },
    out: v => `${sub('H', 'A')} = P·b/l = 100 · ${nf(1000 - v.a)} / 1000 = <b>${nf((1000 - v.a) / 10)} kN</b> · ${sub('H', 'B')} = ${nf(v.a / 10)} kN`,
  };
  V['9.6'] = {
    h: 228, c: [range('a', ['Distance a', 'Distanța a'], 100, 900, 50, 300, v => nf(v.a) + ' mm'), range('P', 'P', 20, 100, 10, 100, v => nf(v.P) + ' kN')],
    play: [{ a: 500, P: 100 }, { a: 100 }, { a: 900 }, { a: 300 }, { P: 40 }, { P: 100 }],
    draw(v) {
      const X = x => 60 + x * .24, c = X(v.a), N1 = v.P * (1 - v.a / 1000), N2 = -v.P * v.a / 1000, y = 140, Y = n => y - n * .7;
      let g = wall(60, 14, 58) + wall(300, 14, 58, 1) + rect(60, 24, 240, 24) + arrow(c, 14, c + 40, 14, C.ink, 3.2) + say(c - 8, 19, 'P', C.ink, 'end') + line(c, 14, c, 36, C.ink, 1.4) + dot(c, 36, 4, C.ink) + say(48, 42, 'A', C.ink, 'end') + say(312, 42, 'B', C.ink, 'start');
      g += line(c, 48, c, 222, C.soft, 1.1, '3 3') + rect(60, Y(N1), c - 60, y - Y(N1), C.sig, C.sig, 2, '', .18) + rect(c, y, 300 - c, Y(N2) - y, C.neg, C.neg, 2, '', .18) + line(60, y, 300, y, C.ink, 1.6);
      g += say((60 + c) / 2, Y(N1) - 7, `+${nf(N1)}`, C.sig) + say((c + 300) / 2, Y(N2) + 17, nf(N2), C.neg) + dimV(Y(N1), Y(N2), 336, 'P') + line(c, Y(N1), 340, Y(N1), C.soft, 1, '2 3') + line(300, Y(N2), 340, Y(N2), C.soft, 1, '2 3');
      return g + say(24, y + 5, 'N', C.sig, 'middle', 17);
    },
    out: v => `${sub('N', 'AC')} = <b>+${nf(v.P * (1000 - v.a) / 1000)} kN</b> · ${sub('N', 'CB')} = <b>−${nf(v.P * v.a / 1000)} kN</b> · ${t('jump', 'salt')} ${nf(v.P)} kN`,
  };
  V['9.7'] = {
    h: 135, c: [range('T', 'Δt', -60, 60, 5, 40, v => nf(v.T, 0, 1) + ' °C'), range('l', ['Length l', 'Lungimea l'], 1000, 3000, 500, 2000, v => nf(v.l) + ' mm')],
    play: [{ T: 0, l: 2000 }, { T: 60 }, { T: -60 }, { T: 40 }, { l: 3000 }, { l: 1000 }, { l: 2000 }],
    draw(v) {
      const L = v.l * .08, d = .000012 * v.l * v.T, e = d * 20, x = 34 + L, c = v.T > 0 ? C.sig : C.neg;
      return wall(34, 30, 92) + rect(34, 46, L + e, 30, v.T > 0 ? pull : v.T < 0 ? press : C.body) + line(x, 24, x, 96, C.soft, 1.3, '5 4') + (v.T ? arrow(x, 24, x + e + Math.sign(e) * 6, 24, c, 2.8) + say(x + (e > 0 ? -8 : 8), 29, 'Δl', c, e > 0 ? 'end' : 'start') : '') + dim(34, x, 104, 'l') + thermo(356, 14, 92, (v.T + 60) / 120, v.T < 0 ? C.neg : C.sig);
    },
    out: v => `${sub('Δl', 't')} = 12·10⁻⁶ · ${nf(v.l)} · ${v.T < 0 ? `(${nf(v.T)})` : nf(v.T)} = <b>${nf(.000012 * v.l * v.T, 2, 1)} mm</b>`,
  };
  V['9.8'] = { // l = 1000 mm, A = 500 mm²
    h: 135, c: [range('T', 'Δt', 10, 60, 5, 50, v => '+' + nf(v.T) + ' °C'), range('k', ['Push back', 'Împinge înapoi'], 0, 100, 5, 0, v => nf(v.k) + ' %')],
    play: [{ T: 10, k: 0 }, { T: 50 }, { k: 100 }],
    draw(v) {
      const e = v.T * 1.2, x = 270 + e * (1 - v.k / 100), H = AE * v.T * .5 * v.k / 100;
      return wall(34, 30, 100) + rect(34, 46, x - 34, 36, v.k ? press : C.body) + (e * (1 - v.k / 100) > .5 ? rect(270, 46, x - 270, 36, C.sig, 'none', 0, '', .35) : '') + line(270, 22, 270, 108, C.soft, 1.6, '6 4') + rect(x, 34, 10, 60, '#cdd5df', C.ink)
        + (H > 1 ? arrow(x + 14 + H * .8, 64, x + 12, 64, C.ink, 4) + say(x + 18 + H * .4, 52, 'H') : '') + say(270, 126, t('the wall belongs here', 'aici e peretele'), C.soft, 'middle', 13) + (v.k < 100 ? say(270 + e / 2 + 4, 17, 'Δl_t', C.sig) : say(262, 17, t('fits again', 'încape la loc'), C.tau, 'end'));
    },
    out: v => `${sub('Δl', 't')} − ${sub('Δl', 'H')} = ${nf(.012 * v.T, 2)} − ${nf(.012 * v.T * v.k / 100, 2)} = <b>${nf(.012 * v.T * (1 - v.k / 100), 2)} mm</b> · H = ${nf(AE * v.T * .5 * v.k / 100, 1)} kN`,
  };
  V['9.9'] = {
    h: 185, c: [range('T', 'Δt', 0, 60, 5, 50, v => '+' + nf(v.T) + ' °C'), range('l', ['Length l', 'Lungimea l'], 500, 2000, 100, 1000, v => nf(v.l) + ' mm'), range('A', ['Area A', 'Aria A'], 200, 1000, 100, 500, v => nf(v.A) + ' mm²')],
    play: [{ T: 0, l: 1000, A: 500 }, { T: 50 }, { l: 2000 }, { l: 500 }, { l: 1000 }, { A: 1000 }, { A: 200 }, { A: 500 }],
    draw(v) {
      const L = v.l * .09, h = Math.sqrt(v.A) * 1.7, a = 150 - L / 2, b = 150 + L / 2, s = AE * v.T, H = s * v.A / 1000, k = H * .28, y = 85;
      return wall(a, 40, 130) + wall(b, 40, 130, 1) + rect(a, y - h / 2, L, h, v.T ? press : C.body) + (H > 1 ? arrow(a - 10 - k, y, a - 2, y, C.ink, 3.6) + arrow(b + 10 + k, y, b + 2, y, C.ink, 3.6) + say(a - 26, y - 10, 'H') + say(b + 26, y - 10, 'H') : '')
        + rect(336, 150 - s * .8, 26, s * .8, C.neg, C.neg, 1.4, '', .45) + line(326, 150, 372, 150, C.ink, 1.6) + say(349, 170, 'σ', C.neg, 'middle', 17) + say(160, 176, t('column σ: what each mm² carries', 'coloana σ: cât duce fiecare mm²'), C.soft, 'middle', 13);
    },
    out: v => `σ = 12·10⁻⁶ · ${nf(v.T)} · 210 000 = <b>${nf(AE * v.T)} MPa</b> · H = σA = ${nf(AE * v.T * v.A / 1000)} kN`,
  };
  V['9.10'] = { // A = 500 mm²
    h: 214, c: [range('T', 'Δt', -60, 60, 5, 40, v => nf(v.T, 0, 1) + ' °C')], play: [{ T: 0 }, { T: 60 }, { T: -60 }, { T: 40 }],
    draw(v) {
      const N = -AE * v.T * .5, c = v.T > 0 ? C.neg : C.sig, k = Math.abs(N) * .4, y = 152;
      let g = ''; for (let i = 0; i < 9; i++) g += rect(68 + i * 28, 44, 12, 42, '#c9a878', C.edge, 1);
      g += rect(60, 56, 250, 18, v.T > 0 ? press : v.T < 0 ? pull : '#cbd3dc') + wall(60, 38, 92) + wall(310, 38, 92, 1);
      if (v.T) g += v.T > 0 ? arrow(48 - k, 65, 58, 65, C.ink, 3.6) + arrow(322 + k, 65, 312, 65, C.ink, 3.6) : arrow(58, 65, 48 - k, 65, C.ink, 3.6) + arrow(312, 65, 322 + k, 65, C.ink, 3.6);
      g += say(185, 24, !v.T ? t('no change', 'nicio schimbare') : v.T > 0 ? t('hot day: pressed', 'zi caldă: comprimată') : t('cold day: pulled', 'zi rece: întinsă'), v.T ? c : C.soft, 'middle', 16);
      g += (v.T ? rect(60, Math.min(y, y - N * .5), 250, Math.abs(N) * .5, c, c, 2, '', .18) : '') + line(60, y, 310, y, C.ink, 1.6) + say(36, y + 5, 'N', v.T ? c : C.soft, 'middle', 17);
      return g + (v.T ? say(185, v.T > 0 ? y - N * .5 + 17 : y - N * .5 - 7, nf(N, 1, 1) + ' kN', c) : say(185, y - 7, 'N = 0', C.soft));
    },
    out: v => `N = −${sub('α', 't')} Δt EA = <b>${nf(-AE * v.T * .5, 1, 1)} kN</b> · ${t('same all along', 'peste tot la fel')}`,
  };
  V['9.11'] = {
    h: 205, c: [range('T', 'Δt', 0, 140, 1, 93, v => '+' + nf(v.T) + ' °C'), range('R', 'R', 150, 350, 5, 235, v => nf(v.R) + ' MPa')],
    play: [{ T: 0, R: 235 }, { T: 93 }, { T: 130 }, { T: 93 }],
    draw(v) {
      const s = AE * v.T, ok = s <= v.R, c = ok ? C.tau : C.plas, max = v.R / AE, Yt = q => 165 - q;
      return thermo(90, 25, 140, v.T / 140, C.sig) + line(74, Yt(max), 108, Yt(max), C.ink, 2.4) + say(114, Yt(max) + 5, `Δt_{max} = ${nf(max)} °C`, C.ink, 'start', 14) + say(90, 200, `+${nf(v.T)} °C`, C.sig, 'middle', 14)
        + rect(270, 165 - s * .38, 34, s * .38, c, c, 1.4, '', .4) + line(258, 165 - v.R * .38, 316, 165 - v.R * .38, C.ink, 2.4) + say(322, 170 - v.R * .38, 'R', C.ink, 'start') + line(256, 165, 320, 165, C.ink, 1.6) + say(287, 185, 'σ', c, 'middle', 17);
    },
    out: v => { const s = AE * v.T; return `σ = ${nf(AE, 2)} · ${nf(v.T)} = <b>${nf(s)} MPa</b> ${s <= v.R ? '≤' : '>'} R · ${sub('Δt', 'max')} = ${nf(v.R / AE, 1)} °C`; },
  };
  V['9.12'] = { // l = 1000 mm
    h: 130, c: [pick('w', ['Right end', 'Capătul drept'], [['free', 'Free', 'Liber'], ['fix', 'Fixed', 'Fix']]), range('T', 'Δt', 0, 60, 5, 50, v => '+' + nf(v.T) + ' °C')],
    play: [{ w: 'free', T: 0 }, { T: 60 }, { w: 'fix', T: 0 }, { T: 60 }, { w: 'free', T: 50 }],
    draw(v) {
      const free = v.w === 'free', e = free ? v.T * .8 : 0, x = 260, s = free ? 0 : AE * v.T, k = s * .22;
      return wall(70, 30, 100) + rect(70, 46, x - 70 + e, 38, v.T ? free ? '#f6dcc0' : press : C.body) + line(x, 30, x, 100, C.soft, 1.3, '5 4') + (free ? e > 3 ? arrow(x, 30, x + e + 4, 30, C.mov, 3) + say(x - 8, 35, 'Δl', C.mov, 'end') : '' : wall(x, 30, 100, 1))
        + (s > 1 ? arrow(56 - k, 65, 68, 65, C.ink, 3.6) + arrow(x + 14 + k, 65, x + 2, 65, C.ink, 3.6) : '') + say(165, 70, `σ = ${nf(s)} MPa`, s ? C.neg : C.ink, 'middle', 16) + say(165, 122, free ? t('statically determinate', 'static determinată') : t('fixed at both ends', 'fixată la ambele capete'), C.soft, 'middle', 14);
    },
    out: v => v.w === 'free' ? `${sub('Δl', 't')} = <b>${nf(.012 * v.T, 2)} mm</b> · σ = <b>0</b> · ${t('it grows freely', 'se lungește liber')}` : `Δl = <b>0</b> · σ = 12·10⁻⁶ · ${nf(v.T)} · 210 000 = <b>${nf(AE * v.T)} MPa</b>`,
  };
});
VIZ.add((V, { C, r, t, nf, sub, rad, tan, mix, line, path, poly, rect, circle, dot, arrow, arc, say, ceil, range }) => {
  { // bar 2 vertical (length l), bars 1 and 3 at α to it; k = E1A1/E2A2; forces as parts of P
    const solve = (al, k) => { const c = Math.cos(rad(al)), lam = k * c ** 3, n2 = 1 / (1 + 2 * lam); return { c, lam, n2, n1: n2 * k * c * c }; };
    const geo = (cx, top, l, al) => ({ O: [cx, top + l], A: [[cx - l * tan(al), top], [cx, top], [cx + l * tan(al), top]] });
    const U = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
    const bars = (g, w = [7, 7, 7], J = g.O) => g.A.map((a, i) => (w[i] ? line(...a, ...J, C.edge, w[i] + 2) + line(...a, ...J, C.body, w[i] - 1) : line(...a, ...J, C.soft, 1.2, '4 4')) + circle(...a, 3.5, '#fff', C.ink, 1.6)).join('') + dot(...J, 5, C.ink, '#fff');
    // force of bar i on the joint: tension points away from it along the bar, compression towards it
    const pull = (g, i, px, c = C.sig, J = g.O) => { const u = U(J, g.A[i]), p = [J[0] + u[0] * Math.abs(px), J[1] + u[1] * Math.abs(px)]; return px >= 0 ? arrow(...J, ...p, c, 3) : arrow(...p, ...J, C.neg, 3); };
    const load = (x, y, len = 40, lab = true) => arrow(x, y, x, y + len, C.ink, 3) + (lab ? say(x + 10, y + len - 6, 'P', C.ink, 'start') : '');

    V['10.1'] = {
      h: 222, c: [range('a', 'α', 20, 60, 1, 45, v => nf(v.a) + '°')], play: [{ a: 20 }, { a: 60 }, { a: 45 }],
      draw(v) {
        const g = geo(190, 30, 100, v.a), s = solve(v.a, 1), a = rad(v.a / 2), d = tan(v.a) * 78;
        return ceil(10, 370, 30) + bars(g) + [s.n1, s.n2, s.n1].map((n, i) => pull(g, i, n * 110)).join('') + arc(190, 130, 34, 90, 90 - v.a, C.ink, 1.6) + say(190 + (v.a < 30 ? 60 : 47) * Math.sin(a), 135 - (v.a < 30 ? 60 : 47) * Math.cos(a), 'α', C.ink, 'middle', 14)
          + say(190 - d - 17, 55, '1') + say(199, 55, '2') + say(190 + d + 17, 55, '3')
          + line(190, 135, 190, 150, C.ink, 1.6) + poly([[177, 150], [203, 150], [214, 170], [166, 170]], '#f3c98a') + circle(190, 175, 6, '#ffe9a8') + load(190, 182, 34);
      },
      out: () => t(`3 unknowns: ${sub('N', 1)}, ${sub('N', 2)}, ${sub('N', 3)}. A joint gives only 2 equations: ΣX = 0, ΣZ = 0.`, `3 necunoscute: ${sub('N', 1)}, ${sub('N', 2)}, ${sub('N', 3)}. Nodul dă doar 2 ecuații: ΣX = 0, ΣZ = 0.`),
    };
    V['10.2'] = {
      h: 205, c: [range('th', ['Lean of P', 'Înclinarea lui P'], -30, 30, 1, 0, v => nf(v.th, 0, 1) + '°')], play: [{ th: 0 }, { th: 30 }, { th: -30 }, { th: 0 }],
      f(v) { const s = solve(45, 1), c = Math.cos(rad(v.th)), H = Math.sin(rad(v.th)) / (2 * Math.sin(rad(45))); return [s.n1 * c + H, s.n2 * c, s.n1 * c - H]; },
      draw(v) {
        const g = geo(190, 34, 90, 45), N = this.f(v), [ox, oy] = g.O, a = rad(v.th), tip = [ox + 62 * Math.sin(a), oy + 62 * Math.cos(a)], eq = Math.abs(v.th) < 1;
        const val = (x, i, n) => say(x, 116, `N_${i} = ${nf(n * 100)}`, n < 0 ? C.neg : C.sig) + say(x, 134, 'kN', n < 0 ? C.neg : C.sig, 'middle', 13);
        return ceil(40, 340, 34) + line(190, 12, 190, 200, eq ? C.tau : C.soft, 1.4, '10 4 2 4') + bars(g) + N.map((n, i) => pull(g, i, n * 130)).join('') + arrow(ox, oy, ...tip, C.ink, 3) + say(tip[0] + (v.th < 0 ? -12 : 12), tip[1], 'P', C.ink) + val(55, 1, N[0]) + val(325, 3, N[2]) + say(200, 24, t('mirror', 'oglindă'), eq ? C.tau : C.soft, 'start', 13);
      },
      out(v) { const N = this.f(v); return Math.abs(v.th) < 1 ? t(`Mirror image: <b>${sub('N', 1)} = ${sub('N', 3)}</b>`, `Imagine în oglindă: <b>${sub('N', 1)} = ${sub('N', 3)}</b>`) : t(`Not symmetrical: ${sub('N', 1)} = ${nf(N[0] * 100)} kN, ${sub('N', 3)} = ${nf(N[2] * 100)} kN`, `Nu mai e simetric: ${sub('N', 1)} = ${nf(N[0] * 100)} kN, ${sub('N', 3)} = ${nf(N[2] * 100)} kN`); },
    };
    V['10.3'] = {
      h: 200, c: [range('n', sub('N', 2), 0, 100, 1, 20, v => nf(v.n) + ' kN')], play: [{ n: 0 }, { n: 100 }, { n: 20 }, { n: 70 }],
      draw(v) {
        const g = geo(96, 50, 72, 45), n1 = (100 - v.n) / (2 * Math.cos(rad(45))), d = (100 - v.n) / 2 * 1.4, y0 = 30, y1 = 170, x = 262;
        const a = [x, y0], b = [x, y1], c = [x + Math.max(d, 7), y1 - d], e = [c[0], y1 - d - v.n * 1.4], ar = (p, q, col) => arrow(...p, ...q, col, 3);
        let s = ceil(12, 180, 50) + bars(g) + [n1, v.n, n1].map((n, i) => pull(g, i, n * .75)).join('') + load(96, 127, 40);
        s += ar(a, b, C.ink) + ar(b, c, C.sig) + ar(c, e, C.sig) + ar(e, a, C.sig) + say(x - 12, 105, 'P', C.ink, 'end');
        if (n1 > 12) s += say(x + d / 2 + 8, y1 - d / 2 + 14, 'N_3', C.sig, 'start') + say(x + d / 2 + 8, y0 + d / 2 - 6, 'N_1', C.sig, 'start');
        if (v.n > 14) s += say(x + d + 9, 105, 'N_2', C.sig, 'start');
        return s + say(x, 194, t('forces, one after another', 'forțele, una după alta'), C.soft, 'middle', 13);
      },
      out(v) { const n1 = (100 - v.n) / Math.SQRT2; return `2 · ${nf(n1, 1)} · cos 45° + ${nf(v.n)} = <b>100 kN</b> ✓ ${t('in balance', 'echilibru')}`; },
    };
    V['10.4'] = { // α = 45°; Δl2 = d, Δl1 = d·cos α; drawn ×20
      h: 225, c: [range('d', ['Joint drops', 'Nodul coboară'], 0, 2, .05, 1.4, v => nf(v.d, 2) + ' mm')], play: [{ d: 0 }, { d: 2 }, { d: 1.4 }],
      draw(v) {
        const g = geo(190, 24, 108, 45), [ox, oy] = g.O, J = [ox, oy + v.d * 20], L1 = 108 * Math.SQRT2;
        let s = ceil(60, 320, 24) + g.A.map(a => line(...a, ...g.O, C.soft, 1.4, '5 4')).join('') + bars(g, [6, 6, 6], J);
        for (const i of [0, 1, 2]) { const a = g.A[i], u = U(a, J), l0 = i === 1 ? 108 : L1, p = [a[0] + u[0] * l0, a[1] + u[1] * l0]; if (v.d > .05) { s += line(...p, ...J, C.mov, 6); if (i !== 1) { const p0 = Math.atan2(g.O[0] - a[0], g.O[1] - a[1]), p1 = Math.atan2(J[0] - a[0], J[1] - a[1]); s += path(Array.from({ length: 13 }, (_, j) => { const f = mix(p0, p1, j / 12); return [a[0] + L1 * Math.sin(f), a[1] + L1 * Math.cos(f)]; }), C.ink, 1.6); } } }
        s += dot(ox, oy, 4, C.soft, '#fff') + dot(...J, 5, C.ink, '#fff') + say(ox + 16, oy + 5, 'O', C.ink) + (v.d > .4 ? say(J[0] + 14, J[1] + 22, 'O′', C.mov) : '');
        return s + arrow(J[0], J[1] + 6, J[0], J[1] + 36, C.ink, 3) + say(J[0] - 10, J[1] + 32, 'P', C.ink, 'end') + (v.d > .6 ? say(J[0] - 34, J[1] - 2, 'Δl_1', C.mov) + say(J[0] + 36, J[1] - 2, 'Δl_1', C.mov) : '');
      },
      out: v => v.d < .03 ? t('No load yet: the three bars meet at O.', 'Încă fără sarcină: cele trei bare se întâlnesc în O.') : `${sub('Δl', 2)} = ${nf(v.d, 2)} mm · ${sub('Δl', 1)} = ${sub('Δl', 3)} = ${nf(v.d * Math.SQRT1_2, 2)} mm · ${t('all meet at O′', 'toate ajung în O′')}`,
    };
    V['10.5'] = {
      h: 216, c: [range('a', 'α', 0, 75, 1, 45, v => nf(v.a) + '°')], play: [{ a: 0 }, { a: 75 }, { a: 45 }],
      draw(v) {
        const s = Math.sin(rad(v.a)), c = Math.cos(rad(v.a)), O = [208, 36], J = [208, 186], D = 150, F = [J[0] - D * c * s, J[1] - D * c * c], L = Math.min(215, 172 / c, v.a ? 196 / s : 999);
        const back = [J[0] - L * s, J[1] - L * c], n = [-c, s], M = [(F[0] + J[0]) / 2, (F[1] + J[1]) / 2];
        let g = line(208, 6, ...J, C.body, 11) + line(...back, ...J, C.body, 11) + line(208, 6, ...J, C.edge, 1) + line(...back, ...J, C.edge, 1);
        g += poly([O, J, F], C.mov, 'none', 0, '', .13) + line(...O, ...F, C.ink, 1.6, '5 4') + line(...O, ...J, C.mov, 4.5) + line(...F, ...J, C.sig, 4.5);
        if (v.a > 6) { const u = [s, c], w = [c, -s], k = 9, p = (a, b) => [F[0] + u[0] * a + w[0] * b, F[1] + u[1] * a + w[1] * b]; g += path([p(k, 0), p(k, k), p(0, k)], C.ink, 1.3); }
        if (v.a > 4) g += arc(...J, 34, 90, 90 + v.a, C.ink, 1.6) + say(J[0] - 48 * Math.sin(rad(v.a / 2)), J[1] - 48 * Math.cos(rad(v.a / 2)) + 4, 'α', C.ink, 'middle', 14);
        g += dot(...O, 4, C.ink) + dot(...J, 4, C.ink) + dot(...F, 4, C.ink) + say(222, 34, 'O', C.ink, 'start') + say(222, 198, 'O′', C.ink, 'start') + (v.a > 8 ? say(F[0] - 11, F[1] - 9, 'O″', C.ink, 'end') : '') + say(218, 108, 'Δl_2', C.mov, 'start') + say(M[0] + n[0] * 20 - 4, M[1] + n[1] * 20 + 10, 'Δl_1', C.sig, 'end');
        return g + rect(292, 186 - 120, 24, 120, C.mov, 'none') + rect(338, 186 - 120 * c, 24, 120 * c, C.sig, 'none') + line(284, 186, 370, 186, C.ink, 1.6) + say(304, 204, 'Δl_2', C.mov) + say(350, 204, 'Δl_1', C.sig);
      },
      out: v => `${sub('Δl', 1)} = ${sub('Δl', 2)} · cos ${nf(v.a)}° = <b>${nf(Math.cos(rad(v.a)), 2)} · ${sub('Δl', 2)}</b>`,
    };
    V['10.6'] = { // zoom on the joint: OO′ keeps its size on screen, r = drop / length of bar 2
      h: 232, c: [range('r', ['Real drop', 'Coborârea reală'], .1, 60, .1, 45, v => nf(v.r, 1) + t(' % of l', ' % din l'))], play: [{ r: 60 }, { r: .1 }, { r: 45 }, { r: .1 }],
      at(v) { const D = 140, l = D / (v.r / 100), a = rad(45), O = [250, 56], J = [250, 56 + D], A = [O[0] - l * Math.tan(a), O[1] - l], l1 = l / Math.cos(a), l1n = Math.hypot(l * Math.tan(a), l + D), a1 = Math.atan(l * Math.tan(a) / (l + D)); return { D, a, a1, O, J, A, l1, ratio: (l1n - l1) / D, u: [Math.sin(a1), Math.cos(a1)], d1: l1n - l1 }; },
      draw(v) {
        const q = this.at(v), { O, J, A, u } = q, back = d => [J[0] - u[0] * d, J[1] - u[1] * d], B = back(q.d1), F = back(q.D * Math.cos(q.a1)), top = Math.min(188 / u[1], 238 / u[0]);
        let g = line(O[0] - 48, 8, ...O, C.soft, 1.6, '5 4') + line(250, 8, ...O, C.soft, 1.6, '5 4') + line(...back(top), ...J, C.edge, 3) + line(...O, ...J, C.edge, 3);
        g += poly([O, J, F], C.mov, 'none', 0, '', .1) + line(...B, ...J, C.sig, 5) + line(...O, ...F, C.ink, 2.2) + path(Array.from({ length: 31 }, (_, i) => { const f = mix(q.a, q.a1, i / 30); return [A[0] + q.l1 * Math.sin(f), A[1] + q.l1 * Math.cos(f)]; }), C.mov, 3);
        g += dot(...O, 4, C.ink) + dot(...J, 4, C.ink) + dot(...F, 3, C.ink) + dot(...B, 4, C.mov) + say(262, 54, 'O', C.ink, 'start') + say(262, J[1] + 6, 'O′', C.ink, 'start');
        return g + line(14, 170, 38, 170, C.mov, 3) + say(46, 175, t('arc', 'arc'), C.mov, 'start', 14) + line(14, 193, 38, 193, C.ink, 2.2) + say(46, 198, t('perpendicular', 'perpendiculară'), C.ink, 'start', 14) + line(14, 216, 38, 216, C.sig, 5) + say(46, 221, 'Δl_1', C.sig, 'start', 14);
      },
      out(v) { const q = this.at(v), a1 = q.a1 * 180 / Math.PI; return `α: 45° → ${nf(a1, v.r < 3 ? 2 : 1)}° · ${sub('Δl', 1)}/${sub('Δl', 2)} = <b>${nf(q.ratio, 3)}</b> (cos 45° = ${nf(Math.SQRT1_2, 3)})`; },
    };
    V['10.7'] = {
      h: 218, c: [range('k', sub('E', 1) + sub('A', 1) + ' / ' + sub('E', 2) + sub('A', 2), .25, 4, .25, 1, v => nf(v.k, 2))], play: [{ k: .25 }, { k: 4 }, { k: 2 }],
      draw(v) {
        const g = geo(105, 46, 92, 45), w = 7 * Math.sqrt(v.k), n1 = v.k * .5;
        let s = ceil(6, 206, 46) + bars(g, [w, 7, w]) + [n1, 1, n1].map((n, i) => pull(g, i, n * 55)).join('') + load(105, 145, 36);
        const col = (x, h, c, lab) => rect(x, 176 - h, 22, h, c, 'none') + say(x + 11, 193, lab, C.soft, 'middle', 14);
        s += col(230, 66, C.mov, '2') + col(256, 66 * Math.SQRT1_2, C.mov, '1') + col(310, 66, C.sig, '2') + col(336, 66 * n1, C.sig, '1') + line(224, 176, 284, 176, C.ink, 1.6) + line(304, 176, 364, 176, C.ink, 1.6);
        return s + say(254, 212, t('stretch Δl', 'lungire Δl'), C.mov, 'middle', 14) + say(334, 212, t('force N', 'efort N'), C.sig, 'middle', 14) + say(18, 100, '1') + say(114, 68, '2') + say(192, 100, '3');
      },
      out: v => `${sub('N', 1)} = ${sub('N', 2)} · ${nf(v.k, 2)} · cos²45° = <b>${nf(v.k * .5, 2)} · ${sub('N', 2)}</b>`,
    };
    V['10.8'] = { // α = 45°, so E1A1/E2A2 = λ / cos³α
      h: 210, c: [range('l', 'λ', 0, 2, .05, .5, v => nf(v.l, 2))], play: [{ l: 0 }, { l: 2 }, { l: .5 }],
      draw(v) {
        const g = geo(110, 34, 92, 45), k = v.l * 2 ** 1.5, w = k < .02 ? 0 : 3 + 4.5 * Math.sqrt(k), n2 = 1 / (1 + 2 * v.l), n1 = v.l * n2 * Math.SQRT2;
        let s = ceil(12, 208, 34) + bars(g, [w, 7, w]) + [n1, n2, n1].map((n, i) => pull(g, i, n * 100)).join('') + load(110, 133, 40);
        let y = 180; for (const [f, o, lab] of [[v.l * n2, .35, '1'], [n2, .75, '2'], [v.l * n2, .35, '3']]) { const h = 150 * f; y -= h; if (h > .3) s += rect(262, y, 46, h, C.sig, '#fff', 1.4, '', o); if (h > 16) s += say(285, y + h / 2 + 5, lab, C.ink) + say(316, y + h / 2 + 5, nf(f * 100) + ' %', C.ink, 'start', 14); }
        return s + rect(262, 30, 46, 150, 'none', C.ink, 1.6) + say(285, 22, 'P = 100 kN', C.ink, 'middle', 14) + say(285, 200, t('vertical shares', 'părți verticale'), C.soft, 'middle', 13);
      },
      out: v => { const n2 = 100 / (1 + 2 * v.l); return `${sub('N', 2)} = 100 / (1 + 2 · ${nf(v.l, 2)}) = <b>${nf(n2)} kN</b> · ${sub('N', 1)} = ${sub('N', 3)} = ${nf(v.l * n2 * Math.SQRT2)} kN`; },
    };
    V['10.9'] = {
      h: 214, c: [range('a', sub('A', 1) + ' = ' + sub('A', 3), 100, 1000, 50, 400, v => nf(v.a) + ' mm²'), range('b', sub('A', 2), 100, 1000, 50, 400, v => nf(v.b) + ' mm²')], play: [{ a: 400, b: 400 }, { a: 1000 }, { a: 400 }, { b: 1000 }, { b: 100 }, { b: 400 }],
      draw(v) {
        const g = geo(190, 40, 115, 45), s = solve(45, v.a / v.b), w = x => 2 + Math.sqrt(x) * .42;
        return ceil(50, 330, 40) + bars(g, [w(v.a), w(v.b), w(v.a)]) + [s.n1, s.n2, s.n1].map((n, i) => pull(g, i, n * 110)).join('') + load(190, 160, 42)
          + say(94, 112, `N_1 = ${nf(s.n1 * 100)} kN`, C.sig, 'end') + say(182, 62, `N_2 = ${nf(s.n2 * 100)} kN`, C.sig, 'end') + say(286, 112, `N_3 = ${nf(s.n1 * 100)} kN`, C.sig, 'start');
      },
      out: v => { const s = solve(45, v.a / v.b); return `P = 100 kN · ${sub('N', 1)} = ${sub('N', 3)} = <b>${nf(s.n1 * 100, 1)}</b> · ${sub('N', 2)} = <b>${nf(s.n2 * 100, 1)} kN</b>`; },
    };
    V['10.10'] = { // α = 45°, same steel, R = 210 MPa
      h: 180, c: [range('P', 'P', 0, 300, 10, 150, v => nf(v.P) + ' kN'), range('a', sub('A', 1), 300, 1000, 50, 500, v => nf(v.a) + ' mm²'), range('b', sub('A', 2), 300, 1000, 50, 500, v => nf(v.b) + ' mm²')],
      play: [{ P: 0, a: 500, b: 500 }, { P: 220 }, { b: 800 }, { P: 150, b: 500 }],
      f(v) { const s = solve(45, v.a / v.b); return [s.n1 * v.P * 1000 / v.a, s.n2 * v.P * 1000 / v.b]; },
      draw(v) {
        return this.f(v).map((s, i) => {
          const x = 100 + i * 180, y = 112, a = 180 - 180 * Math.min(1, s / 420), q = rad(a), bad = s > 210;
          return arc(x, y, 68, 180, 90, C.line, 12) + arc(x, y, 68, 90, 0, C.sig, 12) + line(x, y - 58, x, y - 80, C.ink, 2.4) + say(x, y - 87, 'R', C.ink) + arrow(x, y, x + 60 * Math.cos(q), y - 60 * Math.sin(q), C.ink, 3.4) + dot(x, y, 5, C.ink)
            + say(x, y + 28, `σ_${i + 1} = ${nf(s)} MPa`, bad ? C.sig : C.ink) + say(x, y + 50, i ? t('middle bar', 'bara din mijloc') : t('side bar', 'bara laterală'), C.soft, 'middle', 13);
        }).join('');
      },
      out(v) { const [a, b] = this.f(v), ok = a <= 210 && b <= 210; return `R = 210 MPa · ${ok ? t('both bars are safe ✓', 'ambele bare rezistă ✓') : `<b>${a > 210 && b > 210 ? t('both bars fail', 'ambele bare cedează') : b > 210 ? t('the middle bar fails', 'cedează bara din mijloc') : t('the side bars fail', 'cedează barele laterale')}</b>`}`; },
    };
  }
});
VIZ.add((V, { C, r, t, nf, sub, rad, mix, line, path, poly, rect, circle, dot, arrow, say, floor, axes, range, pick, push }) => {
  { // concrete E_c, A_c, R_c (RO: E_b…); steel E_r, A_r, R_r (RO: E_a…)
    const ST = '#8b95a5', CO = '#dcd7cc', ce = () => t('c', 'b'), re = () => t('r', 'a'), steel = () => t('steel', 'oțel'), conc = () => t('concrete', 'beton');
    const load = (x, y, len, lab) => len < 3 ? '' : arrow(x, y - len, x, y, C.ink, 3) + (lab ? say(x + 9, y - len + 13, lab, C.ink, 'start') : '');
    const gauge = (x, u, lab, val) => { const h = 100 * Math.min(1.35, u), bad = u > 1.001; return rect(x - 19, 175 - 135, 38, 135, '#fff', C.line) + (h > .5 ? rect(x - 19, 175 - h, 38, h, bad ? C.sig : ST, 'none') : '') + line(x - 27, 75, x + 27, 75, C.ink, 2, '5 3') + say(x + 31, 80, 'R', C.ink, 'start', 14) + say(x, 193, lab, C.ink, 'middle', 14) + say(x, 210, val, bad ? C.sig : C.soft, 'middle', 13); };

    V['11.1'] = { // k concrete 200 kN/mm, steel 400 kN/mm; drawn ×30
      h: 215, c: [pick('pl', '', [['on', 'One plate', 'O singură placă'], ['off', 'Separate', 'Separat']]), range('P', 'P', 0, 600, 20, 450, v => nf(v.P) + ' kN')], play: [{ pl: 'off', P: 0 }, { P: 600 }, { pl: 'on' }, { P: 0 }, { P: 450 }],
      f: v => v.pl === 'on' ? [v.P / 600, v.P / 600] : [v.P / 2 / 200, v.P / 2 / 400],
      draw(v) {
        const [a, b] = this.f(v), y1 = 72 + a * 30, y2 = 72 + b * 30;
        let g = rect(75, y1, 74, 190 - y1, CO) + rect(232, y2, 26, 190 - y2, ST, C.ink) + floor(40, 320, 190) + line(52, 72, 300, 72, C.soft, 1.3, '5 4') + say(112, 210, conc()) + say(245, 210, steel());
        if (v.pl === 'on') g += rect(58, y1 - 14, 224, 14, '#c3cad4', C.ink) + load(178, y1 - 14, v.P && 20 + v.P / 24, 'P');
        else g += rect(70, y1 - 12, 84, 12, '#c3cad4', C.ink) + rect(215, y2 - 12, 60, 12, '#c3cad4', C.ink) + load(112, y1 - 12, v.P && 18 + v.P / 48, 'P/2') + load(245, y2 - 12, v.P && 18 + v.P / 48, 'P/2');
        const d = (x, y, x0) => y - 72 > 3 ? line(x0, y, x + 6, y, C.mov, 1.2, '3 3') + arrow(x, 72, x, y, C.mov, 2.2) : '';
        return g + d(312, y1, 160) + d(336, y2, 278) + say(312, 62, 'Δl_' + ce(), C.mov, 'middle', 14) + say(350, 62, 'Δl_' + re(), C.mov, 'middle', 14);
      },
      out(v) { const [a, b] = this.f(v); return `${sub('Δl', ce())} = ${nf(a, 2)} mm · ${sub('Δl', re())} = ${nf(b, 2)} mm · ${v.P < 1 ? t('no load', 'fără sarcină') : Math.abs(a - b) < .001 ? `<b>${t('equal', 'egale')}</b>` : t('different', 'diferite')}`; },
    };
    const spring = (x, y0, y1, w, th) => path([[x, y0], ...Array.from({ length: 12 }, (_, i) => [x + (i % 2 ? w : -w), mix(y0 + 5, y1 - 5, (i + .5) / 12)]), [x, y1]], C.edge, th);
    V['11.2'] = {
      h: 228, c: [range('k', ['Spring 2', 'Arcul 2'], .25, 4, .25, 3, v => '× ' + nf(v.k, 2)), range('P', 'P', 0, 100, 5, 80, v => nf(v.P) + ' kN')], play: [{ k: 1, P: 0 }, { P: 80 }, { k: 4 }, { k: .25 }, { k: 3 }],
      draw(v) {
        const y = 62 + v.P * .5 / (1 + v.k), N = [v.P / (1 + v.k), v.P * v.k / (1 + v.k)];
        let g = floor(40, 340, 170) + line(48, 62, 332, 62, C.soft, 1.2, '5 4') + spring(110, y, 170, 22, 2.6) + spring(240, y, 170, 22, 2.6 * Math.sqrt(v.k)) + rect(66, y - 12, 232, 12, '#c3cad4', C.ink) + load(182, y - 12, v.P && 18 + v.P * .2, 'P');
        N.forEach((n, i) => { const x = i ? 282 : 68; if (n > 1) g += arrow(x, y + 4 + n * .65, x, y + 2, C.neg, 3.2); g += say(i ? 240 : 110, 196, `N_${i + 1} = ${nf(n, 1)} kN`, C.neg) + say(i ? 240 : 110, 217, `${t('spring', 'arcul')} ${i + 1}`, C.soft, 'middle', 13); });
        return g;
      },
      out: v => `${sub('N', 1)} : ${sub('N', 2)} = 1 : ${nf(v.k, 2)} · ${sub('N', 1)} + ${sub('N', 2)} = <b>${nf(v.P)} kN</b>`,
    };
    V['11.3'] = { // E = 210 and 30 GPa; ε = e·10⁻⁵
      h: 218, c: [range('e', 'ε', 0, 50, 1, 30, v => nf(v.e / 1e5, 5))], play: [{ e: 0 }, { e: 50 }, { e: 30 }],
      draw(v) {
        const x = 50 + v.e * 5, Y = s => 188 - s * 1.5, ss = v.e * 2.1, sc = v.e * .3;
        return axes(50, 188, 372, 12, 'ε', 'σ') + line(50, 188, 300, Y(105), C.ink, 3) + line(50, 188, 300, Y(15), C.edge, 3) + say(310, Y(105) + 5, steel(), C.ink, 'start') + say(310, Y(15) + 5, conc(), C.edge, 'start')
          + (v.e ? line(x, 188, x, Y(ss), C.soft, 1.4, '5 4') + line(50, Y(ss), x, Y(ss), C.sig, 1.2, '4 3') + line(50, Y(sc), x, Y(sc), C.sig, 1.2, '4 3') : '') + dot(x, Y(ss), 6, C.sig) + dot(x, Y(sc), 6, C.sig) + say(x, 207, 'ε', C.soft);
      },
      out: v => `${t('same', 'același')} ε = ${nf(v.e / 1e5, 5)} · σ ${steel()} = <b>${nf(v.e * 2.1)}</b> · σ ${conc()} = <b>${nf(v.e * .3)} MPa</b>`,
    };
    V['11.4'] = {
      h: 236, c: [range('P', 'P', 0, 300, 10, 240, v => nf(v.P) + ' kN'), range('k', ['Middle one', 'Cel din mijloc'], .25, 4, .25, 2, v => nf(v.k, 2) + ' × E·A')], play: [{ P: 0, k: 1 }, { P: 300 }, { k: 4 }, { k: .25 }, { P: 240, k: 2 }],
      f: v => [1, v.k, 1].map(k => v.P * k / (2 + v.k)),
      draw(v) {
        const N = this.f(v), xs = [110, 200, 290], w = [20, 12 + 10 * Math.sqrt(v.k), 20], fill = [CO, ST, CO];
        let g = rect(70, 46, 260, 14, '#c3cad4', C.ink) + load(200, 46, v.P && 18 + v.P * .07, 'P') + line(66, 100, 334, 100, C.sig, 1.6, '6 4') + say(62, 105, t('cut', 'tăietură'), C.sig, 'end', 13);
        N.forEach((n, i) => { g += rect(xs[i] - w[i] / 2, 60, w[i], 40, fill[i], i === 1 ? C.ink : C.edge); if (n > 2) g += arrow(xs[i], 102 + n * .27 + 3, xs[i], 102, C.neg, 3.2); g += say(xs[i] + 12, 126, 'N_' + (i + 1), C.neg, 'start', 14); });
        const k = .92; let x = 60; g += say(50, 196, 'P', C.ink, 'end') + say(50, 222, 'ΣN', C.neg, 'end');
        if (v.P) g += rect(60, 184, v.P * k, 16, C.ink, 'none'); N.forEach((n, i) => { if (n > .5) g += rect(x, 209, n * k, 16, C.neg, '#fff', 1.5, '', i === 1 ? 1 : .55); x += n * k; });
        return g + line(60 + v.P * k, 178, 60 + v.P * k, 232, C.soft, 1.2, '4 3');
      },
      out(v) { const N = this.f(v); return `${N.map(n => nf(n, 1)).join(' + ')} = <b>${nf(v.P)} kN</b> = P`; },
    };
    const mats = v => [[v.E, v.A], [100, 1000], [70, 1000]].slice(0, +v.m), col = [ST, CO, '#eebf92'];
    V['11.5'] = {
      h: 205, c: [pick('m', ['Materials', 'Materiale'], [['3', '3', '3'], ['2', '2', '2']]), range('E', sub('E', 1), 10, 210, 10, 210, v => nf(v.E) + ' GPa'), range('A', sub('A', 1), 200, 2000, 100, 1000, v => nf(v.A) + ' mm²')], play: [{ m: '2', E: 100, A: 1000 }, { E: 210 }, { A: 2000 }, { m: '3', E: 210, A: 1000 }],
      draw(v) {
        const M = mats(v), sum = M.reduce((s, [e, a]) => s + e * a, 0); let x = 18, g = '', a0 = 90;
        M.forEach(([e, a], i) => { const w = a * .04, h = e * .65; g += rect(x, 170 - h, w, h, col[i], C.ink, 1.4) + say(x + Math.max(w / 2, 5), 188, String(i + 1)); x += w + 16; });
        M.forEach(([e, a], i) => { const f = e * a / sum, a1 = a0 - 360 * f, pts = Array.from({ length: 40 }, (_, j) => { const q = rad(mix(a0, a1, j / 39)); return [290 + 68 * Math.cos(q), 100 - 68 * Math.sin(q)]; }), q = rad((a0 + a1) / 2); g += poly([[290, 100], ...pts], col[i], C.ink, 1.4); if (f > .07) g += say(290 + 44 * Math.cos(q), 105 - 44 * Math.sin(q), String(i + 1)); a0 = a1; });
        return g + line(10, 170, 196, 170, C.ink, 1.6) + say(14, 20, t('height E, width A', 'înălțime E, lățime A'), C.soft, 'start', 13) + say(290, 195, t('shares of P', 'părțile din P'), C.soft, 'middle', 13);
      },
      out(v) { const M = mats(v), sum = M.reduce((s, [e, a]) => s + e * a, 0), f = v.E * v.A / sum; return `P = 300 kN · ${t('number 1 gets', 'numărul 1 primește')} ${nf(f * 100)} % → ${sub('N', 1)} = <b>${nf(300 * f)} kN</b>`; },
    };
    V['11.6'] = { // steel A = 1000 mm², E = 210 GPa, R = 210; other A = 5000 mm²
      h: 218, c: [pick('m', ['Steel +', 'Oțel +'], [['c', 'concrete', 'beton'], ['a', 'aluminium', 'aluminiu']]), range('P', 'P', 0, 600, 6, 120, v => nf(v.P) + ' kN')], play: [{ m: 'c', P: 0 }, { P: 360 }, { m: 'a', P: 0 }, { P: 600 }, { m: 'c', P: 144 }],
      f(v) { const [E, R] = v.m === 'c' ? [30000, 12] : [70000, 100], e = v.P * 1000 / (210000 * 1000 + E * 5000); return [210000 * e, 210, E * e, R]; },
      draw(v) { const [a, Ra, b, Rb] = this.f(v), o = v.m === 'c' ? conc() : t('aluminium', 'aluminiu'); return say(190, 20, t('how much of its limit is used', 'cât din limită este folosit'), C.soft, 'middle', 13) + gauge(105, a / Ra, steel(), `σ = ${nf(a)}, R = ${Ra}`) + gauge(275, b / Rb, o, `σ = ${nf(b, 1)}, R = ${Rb}`); },
      out(v) { const [a, Ra, b, Rb] = this.f(v), A = a > Ra + .05, B = b > Rb + .05, o = v.m === 'c' ? t('concrete', 'betonul') : t('aluminium', 'aluminiul'); return A && B ? `<b>${t('both over the limit', 'ambele peste limită')}</b>` : B ? `<b>${o} ${t('is over the limit', 'e peste limită')}</b>` : A ? `<b>${t('steel', 'oțelul')} ${t('is over the limit', 'e peste limită')}</b>` : t('both are safe ✓ (values in MPa)', 'ambele rezistă ✓ (valori în MPa)'); },
    };
    V['11.7'] = { // two pieces 1000 mm long, 10 000 mm², same push; drawn: steel shortening 1 kN = 0.006 px
      h: 215, c: [range('P', ['Push', 'Apăsare'], 0, 1000, 50, 800, v => nf(v.P) + ' kN'), range('E', ['E concrete', 'E beton'], 21, 42, 1, 30, v => nf(v.E) + ' GPa')], play: [{ P: 0, E: 30 }, { P: 1000 }, { E: 21 }, { E: 42 }, { P: 800, E: 30 }],
      draw(v) {
        const a = v.P * .006, b = a * 210 / v.E, piece = (x, d, fill, c, lab, m) => rect(x, 55, 66, 130, 'none', C.soft, 1.2, '5 4') + rect(x, 55 + d, 66, 130 - d, fill, c) + load(x + 33, 55 + d, v.P && 34, 'P') + (d > 3 ? arrow(x + 82, 55, x + 82, 55 + d, C.mov, 2.2) : '') + say(x + 90, 60 + d / 2, m, C.mov, 'start', 14) + say(x + 33, 207, lab);
        return floor(30, 350, 185) + piece(70, a, ST, C.ink, steel(), '1 ×') + piece(230, b, CO, C.edge, conc(), nf(210 / v.E, 1) + ' ×');
      },
      out: v => `n = 210 / ${nf(v.E)} = <b>${nf(210 / v.E, 1)}</b> · Δl: ${nf(v.P / 2100, 2)} mm ${t('and', 'și')} ${nf(v.P / 10 / v.E, 2)} mm`,
    };
    // column section 300 × 300 mm drawn 170 px; bar centres 45 mm from the faces
    const K = 170 / 300, X = 26, Y = 18, pos = n => [[45, 45], [255, 45], [255, 255], [45, 255], [150, 45], [255, 150], [150, 255], [45, 150]].slice(0, n).map(([a, b]) => [X + a * K, Y + b * K]);
    const area = v => +v.n * Math.PI * v.d * v.d / 4;
    V['11.8'] = {
      h: 208, c: [pick('n', ['Bars', 'Bare'], [['4', '4', '4'], ['8', '8', '8']]), range('d', 'Ø', 12, 28, 2, 16, v => nf(v.d) + ' mm')], play: [{ n: '4', d: 12 }, { d: 28 }, { n: '8' }, { n: '4', d: 20 }],
      draw(v) {
        const mu = area(v) / (90000 - area(v)) * 100, y = m => 180 - m * 18;
        let g = rect(X, Y, 170, 170, CO) + rect(X + 16, Y + 16, 138, 138, 'none', C.ink, 1.6) + pos(+v.n).map(p => circle(...p, v.d / 2 * K, ST, C.ink, 1.4)).join('') + say(X + 85, 205, '300 × 300 mm', C.soft, 'middle', 13);
        g += rect(268, y(3), 30, y(1) - y(3), C.tau, 'none', 0, '', .28) + say(290, 201, t('green: usual', 'verde: uzual'), C.tau, 'middle', 13) + line(268, y(0), 268, y(9), C.ink, 1.4);
        for (const m of [0, 1, 3, 6, 9]) g += line(263, y(m), 268, y(m), C.ink, 1.4) + say(258, y(m) + 4, m + ' %', C.soft, 'end', 13);
        return g + arrow(322, y(mu) - 0, 299, y(mu), C.ink, 3) + say(328, y(mu) + 5, 'μ', C.ink, 'start', 17);
      },
      out: v => `μ = ${nf(area(v))} / ${nf(90000 - area(v))} = <b>${nf(area(v) / (90000 - area(v)) * 100, 1)} %</b>`,
    };
    V['11.9'] = {
      h: 208, c: [range('m', ['Turn into concrete', 'Transformă în beton'], 0, 100, 5, 0, v => nf(v.m) + ' %'), range('n', 'n', 5, 10, 1, 7, v => nf(v.n))], play: [{ m: 0 }, { m: 100 }],
      draw(v) {
        const k = v.m / 100, rb = 12.5 * K, R = rb * mix(1, Math.sqrt(v.n), k), c = `rgb(${[139, 149, 165].map((a, i) => Math.round(mix(a, [190, 180, 158][i], k)))})`;
        return rect(X, Y, 170, 170, CO) + pos(4).map(p => circle(...p, R, c, C.ink, 1.4, k > .5 ? '4 3' : '') + (k > .1 ? circle(...p, rb, 'none', C.soft, 1, '2 2') : '')).join('') + say(X + 85, 205, t('4 bars Ø25', '4 bare Ø25'), C.soft, 'middle', 13)
          + say(290, 80, k < .5 ? steel() : conc(), k < .5 ? C.ink : C.edge) + say(290, 110, k < .5 ? `A_${re()} = 1964` : `n·A_${re()} = ${nf(v.n * 1964)}`, C.ink) + say(290, 132, 'mm²', C.soft, 'middle', 13);
      },
      out: v => v.m < 50 ? `${t('steel', 'oțel')} 1964 mm² + ${conc()} 88036 mm²` : `(1 + n·μ)·${sub('A', ce())} = 88036 + ${nf(v.n)} · 1964 = <b>${nf(88036 + v.n * 1964)} mm²</b>`,
    };
    V['11.10'] = { // A_c = 88743, A_r = 1257 (4 Ø20), n = 7, R_c = 12, R_r = 210 MPa
      h: 218, c: [range('P', 'P', 0, 1600, 20, 1000, v => nf(v.P) + ' kN')], play: [{ P: 0 }, { P: 1600 }, { P: 1000 }],
      draw(v) {
        const s = v.P * 1000 / 97542, d = v.P * .006;
        let g = floor(14, 126, 195) + rect(35, 55 + d, 70, 140 - d, CO); for (const x of [46, 94]) g += line(x, 60 + d, x, 190, C.ink, 4); for (let y = 75; y < 190; y += 24) g += line(46, y, 94, y, C.ink, 1.3);
        return g + rect(28, 45 + d, 84, 10, '#c3cad4', C.ink) + load(70, 45 + d, v.P && 18 + v.P * .011, 'P') + gauge(195, s / 12, conc(), `σ_${ce()} = ${nf(s, 1)}`) + gauge(305, 7 * s / 210, steel(), `σ_${re()} = ${nf(7 * s)}`);
      },
      out(v) { const s = v.P * 1000 / 97542; return `${sub('σ', ce())} = ${nf(s, 1)} ${s > 12 ? '&gt; 12 ✗' : '≤ 12 ✓'} · ${sub('σ', re())} = 7 · ${nf(s, 1)} = ${nf(7 * s)} ${7 * s > 210 ? '&gt; 210 ✗' : '≤ 210 ✓'} MPa`; },
    };
    V['11.11'] = {
      h: 225, c: [pick('s', '', [['no', 'No stirrups', 'Fără etrieri'], ['yes', 'With stirrups', 'Cu etrieri']]), range('P', ['Load', 'Sarcina'], 0, 100, 5, 90, v => nf(v.P) + ' %')], play: [{ s: 'no', P: 0 }, { P: 100 }, { s: 'yes', P: 0 }, { P: 100 }],
      draw(v) {
        const k = v.P / 100, d = k * 6, top = 50 + d, b = v.s === 'no' ? 46 * k ** 3 : 0, W = y => Math.sin(Math.PI * (y - top) / (200 - top)), bar = s => Array.from({ length: 25 }, (_, i) => { const y = mix(top, 200, i / 24); return [190 + s * (36 + b * W(y)), y]; });
        let g = floor(90, 290, 200) + rect(138, top, 104, 200 - top, CO);
        if (b > 9) for (const s of [-1, 1]) { g += poly([[190 + s * 52, 95], [190 + s * (52 + b * .55), 112], [190 + s * (52 + b * .65), 132], [190 + s * 52, 155]], CO, C.plas, 2) + path([[190 + s * 52, 85], [190 + s * 40, 104], [190 + s * 48, 118], [190 + s * 36, 140]], C.plas, 2); }
        if (v.s === 'yes') for (let y = top + 14; y < 198; y += 24) g += line(153, y, 227, y, C.ink, 2.4);
        g += path(bar(-1), C.ink, 5) + path(bar(1), C.ink, 5) + rect(130, top - 10, 120, 10, '#c3cad4', C.ink) + load(190, top - 10, k && 18 + k * 18, 'P');
        if (b > 14) g += arrow(150 - b * .4, 125, 128 - b, 125, C.mov, 2.6) + arrow(230 + b * .4, 125, 252 + b, 125, C.mov, 2.6);
        return g + say(190, 219, v.s === 'yes' ? t('stirrups', 'etrieri') : t('long bars only', 'doar bare longitudinale'), C.soft, 'middle', 13);
      },
      out: v => v.P < 5 ? t('No load: the bars are straight.', 'Fără sarcină: barele sunt drepte.') : v.s === 'yes' ? t('The loops hold the bars straight. They keep working.', 'Buclele țin barele drepte. Ele lucrează în continuare.') : v.P < 60 ? t('Small load: the concrete still holds the bars.', 'Sarcină mică: betonul încă ține barele.') : t('The bars bow outwards and break the concrete cover.', 'Barele se curbează în afară și rup stratul de beton.'),
    };
    V['11.12'] = {
      h: 188, c: [range('m', 'μ', .5, 5, .5, 3, v => nf(v.m, 1) + ' %'), range('n', 'n', 5, 10, 1, 7, v => nf(v.n))], play: [{ m: .5, n: 7 }, { m: 5 }, { m: 3 }],
      f: v => [v.m / 100 / (1 + v.m / 100), v.n * v.m / 100 / (1 + v.n * v.m / 100)],
      draw(v) {
        return this.f(v).map((f, i) => {
          const y = 40 + i * 92, w = 300 * f, c = i ? C.tau : C.sig;
          return say(20, y - 10, i ? t('shared by E·A', 'împărțit după E·A') : t('shared by area', 'împărțit după arii'), c, 'start') + rect(20, y, 300 - w, 30, CO) + rect(320 - w, y, w, 30, ST, C.ink) + say(20 + (300 - w) / 2, y + 20, `${conc()} ${nf(1000 * (1 - f))}`, C.ink, 'middle', 14) + say(320, y + 49, `${steel()} ${nf(1000 * f)} kN`, C.ink, 'end', 14)
            + (i ? path([[338, y + 16], [346, y + 25], [362, y + 4]], C.tau, 4) : line(340, y + 5, 360, y + 25, C.sig, 4) + line(360, y + 5, 340, y + 25, C.sig, 4));
        }).join('');
      },
      out(v) { const [a, b] = this.f(v); return `P = 1000 kN · ${t('steel really takes', 'oțelul preia de fapt')} <b>${nf(b / a, 1)} ×</b> ${t('more', 'mai mult')}`; },
    };
  }
});
VIZ.add((V, { C, r, t, nf, sub, rad, mix, line, path, poly, rect, circle, head, arrow, arc, say, dim, dimV, sec, range, pick }) => {
  { // R = 210 MPa: rivet shear 0.8R = 168 (RO R_f^n), bearing 2R = 420 (RO R_p^n)
    const ST = '#8b95a5', Rs = () => t('R<sub>s</sub><sup>r</sup>', 'R<sub>f</sub><sup>n</sup>'), sb = () => sub('σ', t('b', 'p')), Rb = () => t('R<sub>b</sub><sup>r</sup>', 'R<sub>p</sub><sup>n</sup>');
    const shear = d => Math.PI * d * d / 4 * 168 / 1000, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
    // rivet head: side = −1 above y, 1 below
    const cap = (x, y, w, side, fill = ST) => poly(Array.from({ length: 17 }, (_, i) => { const a = Math.PI * i / 16; return [x - w * Math.cos(a), y + side * w * .7 * Math.sin(a)]; }), fill, C.ink, 1.6);
    const ok = (v, R) => v > R + .05 ? `&gt; ${R} ✗` : `≤ ${R} ✓`;

    V['12.1'] = {
      h: 208, c: [pick('h', '', [['1', 'One head', 'Un cap'], ['2', 'Two heads', 'Două capete']]), range('F', ['Pull', 'Trage'], 0, 100, 5, 0, v => nf(v.F) + ' %')], play: [{ h: '1', F: 0 }, { F: 70 }, { h: '2', F: 0 }, { F: 100 }, { F: 0 }],
      draw(v) {
        const up = v.h === '1' ? v.F * .36 : 0, two = v.h === '2';
        let g = rect(50, 90, 240, 34) + rect(50, 124, 240, 34) + rect(132, 90, 46, 68, '#f8fafc', C.edge, 1);
        g += rect(132, 90 - up, 46, two ? 68 : 80, ST, C.ink) + cap(155, 90 - up, 38, -1) + (two ? cap(155, 158, 38, 1) : '');
        if (v.F) g += arrow(155, 62 - up, 155, 62 - up - 12 - v.F * .1, C.ink, 3.4);
        g += say(215, 72, t('head', 'cap'), C.ink, 'start') + line(212, 68, 180, 76 - up, C.soft, 1.2) + say(215, 193, t('rod', 'tijă'), C.ink, 'start') + line(212, 186, 170, 145 - up * .7, C.soft, 1.2);
        return g + dim(132, 178, 186, 'd') + say(300, 126, t('plates', 'piese'), C.soft, 'start', 14);
      },
      out: v => v.h === '1' ? v.F > 2 ? t('With one head the rivet slides out.', 'Cu un singur cap, nitul iese.') : t('Just inserted: one head only.', 'Abia introdus: are un singur cap.') : t(`Two heads: it cannot come out. ${sub('d', 'rivet')} = ${sub('d', 'hole')}`, `Două capete: nu mai iese. ${sub('d', 'nit')} = ${sub('d', 'gol')}`),
    };
    V['12.2'] = {
      h: 220, c: [range('s', ['Step', 'Etapa'], 0, 3, .05, 0, v => nf(clamp(Math.ceil(v.s - .001), 1, 3)))], play: [{ s: 0 }, { s: 1 }, { s: 2 }, { s: 3 }],
      draw(v) {
        const s = v.s, a = clamp(s, 0, 1), b = clamp(s - 1, 0, 1), c = clamp(s - 2, 0, 1), x = 190, hole = 88 + 68 * a;
        let g = rect(60, 88, 260, 34) + rect(60, 122, 260, 34) + (a > 0 ? rect(x - 22, 88, 44, hole - 88, '#f8fafc', C.edge, 1) : '');
        if (s <= 1) { const y = a < .02 ? 70 : hole; g += rect(x - 20, y - 52, 40, 40, ST, C.ink) + poly([[x - 20, y - 12], [x + 20, y - 12], [x, y]], ST, C.ink) + line(x - 20, y - 42, x + 20, y - 30, C.ink, 1.3) + line(x - 20, y - 28, x + 20, y - 16, C.ink, 1.3); }
        else { // shank 26 px longer than the pack is turned into the second head
          const y = mix(40, 88, b), end = y + 68 + 28 * (1 - c);
          g += rect(x - 22, y, 44, end - y, ST, C.ink) + cap(x, y, 36, -1) + (c > 0 ? cap(x, 156, 22 + 14 * c, c) : '');
          if (c > 0) { const h = 156 + Math.max(28 * (1 - c), 25 * c) + 4; g += rect(x - 34, h, 68, 16, C.ink, C.ink) + arrow(x, h + 36, x, h + 18, C.ink, 3.4); }
        }
        return g;
      },
      out: v => v.s < .02 ? t('Two plates, ready.', 'Două piese, pregătite.') : v.s <= 1 ? t('1. Drill one hole through all the plates.', '1. Se dă gaura prin tot pachetul.') : v.s <= 2 ? t('2. Put in the rivet, which has one head.', '2. Se introduce nitul, care are un cap.') : t('3. Form the second head, cold or hot.', '3. Se formează al doilea cap, la rece sau la cald.'),
    };
    V['12.3'] = { // d = 20 mm, A = 314 mm², breaks at 168 MPa (52.8 kN)
      h: 190, c: [range('N', 'N', 0, 70, 1, 40, v => nf(v.N) + ' kN')], play: [{ N: 0 }, { N: 52 }, { N: 70 }, { N: 40 }],
      draw(v) {
        const cut = v.N * 1000 / 314.16 > 168, e = cut ? 30 : v.N * .05, x = 190, n = v.N * .45;
        let g = rect(62 - e, 62, 180, 34) + rect(138 + e, 96, 180, 34);
        g += rect(x - 22 - e, 62, 44, 34, ST, C.ink) + cap(x - e, 62, 36, -1) + rect(x - 22 + e, 96, 44, 34, ST, C.ink) + cap(x + e, 130, 36, 1);
        if (v.N) g += arrow(62 - e, 79, 62 - e - 8 - v.N * .35, 79, C.ink, 3.4) + arrow(318 + e, 113, 318 + e + 8 - 0 + v.N * .35 - 4, 113, C.ink, 3.4) + say(Math.max(12, 56 - e - v.N * .3), 68, 'N', C.ink) + say(Math.min(368, 324 + e + v.N * .3), 136, 'N', C.ink);
        if (cut) g += line(x - 22 - e, 96, x + 22 - e, 96, C.plas, 4) + line(x - 22 + e, 96, x + 22 + e, 96, C.plas, 4);
        else g += line(x - 30, 96, x + 30, 96, C.tau, 1.4, '4 3') + arrow(x - n / 2, 89, x + n / 2, 89, C.tau, 3) + arrow(x + n / 2, 103, x - n / 2, 103, C.tau, 3) + (v.N > 8 ? say(x + 38, 90, 'τ', C.tau, 'middle', 18) : '');
        return g + say(190, 182, cut ? t('cut', 'tăiat') : t('side view', 'vedere din lateral'), cut ? C.plas : C.soft, 'middle', 14);
      },
      out: v => { const s = v.N * 1000 / 314.16; return `τ = ${nf(v.N)} kN / 314 mm² = <b>${nf(s)} MPa</b> ${s > 168 ? '&gt;' : '≤'} ${Rs()} = 168 · ${s > 168 ? t('the rod is cut', 'tija se taie') : t('it holds', 'rezistă')}`; },
    };
    V['12.4'] = { // d = 20, t = 8: bearing limit 420 · 160 = 67 kN
      h: 205, c: [range('N', 'N', 0, 100, 1, 40, v => nf(v.N) + ' kN')], play: [{ N: 0 }, { N: 67 }, { N: 100 }, { N: 50 }],
      draw(v) {
        const e = v.N * .05 + Math.max(0, v.N - 67) * .9, x = 150, y = 104, R = 38, over = v.N > 67;
        const half = (cx, a0) => Array.from({ length: 19 }, (_, i) => { const a = rad(a0 + i * 10); return [cx + R * Math.cos(a), y - R * Math.sin(a)]; });
        let g = rect(44 + e, 36, 250, 136) + poly([...half(x, 90), ...half(x + e, -90)], '#f8fafc', C.edge) + circle(x, y, R, ST, C.ink);
        if (over) g += path(half(x, 90), C.plas, 5);
        if (v.N) for (const a of [-50, -25, 0, 25, 50]) { const c = Math.cos(rad(a)), s = Math.sin(rad(a)), L = (10 + v.N * .22) * c; g += arrow(x - R * c + L, y - R * s, x - R * c, y - R * s, over ? C.plas : C.neg, 2.4); }
        if (v.N) g += arrow(294 + e, y, 310 + e + v.N * .12, y, C.ink, 3.4) + say(312 + e, y - 12, 'N', C.ink);
        return g + say(x + 4, y + 5, t('rod', 'tijă'), '#fff', 'start', 14) + say(190, 24, t('plate, seen from above', 'piesa, văzută de sus'), C.soft, 'middle', 13) + (over ? say(190, 196, t('the hole is oval', 'gaura e ovală'), C.plas, 'middle', 14) : '');
      },
      out: v => { const s = v.N * 1000 / 160; return `${sb()} = ${nf(v.N)} kN / (20 · 8 mm²) = <b>${nf(s)} MPa</b> ${s > 420 ? '&gt;' : '≤'} ${Rb()} = 420`; },
    };
    V['12.5'] = {
      h: 212, c: [range('N', 'N', 0, 200, 10, 120, v => nf(v.N) + ' kN'), range('n', 'n', 1, 5, 1, 3, v => nf(v.n))], play: [{ N: 120, n: 1 }, { n: 5 }, { n: 4 }],
      draw(v) {
        const f = v.N / v.n; let g = rect(40, 10, 268, 192) + say(48, 28, t('seen from above', 'văzut de sus'), C.soft, 'start', 13);
        for (let i = 0; i < v.n; i++) { const y = 106 + (i - (v.n - 1) / 2) * 36; g += circle(222, y, 12, ST, C.ink); if (f) g += arrow(210, y, 210 - f * .55, y, C.sig, 3) + say(204 - f * .55, y + 5, nf(f, f % 1 ? 1 : 0), C.sig, 'end', 14); }
        return g + (v.N ? arrow(308, 106, 318 + v.N * .24, 106, C.ink, 3.6) + say(336, 94, 'N', C.ink) : '');
      },
      out: v => `N / n = ${nf(v.N)} / ${nf(v.n)} = <b>${nf(v.N / v.n, 1)} kN</b> ${t('on every rivet', 'pe fiecare nit')}`,
    };
    const MIN = { p: 3.5, e: 2, s: 1.5 };
    V['12.6'] = { // d = 22 px
      h: 242, c: [pick('w', '', [['p', 'Between', 'Între nituri'], ['e', 'To the end', 'La capăt'], ['s', 'To the side', 'La lateral']]), range('x', ['Distance', 'Distanța'], 1.25, 4, .25, 3.5, v => nf(v.x, 2) + ' d')], play: [{ w: 'p', x: 3.5 }, { x: 1.5 }, { w: 'e', x: 2 }, { x: 1.25 }, { w: 's', x: 1.5 }, { x: 1.25 }],
      draw(v) {
        const D = 22, q = { ...MIN, [v.w]: v.x }, bad = v.x < MIN[v.w], y = 122, x0 = 36 + Math.max(0, 208 - (q.e + q.p) * D) / 2, x1 = x0 + q.e * D, x2 = x1 + q.p * D, H = q.s * D, R = D / 2, col = k => v.w === k ? (bad ? C.plas : C.sig) : C.soft;
        let g = rect(x0, y - H, x2 + 44 - x0, 2 * H) + circle(x1, y, R, ST, C.ink) + circle(x2, y, R, ST, C.ink) + arrow(x2 + 44, y, x2 + 78, y, C.ink, 3.4) + say(x2 + 68, y + 22, 'N', C.ink);
        if (bad) { const tear = (a, b, c, d) => path([[a, b], [mix(a, c, .33) + 3, mix(b, d, .33) - 4], [mix(a, c, .66) - 3, mix(b, d, .66) + 4], [c, d]], C.plas, 3); g += v.w === 'p' ? tear(x1 + R, y, x2 - R, y) : v.w === 'e' ? tear(x1 - R, y - 5, x0, y - 12) + tear(x1 - R, y + 5, x0, y + 12) : tear(x1, y - R, x1 - 4, y - H) + tear(x1, y + R, x1 - 4, y + H); }
        const D1 = y + H + 12; g += line(x1, y, x1, D1 + 5, C.soft, 1, '3 3') + line(x2, y, x2, D1 + 5, C.soft, 1, '3 3') + dim(x1, x2, D1, nf(q.p, q.p === 3.5 ? 1 : 2) + ' d', col('p'));
        g += dim(x0, x1, y - H - 12, '', col('e')) + say((x0 + x1) / 2, y - H - 17, nf(q.e, 2) + ' d', col('e'), 'middle', 14);
        return g + line(x2, y, x2 + 31, y, C.soft, 1, '3 3') + dimV(y - H, y, x2 + 24, '', col('s')) + say(x2 + 36, y - H + 18, `${t('side', 'lateral')} ${nf(q.s, 2)} d`, col('s'), 'start', 14);
      },
      fix(v) { v.x = Math.round(v.x * 4) / 4; },
      out: v => `${t('minimum', 'minim')} ${nf(MIN[v.w], MIN[v.w] % 1 ? 1 : 0)} d · ${v.x < MIN[v.w] ? `<b>${t('too close: the plate tears', 'prea aproape: piesa se rupe')}</b>` : t('enough material ✓', 'destul material ✓')}`,
    };
    V['12.7'] = {
      h: 195, c: [pick('n', ['Plates', 'Piese'], [['3', '3', '3'], ['2', '2', '2'], ['4', '4', '4']]), range('k', ['Pull apart', 'Desfă'], 0, 100, 5, 100, v => nf(v.k) + ' %')], play: [{ n: '2', k: 0 }, { k: 100 }, { n: '3', k: 0 }, { k: 100 }],
      draw(v) {
        const n = +v.n, h = 28, y0 = 95 - n * h / 2, e = v.k * .24; let g = '';
        for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1, y = y0 + i * h, dx = s * e, x = s < 0 ? 66 : 134; g += rect(x + dx, y, 180, h) + rect(175 + dx, y, 30, h, ST, C.ink) + arrow(s < 0 ? 66 + dx : 314 + dx, y + h / 2, (s < 0 ? 66 : 314) + dx + s * 26, y + h / 2, C.ink, 3) + say(s < 0 ? 84 + dx : 296 + dx, y + h / 2 + 5, String(i + 1), C.edge); if (!i) g += cap(190 + dx, y, 26, -1); if (i === n - 1) g += cap(190 + dx, y + h, 26, 1); }
        for (let i = 1; i < n; i++) { const y = y0 + i * h; g += line(146, y, 234, y, C.tau, 3, '6 3'); }
        return g;
      },
      out: v => `${v.n} ${t('plates → the rod is cut in', 'piese → tija se taie în')} ${v.n - 1} ${v.n === '2' ? t('place', 'loc') : t('places', 'locuri')} → <b>${sub('n', 's')} = ${v.n - 1}</b>`,
    };
    const gauge = (x, val, R, lab, lim) => { const h = 110 * Math.min(1.35, val / R), bad = val > R; return rect(x - 16, 24, 32, 149, '#fff', C.line) + rect(x - 16, 173 - h, 32, h, bad ? C.sig : ST, 'none') + line(x - 24, 63, x + 24, 63, C.ink, 2, '5 3') + say(x - 28, 68, lim, C.ink, 'end', 14) + say(x, 193, lab, bad ? C.sig : C.ink, 'middle', 16); };
    V['12.8'] = { // N = 150 kN
      h: 204, c: [range('d', 'd', 14, 26, 3, 20, v => nf(v.d) + ' mm'), range('n', 'n', 1, 8, 1, 4, v => nf(v.n)), range('s', sub('n', 's'), 1, 3, 1, 1, v => nf(v.s))], play: [{ d: 20, n: 2, s: 1 }, { n: 6 }, { n: 4, s: 2 }, { s: 1, d: 26 }, { d: 20 }],
      tau: v => 150000 / (v.n * v.s * Math.PI * v.d * v.d / 4),
      draw(v) {
        let g = say(12, 24, t('all the cut circles', 'toate cercurile tăiate'), C.soft, 'start', 13);
        for (let j = 0; j < v.s; j++) for (let i = 0; i < v.n; i++) g += circle(24 + i * 32, 66 + j * 38, v.d * .57, C.tau, C.ink, 1.4);
        return g + say(12, 193, `n = ${nf(v.n)} ${t('across', 'pe orizontală')}, n_s = ${nf(v.s)} ${t('down', 'pe verticală')}`, C.soft, 'start', 13) + gauge(344, this.tau(v), 168, 'τ', t('R_s', 'R_f'));
      },
      out(v) { const s = this.tau(v); return `τ = 150000 / (${nf(v.n)} · ${nf(v.s)} · ${nf(Math.PI * v.d * v.d / 4)}) = <b>${nf(s)} MPa</b> ${ok(s, 168)}`; },
    };
    V['12.9'] = {
      h: 212, c: [range('a', sub('t', 1) + ' = ' + sub('t', 3), 4, 20, 1, 8, v => nf(v.a) + ' mm'), range('b', sub('t', 2), 4, 30, 1, 20, v => nf(v.b) + ' mm')], play: [{ a: 8, b: 20 }, { b: 10 }, { a: 20 }, { a: 4 }, { a: 8, b: 20 }],
      draw(v) {
        const k = 2.1, A = v.a * k, B = v.b * k, y = 106 - A - B / 2, sum = 2 * v.a, min = Math.min(sum, v.b), L = sum <= v.b, Rr = sum >= v.b;
        const plate = (x, yy, h, c) => rect(x, yy, 130, h, c ? '#f3c3a8' : C.body, c ? C.sig : C.edge);
        let g = plate(46, y, A, L) + plate(96, y + A, B, Rr) + plate(46, y + A + B, A, L) + rect(108, y, 26, 2 * A + B, ST, C.ink) + cap(121, y, 21, -1) + cap(121, y + 2 * A + B, 21, 1);
        g += arrow(46, y + A / 2, 22, y + A / 2, C.ink, 2.6) + arrow(46, y + A + B + A / 2, 22, y + A + B + A / 2, C.ink, 2.6) + arrow(226, y + A + B / 2, 254, y + A + B / 2, C.ink, 3.4);
        g += say(160, y - 6, '1') + say(242, y + A + B / 2 - 7, '2') + say(160, y + 2 * A + B + 17, '3');
        const bar = (x, h, parts, lab, m) => { let s = '', yy = 176; for (const p of parts) { yy -= p * 2.6; s += rect(x, yy, 30, p * 2.6, m ? '#f3c3a8' : C.body, m ? C.sig : C.edge); } return s + say(x + 15, yy - 7, nf(h), m ? C.sig : C.ink) + say(x + 15, 194, lab, C.soft, 'middle', 14); };
        return g + bar(282, sum, [v.a, v.a], '1+3', L) + bar(334, v.b, [v.b], '2', Rr) + line(272, 176, 372, 176, C.ink, 1.6) + say(323, 210, t('total, mm', 'total, mm'), C.soft, 'middle', 13);
      },
      out: v => `(Σt)<sub>min</sub> = min(${nf(v.a)} + ${nf(v.a)}; ${nf(v.b)}) = <b>${nf(Math.min(2 * v.a, v.b))} mm</b>`,
    };
    V['12.10'] = { // N = 150 kN
      h: 190, c: [range('d', 'd', 14, 26, 3, 20, v => nf(v.d) + ' mm'), range('t', '(Σt)<sub>min</sub>', 4, 20, 1, 10, v => nf(v.t) + ' mm'), range('n', 'n', 1, 5, 1, 3, v => nf(v.n))], play: [{ d: 20, t: 10, n: 3 }, { t: 4 }, { n: 5 }, { d: 26 }, { d: 20, t: 10, n: 3 }],
      s: v => 150000 / (v.n * v.d * v.t),
      draw(v) {
        const R = v.d * 1.5, x = 54, y = 80, w = v.d * 1.55, h = v.t * 5, bad = this.s(v) > 420, c = bad ? C.sig : C.neg;
        let g = circle(x, y, R, ST, C.ink);
        for (const a of [-60, -30, 0, 30, 60]) { const q = rad(a); g += arrow(x - (R + 15) * Math.cos(q), y - (R + 15) * Math.sin(q), x - R * Math.cos(q), y - R * Math.sin(q), c, 2); }
        g += line(x, y - R, x, y + R, c, 2.4, '5 3') + say(x, 165, t('from above', 'de sus'), C.soft, 'middle', 13);
        for (let i = 0; i < v.n; i++) g += rect(122 + i * 50, 130 - h, w, h, bad ? '#f3c3a8' : '#cfe0f3', c);
        return g + dim(122, 122 + w, 140, 'd', C.soft) + dimV(130 - h, 130, 108, '', C.soft) + say(122, 22, t('from the front: n rectangles', 'din față: n dreptunghiuri'), C.soft, 'start', 13) + say(108, 182, t('height', 'înălțime') + ' (Σt)_{min}', C.soft, 'start', 14);
      },
      out(v) { const s = this.s(v); return `${sb()} = 150000 / (${nf(v.n)} · ${nf(v.d)} · ${nf(v.t)}) = <b>${nf(s)} MPa</b> ${ok(s, 420)}`; },
    };
    V['12.11'] = { // plate 150 × 10 mm, N = 260 kN, R = 210
      h: 216, c: [range('k', ['Holes', 'Găuri'], 0, 3, 1, 2, v => nf(v.k)), range('d', 'd', 14, 26, 3, 20, v => nf(v.d) + ' mm')], play: [{ k: 0, d: 20 }, { k: 1 }, { k: 2 }, { k: 3 }, { d: 14, k: 1 }],
      A: v => 1500 - v.k * v.d * 10,
      draw(v) {
        const y0 = 30, H = 150, ys = Array.from({ length: v.k }, (_, i) => y0 + H * (i + 1) / (v.k + 1)), bad = 260000 / this.A(v) > 210;
        let g = rect(44, y0, 190, H) + line(140, y0 - 8, 140, y0 + H + 8, C.sig, 1.8, '6 4') + ys.map(y => circle(140, y, v.d / 2, '#f8fafc', C.edge)).join('');
        g += arrow(44, 105, 12, 105, C.ink, 3.4) + arrow(234, 105, 266, 105, C.ink, 3.4) + say(20, 94, 'N', C.ink) + say(256, 94, 'N', C.ink);
        g += rect(312, y0, 22, H, bad ? '#f3c3a8' : '#cfa', bad ? C.sig : C.tau) + ys.map(y => rect(311, y - v.d / 2, 24, v.d, '#f8fafc', 'none', 0) + line(312, y - v.d / 2, 334, y - v.d / 2, bad ? C.sig : C.tau) + line(312, y + v.d / 2, 334, y + v.d / 2, bad ? C.sig : C.tau)).join('');
        return g + say(139, 204, t('plate, from above', 'piesa, de sus'), C.soft, 'middle', 13) + say(323, 204, t('the cut', 'secțiunea'), C.soft, 'middle', 13) + say(323, 18, 'A_{net}', bad ? C.sig : C.tau);
      },
      out(v) { const A = this.A(v), s = 260000 / A; return `${sub('A', 'net')} = 1500 − ${nf(v.k)} · ${nf(v.d)} · 10 = ${nf(A)} mm² · σ = <b>${nf(s)} MPa</b> ${ok(s, 210)}`; },
    };
    V['12.12'] = { // one shear section
      h: 204, c: [range('d', 'd', 14, 26, 3, 20, v => nf(v.d) + ' mm'), range('t', '(Σt)<sub>min</sub>', 4, 16, 1, 8, v => nf(v.t) + ' mm'), range('N', 'N', 50, 400, 10, 200, v => nf(v.N) + ' kN')], play: [{ d: 20, t: 8, N: 200 }, { t: 4 }, { t: 8 }, { N: 400 }, { d: 26 }, { d: 20, N: 200 }],
      f: v => [shear(v.d), v.d * v.t * 420 / 1000],
      draw(v) {
        const [a, b] = this.f(v), m = Math.min(a, b), n = Math.ceil(v.N / m - 1e-9); let g = say(12, 18, t('what one rivet can carry', 'cât duce un nit'), C.soft, 'start', 13);
        [[a, t('shear', 'forfecare')], [b, t('bearing', 'strivire')]].forEach(([c, lab], i) => { const y = 28 + i * 34, on = c === m, w = c * 1.3; g += rect(96, y, w, 24, on ? C.sig : C.line, 'none') + say(88, y + 17, lab, on ? C.sig : C.soft, 'end', 14) + say(102 + w, y + 17, nf(c), on ? C.sig : C.soft, 'start', 14); });
        g += say(12, 118, `n = ${nf(n)} ${t('rivets', 'nituri')}`, C.ink, 'start');
        for (let i = 0; i < n; i++) g += circle(24 + i % 9 * 26, 140 + Math.floor(i / 9) * 28, v.d * .45, ST, C.ink, 1.4);
        return g;
      },
      out(v) { const [a, b] = this.f(v), m = Math.min(a, b); return `${sub('N', '1,cap')} = ${nf(m, 1)} kN · n ≥ ${nf(v.N)} / ${nf(m, 1)} = ${nf(v.N / m, 2)} → <b>${nf(Math.ceil(v.N / m - 1e-9))}</b>`; },
    };
    V['12.13'] = { // one rivet 52.8 kN; plate (150 − 20) · 10 · 210 = 273 kN
      h: 186, c: [range('n', 'n', 2, 8, 1, 4, v => nf(v.n)), range('N', 'N', 0, 450, 10, 180, v => nf(v.N) + ' kN')], play: [{ n: 4, N: 0 }, { N: 230 }, { n: 7, N: 0 }, { N: 290 }],
      f: v => [v.n * shear(20), 273],
      draw(v) {
        const c = this.f(v), m = Math.min(...c), broke = v.N > m, w = c.map(x => 3 + x / 24), weak = c[0] < c[1] ? 0 : 1;
        const link = (i, x0, x1) => { const b = broke && i === weak, col = b ? C.plas : i === weak ? C.sig : ST, X = b ? (i ? 14 : -14) : 0, R = 30, y = 84;
          if (!b) return `<rect x="${x0}" y="${y - R}" width="${x1 - x0}" height="${2 * R}" rx="${R}" fill="none" stroke="${col}" stroke-width="${r(w[i])}"/>`;
          const mid = (x0 + x1) / 2, half = (a, e, s) => `<path d="M${r(mid - 14 * s + X)} ${y - R}H${r(a + s * R + X)}A${R} ${R} 0 0 ${s > 0 ? 0 : 1} ${r(a + s * R + X)} ${y + R}H${r(mid - 14 * s + X)}" fill="none" stroke="${col}" stroke-width="${r(w[i])}"/>`; return half(x0, 0, 1) + half(x1, 0, -1); };
        let g = link(0, 62, 204) + link(1, 176, 318);
        if (v.N) g += arrow(broke && !weak ? 40 : 54, 84, 14, 84, C.ink, 3.4) + arrow(broke && weak ? 340 : 326, 84, 372, 84, C.ink, 3.4) + say(26, 72, 'N', C.ink) + say(356, 72, 'N', C.ink);
        return g + say(116, 150, t('rivets', 'nituri'), weak ? C.soft : C.sig) + say(116, 170, `${nf(c[0])} kN`, weak ? C.soft : C.sig) + say(264, 150, t('holed plate', 'piesa găurită'), weak ? C.sig : C.soft) + say(264, 170, `${nf(c[1])} kN`, weak ? C.sig : C.soft);
      },
      out(v) { const c = this.f(v), m = Math.min(...c); return `${sub('N', 'cap')} = min(${nf(c[0])}; ${nf(c[1])}) = <b>${nf(m)} kN</b> · ${v.N > m ? c[0] < c[1] ? t('the rivets fail', 'cedează niturile') : t('the plate tears', 'se rupe piesa') : t('it holds ✓', 'rezistă ✓')}`; },
    };
    V['12.14'] = { // the gap is exaggerated
      h: 232, c: [range('u', ['Unscrew', 'Deșurubează'], 0, 100, 5, 0, v => nf(v.u) + ' %')], play: [{ u: 0 }, { u: 50 }, { u: 100 }, { u: 0 }],
      draw(v) {
        const down = Math.min(v.u, 50) * .9, up = Math.max(0, v.u - 50) * 1.04, x = 150;
        let g = rect(50, 80, 200, 32) + rect(50, 112, 200, 32) + rect(x - 24, 80, 48, 64, '#f8fafc', C.edge, 1);
        g += rect(x - 18, 80 - up, 36, 108, ST, C.ink) + rect(x - 36, 62 - up, 72, 18, ST, C.ink);
        for (let y = 150; y < 186; y += 6) g += line(x - 18, y - up + 4, x + 18, y - up, C.ink, 1.3);
        const ny = 144 + down; g += rect(x - 34, ny, 68, 24, '#c3cad4', C.ink) + line(x - 14, ny, x - 14, ny + 24, C.ink, 1.3) + line(x + 14, ny, x + 14, ny + 24, C.ink, 1.3);
        const lab = (y, ty, s, x0) => say(272, ty, s, C.ink, 'start', 14) + line(268, ty - 5, x0, y, C.soft, 1.1);
        if (v.u < 5) g += lab(70, 40, t('head', 'cap'), x + 36) + lab(96, 76, t('rod', 'tijă'), x + 10) + lab(176, 190, t('thread', 'filet'), x + 18) + lab(160, 150, t('nut', 'piuliță'), x + 34) + lab(130, 116, t('gap', 'joc'), x + 21);
        if (v.u > 2 && v.u < 50) g += arc(x, ny + 34, 22, 200, 340, C.mov, 2.4, 1);
        if (v.u > 55) g += arrow(x + 54, 110, x + 54, 70, C.mov, 3);
        return g;
      },
      out: v => v.u < 5 ? t('Hole 21 mm, bolt 20 mm: a small gap of 1 mm in total.', 'Gaură de 21 mm, șurub de 20 mm: un joc de 1 mm în total.') : v.u < 55 ? t('The nut screws off the thread.', 'Piulița se deșurubează de pe filet.') : t('The bolt comes out: the joint is taken apart.', 'Șurubul iese: îmbinarea se desface.'),
    };
  }
});
VIZ.add((V, { C, r, t, nf, sub, rad, mix, line, path, poly, rect, dot, head, arrow, say, dim, dimV, beam, range, pick, push }) => {
  { // welds: design strength R = 200 MPa → butt 0.8R = 160, fillet 0.7R = 140
    const W = '#9aa6b5', WE = '#566173', R = 200;
    const gauge = (y, val, lim, max, name, limName, c) => { const x = 24, w = 330, X = s => x + w * Math.min(1, s / max), over = val > lim + 1e-9;
      return say(x, y - 7, name + ': ' + nf(val) + ' MPa', over ? C.plas : C.ink, 'start', 14) + rect(x, y, w, 14, '#fff', C.line, 1) + (val > .5 ? rect(x, y, X(val) - x, 14, over ? C.plas : c, 'none', 0, '', .75) : '') + line(X(lim), y - 5, X(lim), y + 19, C.ink, 2.2) + say(X(lim), y - 7, limName, C.ink, 'middle', 13); };
    const up5 = x => Math.ceil(x / 5 - 1e-9) * 5;
    const hatch = (x0, x1, y, k, c = WE) => { let g = rect(x0, y, x1 - x0, k, W, c, 1.2); for (let x = x0 + 5; x < x1 - 2; x += 7) g += line(x, y, x - 4, y + k, c, 1); return g; };

    V['13.1'] = {
      h: 170, c: [range('k', ['Cooling', 'Răcire'], 0, 100, 5, 100, v => nf(1500 - 14.8 * v.k) + ' °C')],
      play: [{ k: 0 }, { k: 100 }, { k: 0 }, { k: 100 }],
      draw(v) {
        const k = v.k / 100, f = s => -26 * k * Math.pow(2 * s - 1, 2), y0 = 110, th = 40, hot = c => Math.round(c), col = `rgb(${hot(mix(255, 154, k))},${hot(mix(122, 166, k))},${hot(mix(26, 181, k))})`;
        const top = Array.from({ length: 33 }, (_, i) => [50 + i / 32 * 280, y0 + f(i / 32) - th / 2]), seam = [...top, ...top.slice().reverse().map(([x, y], i) => [x, y - 4 - 9 * Math.sin(Math.PI * i / 32)])];
        const s = Math.max(0, (v.k - 30) / 70), e = f(.1) - th / 2;
        let g = line(50, y0 - th / 2, 330, y0 - th / 2, C.soft, 1.2, '5 4') + beam(f, 50, 330, y0, th, 14, 1) + poly(seam, col, WE, 1.4);
        if (s > .1) g += arrow(64, y0 + e - 26, 64 + 56 * s, y0 + e - 26, C.sig, 3) + arrow(316, y0 + e - 26, 316 - 56 * s, y0 + e - 26, C.sig, 3);
        return g + say(190, y0 - th / 2 - 26, t('weld seam', 'cordon de sudură'), C.ink, 'middle', 14) + say(190, 160, t('steel plate', 'placă de oțel'), C.soft, 'middle', 13);
      },
      out: v => v.k < 25 ? t('The seam is melted metal: it fills the joint.', 'Cordonul e metal topit: umple îmbinarea.') : v.k < 80 ? t('It cools and wants to <b>shrink</b>. The plate holds it.', 'Se răcește și vrea să se <b>contracte</b>. Placa îl ține.') : t('No load at all, yet there are stresses inside: <b>initial stresses</b>.', 'Nicio încărcare, dar în interior sunt <b>tensiuni inițiale</b>.'),
    };
    V['13.2'] = { // seam: a = 10 mm, l = 200 mm → l_c = 180 mm
      h: 170, c: [range('N', 'N', -280, 280, 20, 240, v => nf(v.N, 0, 1) + ' kN')],
      play: [{ N: 0 }, { N: 280 }, { N: -280 }, { N: 240 }],
      draw(v) {
        const s = v.N * 1000 / 1800, L = Math.abs(s) * .26, c = v.N >= 0 ? C.sig : C.neg, y = 34, H = 100, a = 128, b = 252;
        let g = rect(62, y, a - 62, H) + hatch(a, a + 14, y, H) + rect(b, y, 318 - b, H) + hatch(b - 14, b, y, H);
        if (Math.abs(v.N) > 1) { for (let i = 0; i < 5; i++) { const q = y + 12 + i * 19, p = a + 14, m = b - 14;
            g += v.N > 0 ? arrow(p, q, p + L, q, c, 2) + arrow(m, q, m - L, q, c, 2) : arrow(p + L, q, p, q, c, 2) + arrow(m - L, q, m, q, c, 2); }
          const k = 16 + Math.abs(v.N) * .1;
          g += v.N > 0 ? arrow(62, 84, 62 - k, 84, C.ink, 3) + arrow(318, 84, 318 + k, 84, C.ink, 3) : arrow(62 - k, 84, 62, 84, C.ink, 3) + arrow(318 + k, 84, 318, 84, C.ink, 3);
          g += say(a + 14 + L / 2, 27, 'σ', c) + say(b - 14 - L / 2, 27, 'σ', c); }
        return g + say(28, 68, 'N') + say(352, 68, 'N') + say(190, 160, t('cut through the seam', 'tăiat prin cordon'), C.soft, 'middle', 13);
      },
      out: v => `σ = N / (a·${sub('l', 'c')}) = ${nf(v.N * 1000)} / (10·180) = <b>${nf(v.N * 1000 / 1800, 0, 1)} MPa</b> · ${Math.abs(v.N) < 1 ? t('no load', 'fără încărcare') : v.N > 0 ? t('tension', 'întindere') : t('compression', 'compresiune')}`,
    };
    V['13.3'] = { // N = 200 kN, l_c = 180 mm
      h: 160, c: [range('p', 't<sub>1</sub>', 6, 20, 1, 10, v => nf(v.p) + ' mm'), range('q', 't<sub>2</sub>', 6, 20, 1, 16, v => nf(v.q) + ' mm')],
      play: [{ p: 10, q: 16 }, { p: 20 }, { q: 8 }, { p: 10, q: 16 }],
      draw(v) {
        const B = 118, k = 4.2, h1 = v.p * k, h2 = v.q * k, a = Math.min(v.p, v.q) * k, A = 180, Z = 200;
        let g = rect(64, B - h1, A - 64, h1) + rect(Z, B - h2, 316 - Z, h2) + poly([[A, B - h1], [Z, B - h2], [Z, B], [A, B]], W, WE, 1.4) + rect(A, B - a, Z - A, a, C.sig, C.sig, 1.6, '', .28);
        for (let i = 0; i < 4; i++) { const q = (i + .5) / 4; g += path([[68, B - q * h1], [A - 50, B - q * h1], [A, B - q * a], [Z, B - q * a], [Z + 50, B - q * h2], [312, B - q * h2]], C.sig, 1.4); }
        g += line(150, B - a, 230, B - a, C.sig, 1.4, '4 3') + arrow(64, B - a / 2, 30, B - a / 2, C.ink, 3) + arrow(316, B - a / 2, 350, B - a / 2, C.ink, 3) + say(30, B - a / 2 - 10, 'N') + say(350, B - a / 2 - 10, 'N');
        return g + say(122, B + 19, 't_1 = ' + nf(v.p), C.ink, 'middle', 14) + say(258, B + 19, 't_2 = ' + nf(v.q), C.ink, 'middle', 14) + say(190, 154, 'a = ' + nf(Math.min(v.p, v.q)) + ' mm', C.sig, 'middle', 16);
      },
      out: v => { const a = Math.min(v.p, v.q); return `a = min(${nf(v.p)}; ${nf(v.q)}) = <b>${nf(a)} mm</b> · ${t('with 200 kN', 'la 200 kN')}: σ = ${nf(200000 / (a * 180))} MPa`; },
    };
    V['13.4'] = {
      h: 214, c: [range('l', ['Length l', 'Lungimea l'], 80, 240, 10, 180, v => nf(v.l) + ' mm'), range('a', 'a', 6, 20, 1, 14, v => nf(v.a) + ' mm')],
      play: [{ l: 180, a: 6 }, { a: 20 }, { l: 100 }, { l: 240 }, { l: 180, a: 14 }],
      draw(v) {
        const k = .76, L = v.l * k, e = v.a * k, cy = 108, y = cy - L / 2, x = 160, w = 18;
        let g = rect(62, y, x - 62, L) + rect(x + w, y, 278 - x - w, L) + hatch(x, x + w, y + e, L - 2 * e);
        for (const q of [y, y + L - e]) g += rect(x, q, w, e, C.plas, C.plas, 1.4, '', .75);
        const n = Math.max(2, Math.round((L - 2 * e) / 24));
        for (let i = 0; i < n; i++) g += arrow(x + w, y + e + (L - 2 * e) * (i + .5) / n, x + w + 30, y + e + (L - 2 * e) * (i + .5) / n, C.sig, 2);
        g += arrow(62, cy, 26, cy, C.ink, 3) + arrow(278, cy, 302, cy, C.ink, 3) + say(30, cy - 10, 'N') + say(296, cy - 10, 'N');
        g += line(x - 2, y + e / 2, 130, y + e / 2, C.plas, 1.2) + say(122, y + e / 2 + 5, 'a', C.plas, 'end') + line(x - 2, y + L - e / 2, 130, y + L - e / 2, C.plas, 1.2) + say(122, y + L - e / 2 + 5, 'a', C.plas, 'end');
        return g + line(x, y + e, 320, y + e, C.soft, 1, '3 3') + line(x, y + L - e, 320, y + L - e, C.soft, 1, '3 3') + dimV(y + e, y + L - e, 320, 'l_c', C.sig) + say(x + w / 2, 208, t('seam', 'cordon'), C.soft, 'middle', 13);
      },
      out: v => `${sub('l', 'c')} = l − 2a = ${nf(v.l)} − 2·${nf(v.a)} = <b>${nf(v.l - 2 * v.a)} mm</b> · ${t('the 2 ends do not count', 'cele 2 capete nu contează')}`,
    };
    V['13.5'] = {
      h: 180, c: [pick('s', '', [['w', 'Welded', 'Sudat'], ['p', 'Edges ready', 'Margini pregătite']]), range('t', ['Plate t', 'Placa t'], 4, 30, 1, 14, v => nf(v.t) + ' mm')],
      play: [{ s: 'p', t: 5 }, { s: 'w' }, { s: 'p', t: 14 }, { s: 'w' }, { s: 'p', t: 26 }, { s: 'w' }],
      draw(v) {
        const H = v.t * 3.6, y = 92 - H / 2, B = y + H, x = 190, kind = v.t < 8 ? 0 : v.t <= 20 ? 1 : 2, g0 = 3, m = y + H / 2;
        const right = kind === 0 ? [[x + g0, y], [x + g0, B]] : kind === 1 ? [[x + g0 + H * .55, y], [x + g0, B]] : [[x + g0 + H * .34, y], [x + g0, m], [x + g0 + H * .34, B]];
        const left = right.map(([a, b]) => [2 * x - a, b]);
        let g = poly([[50, y], ...left, [50, B]]) + poly([[330, y], ...right, [330, B]]);
        if (v.s === 'w') { const top = right[0][0] - x + 3, bot = right[right.length - 1][0] - x + 3;
          g += poly([[x - top, y], [x - top / 2, y - 6], [x + top / 2, y - 6], [x + top, y], ...right, [x + bot, B], [x + bot / 2, B + 6], [x - bot / 2, B + 6], [x - bot, B], ...left.slice().reverse()], W, WE, 1.4); }
        return g + dimV(y, B, 36, '', C.soft) + say(22, m + 5, 't', C.soft) + say(x, 170, [t('straight edges: t < 8 mm', 'prelucrare dreaptă: t < 8 mm'), t('V shape: 8 to 20 mm', 'în V: între 8 și 20 mm'), t('X shape: t > 20 mm', 'în X: t > 20 mm')][kind], C.ink, 'middle', 15);
      },
      out: v => v.t < 8 ? t(`t = ${nf(v.t)} mm: thin, the weld reaches through a <b>straight</b> gap.`, `t = ${nf(v.t)} mm: subțire, sudura pătrunde prin rost <b>drept</b>.`) : v.t <= 20 ? t(`t = ${nf(v.t)} mm: cut a <b>V</b> so the weld reaches the bottom.`, `t = ${nf(v.t)} mm: se taie în <b>V</b>, ca sudura să ajungă jos.`) : t(`t = ${nf(v.t)} mm: <b>X</b>, welded from both sides, less metal than a V.`, `t = ${nf(v.t)} mm: în <b>X</b>, sudat din ambele părți, mai puțin metal ca V.`),
    };
    V['13.6'] = { // plate 10 × 200 mm, seam a = 10, l_c = 180
      h: 172, c: [range('N', 'N', 0, 400, 10, 300, v => nf(v.N) + ' kN')], play: [{ N: 0 }, { N: 280 }, { N: 400 }, { N: 300 }],
      draw(v) {
        const pl = v.N * 1000 / 2000, w = v.N * 1000 / 1800, k = 6 + v.N * .08;
        return rect(80, 14, 100, 40) + rect(196, 14, 104, 40) + hatch(180, 196, 14, 40) + arrow(80, 34, 80 - k, 34, C.ink, 3) + arrow(300, 34, 300 + k, 34, C.ink, 3) + say(34, 24, 'N') + say(346, 24, 'N')
          + gauge(88, pl, R, 240, t('plate', 'placă'), 'R', C.sig) + gauge(138, w, .8 * R, 240, t('seam', 'cordon'), nf(.8, 1) + 'R', C.sig);
      },
      out(v) { const pl = v.N / 2, w = v.N / 1.8; return pl > R ? t('Both are over their limit.', 'Ambele au trecut de limită.') : w > .8 * R ? t('The plate is fine, but the <b>seam is over its limit</b>.', 'Placa rezistă, dar <b>cordonul a trecut de limită</b>.') : t(`Both fine: R = 200 MPa for the plate, ${nf(.8, 1)}·200 = 160 for the seam.`, `Ambele rezistă: R = 200 MPa la placă, ${nf(.8, 1)}·200 = 160 la cordon.`); },
    };
    V['13.7'] = { // equal legs 8 mm: the metal cut by a plane through the corner at angle θ is 8 / (cos θ + sin θ)
      h: 208, c: [range('a', ['Plane', 'Planul'], 0, 90, 5, 45, v => nf(v.a) + '°'), push(['Break it', 'Rupe'], [{ a: 45, k: 0 }, { k: 1 }])], more: { k: 0 },
      play: [{ a: 0, k: 0 }, { a: 90 }, { a: 45 }, { k: 1 }],
      fix(v) { if (Math.abs(v.a - 45) > 2) v.k = 0; },
      draw(v) {
        const x = 170, y = 160, z = 120, c = Math.cos(rad(v.a)), s = Math.sin(rad(v.a)), L = z / (c + s), P = [x + L * c, y - L * s], d = -34 * v.k;
        let g = rect(40, y, 310, 28) + arrow(322, y + 14, 376, y + 14, C.ink, 3);
        if (v.k < .05) g += rect(70, y - z, x - 70, z) + poly([[x, y], [x, y - z], [x + z, y]], W, WE, 1.4);
        else g += rect(70 + d, y - z, x - 70, z) + poly([[x + d, y], [x + d, y - z], [P[0] + d, P[1]]], W, WE, 1.4) + poly([[x, y], P, [x + z, y]], W, WE, 1.4) + line(x, y, ...P, C.plas, 3.5) + line(x + d, y, P[0] + d, P[1], C.plas, 3.5);
        g += arrow(70 + d, y - z / 2, 14, y - z / 2, C.ink, 3) + say(28, y - z / 2 - 10, 'N') + say(362, y - 4, 'N');
        if (v.k < .05) { g += line(x, y, ...P, C.tau, 4); if (Math.abs(v.a - 45) < 1) { const n = [-s * 8, -c * 8];
          g += arrow(x + L * c * .15 + n[0], y - L * s * .15 + n[1], x + L * c * .85 + n[0], y - L * s * .85 + n[1], C.tau, 2) + arrow(x + L * c * .85 - n[0], y - L * s * .85 - n[1], x + L * c * .15 - n[0], y - L * s * .15 - n[1], C.tau, 2); } }
        return g + say(118 + d, y - z + 22, t('top plate', 'placa de sus'), C.soft, 'middle', 13) + say(180, y + 45, t('bottom plate', 'placa de jos'), C.soft, 'middle', 13) + say(x + 62, y - 100, t('seam', 'cordon'), WE, 'start', 14) + line(x + 58, y - 98, x + 30, y - 74, WE, 1.2);
      },
      out: v => v.k > .05 ? t('It breaks on the <b>45°</b> plane: the thinnest one.', 'Cedează după planul de <b>45°</b>: cel mai subțire.') : `${t('metal along this plane', 'metal pe acest plan')}: <b>${nf(8 / (Math.cos(rad(v.a)) + Math.sin(rad(v.a))), 1)} mm</b> · ${Math.abs(v.a - 45) < 1 ? t('the least possible', 'cel mai puțin posibil') : t('legs are 8 mm', 'laturile au 8 mm')}`,
    };
    V['13.8'] = { // a = 0.7 · leg, so the largest allowed seam has its leg equal to the thinner plate
      h: 204, c: [range('t', ['Plate t', 'Placa t'], 6, 16, 1, 10, v => nf(v.t) + ' mm'), range('a', 'a', 2, 14, .5, 5, v => nf(v.a, 1) + ' mm')],
      play: [{ t: 10, a: 3 }, { a: 7 }, { a: 12 }, { a: 5 }],
      draw(v) {
        const x = 96, y = 172, k = 7.6, H = v.t * k, z = v.a / .7 * k, ok = v.a >= 3 && v.a <= .7 * v.t + 1e-9, col = ok ? C.tau : C.plas, Y = m => 180 - m * 11.5, q = 326;
        let g = rect(22, y, 250, 24) + rect(34, y - H, x - 34, H) + poly([[x, y], [x, y - z], [x + z, y]], W, col, 2) + line(x, y, x + z / 2, y - z / 2, C.ink, 2.2) + head(x + z / 2, y - z / 2, -Math.PI / 4, C.ink, 9) + say(x + z / 2 + 9, y - z / 2 - 5, 'a', C.ink, 'start', 17) + say(62, y - 8, 't = ' + nf(v.t), C.ink, 'middle', 13);
        g += line(q, Y(0), q, Y(14.3), C.ink, 1.6) + rect(q - 8, Y(.7 * v.t), 16, Y(3) - Y(.7 * v.t), C.tau, C.tau, 1.2, '', .25);
        for (const [m, s] of [[3, '3'], [.7 * v.t, nf(.7 * v.t, 1)]]) g += line(q - 10, Y(m), q + 10, Y(m), C.tau, 2) + say(q + 15, Y(m) + (m === 3 ? 10 : 2), s, C.tau, 'start', 14);
        return g + poly([[q - 9, Y(v.a)], [q - 22, Y(v.a) - 7], [q - 22, Y(v.a) + 7]], col, col) + say(q - 27, Y(v.a) + 5, 'a', col, 'end', 16) + say(q, 14, 'mm', C.soft, 'middle', 13);
      },
      out: v => v.a < 3 ? t('a is <b>too small</b>: at least 3 mm.', 'a e <b>prea mic</b>: minimum 3 mm.') : v.a > .7 * v.t + 1e-9 ? `${t('a is <b>too big</b> for this plate: at most', 'a e <b>prea mare</b> pentru placă: cel mult')} ${nf(.7 * v.t, 1)} mm` : `3 mm ≤ a = ${nf(v.a, 1)} ≤ ${nf(.7, 1)}·${nf(v.t)} = ${nf(.7 * v.t, 1)} mm · <b>${t('allowed', 'permis')}</b>`,
    };
    V['13.9'] = { // one seam carrying T = 100 kN
      h: 190, c: [range('a', 'a', 3, 8, .5, 5, v => nf(v.a, 1) + ' mm'), range('l', ['Length l', 'Lungimea l'], 80, 280, 10, 120, v => nf(v.l) + ' mm')],
      play: [{ a: 5, l: 100 }, { l: 220 }, { l: 120 }, { a: 8 }, { a: 5, l: 160 }],
      draw(v) {
        const x = 50, k = 1, L = v.l * k, e = v.a * k, H = v.a * 4, y = 66, tau = 100000 / (v.a * (v.l - 2 * v.a)), q = Math.min(64, tau * .2);
        let g = rect(30, 20, 320, y - 20, '#fbf2de') + rect(30, y + H, 320, 32) + hatch(x + e, x + L - e, y, H);
        for (const p of [x, x + L - e]) g += rect(p, y, e, H, C.plas, C.plas, 1.2, '', .75);
        for (let i = 0; i < 3; i++) { const c = x + e + (L - 2 * e) * (i + .5) / 3, w = Math.min(q, (L - 2 * e) / 3 - 3); g += arrow(c - w / 2, y - 7, c + w / 2, y - 7, C.tau, 2.4) + arrow(c + w / 2, y + H + 8, c - w / 2, y + H + 8, C.tau, 2.4); }
        g += arrow(330, 34, 374, 34, C.ink, 3) + say(362, 24, 'T') + arrow(50, y + H + 24, 6, y + H + 24, C.ink, 3) + say(20, y + H + 18, 'T') + say(200, 36, 'τ', C.tau, 'middle', 17);
        return g + gauge(164, tau, .7 * R, 400, 'τ', nf(.7, 1) + 'R', C.tau);
      },
      out: v => { const tau = 100000 / (v.a * (v.l - 2 * v.a)); return `τ = 100000 / (${nf(v.a, 1)}·${nf(v.l - 2 * v.a)}) = <b>${nf(tau)} MPa</b> ${tau <= 140 ? '≤ 140 · ' + t('holds', 'rezistă') : '> 140 · ' + t('too much', 'prea mult')}`; },
    };
    V['13.10'] = {
      h: 172, c: [pick('n', ['Seams', 'Cordoane'], [['2', '2', '2'], ['4', '4', '4']]), range('N', 'N', 40, 400, 20, 240, v => nf(v.N) + ' kN')],
      play: [{ n: '2', N: 80 }, { N: 240 }, { n: '4' }, { N: 400 }, { N: 240 }],
      draw(v) {
        const n = +v.n, part = v.N / n, L = 8 + part * .22;
        let g = rect(14, 28, 104, 112, '#fbf2de') + rect(34, 55, 130, 58) + hatch(34, 118, 46, 9) + hatch(34, 118, 113, 9) + arrow(164, 84, 180 + v.N * .08, 84, C.ink, 3) + say(186, 72, 'N');
        for (const y of [50, 118]) for (const c of [62, 102]) g += arrow(c + L / 2, y, c - L / 2, y, C.tau, 2.6);
        g += say(90, 160, t('from the side', 'din lateral'), C.soft, 'middle', 13) + say(298, 160, t('from the end', 'din capăt'), C.soft, 'middle', 13);
        const x = 294; g += rect(x, 24, 8, 124, '#fbf2de');
        for (const s of n === 4 ? [1, -1] : [1]) { const f = s > 0 ? x + 8 : x; g += rect(s > 0 ? f : f - 12, 50, 12, 68);
          for (const [y, d] of [[50, -1], [118, 1]]) g += poly([[f, y], [f, y + d * 14], [f + s * 14, y]], C.tau, C.tau, 1.2) + say(f + s * 20, y + d * 8 + 5, nf(part), C.tau, s > 0 ? 'start' : 'end', 14); }
        return g;
      },
      out: v => `${t('each seam', 'fiecare cordon')}: N / n = ${nf(v.N)} / ${v.n} = <b>${nf(v.N / +v.n)} kN</b>`,
    };
    V['13.11'] = { // 2 seams, R_s = 0.7 · 200 = 140 MPa
      h: 168, c: [range('N', 'N', 20, 400, 10, 140, v => nf(v.N) + ' kN'), range('a', 'a', 4, 8, 1, 5, v => nf(v.a) + ' mm')],
      play: [{ N: 20, a: 5 }, { N: 140 }, { N: 400 }, { a: 8 }, { N: 140, a: 5 }],
      f(v) { const lc = v.N * 1000 / (2 * v.a * 140), min = Math.max(40, 6 * v.a), max = 60 * v.a, l = up5(Math.max(lc + 2 * v.a, min)); return { lc, min, max, l }; },
      draw(v) {
        const { lc, min, max, l } = this.f(v), k = .7, x = 24, X = m => x + m * k, over = l > max, y = 56;
        let g = rect(X(min), 34, (max - min) * k, 66, C.tau, 'none', 0, '', .12) + line(X(min), 34, X(min), 100, C.tau, 1.4, '4 3') + line(X(max), 34, X(max), 100, C.tau, 1.4, '4 3') + say(X(min), 26, nf(min), C.tau, 'middle', 13) + say(X(max), 26, '60a = ' + nf(max), C.tau, X(max) > 300 ? 'end' : 'middle', 13);
        g += hatch(X(0), X(l), y, 22, over ? C.plas : WE) + rect(X(0), y, v.a * k, 22, C.plas, 'none', 0, '', .8) + rect(X(l - v.a), y, v.a * k, 22, C.plas, 'none', 0, '', .8);
        g += line(X(v.a), 92, X(v.a + lc), 92, C.tau, 4) + say(X(v.a), 118, 'l_c = ' + nf(lc), C.tau, 'start', 14) + dim(X(0), X(l), 134, '', C.ink) + say(Math.max(64, X(l / 2)), 158, 'l = ' + nf(l) + ' mm', C.ink, 'middle', 14);
        return g;
      },
      out(v) { const { lc, min, max, l } = this.f(v); return l > max ? t(`l = ${nf(l)} > 60a = ${nf(max)}: <b>too long</b>. Take a bigger a or more seams.`, `l = ${nf(l)} > 60a = ${nf(max)}: <b>prea lung</b>. a mai mare sau mai multe cordoane.`) : up5(lc + 2 * v.a) < min ? t(`${nf(lc + 2 * v.a)} mm would be enough, but the minimum is <b>${nf(l)} mm</b>.`, `Ar ajunge ${nf(lc + 2 * v.a)} mm, dar minimul este <b>${nf(l)} mm</b>.`) : `l ≥ ${nf(lc, 1)} + 2·${nf(v.a)} = ${nf(lc + 2 * v.a, 1)} → <b>${nf(l)} mm</b>`; },
    };
    V['13.12'] = { // bar 80 × 8 mm: AR = 640 · 200 = 128 kN; 2 seams a = 5: T = 2·5·(l − 10)·140
      h: 214, c: [range('l', ['Seam l', 'Cordon l'], 60, 250, 5, 80, v => nf(v.l) + ' mm')], play: [{ l: 60 }, { l: 250 }, { l: 80 }],
      draw(v) {
        const T = 1.4 * (v.l - 10), bar = 128, x = 40, L = v.l * .72, weakW = T < bar;
        let g = rect(14, 8, x + 250 * .72 - 14, 100, '#fbf2de') + rect(x, 33, 280, 50) + hatch(x, x + L, 24, 9, weakW ? C.plas : WE) + hatch(x, x + L, 83, 9, weakW ? C.plas : WE);
        if (weakW) g += line(x, 33, x + L, 33, C.plas, 4) + line(x, 83, x + L, 83, C.plas, 4);
        else g += path([[286, 33], [294, 45], [282, 58], [294, 70], [286, 83]], C.plas, 4);
        g += arrow(320, 58, 368, 58, C.ink, 3) + say(352, 46, 'N');
        const col = (y, val, name, weak) => say(14, y + 12, name, C.ink, 'start', 14) + rect(82, y, val * .7, 16, weak ? C.plas : C.sig, 'none', 0, '', .7) + say(82 + val * .7 + 6, y + 13, nf(val) + ' kN', weak ? C.plas : C.ink, 'start', 14);
        return g + col(134, bar, t('bar', 'bară'), !weakW) + col(166, T, t('seams', 'cordoane'), weakW) + line(82 + Math.min(T, bar) * .7, 126, 82 + Math.min(T, bar) * .7, 190, C.ink, 1.6, '4 3') + say(82 + Math.min(T, bar) * .7, 208, 'N_{cap}', C.ink, 'middle', 14);
      },
      out: v => { const T = 1.4 * (v.l - 10); return `${sub('N', 'cap')} = min(128; ${nf(T)}) = <b>${nf(Math.min(128, T))} kN</b> · ${T < 128 ? t('the seams break first', 'cordoanele cedează primele') : t('the bar breaks first', 'bara cedează prima')}`; },
    };
    { // side view of the angle, b = 100 mm, drawn 1.1 px per mm; wing seam on top
      const y0 = 44, B = 154, Y = e => y0 + e * 1.1;
      V['13.13'] = {
        h: 192, c: [range('e', 'e', 15, 50, 1, 30, v => nf(v.e) + ' mm')], play: [{ e: 50 }, { e: 15 }, { e: 30 }],
        draw(v) {
          const T1 = 2 * (100 - v.e), T2 = 2 * v.e, G = Y(v.e);
          return rect(112, y0, 150, 110) + rect(112, y0, 150, 9, '#cdb27a') + line(96, G, 300, G, C.soft, 1.2, '10 4 2 4') + dot(128, G, 4, C.ink) + say(140, G + 17, 'G') + say(187, y0 - 9, t('wing', 'aripă'), C.ink, 'middle', 14) + say(187, B + 18, t('vertex', 'vârf'), C.ink, 'middle', 14)
            + arrow(262, G, 340, G, C.ink, 4) + say(316, G - 10, 'N = 200') + arrow(112, y0 + 4, 112 - T1 * .5, y0 + 4, C.tau, 4) + arrow(112, B - 3, 112 - T2 * .5, B - 3, C.tau, 4) + say(64, y0 - 9, 'T_1 = ' + nf(T1), C.tau) + say(68, B + 22, 'T_2 = ' + nf(T2), C.tau)
            + dimV(y0, G, 212, 'e', C.soft) + dimV(G, B, 212, 'b − e', C.soft);
        },
        out: v => `${sub('T', '1')} = 200·${nf(100 - v.e)}/100 = <b>${nf(2 * (100 - v.e))} kN</b> · ${sub('T', '2')} = 200·${nf(v.e)}/100 = <b>${nf(2 * v.e)} kN</b>`,
      };
      V['13.14'] = { // two angles → n = 2 seams on each side, a = 5, R_s = 140
        h: 196, c: [range('N', 'N', 100, 300, 10, 200, v => nf(v.N) + ' kN'), range('e', 'e', 20, 50, 1, 30, v => nf(v.e) + ' mm')],
        play: [{ N: 200, e: 50 }, { e: 20 }, { N: 300 }, { N: 200, e: 30 }],
        f(v) { const one = T => up5(Math.max(40, T * 1000 / 1400 + 10)); return [one(v.N * (100 - v.e) / 100), one(v.N * v.e / 100)]; },
        draw(v) {
          const [l1, l2] = this.f(v), x = 60, G = Y(v.e), k = 1.1;
          return rect(38, 6, 236, 186, '#fbf2de') + rect(x, y0, 250, 110) + line(x, G, 326, G, C.soft, 1.2, '10 4 2 4') + hatch(x, x + l1 * k, y0 - 11, 11) + hatch(x, x + l2 * k, B, 11)
            + arrow(310, G, 326 + v.N * .15, G, C.ink, 4) + say(344, G - 10, 'N') + say(x + l1 * k / 2, y0 - 17, 'l_1 = ' + nf(l1), C.ink, 'middle', 14) + say(Math.max(100, x + l2 * k / 2), B + 25, 'l_2 = ' + nf(l2), C.ink, 'middle', 14) + say(150, (y0 + B) / 2 + (v.e > 40 ? -14 : 12), t('angle', 'cornier'), C.soft, 'middle', 14) + say(246, 186, t('gusset', 'guseu'), C.soft, 'middle', 13);
        },
        out(v) { const [l1, l2] = this.f(v); return `${sub('T', '1')} = ${nf(v.N * (100 - v.e) / 100)} kN → <b>${nf(l1)} mm</b> · ${sub('T', '2')} = ${nf(v.N * v.e / 100)} kN → <b>${nf(l2)} mm</b>`; },
      };
    }
    V['13.15'] = { // butt: a = 10, l = 180 → l_c = 160. fillet: 2 seams a = 5, l = 180 → l_c = 170
      h: 190, c: [pick('w', '', [['b', 'Butt', 'Cap la cap'], ['f', 'Fillet', 'De colț']]), range('N', 'N', 0, 300, 10, 200, v => nf(v.N) + ' kN')],
      play: [{ w: 'b', N: 0 }, { N: 250 }, { w: 'f' }, { N: 200 }],
      draw(v) {
        const b = v.w === 'b', s = v.N * 1000 / (b ? 1600 : 1700); let g;
        if (b) { g = rect(70, 30, 110, 66) + rect(198, 30, 112, 66) + hatch(180, 198, 30, 66);
          if (s > 3) for (let i = 0; i < 4; i++) g += arrow(189, 39 + i * 16, 189 + s * .28, 39 + i * 16, C.sig, 2);
          g += say(250, 22, 'σ', C.sig, 'middle', 17); }
        else { g = rect(150, 20, 160, 90, '#fbf2de') + rect(70, 37, 190, 52) + hatch(150, 260, 28, 9) + hatch(150, 260, 89, 9);
          if (s > 3) for (const y of [33, 93]) for (const c of [178, 232]) g += arrow(c - s * .11, y, c + s * .11, y, C.tau, 2.6);
          g += say(205, 68, 'τ', C.tau, 'middle', 17); }
        g += arrow(70, 63, 38 - v.N * .06, 63, C.ink, 3) + arrow(310, 63, 342 + v.N * .06, 63, C.ink, 3) + say(30, 52, 'N') + say(350, 52, 'N');
        return g + gauge(150, s, b ? 160 : 140, 200, b ? 'σ' : 'τ', nf(b ? .8 : .7, 1) + 'R', b ? C.sig : C.tau);
      },
      out: v => v.w === 'b' ? `σ = ${nf(v.N * 1000)} / (10·160) = <b>${nf(v.N / 1.6)}</b> ${v.N / 1.6 <= 160 ? '≤' : '>'} ${nf(.8, 1)}·200 = 160 MPa` : `τ = ${nf(v.N * 1000)} / (2·5·170) = <b>${nf(v.N / 1.7)}</b> ${v.N / 1.7 <= 140 ? '≤' : '>'} ${nf(.7, 1)}·200 = 140 MPa`,
    };
  }
});
VIZ.add((V, { C, r, t, nf, sub, rad, mix, line, path, poly, rect, circle, dot, arrow, arc, couple, say, wall, pin, roller, dim, dimV, mesh, beam, curve, diagram, stress, sec, turn, range, pick, push }) => {
  { // a bent piece: the neutral line is a circle arc of length L, curvature k (1/px), k > 0 sags (bottom stretched); z down from the neutral line
    const bent = (k, cx, ym, L) => { const kk = Math.abs(k) < 1e-6 ? 1e-6 : k, R = 1 / kk; return (s, z) => { const a = (s - .5) * L * kk; return [cx + (R + z) * Math.sin(a), ym - R + (R + z) * Math.cos(a)]; }; };
    const fibre = (p, z, c, w = 2.4, dash = '', a = 0, b = 1) => path(Array.from({ length: 33 }, (_, i) => p(mix(a, b, i / 32), z)), c, w, dash);
    const ends = (p, k, L, M, R = 24) => { if (Math.abs(M) < .5) return ''; const d = L * k / 2 * 180 / Math.PI, a = p(0, 0), b = p(1, 0); // M > 0 stretches the bottom
      return (M > 0 ? arc(...a, R, 235 - d, 125 - d, C.ink, 3, 1) + arc(...b, R, -55 + d, 55 + d, C.ink, 3, 1) : arc(...a, R, 125 - d, 235 - d, C.ink, 3, 1) + arc(...b, R, 55 + d, -55 + d, C.ink, 3, 1)); };

    V['14.1'] = { // cantilever 4 m: end couple 20 kN·m (pure) or end force 10 kN (simple)
      h: 200, c: [pick('w', '', [['p', 'Only a couple', 'Doar un cuplu'], ['s', 'A force', 'O forță']]), range('x', ['Cut at', 'Tăiem la'], 0, 3.5, .5, 1, v => nf(v.x, 1) + ' m')],
      play: [{ w: 'p', x: .5 }, { x: 3.5 }, { x: 1 }, { w: 's', x: .5 }, { x: 3.5 }, { x: 1 }],
      draw(v) {
        const p = v.w === 'p', M = p ? 20 : 10 * (4 - v.x), x0 = 28, L = 200, f = s => p ? 28 * s * s : 28 * s * s * (3 - s) / 2, X = x0 + v.x / 4 * L;
        let g = wall(x0, 22, 92) + beam(f, x0, x0 + L, 50, 24, 10, 1) + line(X, 26 + f(v.x / 4), X, 76 + f(v.x / 4), C.plas, 2.4, '5 4');
        g += p ? arc(x0 + L, 50 + f(1), 25, 80, -60, C.ink, 3, 1) + say(x0 + L + 24, 26 + f(1), 'M', C.ink) : arrow(x0 + L, 14 + f(1) - 6, x0 + L, 38 + f(1), C.ink, 3) + say(x0 + L + 16, 28 + f(1), 'P', C.ink);
        const fx = 312, y0 = 70, H = 100, s = M * 1.05;
        g += rect(262, y0, fx - 262, H) + stress(fx, y0 + 4, y0 + H - 4, q => s * (1 - 2 * q), 1) + say(fx + 12, y0 - 14, 'σ', C.sig, 'middle', 16);
        if (!p) for (let i = 0; i < 3; i++) g += arrow(fx - 16, y0 + 14 + i * 28, fx - 16, y0 + 34 + i * 28, C.tau, 2.4);
        if (!p) g += say(fx - 34, y0 + 55, 'τ', C.tau, 'middle', 17);
        return g + say(288, 194, t('the cut', 'tăietura'), C.soft, 'middle', 13) + say(X, 110 + f(v.x / 4), 'x', C.plas);
      },
      out: v => v.w === 'p' ? `M = −20 kN·m, T = 0 → <b>${t('pure', 'pură')}</b>: ${t('only σ on every cut', 'doar σ în orice secțiune')}` : `M = ${nf(-10 * (4 - v.x))} kN·m, T = +10 kN → <b>${t('simple', 'simplă')}</b>: σ ${t('and', 'și')} τ`,
    };
    V['14.2'] = { // beam 6 m, supports a from each end, P = 10 kN at both ends
      h: 236, c: [range('a', ['Overhang', 'Consola'], .5, 2.5, .1, 1.5, v => nf(v.a, 1) + ' m')], play: [{ a: .5 }, { a: 2.5 }, { a: 1.5 }],
      draw(v) {
        const x0 = 40, L = 300, k = v.a / 6, A = x0 + k * L, B = x0 + L - k * L, y = 46;
        const w = s => { const u = s * 6, a = v.a, l = 6 - 2 * a; if (u >= a && u <= 6 - a) return -(u - a) * (6 - a - u) / 2; const d = u < a ? a - u : u - (6 - a); return a * d * l / 2 + a * d * d / 2 - d * d * d / 6; };
        const f = s => w(s) * 1.5;
        let g = beam(f, x0, x0 + L, y, 14, 24, 1) + pin(A, y + 7) + roller(B, y + 7);
        for (const [x, s] of [[x0, 0], [x0 + L, 1]]) g += arrow(x, y + f(s) - 40, x, y + f(s) - 8, C.ink, 3);
        g += say(x0 - 14, 26, 'P') + say(x0 + L + 14, 26, 'P') + rect(A, 92, B - A, 138, C.mov, 'none', 0, '', .12);
        g += diagram(s => s * 6 < v.a ? -10 : s * 6 > 6 - v.a ? 10 : 0, x0, x0 + L, 116, 2.7, { lines: 16, c: C.tau }) + diagram(s => -10 * Math.min(v.a, s * 6, 6 - s * 6), x0, x0 + L, 210, 1.7, { down: true, lines: 16 });
        return g + say(20, 120, 'T', C.tau) + say(20, 214, 'M', C.sig) + say(190, 108, 'T = 0', C.ink, 'middle', 14) + say(190, 232, t('pure bending', 'încovoiere pură'), C.mov, 'middle', 14);
      },
      out: v => `${t('between the supports', 'între reazeme')}: T = 0, M = −10·${nf(v.a, 1)} = <b>${nf(-10 * v.a, 0)} kN·m</b> ${t('(constant)', '(constant)')}`,
    };
    V['14.3'] = {
      h: 224, c: [range('k', 'h / l', .05, .45, .01, .12, v => nf(v.k, 2))], play: [{ k: .05 }, { k: .45 }, { k: .12 }],
      draw(v) {
        const x0 = 50, L = 280, H = v.k * L, y = 44 + H / 2, deep = Math.max(0, v.k - .2) / .25, f = s => 22 * (1 - Math.pow(2 * s - 1, 2)), col = v.k > .2 + 1e-9 ? '#e6d3ec' : C.body;
        const p = (s, q) => [x0 + s * L + 11 * deep * Math.sin(2 * Math.PI * q) * Math.cos(Math.PI * s), y + f(s) + (q - .5) * H];
        let g = mesh(p, 10, 1, col) + arrow(190, 6, 190, y + f(.5) - H / 2 - 1, C.ink, 3) + say(204, 20, 'P') + pin(x0, y + H / 2) + roller(x0 + L, y + H / 2);
        return g + dimV(y - H / 2, y + H / 2, 22, '') + say(10, y + 5, 'h', C.soft) + dim(x0, x0 + L, 204, 'l');
      },
      out: v => `h / l = ${nf(v.k, 2)} ${v.k <= .2 + 1e-9 ? '≤' : '>'} 1/5 = ${nf(.2, 2)} · <b>${v.k <= .2 + 1e-9 ? t('slender bar: the theory fits', 'bară zveltă: teoria se aplică') : t('too deep: sections no longer stay flat', 'prea înaltă: secțiunile nu mai rămân plane')}</b>`,
    };
    V['14.4'] = { // oblique view: x along the bar, y into the picture, z down
      h: 196, c: [range('P', ['Load P', 'Forța P'], 0, 10, .5, 6, v => nf(v.P, 1) + ' kN')], play: [{ P: 0 }, { P: 10 }, { P: 6 }],
      draw(v) {
        const W = x => v.P * 3.4 * Math.sin(Math.PI * x / 270), q = (x, y, z) => [46 + x + y * 1.1, 92 + z - y * .62], run = (y, z) => Array.from({ length: 25 }, (_, i) => q(i * 11.25, y, z + W(i * 11.25)));
        let g = poly([q(-6, 0, -66), q(276, 0, -66), q(276, 0, 76), q(-6, 0, 76)], C.mov, C.mov, 1.2, '5 4', .09);
        g += poly([...run(-20, -15), ...run(20, -15).reverse()], '#fbf2de') + poly([...run(-20, -15), ...run(-20, 15).reverse()]) + poly([q(270, -20, -15), q(270, 20, -15), q(270, 20, 15), q(270, -20, 15)], '#e9d6ad');
        g += line(...q(0, 0, 0), ...q(270, 0, 0), C.soft, 1.6, '6 4') + path(run(0, 0), C.mov, 3.5);
        const top = q(135, 0, W(135) - 15); g += arrow(top[0], top[1] - 40, ...top, C.ink, 3) + say(top[0] + 14, top[1] - 26, 'P');
        for (const x of [0, 270]) { const [a, b] = q(x, -20, 15); g += pin(a, b); }
        return g + say(354, 17, t('symmetry plane', 'planul de simetrie'), C.mov, 'end', 13);
      },
      out: v => v.P < .5 ? t('No load: the axis is a straight line.', 'Fără încărcare: axa e o linie dreaptă.') : t('The axis is now a curve, and it <b>stays in the same plane</b>.', 'Axa e acum o curbă și <b>rămâne în același plan</b>.'),
    };
    V['14.5'] = { // piece 200 mm, h = 60 mm: top and bottom change by 0.6 mm per unit of M
      h: 180, c: [range('M', 'M', -10, 10, 1, 7, v => nf(v.M, 0, 1) + ' kN·m')], play: [{ M: 0 }, { M: 10 }, { M: -10 }, { M: 7 }],
      draw(v) {
        const k = v.M * .00042, L = 260, p = bent(k, 190, 88, L), H = 64, col = s => s * v.M > 0 ? C.sig : s * v.M < 0 ? C.neg : C.soft;
        let g = mesh((s, q) => p(s, (q - .5) * H), 10, 4) + fibre(p, -H / 2 + 1, col(-1), 4.5) + fibre(p, H / 2 - 1, col(1), 4.5) + fibre(p, 0, C.ink, 1.6, '7 4') + ends(p, k, L, v.M);
        return g + say(190, p(.5, -H / 2)[1] - 10, v.M > 0 ? t('shorter', 'se scurtează') : v.M < 0 ? t('longer', 'se lungește') : '', col(-1), 'middle', 14) + say(190, p(.5, H / 2)[1] + 21, v.M > 0 ? t('longer', 'se lungește') : v.M < 0 ? t('shorter', 'se scurtează') : '', col(1), 'middle', 14);
      },
      out: v => `${t('top', 'sus')} <b>${nf(200 - .6 * v.M, 1)}</b> · ${t('middle', 'mijloc')} ${nf(200, 1)} · ${t('bottom', 'jos')} <b>${nf(200 + .6 * v.M, 1)}</b> mm (${t('before', 'inițial')}: 200)`,
    };
    V['14.6'] = { // length of the layer at z: 200·(1 + z/2000)
      h: 180, c: [range('z', ['Layer z', 'Stratul z'], -30, 30, 5, 20, v => nf(v.z, 0, 1) + ' mm')], play: [{ z: -30 }, { z: 30 }, { z: 0 }],
      draw(v) {
        const k = .0029, L = 290, p = bent(k, 190, 96, L), z = v.z * 1.15, col = v.z > 0 ? C.sig : v.z < 0 ? C.neg : C.mov;
        return mesh((s, q) => p(s, (q - .5) * 69), 10, 6) + fibre(p, 0, C.mov, 2, '7 4') + fibre(p, z, col, 5) + say(190, 158, v.z === 0 ? t('neutral strip', 'fâșia neutră') : v.z > 0 ? t('this layer got longer', 'stratul s-a lungit') : t('this layer got shorter', 'stratul s-a scurtat'), col, 'middle', 14) + ends(p, k, L, 1, 20);
      },
      out: v => `${t('layer length', 'lungimea stratului')}: 200 → <b>${nf(200 + v.z / 10, 1)} mm</b> · ${v.z === 0 ? t('unchanged', 'neschimbată') : v.z > 0 ? t('longer', 'alungit') : t('shorter', 'scurtat')}`,
    };
    V['14.7'] = {
      h: 188, c: [pick('s', ['Section', 'Secțiunea'], [['r', 'Rectangle', 'Dreptunghi'], ['T', 'T', 'T']]), range('M', 'M', -10, 10, 1, 7, v => nf(v.M, 0, 1) + ' kN·m')],
      play: [{ s: 'r', M: 0 }, { M: 10 }, { M: -10 }, { M: 7 }, { s: 'T' }],
      draw(v) {
        const H = 90, T = v.s === 'T', zg = T ? 31.5 : 45, ym = 90, k = v.M * .0005, L = 170, p = bent(k, 120, ym, L), y0 = ym - zg;
        // zg = distance from the top to G
        let g = mesh((s, q) => p(s, -zg + q * H), 8, 2) + fibre(p, 0, C.mov, 3.5) + ends(p, k, L, v.M, 18);
        const top = v.M >= 0 ? C.neg : C.sig, bot = v.M >= 0 ? C.sig : C.neg, x = 312, b = 66, o = .25 + Math.abs(v.M) * .04;
        g += sec(T ? 'T' : 'rect', x, y0, b, H, 18, 22);
        if (v.M) g += T ? rect(x - 33, y0, 66, 22, top, 'none', 0, '', o) + rect(x - 9, y0 + 22, 18, zg - 22, top, 'none', 0, '', o) + rect(x - 9, ym, 18, H - zg, bot, 'none', 0, '', o) : rect(x - 33, y0, b, zg, top, 'none', 0, '', o) + rect(x - 33, ym, b, H - zg, bot, 'none', 0, '', o);
        g += line(p(1, 0)[0], p(1, 0)[1], 270, ym, C.mov, 1.2, '3 4') + line(266, ym, 360, ym, C.mov, 3.5) + dot(x, ym, 3.5, C.ink) + say(x + 6, ym - 7, 'G', C.ink, 'start', 13);
        return g + say(110, 176, t('side view: neutral strip', 'lateral: fâșia neutră'), C.mov, 'middle', 13) + say(310, 176, t('section: neutral axis', 'secțiune: axa neutră'), C.mov, 'middle', 13);
      },
      out: v => v.M === 0 ? t('No bending yet. The axis will be the line through G.', 'Încă nu e încovoiere. Axa va fi linia prin G.') : v.M > 0 ? t('Above the neutral axis: pressed. Below it: stretched.', 'Deasupra axei neutre: comprimat. Dedesubt: întins.') : t('Above the neutral axis: stretched. Below it: pressed.', 'Deasupra axei neutre: întins. Dedesubt: comprimat.'),
    };
    V['14.8'] = {
      h: 190, c: [pick('w', '', [['m', 'Only M', 'Doar M'], ['t', 'If there were τ', 'Dacă ar fi τ']]), range('b', ['Bend', 'Îndoire'], 0, 10, 1, 7, v => nf(v.b * 10) + ' %')],
      play: [{ w: 'm', b: 0 }, { b: 10 }, { b: 7 }, { w: 't' }, { w: 'm' }],
      draw(v) {
        const m = v.w === 'm', k = v.b * .00052, L = 216, p = bent(m ? k : 0, 126, 88, L), H = 70, lean = m ? 0 : v.b * 1.6;
        const pt = (s, q) => m ? p(s, (q - .5) * H) : [126 + (s - .5) * L + lean * (.5 - q) * 2, 88 + (q - .5) * H];
        let g = mesh(pt, 8, 2);
        const corner = (s, q, ds, dq, c) => { const o = pt(s, q), a = pt(s + ds, q), b = pt(s, q + dq), u = [a[0] - o[0], a[1] - o[1]], w = [b[0] - o[0], b[1] - o[1]], n = Math.hypot(...u), h = Math.hypot(...w), P = (i, j) => [o[0] + u[0] / n * i + w[0] / h * j, o[1] + u[1] / n * i + w[1] / h * j]; return path([P(11, 0), P(11, 11), P(0, 11)], c, 2); };
        g += poly([pt(.625, 0), pt(.75, 0), pt(.75, .5), pt(.625, .5)], m ? C.sig : C.tau, m ? C.sig : C.tau, 2, '', .18) + corner(.625, .5, .06, -.2, C.ink);
        // the same square, four times bigger
        const c = 320, y = 88, d = 30, tilt = m ? 0 : v.b * 1.8, w = m ? v.b * 1.1 : 0, Q = [[c - d - w + tilt, y - d], [c + d + w + tilt, y - d], [c + d - w - tilt, y + d], [c - d + w - tilt, y + d]];
        g += m ? poly([[c - d + w, y - d], [c + d - w, y - d], [c + d + w, y + d], [c - d - w, y + d]]) : poly(Q);
        const A = m ? [[c - d + w, y - d], [c + d - w, y - d], [c + d + w, y + d], [c - d - w, y + d]] : Q;
        g += line(c - d - 8, y, c + d + 8, y, 'none', 0);
        const ang = Math.atan2(A[3][1] - A[0][1], A[0][0] - A[3][0]) * 180 / Math.PI;
        return g + arc(A[3][0], A[3][1], 15, 0, ang, m ? C.ink : C.tau, 2) + say(c, 150, m ? t('lines stay straight', 'liniile rămân drepte') : t('the corner changes', 'colțul se schimbă'), m ? C.ink : C.tau, 'middle', 13) + (m ? ends(p, k, L, v.b, 17) : arrow(100, 40, 152, 40, C.tau, v.b ? 3 : 0) + arrow(152, 136, 100, 136, C.tau, v.b ? 3 : 0));
      },
      out: v => v.w === 'm' ? t('Sections only turn: the corners stay 90° → γ = 0 → <b>τ = 0</b>.', 'Secțiunile doar se rotesc: unghiuri de 90° → γ = 0 → <b>τ = 0</b>.') : t('τ would make the squares lean. This does not happen here.', 'τ ar înclina pătrățelele. Aici nu se întâmplă.'),
    };
    V['14.9'] = {
      h: 196, c: [range('M', 'M', 0, 10, 1, 7, v => nf(v.M) + ' kN·m')], play: [{ M: 0 }, { M: 10 }, { M: 7 }],
      draw(v) {
        const k = v.M * .00048, L = 210, p = bent(k, 126, 72, L);
        let g = ''; for (let i = 0; i < 5; i++) { const z = (i - 2) * 13; g += poly([...Array.from({ length: 25 }, (_, j) => p(j / 24, z - 5)), ...Array.from({ length: 25 }, (_, j) => p(1 - j / 24, z + 5))], '#fff', C.edge, 1.4); }
        g += ends(p, k, L, v.M, 18);
        const c = 315, y = 68, d = 24, s = v.M * 2.6; g += rect(c - d, y - d, 2 * d, 2 * d, '#fbf2de');
        if (v.M) for (const [q, col] of [[-13, C.neg], [13, C.sig]]) for (const side of [-1, 1]) { const e = c + side * d; g += q < 0 ? arrow(e + side * s, y + q, e, y + q, col, 2.2) : arrow(e, y + q, e + side * s, y + q, col, 2.2); }
        g += say(c, y - d - 9, sub0('σ', 'z') + ' = 0', C.ink, 'middle', 14) + say(c, y + d + 20, sub0('σ', 'z') + ' = 0', C.ink, 'middle', 14);
        g += say(126, 138, t('loose pages', 'foi libere'), C.soft, 'middle', 13);
        return g + rect(21, 150, 210, 26) + dimV(150, 176, 246, 'b = 40 mm') + say(126, 192, t('from above: same width', 'de sus: aceeași lățime'), C.soft, 'middle', 13);
      },
      out: v => v.M === 0 ? t('Straight: nothing pushes between the layers.', 'Dreaptă: nimic nu apasă între straturi.') : t('Each layer only gets longer or shorter. Between layers: nothing.', 'Fiecare strat doar se lungește sau se scurtează. Între ele: nimic.'),
    };
    V['14.10'] = { // EI = 4000 kN·m²; picture radius 1200 / M
      h: 208, c: [range('M', 'M', 8, 32, 1, 10, v => nf(v.M) + ' kN·m')], play: [{ M: 8 }, { M: 32 }, { M: 10 }],
      draw(v) {
        const R = 1200 / v.M, L = 130, k = 1 / R, p = bent(k, 190, 180, L), O = [190, 180 - R];
        let g = R <= 86 ? circle(...O, R, 'none', C.soft, 1.3, '5 4') : '';
        g += mesh((s, q) => p(s, (q - .5) * 16), 8, 1) + line(...O, ...p(0, 0), C.soft, 1.2, '4 3') + line(...O, ...p(1, 0), C.soft, 1.2, '4 3') + arrow(...O, ...p(.5, 0), C.mov, 2.4) + dot(...O, 4, C.ink);
        return g + say(O[0] + 10, O[1] - 5, 'O', C.ink, 'start') + say(R < 60 ? 178 : 203, O[1] + R * (R < 60 ? .75 : .55), 'ρ', C.mov, 'start', 18) + say(190, 205, t('the bent piece', 'bucata îndoită'), C.soft, 'middle', 13);
      },
      out: v => `M = ${nf(v.M)} kN·m → ρ = <b>${nf(4000 / v.M)} m</b> · ${t('more bending, smaller circle', 'mai multă îndoire, cerc mai mic')}`,
    };
    V['14.11'] = { // ρ = 10 m, piece dx = 1000 mm
      h: 214, c: [range('z', ['Fibre z', 'Fibra z'], -100, 100, 10, 70, v => nf(v.z, 0, 1) + ' mm')], play: [{ z: 0 }, { z: 100 }, { z: -100 }, { z: 70 }],
      draw(v) {
        const cx = 190, cy = 14, R = 132, th = 42, z = v.z * .42, Rz = R + z, P = (rr, a) => [cx + rr * Math.sin(rad(a)), cy + rr * Math.cos(rad(a))], run = (rr, a, b) => Array.from({ length: 25 }, (_, i) => P(rr, mix(a, b, i / 24)));
        let g = poly([...run(R - 46, -th, th), ...run(R + 46, th, -th)]) + line(cx, cy, ...P(R + 56, -th), C.soft, 1.2, '4 3') + line(cx, cy, ...P(R + 56, th), C.soft, 1.2, '4 3') + path(run(R, -th, th), C.ink, 1.8, '7 4') + dot(cx, cy, 4, C.ink);
        const same = th * R / Rz, col = v.z > 0 ? C.sig : v.z < 0 ? C.neg : C.ink;
        g += path(run(Rz, -Math.min(th, same), Math.min(th, same)), C.ink, 4);
        if (v.z > 0) g += path(run(Rz, -th, -same), C.sig, 7) + path(run(Rz, same, th), C.sig, 7);
        if (v.z < 0) g += path(run(Rz, -th, th), C.neg, 4) + path(run(Rz, -same, -th), C.neg, 7, '3 3') + path(run(Rz, th, same), C.neg, 7, '3 3');
        g += arc(cx, cy, 30, 270 - th, 270 + th, C.ink, 1.6) + say(cx, cy + 46, 'dφ', C.ink, 'middle', 14) + arrow(cx, cy, ...P(R, -15), C.mov, 1.8) + say(P(R * .55, -15)[0] - 9, P(R * .55, -15)[1] + 4, 'ρ', C.mov, 'end', 17);
        if (Math.abs(v.z) > 25) g += arrow(...P(R, 14), ...P(Rz, 14), col, 2.4) + say(P(R + z / 2, 14)[0] + 9, P(R + z / 2, 14)[1] + 5, 'z', col, 'start', 16);
        return g + say(30, 196, v.z > 0 ? '+ Δ' : v.z < 0 ? '− Δ' : 'dx', col, 'middle', 16);
      },
      out: v => `ε = z / ρ = ${nf(v.z, 0, 1)} / 10000 = <b>${nf(v.z / 10000, 3, 1)}</b> · 1000 mm → ${nf(1000 + v.z / 10)} mm`,
    };
    V['14.12'] = { // ρ = 200 m
      h: 206, c: [pick('m', '', [['s', 'Steel', 'Oțel'], ['a', 'Aluminium', 'Aluminiu'], ['w', 'Wood', 'Lemn']]), range('z', 'z', -100, 100, 10, 80, v => nf(v.z, 0, 1) + ' mm')],
      play: [{ m: 's', z: -100 }, { z: 100 }, { m: 'a' }, { m: 'w' }, { m: 's', z: 80 }],
      E: { s: 200000, a: 70000, w: 10000 },
      draw(v) {
        const E = this.E[v.m], y0 = 40, H = 132, y = y0 + H / 2 + v.z / 100 * H / 2, k = E / 200000, s = E * v.z / 200000;
        let g = stress(92, y0, y0 + H, q => (2 * q - 1) * 50, 1) + stress(286, y0, y0 + H, q => (2 * q - 1) * 75 * k, 1);
        g += line(20, y, 360, y, C.mov, 1.4, '5 4') + dot(92 + v.z / 2, y, 4.5, C.mov) + dot(286 + v.z * .75 * k, y, 4.5, C.mov);
        return g + say(92, 20, 'ε = z / ρ', C.ink, 'middle', 15) + say(286, 20, 'σ = E · ε', C.ink, 'middle', 15) + say(184, y0 + H / 2 - 6, '× E', C.ink, 'middle', 18) + arrow(160, y0 + H / 2 + 8, 208, y0 + H / 2 + 8, C.ink, 2.4) + say(190, 200, 'E = ' + nf(E / 1000) + ' GPa', C.soft, 'middle', 14);
      },
      out(v) { const E = this.E[v.m]; return `ε = ${nf(v.z / 200000, 4, 1)} → σ = ${nf(E)}·ε = <b>${nf(E * v.z / 200000, 1, 1)} MPa</b>`; },
    };
    V['14.13'] = { // rectangle 100 × 200 mm, σ = (z − z0) · 1 MPa/mm: pull = 50·(100 − z0)² N, push = 50·(100 + z0)² N
      h: 204, c: [range('a', ['Axis', 'Axa'], -60, 60, 10, 40, v => nf(v.a, 0, 1) + ' mm')], play: [{ a: 60 }, { a: -60 }, { a: 0 }],
      draw(v) {
        const y0 = 24, H = 160, k = .8, G = y0 + H / 2, ya = G + v.a * k, x = 168, s = q => (-100 + 200 * q - v.a) * .45;
        let g = rect(30, y0, 70, H) + line(22, ya, 108, ya, C.mov, 3) + dot(65, G, 4, C.ink) + say(52, G + 5, 'G') + say(65, 200, t('section', 'secțiune'), C.soft, 'middle', 13);
        g += stress(x, y0, y0 + H, s, 1, { n: 9 }) + line(108, ya, x, ya, C.mov, 1.2, '4 3');
        const P = 50 * Math.pow(100 - v.a, 2) / 1000, Q = 50 * Math.pow(100 + v.a, 2) / 1000, N = P - Q, X = 292;
        const yP = ya + (y0 + H - ya) * 2 / 3, yQ = ya - (ya - y0) * 2 / 3;
        g += arrow(X, yQ, X - Q * .05, yQ, C.neg, 4) + arrow(X, yP, X + P * .05, yP, C.sig, 4) + line(X, y0, X, y0 + H, C.soft, 1.4) + say(X + 6, yQ - 7, nf(Q), C.neg, 'start', 14) + say(X - 6, yP - 7, nf(P), C.sig, 'end', 14);
        return g + say(X, 200, Math.abs(N) < 1 ? 'N = 0' : 'N = ' + nf(N, 0, 1) + ' kN', Math.abs(N) < 1 ? C.tau : C.plas, 'middle', 15);
      },
      out: v => { const P = 50 * Math.pow(100 - v.a, 2) / 1000, Q = 50 * Math.pow(100 + v.a, 2) / 1000; return `${t('pull', 'întindere')} ${nf(P)} − ${t('push', 'compresiune')} ${nf(Q)} = <b>${nf(P - Q, 0, 1)} kN</b>${v.a === 0 ? ' · ' + t('through G', 'prin G') : ''}`; },
    };
    V['14.14'] = { // equal angle: sideways / down = I_yz / I_z ≈ 0.6, towards the corner side
      h: 196, c: [pick('s', ['Section', 'Secțiunea'], [['r', 'Rectangle', 'Dreptunghi'], ['L', 'L', 'L']]), range('P', ['Load P', 'Forța P'], 0, 10, .5, 8, v => nf(v.P, 1) + ' kN')],
      play: [{ s: 'r', P: 0 }, { P: 10 }, { s: 'L', P: 0 }, { P: 10 }, { P: 8 }],
      draw(v) {
        const L = v.s === 'L', dz = v.P * 4.6, dy = L ? -.6 * dz : 0, y0 = 44, cx = 200, b = L ? 90 : 60, h = 90, gx = L ? cx - b / 2 + 26 : cx, gy = L ? y0 + 64 : y0 + 45;
        const S = (x, y, fill, c, d) => L ? sec('L', x, y, b, h, 16, 16, fill, c) : sec('rect', x, y, b, h, 0, 0, fill, c);
        let g = line(gx, 24, gx, 192, C.soft, 1.2, '5 4') + S(cx, y0, 'none', C.soft) + S(cx + dy, y0 + dz, C.body, C.edge);
        g += arrow(gx + dy, Math.max(4, y0 + dz - 36), gx + dy, y0 + dz - 2, C.ink, 3) + say(gx + dy + 13, y0 + dz - 18, 'P');
        g += dot(gx, gy, 4, C.soft, '#fff') + arrow(gx, gy, gx + dy, gy + dz, C.mov, 3) + dot(gx + dy, gy + dz, 4.5, C.mov);
        return g + say(360, 30, t('seen along the bar', 'privit în lungul barei'), C.soft, 'end', 13);
      },
      out: v => { const w = v.P * 1.5; return `${t('down', 'în jos')} ${nf(w, 1)} mm · ${t('sideways', 'lateral')} <b>${nf(v.s === 'L' ? .6 * w : 0, 1)} mm</b> · ${sub('I', 'yz')} ${v.s === 'L' ? '≠' : '='} 0`; },
    };
    V['14.15'] = {
      h: 190, c: [range('M', 'M', 0, 40, 5, 20, v => nf(v.M) + ' kN·m'), range('E', 'EI', 2000, 8000, 500, 4000, v => nf(v.E) + ' kN·m²')],
      play: [{ M: 0, E: 4000 }, { M: 40 }, { E: 8000 }, { E: 2000 }, { M: 20, E: 4000 }],
      draw(v) {
        const k = v.M / v.E * .24, L = 250, p = bent(k, 190, 116, L), H = 14 + v.E / 250;
        return line(60, 116, 320, 116, C.soft, 1.2, '5 4') + mesh((s, q) => p(s, (q - .5) * H), 12, 2) + fibre(p, 0, C.mov, 2.4) + ends(p, k, L, v.M, H / 2 + 9) + say(190, 180, t('thicker picture = bigger EI', 'bară mai groasă în desen = EI mai mare'), C.soft, 'middle', 13);
      },
      out: v => v.M === 0 ? t('1/ρ = 0: the bar stays straight.', '1/ρ = 0: bara rămâne dreaptă.') : `1/ρ = M / EI = ${nf(v.M)} / ${nf(v.E)} = ${nf(v.M / v.E, 4)} 1/m → ρ = <b>${nf(v.E / v.M)} m</b>`,
    };
    const Iy = h => 100 * h * h * h / 12;
    V['14.16'] = { // rectangle b = 100 mm
      h: 190, c: [range('M', 'M', 0, 40, 5, 20, v => nf(v.M) + ' kN·m'), range('h', 'h', 100, 300, 20, 200, v => nf(v.h) + ' mm'), range('z', 'z', -150, 150, 10, 60, v => nf(v.z, 0, 1) + ' mm')],
      fix(v) { v.z = Math.max(-v.h / 2, Math.min(v.h / 2, v.z)); },
      play: [{ M: 20, h: 200, z: 100 }, { M: 40 }, { M: 20, h: 300 }, { h: 120 }, { h: 200, z: -100 }, { z: 60 }],
      draw(v) {
        const c = 90, H = v.h * .5, y0 = c - H / 2, y = c + v.z * .5, s = v.M * 1e6 / Iy(v.h), x = 230;
        let g = rect(40, y0, 50, H) + line(32, c, 98, c, C.soft, 1.2, '10 4 2 4') + dimV(y0, c + H / 2, 108, '') + say(117, c - 6, 'h', C.soft, 'start') + say(65, 184, 'b = 100', C.soft, 'middle', 13);
        g += stress(x, y0, c + H / 2, q => s * (q - .5) * v.h, .37);
        const sz = s * v.z; return g + line(32, y, x + sz * .37, y, C.mov, 1.4, '5 4') + dot(x + sz * .37, y, 5, C.mov) + circle(65, y, 4, C.mov, C.mov) + say(354, 24, sub0('σ', '') + ' = M·z / I', C.ink, 'end', 15);
      },
      out: v => { const I = Iy(v.h); return `I = ${nf(I / 1e6, 1)}·10⁶ mm⁴ · σ = ${nf(v.M)}·10⁶·(${nf(v.z, 0, 1)}) / I = <b>${nf(v.M * 1e6 * v.z / I, 1, 1)} MPa</b>`; },
    };
    V['14.17'] = { // M = 20 kN·m, b = 100, h = 200: M / W = 30 MPa, σ = 0.3 z
      h: 200, c: [range('z', ['Point z', 'Punctul z'], -100, 100, 10, 40, v => nf(v.z, 0, 1) + ' mm')],
      play: [{ z: 0 }, { z: 100 }, { z: -100 }, { z: 40 }],
      handle: v => [118 + v.z * .3 * 2, 96 + v.z * .72], drag(v, x, y) { v.z = Math.max(-100, Math.min(100, Math.round((y - 96) / 7.2) * 10)); },
      draw(v) {
        const c = 96, y = c + v.z * .72, edge = Math.abs(v.z) === 100, s = .3 * v.z;
        let g = stress(118, c - 72, c + 72, q => (q - .5) * 60, 2) + line(22, c, 214, c, C.soft, 1.2, '10 4 2 4') + line(30, y, 118 + s * 2, y, C.mov, 1.4, '5 4') + dot(118 + s * 2, y, 6, C.mov);
        const bar = (x, val, name, col) => rect(x, 160 - Math.abs(val) * 4, 34, Math.abs(val) * 4, col, 'none', 0, '', .7) + line(x - 6, 160, x + 40, 160, C.ink, 1.6) + say(x + 17, 178, name, C.ink, 'middle', 14) + say(x + 17, 152 - Math.abs(val) * 4, nf(Math.abs(val)), col, 'middle', 14);
        return g + bar(250, s, t('here', 'aici'), C.mov) + bar(316, 30, 'M/W', edge ? C.mov : C.soft) + say(30, y - 6, 'z', C.mov, 'start');
      },
      out: v => `σ = M·z / I = <b>${nf(.3 * v.z, 1, 1)} MPa</b> · M / W = ${nf(30, 1)} MPa · ${Math.abs(v.z) === 100 ? t('equal: at the edge', 'egale: pe margine') : t('not the same here', 'aici nu sunt egale')}`,
    };
    function sub0(a, b) { return b ? a + '_' + b : a; }
  }
});
VIZ.add((V, { C, r, t, nf, sub, line, path, poly, rect, circle, dot, arrow, arc, couple, say, wall, pin, roller, dim, dimV, beam, udl, curve, diagram, stress, sec, range, pick }) => {
  { // sections, sizes in mm; zg = distance from the top to G, I = moment of inertia about the horizontal axis through G
    const S = {
      rect: { h: 200, zg: 100, I: 100 * 200 ** 3 / 12 },
      I: { h: 200, zg: 100, I: (100 * 200 ** 3 - 90 * 160 ** 3) / 12 },
      T: { h: 200, zg: 220 / 3, I: 13280e4 / 3 }, // flange 140 × 40, web 40 × 160
      U: { h: 200, zg: 380 / 3, I: 13280e4 / 3 }, // the same T upside down
      circle: { h: 200, zg: 100, I: Math.PI * 200 ** 4 / 64 },
    };
    const draw = (kind, x, y, k, fill, c) => kind === 'rect' ? sec('rect', x, y, 100 * k, 200 * k, 0, 0, fill, c) : kind === 'circle' ? sec('circle', x, y, 200 * k, 200 * k, 0, 0, fill, c) : kind === 'I' ? sec('I', x, y, 100 * k, 200 * k, 10 * k, 20 * k, fill, c)
      : kind === 'T' ? sec('T', x, y, 140 * k, 200 * k, 40 * k, 40 * k, fill, c) : poly([[-20, 0], [20, 0], [20, 160], [70, 160], [70, 200], [-70, 200], [-70, 160], [-20, 160]].map(([a, b]) => [x + a * k, y + b * k]), fill, c);
    const zones = (kind, x, y, k, ya, o = .45) => { // the section clipped above and below the neutral axis
      const id = 'z15' + kind + Math.round(x) + Math.round(ya), half = (a, b, col) => `<clipPath id="${id}${col.slice(1)}"><rect x="0" y="${r(a)}" width="380" height="${r(b - a)}"/></clipPath><g clip-path="url(#${id}${col.slice(1)})" opacity="${o}">${draw(kind, x, y, k, col, col)}</g>`;
      return draw(kind, x, y, k, C.body, C.edge) + half(y, ya, C.neg) + half(ya, y + 200 * k, C.sig); };
    // stress diagram of a section of height 200 mm starting at y0: straight line, zero at G
    const sig = (x, y0, k, s, M, scale) => stress(x, y0, y0 + 200 * k, q => M * 1e6 * (200 * q - s.zg) / s.I, scale);
    const gauge = (y, val, lim, max, name, x = 24, w = 330) => { const X = s => x + w * Math.min(1, s / max), over = val > lim + 1e-9;
      return say(x, y - 7, name + ' = ' + nf(val, 1) + ' MPa', over ? C.plas : C.ink, 'start', 14) + rect(x, y, w, 14, '#fff', C.line, 1) + (val > .5 ? rect(x, y, X(val) - x, 14, over ? C.plas : C.sig, 'none', 0, '', .75) : '') + line(X(lim), y - 5, X(lim), y + 19, C.ink, 2.2) + say(X(lim), y - 7, 'R', C.ink, 'middle', 13); };
    const endM = (xa, xb, y, M, da = 0, R = 24) => Math.abs(M) < .5 ? '' : M > 0 ? arc(xa, y, R, 235 - da, 125 - da, C.ink, 3, 1) + arc(xb, y, R, -55 + da, 55 + da, C.ink, 3, 1) : arc(xa, y, R, 125 - da, 235 - da, C.ink, 3, 1) + arc(xb, y, R, 55 + da, -55 + da, C.ink, 3, 1);

    V['15.1'] = { // rectangle 100 × 200: σ = M·z / I = 0.015 · M · z
      h: 204, c: [range('M', 'M', 0, 20, 1, 20, v => nf(v.M) + ' kN·m'), range('z', 'z', -100, 100, 25, 50, v => nf(v.z, 0, 1) + ' mm')],
      play: [{ M: 20, z: 0 }, { z: 25 }, { z: 50 }, { z: 75 }, { z: 100 }, { z: -100 }],
      draw(v) {
        const y0 = 22, k = .8, c = y0 + 80, x = 232, sc = 2.2, y = c + v.z * k, s = .015 * v.M * v.z;
        let g = rect(36, y0, 72, 160) + line(28, c, 118, c, C.soft, 1.2, '10 4 2 4') + sig(x, y0, k, S.rect, v.M, sc);
        for (let i = -4; i <= 4; i++) g += line(x - 4, c + i * 20, x + 4, c + i * 20, C.ink, 1.2);
        g += line(28, y, x + s * sc, y, C.mov, 1.6, '5 4') + dot(x + s * sc, y, 5, C.mov) + dot(72, y, 4, C.mov) + say(26, y + 5, 'z', C.mov, 'end');
        return g + (Math.abs(s) > .4 ? say(x + s * sc + (s > 0 ? 9 : -9), y + (s > 0 ? -6 : 14), nf(s, 1, 1), s > 0 ? C.sig : C.neg, s > 0 ? 'start' : 'end', 14) : '') + say(x, 200, 'σ', C.sig, 'middle', 16);
      },
      out: v => `z = ${nf(v.z, 0, 1)} mm → σ = <b>${nf(.015 * v.M * v.z, 1, 1)} MPa</b> · ${t('edge', 'margine')}: ${nf(1.5 * v.M, 1)}`,
    };
    V['15.2'] = {
      h: 208, c: [range('z', 'z', -100, 100, 10, 70, v => nf(v.z, 0, 1) + ' mm')], play: [{ z: 100 }, { z: -100 }, { z: 70 }],
      draw(v) {
        const c = 90, k = .72, P = (y, z) => [110 + y, c + z * k], s = .3 * v.z, col = v.z > 0 ? C.sig : v.z < 0 ? C.neg : C.mov; // face seen at a slant: σ comes out towards the lower right
        const d = q => [q * 2.1, q * .55];
        let g = rect(50, c - 72, 120, 144) + line(40, c, 180, c, C.soft, 1.3, '10 4 2 4');
        const y = c + v.z * k; g += line(50, y, 170, y, col, 2);
        const tips = [];
        for (let i = 0; i < 6; i++) { const x = 58 + i * 21, [a, b] = d(s), p = [x, y], q = [x + a, y + b]; tips.push(q); g += v.z === 0 ? dot(x, y, 3, C.mov) : v.z > 0 ? arrow(...p, ...q, col, 2.2) : arrow(x - a, y - b, x, y, col, 2.2); if (v.z < 0) tips[i] = [x - a, y - b]; }
        if (v.z) g += line(...tips[0], ...tips[5], col, 2);
        return g + dim(50, 170, 188, 'b') + say(304, 88, t('same height,', 'aceeași înălțime,'), C.ink, 'middle', 14) + say(304, 106, t('same arrow', 'aceeași săgeată'), C.ink, 'middle', 14) + say(30, y + 5, 'z', col);
      },
      out: v => `z = ${nf(v.z, 0, 1)} mm: σ = <b>${nf(.3 * v.z, 1, 1)} MPa</b> ${t('at every point across the width b', 'în orice punct pe lățimea b')}`,
    };
    V['15.3'] = { // M = 20 kN·m, p = height of the point measured from the top
      h: 212, c: [pick('s', '', [['rect', 'Rectangle', 'Dreptunghi'], ['T', 'T', 'T'], ['circle', 'Circle', 'Cerc']]), range('p', ['Point', 'Punctul'], 0, 100, 5, 80, v => '')],
      play: [{ s: 'rect', p: 0 }, { p: 100 }, { p: 50 }, { s: 'T', p: 100 }, { p: 35 }],
      f(v) { const s = S[v.s]; let z = v.p * 2 - s.zg; if (Math.abs(z) < 4) z = 0; return { s, z, sg: 20e6 * z / s.I }; },
      draw(v) {
        const { s, z, sg } = this.f(v), k = .84, y0 = 20, ya = y0 + s.zg * k, x = 120, y = y0 + (s.zg + z) * k, col = z > 0 ? C.sig : z < 0 ? C.neg : C.mov;
        return zones(v.s, x, y0, k, ya) + line(24, ya, 220, ya, C.mov, 3) + dot(x, ya, 4, C.ink) + say(x + 8, ya - 7, 'G', C.ink, 'start', 14) + line(30, y, 232, y, col, 1.4, '5 4') + dot(x - 13, y, 6, col, '#fff')
          + say(300, ya - 22, t('pressed (−)', 'comprimat (−)'), C.neg, 'middle', 14) + say(300, ya + 33, t('stretched (+)', 'întins (+)'), C.sig, 'middle', 14) + say(300, ya + 5, t('σ = 0', 'σ = 0'), C.mov, 'middle', 16) + say(120, 206, t('neutral axis through G', 'axa neutră prin G'), C.mov, 'middle', 13);
      },
      out(v) { const { z, sg } = this.f(v); return `z = ${nf(z, 0, 1)} mm → σ = <b>${nf(sg, 1, 1)} MPa</b> · ${z > 0 ? t('tension', 'întindere') : z < 0 ? t('compression', 'compresiune') : t('on the neutral axis', 'pe axa neutră')}`; },
    };
    V['15.4'] = {
      h: 190, c: [range('M', 'M', -20, 20, 2, 16, v => nf(v.M, 0, 1) + ' kN·m')], play: [{ M: 0 }, { M: 20 }, { M: -20 }, { M: 16 }],
      draw(v) {
        const f = s => v.M * 4.4 * s * (1 - s), y = 84, da = v.M * 1.6, col = s => s * v.M > 0 ? C.sig : s * v.M < 0 ? C.neg : C.soft;
        let g = beam(f, 50, 210, y, 34, 8, 1);
        for (const s of [-1, 1]) g += curve(x => y + f((x - 50) / 160) + s * 16, 50, 210, col(s), 4.5);
        g += endM(50, 210, y, v.M, da) + sig(322, 40, .48, S.rect, v.M, 1.2) + line(322, 88, 340, 88, C.soft, 1, '4 3') + say(322, 164, 'σ', C.sig, 'middle', 16);
        return g + (v.M ? say(130, y + f(.5) - 25, v.M > 0 ? t('pressed', 'comprimat') : t('stretched', 'întins'), col(-1), 'middle', 14) + say(130, y + f(.5) + 34, v.M > 0 ? t('stretched', 'întins') : t('pressed', 'comprimat'), col(1), 'middle', 14) : '');
      },
      out: v => v.M > 0 ? t('M > 0: the <b>bottom</b> fibre is stretched, the top one pressed.', 'M > 0: fibra de <b>jos</b> e întinsă, cea de sus comprimată.') : v.M < 0 ? t('M < 0: the <b>top</b> fibre is stretched, the bottom one pressed.', 'M < 0: fibra de <b>sus</b> e întinsă, cea de jos comprimată.') : t('M = 0: no stress anywhere on the section.', 'M = 0: nicio tensiune în secțiune.'),
    };
    V['15.5'] = {
      h: 220, c: [pick('s', '', [['T', 'T', 'T'], ['U', 'T upside down', 'T întors']]), range('M', 'M', 0, 25, 1, 20, v => nf(v.M) + ' kN·m')],
      play: [{ s: 'T', M: 0 }, { M: 25 }, { M: 20 }, { s: 'U' }, { s: 'T' }],
      draw(v) {
        const s = S[v.s], k = .8, y0 = 32, ya = y0 + s.zg * k, B = y0 + 160, x = 236, sc = .9, top = -v.M * 1e6 * s.zg / s.I, bot = v.M * 1e6 * (200 - s.zg) / s.I;
        let g = draw(v.s, 76, y0, k, C.body, C.edge) + line(10, ya, x, ya, C.mov, 2, '6 4') + dimV(y0, ya, 148, '') + dimV(ya, B, 148, '') + say(157, (y0 + ya) / 2 + 5, 'z_s', C.ink, 'start', 14) + say(157, (ya + B) / 2 + 5, 'z_i', C.ink, 'start', 14) + sig(x, y0, k, s, v.M, sc);
        return g + say(x - 4, y0 - 9, sub0('σ', 'min') + ' = ' + nf(top), C.neg, 'middle', 14) + say(x + 24, B + 20, sub0('σ', 'max') + ' = ' + nf(bot, 0, 1), C.sig, 'middle', 14);
      },
      out: v => { const s = S[v.s]; return `${sub('z', 's')} = ${nf(s.zg)} mm, ${sub('z', 'i')} = ${nf(200 - s.zg)} mm · σ: <b>${nf(-v.M * 1e6 * s.zg / s.I)}</b> ${t('and', 'și')} <b>${nf(v.M * 1e6 * (200 - s.zg) / s.I, 0, 1)}</b> MPa`; },
    };
    V['15.6'] = {
      h: 196, c: [pick('s', '', [['rect', 'Rectangle', 'Dreptunghi'], ['I', 'I', 'I'], ['T', 'T', 'T']]), range('M', 'M', 0, 20, 1, 20, v => nf(v.M) + ' kN·m')],
      play: [{ s: 'rect', M: 0 }, { M: 20 }, { s: 'I' }, { s: 'T' }],
      draw(v) {
        const s = S[v.s], k = .76, y0 = 20, ya = y0 + s.zg * k, top = v.M * 1e6 * s.zg / s.I, bot = v.M * 1e6 * (200 - s.zg) / s.I;
        const bar = (x, val, col, name) => rect(x, 160 - val * 2.1, 34, val * 2.1, col, 'none', 0, '', .75) + say(x + 17, 153 - val * 2.1, nf(val), col, 'middle', 14) + say(x + 17, 178, name, C.ink, 'middle', 14);
        return draw(v.s, 68, y0, k, C.body, C.edge) + line(10, ya, 204, ya, C.mov, 2, '6 4') + sig(166, y0, k, s, v.M, .65) + bar(264, top, C.neg, t('top', 'sus')) + bar(324, bot, C.sig, t('bottom', 'jos')) + line(256, 160, 366, 160, C.ink, 1.6);
      },
      out: v => { const s = S[v.s], top = v.M * 1e6 * s.zg / s.I, bot = v.M * 1e6 * (200 - s.zg) / s.I; return `${t('top', 'sus')} ${nf(-top)} · ${t('bottom', 'jos')} ${nf(bot, 0, 1)} MPa → <b>${v.s === 'T' ? t('different', 'diferite') : t('equal', 'egale')}</b>`; },
    };
    V['15.7'] = { // M = 10 kN·m
      h: 204, c: [range('h', 'h', 100, 300, 10, 200, v => nf(v.h) + ' mm'), range('b', 'b', 60, 200, 10, 100, v => nf(v.b) + ' mm')],
      play: [{ h: 100, b: 100 }, { h: 200 }, { h: 300 }, { h: 200, b: 200 }, { b: 100 }],
      draw(v) {
        const k = .55, W = v.b * v.h * v.h / 6, s = 1e7 / W, c = 92, H = v.h * k, B = v.b * k;
        const bar = (x, H2, val, col, name) => rect(x, 170 - H2, 40, H2, col, 'none', 0, '', .75) + say(x + 20, 163 - H2, val, col, 'middle', 14) + say(x + 20, 189, name, C.ink, 'middle', 15);
        return rect(100 - B / 2, c - H / 2, B, H) + dimV(c - H / 2, c + H / 2, 26, '') + say(15, c + 5, 'h', C.soft) + dim(100 - B / 2, 100 + B / 2, c + H / 2 + 10, '') + say(100, c + H / 2 + 27, 'b', C.soft, 'middle', 14)
          + bar(228, W / 3e6 * 140, nf(W / 1e3), C.tau, 'W') + bar(308, Math.min(140, s * 1.4), nf(s, 1), C.sig, 'σ') + line(216, 170, 362, 170, C.ink, 1.6);
      },
      out: v => { const W = v.b * v.h * v.h / 6; return `W = b·h²/6 = ${nf(W / 1e3)}·10³ mm³ · σ = M/W = <b>${nf(1e7 / W, 1)} MPa</b> (M = 10 kN·m)`; },
    };
    V['15.8'] = { // timber 150 × 200: W = 10⁶ mm³ → σ (MPa) = M (kN·m); R = 15
      h: 184, c: [range('M', 'M', 0, 20, .5, 9, v => nf(v.M, 1) + ' kN·m')], play: [{ M: 0 }, { M: 15 }, { M: 20 }, { M: 12 }],
      draw(v) {
        const f = s => v.M * 2.2 * s * (1 - s) * 2, over = v.M > 15, y = 50;
        let g = beam(f, 70, 310, y, 40, 10, 1) + endM(70, 310, y, v.M, v.M * 2, 27);
        if (over) { const b = y + f(.5) + 20, d = (v.M - 15) * 4; g += poly([[190 - 3 - d / 3, b + 1], [188, b - d - 6], [193, b - d / 2 - 3], [193 + d / 3, b + 1]], '#f8fafc', C.plas, 2); }
        g += say(190, 124, over ? t('over the limit: it can crack', 'peste limită: poate crăpa') : t('safe', 'în siguranță'), over ? C.plas : C.tau, 'middle', 15);
        return g + gauge(154, v.M, 15, 20, 'σ');
      },
      out: v => `σ = M/W = ${nf(v.M, 1)}·10⁶ / 10⁶ = <b>${nf(v.M, 1)} MPa</b> ${v.M <= 15 ? '≤' : '>'} R = 15 MPa`,
    };
    V['15.9'] = { // b = 150 mm, R = 15 MPa: M (kN·m) = 0.000375 · h²
      h: 190, c: [pick('w', '', [['v', 'Verify', 'Verificare'], ['d', 'Design', 'Dimensionare'], ['c', 'Capacity', 'Efort capabil']]), range('M', 'M', 2, 34, 1, 12, v => nf(v.M, v.w === 'c' ? 1 : 0) + ' kN·m'), range('h', 'h', 80, 300, 10, 200, v => nf(v.h) + ' mm')],
      fix(v) { if (v.w === 'd') v.h = Math.ceil(Math.sqrt(v.M / .000375) / 10 - 1e-9) * 10; if (v.w === 'c') v.M = .000375 * v.h * v.h; },
      play: [{ w: 'v', M: 12, h: 200 }, { M: 18 }, { w: 'd' }, { M: 30 }, { w: 'c', h: 200 }, { h: 300 }],
      draw(v) {
        const H = v.h * .45, c = 90, s = v.M * 1e6 / (150 * v.h * v.h / 6), ok = s <= 15 + 1e-9, ask = v.w === 'd' ? 'h' : v.w === 'c' ? 'M' : 'σ';
        let g = beam(q => 10 * 4 * q * (1 - q), 44, 204, 76, 22, 8, 1) + endM(44, 204, 76, v.M, 8, 22);
        g += rect(268, c - H / 2, 67.5, H, v.w === 'd' ? '#fdf0c4' : C.body, v.w === 'd' ? C.mov : C.edge, v.w === 'd' ? 2.6 : 1.6) + dimV(c - H / 2, c + H / 2, 346, '') + say(354, c + 5, 'h', v.w === 'd' ? C.mov : C.soft, 'start', 16) + say(302, c + H / 2 + 18, '150', C.soft, 'middle', 13);
        g += say(124, 140, 'M = ' + nf(v.M, v.w === 'c' ? 1 : 0) + ' kN·m', v.w === 'c' ? C.mov : C.ink, 'middle', 17) + say(124, 164, 'R = 15 MPa', C.ink, 'middle', 14);
        return g + say(302, 19, ask + ' = ?', C.mov, 'middle', 18);
      },
      out(v) { const s = v.M * 1e6 / (150 * v.h * v.h / 6); return v.w === 'v' ? `σ = M/W = <b>${nf(s, 1)} MPa</b> ${s <= 15 + 1e-9 ? '≤ 15: ' + t('it holds', 'rezistă') : '> 15: ' + t('too much', 'prea mult')}` : v.w === 'd' ? `W ≥ M/R = ${nf(v.M / 15 * 1000)}·10³ mm³ → h = <b>${nf(v.h)} mm</b> (${t('rounded up', 'rotunjit în sus')})` : `${sub('M', 'cap')} = W·R = ${nf(150 * v.h * v.h / 6 / 1000)}·10³ · 15 = <b>${nf(v.M, 1)} kN·m</b>`; },
    };
    V['15.10'] = { // l = 4 m: M = q·l²/8 = 2q; W = 10⁶ mm³
      h: 232, c: [range('q', 'q', 0, 10, .5, 5, v => nf(v.q, 1) + ' kN/m')], play: [{ q: 0 }, { q: 7.5 }, { q: 10 }, { q: 7.5 }],
      draw(v) {
        const x0 = 40, x1 = 300, y = 52, f = s => v.q * 1.2 * 3.2 * (s - 2 * s ** 3 + s ** 4), M = 2 * v.q;
        let g = beam(f, x0, x1, y, 16, 14, 1) + udl(x0, x1, y - 9, v.q * 3.2) + pin(x0, y + 8) + roller(x1, y + 8) + say(x1 + 14, 30, 'q', C.ink, 'start');
        g += diagram(s => 4 * M * s * (1 - s), x0, x1, 108, 2.3, { down: true, signs: false }) + say(20, 113, 'M', C.sig) + say((x0 + x1) / 2, 100, nf(M, 1) + ' kN·m', C.sig, 'middle', 14);
        g += sec('rect', 344, 92, 39, 52) + say(344, 160, '150×200', C.soft, 'middle', 12) + say(176, 172, 'l = 4 m', C.soft, 'middle', 13);
        return g + gauge(208, M, 15, 20, 'σ');
      },
      out: v => `M = q·l²/8 = ${nf(2 * v.q, 1)} kN·m → σ = <b>${nf(2 * v.q, 1)} MPa</b> ${v.q < 7.5 ? '< 15' : v.q > 7.5 ? '> 15: ' + t('too much', 'prea mult') : '= R: ' + sub('q', 'cap') + ' = ' + nf(7.5, 1)}`,
    };
    V['15.11'] = { // R = 200 MPa; far edge 126.7 mm from G
      h: 224, c: [pick('s', '', [['T', 'T', 'T'], ['U', 'T upside down', 'T întors']]), range('M', 'M', 0, 80, 5, 60, v => nf(v.M) + ' kN·m')],
      play: [{ s: 'T', M: 0 }, { M: 60 }, { M: 75 }, { s: 'U' }, { M: 60 }, { s: 'T' }],
      draw(v) {
        const s = S[v.s], k = .5, y0 = 14, ya = y0 + s.zg * k, B = y0 + 100, top = v.M * 1e6 * s.zg / s.I, bot = v.M * 1e6 * (200 - s.zg) / s.I, far = s.zg > 100;
        let g = zones(v.s, 110, y0, k, ya, .3) + line(40, ya, 190, ya, C.mov, 2, '6 4') + dimV(y0, ya, 196, '') + dimV(ya, B, 196, '') + say(206, (y0 + ya) / 2 + 5, nf(s.zg), far ? C.plas : C.soft, 'start', far ? 16 : 13) + say(206, (ya + B) / 2 + 5, nf(200 - s.zg), far ? C.soft : C.plas, 'start', far ? 13 : 16);
        g += say(300, far ? y0 + 20 : B - 8, t('farthest', 'marginea'), C.plas, 'middle', 13) + say(300, far ? y0 + 36 : B + 8, t('edge', 'depărtată'), C.plas, 'middle', 13);
        return g + gauge(148, top, 200, 240, t('σ top', 'σ sus')) + gauge(198, bot, 200, 240, t('σ bottom', 'σ jos'));
      },
      out: v => `W = I / |z|<sub>max</sub> = ${nf(44.3, 1)}·10⁶ / ${nf(126.7, 1)} = ${nf(349)}·10³ mm³ → σ = <b>${nf(v.M * 1e6 / (13280e4 / 3 / (380 / 3)))} MPa</b> ${v.M * 1e6 / (13280e4 / 3 / (380 / 3)) <= 200 ? '≤' : '>'} R`,
    };
    V['15.12'] = {
      h: 184, c: [pick('u', '', [['k', 'kN and m', 'kN și m'], ['n', 'N and mm', 'N și mm']]), range('M', 'M', 1, 20, 1, 15, v => nf(v.M) + ' kN·m')],
      play: [{ u: 'k', M: 1 }, { M: 15 }, { u: 'n' }, { u: 'k' }, { u: 'n' }],
      draw(v) {
        const n = v.u === 'n', x0 = 50, x1 = 290, y = 66, h = 10 + v.M * 2.2;
        let g = wall(x0, 30, 102) + rect(x0, y - 6, x1 - x0, 12) + arrow(x1, y - 6 - h, x1, y - 7, C.ink, 4) + say(x1 + 10, y - 16, nf(n ? v.M * 1000 : v.M) + (n ? ' N' : ' kN'), C.ink, 'start', 16);
        if (n) for (let i = 0; i <= 50; i++) g += line(x0 + i * 4.8, y + 6, x0 + i * 4.8, y + (i % 10 ? 11 : 16), C.soft, 1);
        g += dim(x0, x1, 96, n ? '1000 mm' : '1 m') + couple(x0 + 30, y, 22, -1, C.sig);
        return g + say(190, 144, n ? nf(v.M) + '·10⁶ N·mm' : nf(v.M) + ' kN·m', C.sig, 'middle', 24) + say(190, 170, t('the same moment', 'același moment'), C.soft, 'middle', 13);
      },
      out: v => v.u === 'k' ? `M = F·d = ${nf(v.M)} kN · 1 m = <b>${nf(v.M)} kN·m</b>` : `${nf(v.M * 1000)} N · 1000 mm = <b>${nf(v.M)}·10⁶ N·mm</b> → σ = M/W ${t('in MPa', 'în MPa')}`,
    };
    function sub0(a, b) { return a + '_{' + b + '}'; }
  }
});
VIZ.add((V, { C, r, t, nf, sub, mix, line, path, poly, rect, circle, dot, arrow, arc, say, pin, roller, dim, dimV, beam, udl, curve, stress, sec, fade, turn, axes, range, pick, push }) => {
  // normal stress on a face of a slice: out = outward direction (±1), f(q) in pixels, tension +, q = 0 at the top
  const face = (x, y0, y1, out, f, n = 6) => { let g = ''; const P = q => [x + out * Math.abs(f(q)), mix(y0, y1, q)];
    for (let i = 0; i < 30; i++) { const a = i / 30, b = (i + 1) / 30, c = f((a + b) / 2) >= 0 ? C.sig : C.neg; if (Math.max(Math.abs(f(a)), Math.abs(f(b))) > .5) g += poly([[x, mix(y0, y1, a)], P(a), P(b), [x, mix(y0, y1, b)]], c, 'none', 0, '', .16) + line(...P(a), ...P(b), c, 2); }
    for (let i = 0; i < n; i++) { const q = i / (n - 1), v = f(q), y = mix(y0, y1, q); g += v >= 0 ? arrow(x, y, x + out * v, y, C.sig, 1.7) : arrow(x - out * v, y, x, y, C.neg, 1.7); }
    return g + line(x, y0, x, y1, C.ink, 2); };
  V['16.1'] = { // two boards on each other: I = b·H³/48 loose against b·H³/12 glued, so the sag is 4 times larger
    h: 178, c: [pick('g', '', [['loose', 'Loose', 'Libere'], ['glued', 'Glued', 'Lipite']]), range('F', ['Load', 'Sarcina'], 0, 100, 5, 70, v => nf(v.F) + ' N')],
    play: [{ g: 'loose', F: 0 }, { F: 100 }, { F: 40 }, { g: 'glued' }, { F: 100 }, { F: 70 }],
    draw(v) {
      const x0 = 46, x1 = 334, y0 = 84, H = 56, w = v.F * (v.g === 'loose' ? .4 : .1), f = s => { const u = Math.min(s, 1 - s); return w * (3 * u - 4 * u * u * u); };
      let g = pin(x0, y0 + H / 2) + roller(x1, y0 + H / 2);
      if (v.g === 'loose') g += beam(f, x0, x1, y0 - H / 4, H / 2, 12) + beam(f, x0, x1, y0 + H / 4, H / 2, 12, 1, '#eed9ac');
      else { g += beam(f, x0, x1, y0, H, 12) + curve(x => y0 + f((x - x0) / (x1 - x0)), x0, x1, C.tau, 2);
        if (v.F > 5) for (const s of [.16, .34, .66, .84]) { const x = mix(x0, x1, s), y = y0 + f(s), d = (s < .5 ? -1 : 1) * (6 + v.F * .16); g += arrow(x - d / 2, y + 8, x + d / 2, y + 8, C.tau, 2.4) + arrow(x + d / 2, y - 8, x - d / 2, y - 8, C.tau, 2.4); } }
      const top = y0 + w - H / 2;
      return g + (v.F > 2 ? arrow(190, top - 6 - v.F * .24, 190, top, C.ink, 3) + say(202, Math.max(16, top - 8 - v.F * .12), 'F') : '');
    },
    out: v => `${t('sag', 'săgeata')}: <b>${nf(v.F * (v.g === 'loose' ? .08 : .02), 1)} mm</b> · ${v.F < 5 ? t('no load yet', 'încă fără sarcină') : v.g === 'loose' ? t('the ends slide: 4× more than glued', 'capetele lunecă: de 4× cât lipite') : t('no sliding, the glue works in τ', 'fără lunecare, cleiul lucrează la τ')}`,
  };
  V['16.2'] = { // l = 4 m, q = 10 kN/m: M(x) = 5x(4 − x) kN·m; slice dx = 0.4 m
    h: 222, c: [range('x', ['Slice at x', 'Felia la x'], .2, 3.8, .1, .8, v => nf(v.x, 1) + ' m')], play: [{ x: .4 }, { x: 2 }, { x: 3.4 }, { x: .8 }],
    M: x => 5 * x * (4 - x),
    draw(v) {
      const X = x => 40 + x * 75, a = this.M(v.x - .2), b = this.M(v.x + .2), k = 3.4, y0 = 100, y1 = 190;
      let g = rect(40, 38, 300, 20) + pin(40, 58) + roller(340, 58) + udl(40, 340, 38, 18, C.ink, 13) + say(352, 34, 'q') + rect(X(v.x - .2), 38, 30, 20, C.sig, C.sig, 1.4, '', .3);
      g += line(X(v.x - .2), 58, 150, y0, C.soft, 1, '4 3') + line(X(v.x + .2), 58, 230, y0, C.soft, 1, '4 3') + rect(150, y0, 80, y1 - y0) + line(150, (y0 + y1) / 2, 230, (y0 + y1) / 2, C.soft, 1, '8 3 2 3') + say(190, 138, 'dx', C.ink, 'middle', 14);
      g += face(150, y0, y1, -1, q => k * a * (2 * q - 1)) + face(230, y0, y1, 1, q => k * b * (2 * q - 1));
      return g + say(100, 213, `M = ${nf(a, 1)} kN·m`, C.sig, 'middle', 14) + say(280, 213, `M = ${nf(b, 1)} kN·m`, C.sig, 'middle', 14);
    },
    out(v) { const d = this.M(v.x + .2) - this.M(v.x - .2); return `${t('right M − left M', 'M dreapta − M stânga')} = <b>${nf(d, 1, 1)} kN·m</b> · ${Math.abs(d) < .05 ? t('equal faces (T = 0)', 'fețe egale (T = 0)') : t('unequal faces', 'fețe inegale')}`; },
  };
  V['16.3'] = { // 100 × 200 mm, level z = 50 mm, dx = 100 mm, left M = 10 kN·m: N1 = 56.25 kN, dN1 = 0.5625·T
    h: 214, c: [range('T', 'T', -20, 20, 4, 16, v => nf(v.T, 0, 1) + ' kN')], play: [{ T: 0 }, { T: 20 }, { T: -20 }, { T: 16 }],
    draw(v) {
      const a = 120, b = 260, Y = z => 80 + z * .65, yc = Y(50), yb = Y(100), k = 3, s = q => 7.5 + 7.5 * q, m = (10 + v.T * .1) / 10, N = 56.25, N2 = N + .5625 * v.T;
      let g = rect(a, Y(-100), b - a, yc - Y(-100), 'none', C.soft, 1.2, '5 4') + say(190, 34, t('upper part, removed', 'partea de sus, înlăturată'), C.soft, 'middle', 13) + line(a - 10, Y(0), b + 10, Y(0), C.soft, 1, '8 3 2 3') + rect(a, yc, b - a, yb - yc);
      g += face(a, yc, yb, -1, q => k * s(q), 4) + face(b, yc, yb, 1, q => k * s(q) * m, 4);
      if (v.T) { const d = -v.T * 1.3; for (const x of [150, 190, 230]) g += arrow(x - d / 2, yc - 7, x + d / 2, yc - 7, C.tau, 2.8); g += say(190, yc - 18, 'τ on b·dx', C.tau, 'middle', 14).replace('on', t('on', 'pe')); }
      g += arrow(a, 168, a - N * 1.2, 168, C.sig, 4) + arrow(b, 168, b + N2 * 1.2, 168, C.sig, 4) + say(a - 34, 190, 'N_1', C.sig) + say(b + 38, 190, 'N_1 + dN_1', C.sig);
      return g + dim(a, b, 182, 'dx');
    },
    out(v) { const d = .5625 * v.T; return `${nf(56.25 + d, 2)} − 56${t('.', ',')}25 = ${nf(d, 2, 1)} kN → τ = <b>${nf(Math.abs(d) * .1, 2)} MPa</b>${v.T ? '' : ' · ' + t('nothing to hold', 'nimic de ținut')}`; },
  };
  V['16.4'] = {
    h: 208, c: [range('b', ['Width b', 'Lățimea b'], 40, 240, 10, 80, v => nf(v.b) + ' mm')], play: [{ b: 80 }, { b: 240 }, { b: 80 }],
    draw(v) {
      const x = 172, y0 = 20, h = 150, n = Math.max(3, Math.round(v.b / 34)), c = Math.max(0, v.b - 140) / 100 * .75; let g = rect(x - v.b / 2, y0, v.b, h);
      for (const q of [.14, .5, .86]) {
        const tips = [], y = y0 + q * h - 14, L = 36 * (1 - (2 * q - 1) * (2 * q - 1) * .65);
        for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) * 2 - 1 : 0, X = x + u * (v.b / 2 - 9), l = L * (1 + c * (u * u - .42)); g += arrow(X, y, X, y + l, C.tau, 2.2); tips.push([X, y + l]); }
        if (q === .5) g += path(tips, C.ink, 1.4, '4 3');
      }
      return g + arrow(336, 45, 336, 135, C.ink, 4) + say(336, 160, 'T', C.ink, 'middle', 18) + dim(x - v.b / 2, x + v.b / 2, 182, 'b') + dimV(y0, y0 + h, 12, 'h');
    },
    out: v => `b = ${nf(v.b)} mm, h = 150 mm · ${v.b < 150 ? t('one level: the same τ', 'un nivel: același τ') : t('<b>wide</b>: not equal, only approximate', '<b>lată</b>: inegal, doar aproximativ')}`,
  };
  V['16.5'] = { // x to the right, z down: right face τ down, left face up, bottom to the right, top to the left
    h: 222, c: [pick('n', ['Arrows', 'Săgeți'], [['2', '2', '2'], ['4', '4', '4']]), range('s', 'τ', 0, 100, 5, 60, v => nf(v.s) + ' MPa')],
    play: [{ n: '2', s: 0 }, { s: 100 }, { s: 0 }, { n: '4' }, { s: 100 }, { s: 60 }],
    draw(v) {
      const x = 190, y = 112, a = 52, L = v.s * .45, two = v.n === '2';
      let q = rect(x - a, y - a, 2 * a, 2 * a) + arrow(x + a + 10, y - L, x + a + 10, y + L, C.tau, 3.6) + arrow(x - a - 10, y + L, x - a - 10, y - L, C.tau, 3.6);
      if (!two) q += arrow(x - L, y + a + 10, x + L, y + a + 10, C.tau, 3.6) + arrow(x + L, y - a - 10, x - L, y - a - 10, C.tau, 3.6);
      if (v.s > 8) q += say(x + a + 20, y + 5, 'τ_{xz}', C.tau, 'start') + (two ? '' : say(x, y - a - 20, 'τ_{zx}', C.tau));
      let g = rect(x - a, y - a, 2 * a, 2 * a, 'none', C.soft, 1.2, '5 4') + turn(two ? -v.s * .25 : 0, x, y, q) + arrow(30, 180, 66, 180, C.soft, 1.4) + say(74, 185, 'x', C.soft) + arrow(30, 180, 30, 212, C.soft, 1.4) + say(44, 214, 'z', C.soft);
      return g + (two && v.s > 8 ? arc(x, y, 92, 58, 22, C.ink, 2.4, 1) + say(290, 40, t('spins', 'se rotește'), C.ink, 'start') : '');
    },
    out: v => v.s < 3 ? t('no stress', 'fără tensiune') : v.n === '2' ? t('Two arrows only: a turning pair, the square <b>spins</b>.', 'Doar două săgeți: un cuplu, pătratul <b>se rotește</b>.') : `${sub('τ', 'xz')} = ${sub('τ', 'zx')} = <b>${nf(v.s)} MPa</b> · ${t('the two turns cancel', 'cele două rotiri se anulează')}`,
  };
  V['16.6'] = { // 100 × 200 mm, M = 10 kN·m: σ = 0.15·z MPa, N1 = 7.5·(100² − z²) N
    h: 205, c: [range('z', ['Level z', 'Nivelul z'], -100, 100, 10, 50, v => nf(v.z, 0, 1) + ' mm')], play: [{ z: 100 }, { z: 0 }, { z: -100 }, { z: 50 }],
    draw(v) {
      const Y = z => 102 + z * .82, y = Y(v.z), x = 186, k = 4, N = 7.5 * (10000 - v.z * v.z) / 1000;
      let g = rect(26, Y(-100), 80, Y(100) - Y(-100)) + rect(26, y, 80, Y(100) - y, C.sig, 'none', 0, '', .28) + line(14, Y(0), 236, Y(0), C.soft, 1, '8 3 2 3');
      g += fade(.22, face(x, Y(-100), Y(100), 1, q => k * 15 * (2 * q - 1), 11));
      if (v.z < 100) { const f = q => k * .15 * mix(v.z, 100, q); g += face(x, y, Y(100), 1, f, Math.max(2, Math.round((100 - v.z) / 25) + 1)); }
      g += line(24, y, 236, y, C.tau, 2, '6 3') + say(14, y + 5, 'z', C.tau) + line(x, Y(-100), x, Y(100), C.ink, 2);
      const m = Y((v.z + 100) / 2);
      if (N > 1) g += path([[258, y], [264, y], [264, Y(100)], [258, Y(100)]], C.soft, 1.4) + arrow(270, m, 270 + N * 1.15, m, C.sig, 5) + say(286, m - 10, 'N_1', C.sig, 'middle', 18);
      return g;
    },
    out(v) { const N = 7.5 * (10000 - v.z * v.z) / 1000; return `${sub('N', '1')} = <b>${nf(N, 2)} kN</b> · ${N < .1 ? Math.abs(v.z - 100) < 1 ? t('nothing below the line', 'nimic sub linie') : t('whole section: pull = push', 'toată secțiunea: se anulează') : Math.abs(v.z) < 1 ? t('the whole pulled half: largest', 'toată jumătatea întinsă: maxim') : v.z > 0 ? t('only pull below', 'dedesubt doar întindere') : t('some push below takes away', 'compresiunea de dedesubt scade')}`; },
  };
  V['16.7'] = { // 100 × 200 mm, τ on the neutral axis = 0.075·T (kN → MPa)
    h: 205, c: [range('T', 'T', 0, 20, 2, 12, v => nf(v.T) + ' kN')], play: [{ T: 0 }, { T: 20 }, { T: 0 }, { T: 12 }],
    draw(v) {
      const Y = M => 108 - M * 2.9, a = 70, b = 310;
      let g = axes(40, 108, 352, 10, 'x', 'M') + poly([[a, 108], [a, Y(10)], [b, Y(10 + v.T)], [b, 108]], C.sig, 'none', 0, '', .13) + line(a, Y(10), b, Y(10 + v.T), C.sig, 3) + line(a, Y(10), b, Y(10), C.soft, 1, '4 3');
      g += say(a, Y(10) - 8, '10', C.sig) + say(b + 8, Y(10 + v.T) + 5, nf(10 + v.T), C.sig, 'start') + dim(a, b, 116, '1 m');
      g += rect(a, 148, b - a, 48) + rect(a, 172, b - a, 24, '#eed9ac', C.edge) + line(a, 172, b, 172, C.tau, 1.4);
      if (v.T) for (let i = 0; i < 5; i++) { const x = a + 24 + i * 48, L = v.T * 2; g += arrow(x + L / 2, 172, x - L / 2, 172, C.tau, 3.4); }
      return g + say(b + 12, 177, v.T ? 'τ' : 'τ = 0', C.tau, 'start', 17);
    },
    out: v => v.T ? `M +${nf(v.T)} kN·m ${t('per metre', 'pe metru')} → τ = <b>${nf(.075 * v.T, 2)} MPa</b> ${t('on the middle line', 'pe linia de mijloc')}` : t('M is the same everywhere: nothing wants to slide.', 'M e același peste tot: nimic nu vrea să lunece.'),
  };
  V['16.8'] = { // 100 × 200 mm: area below z = (100 − z)·100 mm², distance of its centre = (100 + z)/2
    h: 205, c: [range('z', ['Level z', 'Nivelul z'], -100, 100, 10, 40, v => nf(v.z, 0, 1) + ' mm')], play: [{ z: 100 }, { z: -100 }, { z: 0 }, { z: 40 }],
    draw(v) {
      const Y = z => 102 + z * .84, y = Y(v.z), c = Y((v.z + 100) / 2), S = (100 - v.z) * (100 + v.z) / 20;
      let g = rect(56, Y(-100), 88, Y(100) - Y(-100)) + rect(56, y, 88, Y(100) - y, C.tau, C.tau, 1.6, '', .28) + line(30, Y(0), 196, Y(0), C.soft, 1.2, '8 3 2 3') + line(44, y, 156, y, C.tau, 2, '6 3');
      if (100 - v.z > 24) g += say(78, c + 5, 'Ω', C.tau, 'middle', 17);
      g += dot(100, c, 4, C.ink) + line(100, c, 182, c, C.soft, 1.2, '3 3') + (v.z > -90 ? arrow(172, Y(0), 172, c, C.ink, 2.4) + say(184, (Y(0) + c) / 2 + (c - Y(0) < 30 ? -8 : 5), t('distance', 'distanța'), C.ink, 'start', 14) : '');
      g += line(266, 186, 340, 186, C.ink, 1.5) + rect(286, 186 - S * .3, 34, S * .3, C.tau, C.tau, 1.4, '', .4) + say(303, 180 - S * .3, nf(S, 0), C.tau, 'middle', 14) + say(303, 199, 'S_{Ω} (cm³)', C.tau, 'middle', 14);
      return g + say(30, Y(0) - 6, t('axis', 'axa'), C.soft, 'middle', 13);
    },
    out: v => `${sub('S', 'Ω')} = ${nf(100 - v.z)} cm² × ${nf((100 + v.z) / 20, 1)} cm = <b>${nf((100 - v.z) * (100 + v.z) / 20)} cm³</b>`,
  };
  V['16.9'] = { // h = 200 mm: τ = 1.5·(T/20)·(100/b)·(1 − (z/100)²) MPa
    h: 214, c: [range('T', 'T', 0, 40, 2, 20, v => nf(v.T) + ' kN'), range('b', ['Width b', 'Lățimea b'], 60, 200, 10, 100, v => nf(v.b) + ' mm'), range('z', ['Level z', 'Nivelul z'], -100, 100, 10, 30, v => nf(v.z, 0, 1) + ' mm')],
    play: [{ T: 20, b: 100, z: 0 }, { T: 40 }, { T: 20 }, { b: 60 }, { b: 100 }, { z: 100 }, { z: 30 }],
    tau: v => 1.5 * v.T / 20 * 100 / v.b * (1 - v.z * v.z / 10000),
    draw(v) {
      const x = 128, Y = z => 100 + z * .76, y = Y(v.z), w = v.b * .8, a = x - w / 2, tau = this.tau(v), n = Math.max(3, Math.round(v.b / 30));
      let g = rect(a, Y(-100), w, 152) + rect(a, y, w, Y(100) - y, C.tau, 'none', 0, '', .22) + line(a - 8, y, a + w + 8, y, C.tau, 2, '6 3') + say(a - 14, y + 5, 'z', C.tau, 'end');
      for (let i = 0; i < n; i++) { const X = a + (i + .5) * w / n, L = tau * 9; g += arrow(X, y - L / 2, X, y + L / 2, C.tau, 2.2); }
      if (v.z < 40) g += say(x, Y(100) - 8, 'S_{Ω}', C.tau);
      g += dim(a, a + w, 188, 'b') + (v.T ? arrow(308, 40, 308, 40 + v.T * 2.4, C.ink, 4) : '') + say(308, 30, 'T', C.ink, 'middle', 18);
      return g + say(308, 190, t('I: whole section', 'I: toată secțiunea'), C.soft, 'middle', 13);
    },
    out(v) { const S = v.b / 2 * (10000 - v.z * v.z) / 1000, I = v.b * 8e6 / 12 / 1e4; return `T = ${nf(v.T)} kN · S = ${nf(S)} cm³ · b = ${nf(v.b / 10)} cm · I = ${nf(I)} cm⁴ → τ = <b>${nf(this.tau(v), 2)} MPa</b>`; },
  };
  V['16.10'] = { // 100 × 200 mm, T = 20 kN: τ = 1.5·(1 − (z/100)²)
    h: 200, c: [range('z', ['Level z', 'Nivelul z'], -100, 100, 10, 50, v => nf(v.z, 0, 1) + ' mm')], play: [{ z: -100 }, { z: 0 }, { z: 100 }, { z: 50 }],
    draw(v) {
      const Y = z => 102 + z * .84, y = Y(v.z), x0 = 172, k = 100, tau = 1.5 * (1 - v.z * v.z / 10000), pts = Array.from({ length: 41 }, (_, i) => { const z = -100 + i * 5; return [x0 + k * 1.5 * (1 - z * z / 10000), Y(z)]; });
      let g = rect(40, Y(-100), 80, 168) + rect(40, y, 80, Y(100) - y, C.tau, 'none', 0, '', .2) + line(x0, Y(-100), x0, Y(100), C.ink, 1.6) + poly(pts, C.tau, 'none', 0, '', .12) + path(pts, C.tau, 2.6) + line(32, y, x0 + k * tau, y, C.soft, 1.3, '5 3');
      for (const i of [0, 1, 2]) g += arrow(55 + i * 25, y - tau * 11, 55 + i * 25, y + tau * 11, C.tau, 2.4);
      return g + arrow(x0, y, x0 + k * tau, y, C.tau, 3) + dot(x0 + k * tau, y, 5, C.tau) + say(x0 + 176, 107, nf(1.5, 2), C.tau, 'middle', 14) + say(x0 - 16, 32, 'τ', C.tau, 'middle', 17) + say(22, y + 5, 'z', C.soft);
    },
    out: v => `z = ${nf(v.z, 0, 1)} mm: τ = <b>${nf(1.5 * (1 - v.z * v.z / 10000), 2)} MPa</b> · ${Math.abs(v.z) === 100 ? t('edge: nothing', 'margine: nimic') : v.z === 0 ? t('the top of the parabola', 'vârful parabolei') : t('on the parabola', 'pe parabolă')}`,
  };
  V['16.11'] = { // both sections A = 20 000 mm²: average T/A = T/20 MPa (T in kN)
    h: 205, c: [pick('s', '', [['r', 'Rectangle', 'Dreptunghi'], ['c', 'Circle', 'Cerc']]), range('T', 'T', 10, 40, 5, 30, v => nf(v.T) + ' kN')],
    play: [{ s: 'r', T: 10 }, { T: 30 }, { s: 'c' }, { T: 40 }, { T: 30 }],
    draw(v) {
      const rc = v.s === 'r', H = rc ? 160 : 128, y0 = 108 - H / 2, x0 = 160, k = 56, av = v.T / 20, mx = av * (rc ? 1.5 : 4 / 3), Y = u => 108 + u * H / 2;
      const pts = Array.from({ length: 41 }, (_, i) => { const u = i / 20 - 1; return [x0 + k * mx * (1 - u * u), Y(u)]; });
      let g = (rc ? rect(36, y0, 80, H) : circle(76, 108, 64)) + line(26, 108, 130, 108, C.soft, 1, '8 3 2 3') + line(x0, y0, x0, y0 + H, C.ink, 1.6) + poly(pts, C.tau, 'none', 0, '', .12) + path(pts, C.tau, 2.6);
      g += line(x0 + k * av, y0 - 4, x0 + k * av, y0 + H + 4, C.ink, 1.6, '6 4') + say(x0 + k * av, y0 - 10, t('average', 'media'), C.ink, 'middle', 13) + arrow(x0, 108, x0 + k * mx, 108, C.tau, 3);
      return g + say(x0 + k * mx + 6, 113, 'max', C.tau, 'start', 14);
    },
    out: v => `T/A = ${nf(v.T / 20, 2)} MPa · max = ${v.s === 'r' ? '3/2' : '4/3'} · T/A = <b>${nf(v.T / 20 * (v.s === 'r' ? 1.5 : 4 / 3), 2)} MPa</b>`,
  };
  { // T section: flange 150 × 40, web b_w × 160, T = 20 kN; y = depth from the top (mm), G = depth of the neutral axis
    const T = bw => { const A = 6000 + 160 * bw, G = (6000 * 20 + 160 * bw * 120) / A, I = 150 * 64000 / 12 + 6000 * (G - 20) ** 2 + bw * 4096000 / 12 + 160 * bw * (120 - G) ** 2;
      const S = y => y <= 40 ? 150 * y * (G - y / 2) : bw * (200 - y) * ((200 + y) / 2 - G), tau = y => 20000 * S(y) / ((y <= 40 ? 150 : bw) * I);
      return { G, tau, t1: tau(40), t2: tau(40) * 150 / bw }; };
    const Y = y => 32 + y * .82, x0 = 196, k = 20;
    const paint = bw => { const s = T(bw), w = bw * .8, pts = [...Array.from({ length: 11 }, (_, i) => [x0 + k * s.tau(i * 4), Y(i * 4)]), [x0 + k * s.t2, Y(40)], ...Array.from({ length: 40 }, (_, i) => { const y = 40 + (i + 1) * 4; return [x0 + k * s.tau(y), Y(y)]; })];
      return poly([[30, Y(0)], [150, Y(0)], [150, Y(40)], [90 + w / 2, Y(40)], [90 + w / 2, Y(200)], [90 - w / 2, Y(200)], [90 - w / 2, Y(40)], [30, Y(40)]]) + line(18, Y(s.G), 168, Y(s.G), C.soft, 1.2, '8 3 2 3') + line(x0, Y(0), x0, Y(200), C.ink, 1.6) + poly([[x0, Y(0)], ...pts, [x0, Y(200)]], C.tau, 'none', 0, '', .13) + path(pts, C.tau, 2.6); };
    V['16.12'] = {
      h: 222, c: [range('w', v => t('Web b_w', 'Inima t_i').replace(/_(\w)/, '<sub>$1</sub>'), 20, 150, 5, 30, v => nf(v.w) + ' mm')], play: [{ w: 150 }, { w: 20 }, { w: 30 }],
      draw(v) {
        const s = T(v.w), y = Y(40); let g = paint(v.w) + line(30, y, x0 + k * s.t2, y, C.soft, 1.1, '4 3');
        g += dot(x0 + k * s.t1, y, 4, C.tau, '#fff') + dot(x0 + k * s.t2, y, 4.5, C.tau) + say(x0 + k * s.t1 + 4, y - 8, 'τ_1', C.tau, 'start') + say(x0 + k * s.t2 + 6, y + 16, 'τ_2', C.tau, 'start');
        return g + dim(30, 150, Y(0) - 14, '').replace(/<text.*<\/text>/, '') + say(90, Y(0) - 18, 'b = 150', C.soft, 'middle', 13) + say(90, Y(200) + 17, `${t('b_w', 't_i')} = ${nf(v.w)}`, C.soft, 'middle', 14);
      },
      out: v => { const s = T(v.w); return `${sub('τ', '1')} = ${nf(s.t1, 2)} → ${sub('τ', '2')} = <b>${nf(s.t2, 2)} MPa</b> · ${v.w === 150 ? t('same width: no jump', 'aceeași lățime: fără salt') : `${t('jump', 'salt')} × ${nf(150 / v.w, 1)}`}`; },
    };
    V['16.13'] = {
      h: 222, c: [range('z', ['Level z', 'Nivelul z'], -64, 136, 4, 60, v => nf(v.z, 0, 1) + ' mm')], play: [{ z: -64 }, { z: 136 }, { z: 0 }],
      draw(v) {
        const s = T(30), y = Math.max(0, Math.min(200, s.G + v.z)), tau = s.tau(y), m = s.tau(s.G), w = y <= 40 ? 120 : 24;
        let g = paint(30) + rect(90 - w / 2, Y(y) - 3, w, 6, C.tau, 'none') + line(90 + w / 2, Y(y), x0 + k * tau, Y(y), C.soft, 1.2, '5 3') + dot(x0 + k * m, Y(s.G), 4, C.ink, '#fff') + dot(x0 + k * tau, Y(y), 5.5, C.tau);
        return g + say(x0 + k * m + 9, Y(s.G) + 5, 'max', C.ink, 'start', 14) + say(108, Y(s.G) + 17, t('neutral axis', 'axa neutră'), C.soft, 'start', 13);
      },
      out: v => { const s = T(30), y = Math.max(0, Math.min(200, s.G + v.z)); return `z = ${nf(v.z, 0, 1)} mm: τ = <b>${nf(s.tau(y), 2)} MPa</b> · ${v.z === 0 ? t('the largest', 'valoarea maximă') : y >= 200 ? t('bottom edge: zero', 'marginea de jos: zero') : y <= 40 ? t('flange: wide, small τ', 'talpă: lată, τ mic') : t('in the web', 'în inimă')}`; },
    };
  }
  V['16.14'] = { // 100 × 200 mm, M = 10 kN·m, T = 20 kN
    h: 222, c: [range('z', ['Level z', 'Nivelul z'], -100, 100, 10, 60, v => nf(v.z, 0, 1) + ' mm')], play: [{ z: -100 }, { z: 0 }, { z: 100 }, { z: 60 }],
    draw(v) {
      const Y = z => 112 + z * .86, y = Y(v.z), a = 98, b = 232, s = .15 * v.z, tau = 1.5 * (1 - v.z * v.z / 10000), pts = Array.from({ length: 41 }, (_, i) => { const z = -100 + i * 5; return [b + 78 * 1.5 * (1 - z * z / 10000), Y(z)]; });
      let g = line(24, Y(0), 360, Y(0), C.soft, 1, '8 3 2 3') + stress(a, Y(-100), Y(100), q => 15 * (2 * q - 1), 4) + line(b, Y(-100), b, Y(100), C.ink, 2) + poly(pts, C.tau, 'none', 0, '', .12) + path(pts, C.tau, 2.6);
      g += line(20, y, 362, y, C.ink, 1.3, '5 3') + dot(a + 4 * s, y, 5, v.z < 0 ? C.neg : C.sig) + dot(b + 78 * tau, y, 5, C.tau);
      return g + say(a, 18, 'σ', C.sig, 'middle', 17) + say(b + 50, 18, 'τ', C.tau, 'middle', 17) + say(14, y + 4, 'z', C.ink);
    },
    out: v => `σ = <b>${nf(.15 * v.z, 1, 1)}</b> · τ = <b>${nf(1.5 * (1 - v.z * v.z / 10000), 2)} MPa</b> · ${Math.abs(v.z) === 100 ? t('edge: σ max, τ = 0', 'margine: σ max, τ = 0') : v.z === 0 ? t('axis: τ max, σ = 0', 'axa: τ max, σ = 0') : t('in between', 'între ele')}`,
  };
});
VIZ.add((V, { C, r, t, nf, sub, line, path, poly, rect, circle, dot, arrow, say, pin, roller, dim, dimV, beam, udl, diagram, stress, sec, range, pick }) => {
  const Rf = () => t('R_s', 'R_f');
  // a bar that shows how much of a limit is used; 1 = the limit
  const gauge = (x, y, w, u, c, label) => rect(x, y, w, 14, '#fff', C.line, 1) + rect(x, y, Math.min(1.15, u) * w, 14, u > 1.001 ? C.plas : c, 'none') + line(x + w, y - 4, x + w, y + 18, C.ink, 2) + say(x - 8, y + 12, label, c, 'end', 15) + say(x + w * 1.15 + 8, y + 12, nf(100 * u) + ' %', u > 1.001 ? C.plas : c, 'start', 14);
  V['17.1'] = { // wood 10 × 20 cm, l = 4 m, q = 5 kN/m: σ(x) = 15·M/10, τ(x) = 0.75·|T|/10, R = 15, R_s = 3
    h: 226, c: [range('x', ['Position x', 'Poziția x'], 0, 4, .2, .6, v => nf(v.x, 1) + ' m')], play: [{ x: 0 }, { x: 2 }, { x: 4 }, { x: .6 }],
    draw(v) {
      const X = x => 60 + x * 70, M = 2.5 * v.x * (4 - v.x), T = 5 * (2 - v.x), s = 1.5 * M, tau = .075 * Math.abs(T);
      let g = rect(60, 30, 280, 14) + pin(60, 44) + roller(340, 44) + udl(60, 340, 30, 16, C.ink, 13);
      g += diagram(q => 40 * q * (1 - q), 60, 340, 80, 3, { down: true, signs: false }) + say(36, 94, 'M', C.sig, 'middle', 16) + diagram(q => 10 - 20 * q, 60, 340, 136, 1.8, { c: C.tau }) + say(36, 141, 'T', C.tau, 'middle', 16);
      g += line(X(v.x), 24, X(v.x), 158, C.ink, 1.5, '5 3') + dot(X(v.x), 80 + 3 * M, 4.5, C.sig) + dot(X(v.x), 136 - 1.8 * T, 4.5, C.tau);
      return g + gauge(76, 174, 220, s / 15, C.sig, 'σ / R') + gauge(76, 202, 220, tau / 3, C.tau, 'τ / ' + Rf());
    },
    out: v => `σ = <b>${nf(3.75 * v.x * (4 - v.x), 2)}</b> ${t('of', 'din')} 15 · τ = <b>${nf(.375 * Math.abs(2 - v.x), 2)}</b> ${t('of', 'din')} 3 MPa`,
  };
  V['17.2'] = { // l = 4 m, R = 15, R_s = 3, b = 10 cm: M = 2q, W_nec = M/R; h = next even cm; τ = 3q/h MPa
    h: 214, c: [pick('s', ['Step', 'Pasul'], [['1', '1', '1'], ['2', '2', '2'], ['3', '3', '3']]), range('q', ['Load q', 'Sarcina q'], 2, 8, .5, 5, v => nf(v.q, 1) + ' kN/m')],
    play: [{ s: '1', q: 2 }, { q: 5 }, { s: '2' }, { q: 7 }, { s: '3', q: 7 }, { q: 5 }], fix(v) { v.q = Math.round(v.q * 2) / 2; },
    h_: q => 2 * Math.ceil(Math.sqrt(80 * q) / 2 - 1e-9),
    draw(v) {
      const H = this.h_(v.q), M = 2 * v.q, step = +v.s;
      let g = rect(24, 42, 160, 14) + pin(24, 56) + roller(184, 56) + udl(24, 184, 42, 4 + v.q * 3, C.ink, 9) + say(198, 36, 'q', C.ink);
      g += diagram(q => 4 * q * (1 - q), 24, 184, 92, M * 3, { down: true, signs: false }) + say(104, 84, 'M', C.sig);
      if (step > 1) g += rect(282 - 30, 196 - H * 5.4, 60, H * 5.4) + dimV(196 - H * 5.4, 196, 326, 'h') + say(282, 212, '10 cm', C.soft, 'middle', 13);
      else g += rect(252, 90, 60, 106, 'none', C.soft, 1.3, '5 4') + say(282, 150, '?', C.soft, 'middle', 30);
      if (step === 3) g += gauge(46, 178, 130, 3 * v.q / H / 3, C.tau, 'τ');
      return g + say(104, 166, ['', `M = ${nf(M)} kN·m`, `h = ${nf(H)} cm`, 'τ / ' + Rf()][step], step === 3 ? C.tau : C.ink, 'middle', 15);
    },
    out(v) { const H = this.h_(v.q), W = 10 * H * H / 6, need = 2 * v.q / 15 * 1000; return v.s === '1' ? `W ${t('needed', 'necesar')} = M / R = ${nf(2 * v.q)} / 15 → <b>${nf(need)} cm³</b>` : v.s === '2' ? `${t('choose', 'alegem')} h = ${nf(H)} cm: W = <b>${nf(W)} cm³</b> ≥ ${nf(need)}` : `τ = <b>${nf(3 * v.q / H, 2)} MPa</b> ≤ ${t('R_s', 'R_f').replace(/_(\w)/, '<sub>$1</sub>')} = 3 MPa · ${t('safe', 'în regulă')}`; },
  };
  { // S(z) of the part below level z, mm³ → cm³
    const Sz = { r: z => 100 * (10000 - z * z) / 2 / 1000, I: z => { const a = Math.abs(z); return (a >= 80 ? 100 * (10000 - a * a) / 2 : 180000 + 10 * (6400 - a * a) / 2) / 1000; } };
    V['17.3'] = {
      h: 214, c: [pick('s', '', [['r', 'Rectangle', 'Dreptunghi'], ['I', 'I-section', 'Profil I']]), range('z', ['Level z', 'Nivelul z'], -100, 100, 10, 60, v => nf(v.z, 0, 1) + ' mm')],
      play: [{ s: 'r', z: 100 }, { z: -100 }, { z: 0 }, { s: 'I' }, { z: 100 }, { z: 0 }],
      draw(v) {
        const Y = z => 108 + z * .86, y = Y(v.z), x = 90, k = v.s === 'r' ? .26 : .55, f = Sz[v.s], at0 = !v.z;
        const shape = v.s === 'r' ? [[x - 40, Y(-100)], [x + 40, Y(-100)], [x + 40, Y(100)], [x - 40, Y(100)]] : [[x - 40, Y(-100)], [x + 40, Y(-100)], [x + 40, Y(-80)], [x + 4, Y(-80)], [x + 4, Y(80)], [x + 40, Y(80)], [x + 40, Y(100)], [x - 40, Y(100)], [x - 40, Y(80)], [x - 4, Y(80)], [x - 4, Y(-80)], [x - 40, Y(-80)]];
        const low = v.s === 'r' ? [[x - 40, y], [x + 40, y], [x + 40, Y(100)], [x - 40, Y(100)]] : [...(v.z < -80 ? [[x - 40, y], [x + 40, y], [x + 40, Y(-80)], [x + 4, Y(-80)], [x + 4, Y(80)]] : v.z < 80 ? [[x - 4, y], [x + 4, y], [x + 4, Y(80)]] : []), ...(v.z < 80 ? [[x + 40, Y(80)]] : [[x - 40, y], [x + 40, y]]), [x + 40, Y(100)], [x - 40, Y(100)], ...(v.z < 80 ? [[x - 40, Y(80)], [x - 4, Y(80)]] : []), ...(v.z < -80 ? [[x - 4, Y(-80)], [x - 40, Y(-80)]] : [])];
        const b = v.s === 'r' ? 40 : 4, pts = Array.from({ length: 101 }, (_, i) => { const z = -100 + 2 * i; return [192 + k * f(z), Y(z)]; });
        let g = poly(shape) + (v.z < 100 ? poly(low, C.tau, C.tau, 1.4, '', .3) : '') + line(30, Y(0), 150, Y(0), C.soft, 1.2, '8 3 2 3') ;
        g += arrow(x, Y(0), x + b, Y(0), C.ink, 1.8) + arrow(x, Y(0), x - b, Y(0), C.ink, 1.8) + say(x + b + 8, Y(0) - 6, 'b_0', C.ink, 'start', 14);
        g += line(192, Y(-100), 192, Y(100), C.ink, 1.6) + poly(pts, C.tau, 'none', 0, '', .12) + path(pts, C.tau, 2.6) + line(36, y, 192 + k * f(v.z), y, C.ink, 1.2, '5 3') + dot(192 + k * f(v.z), y, 5, C.tau) + dot(192 + k * f(0), Y(0), 4, C.tau, '#fff');
        return g + say(192 + k * f(0) + 9, Y(0) + 5, 'S_0', C.tau, 'start', 16) + say(206, 20, 'S', C.tau) + say(22, y + 5, 'z', C.ink);
      },
      out: v => `S = <b>${nf(Sz[v.s](v.z))} cm³</b> · ${sub('S', '0')} = ${nf(Sz[v.s](0))} cm³ · ${sub('b', '0')} = ${v.s === 'r' ? 10 : 1} cm`,
    };
  }
  V['17.4'] = { // wood, l = 4 m, b = 10 cm: M_cap = 15·10h²/6 /1000 = 0.025h² kN·m; q = M/2
    h: 208, c: [range('q', ['Load q', 'Sarcina q'], 0, 12, .5, 3, v => nf(v.q, 1) + ' kN/m'), range('H', ['Height h', 'Înălțimea h'], 10, 30, 2, 20, v => nf(v.H) + ' cm')],
    play: [{ q: 0, H: 20 }, { q: 5 }, { q: 9 }, { H: 28 }, { q: 3, H: 20 }],
    draw(v) {
      const u = 2 * v.q / (.025 * v.H * v.H), H = v.H * 1.8, y = 100, sag = Math.min(34, v.q / (v.H ** 3) * 26000), f = s => sag * 3.2 * (s - 2 * s ** 3 + s ** 4);
      let g = pin(34, y + H / 2) + roller(264, y + H / 2) + beam(f, 34, 264, y, H, 10, 1, u > 1.001 ? '#e4d3ee' : C.body) + udl(34, 264, y - H / 2 - 2, v.q * 3.6, C.ink, 9) + say(280, y - H / 2 - v.q * 1.8, 'q', C.ink);
      if (u > 1.001) g += path([[149, y + sag + H / 2], [145, y + sag + H / 4], [152, y + sag + 2]], C.plas, 3);
      g += rect(320, y - H / 2, 18, H) + say(329, y + H / 2 + 18, 'h', C.ink);
      return g + gauge(62, 180, 220, u, C.sig, 'σ / R');
    },
    out(v) { const M = .025 * v.H * v.H; return `${sub('M', 'cap')} = ${nf(M, 1)} kN·m → ${sub('q', 'cap')} = <b>${nf(M / 2, 2)} kN/m</b> · ${v.q > M / 2 + 1e-6 ? t('too much load', 'prea multă sarcină') : t('safe', 'în regulă')}`; },
  };
  V['17.5'] = { // b = 10 cm, h = 20 cm: σ = 0.75·q·l²/(b h²), τ = 0.75·q·l/(b h)
    h: 188, c: [range('q', ['Load q', 'Sarcina q'], 2, 8, 1, 5, v => nf(v.q) + ' kN/m'), range('l', ['Span l', 'Deschiderea l'], 1, 6, .5, 4, v => nf(v.l, 1) + ' m')],
    play: [{ q: 2, l: 4 }, { q: 8 }, { q: 5 }, { l: 1 }, { l: 6 }, { l: 4 }],
    draw(v) {
      const L = v.l * 50, x0 = 190 - L / 2, s = .1875 * v.q * v.l * v.l, tau = 3.75 * v.q * v.l / 100, k = 4.6;
      let g = rect(x0, 56, L, 10) + pin(x0, 66) + roller(x0 + L, 66) + udl(x0, x0 + L, 56, v.q * 4, C.ink, Math.max(4, Math.round(L / 24))) + dim(x0, x0 + L, 94, 'l');
      g += say(62, 138, 'σ', C.sig, 'end', 17) + rect(70, 126, s * k, 14, C.sig, 'none') + say(76 + s * k, 138, nf(s, 1), C.sig, 'start', 14);
      return g + say(62, 170, 'τ', C.tau, 'end', 17) + rect(70, 158, tau * k, 14, C.tau, 'none') + say(76 + tau * k, 170, nf(tau, 2), C.tau, 'start', 14);
    },
    out: v => `τ / σ = <b>${nf(.2 / v.l, 3)}</b> · h / l = ${nf(20)} / ${nf(v.l * 100)} = <b>${nf(.2 / v.l, 3)}</b>`,
  };
  V['17.6'] = { // wood, the load is such that σ = R = 15: τ = 15·h/l, h = 20 cm, R_s = 3
    h: 204, c: [range('l', ['Span l', 'Deschiderea l'], .5, 6, .5, 4, v => nf(v.l, 1) + ' m')], play: [{ l: 6 }, { l: 1 }, { l: .5 }, { l: 4 }],
    draw(v) {
      const L = v.l * 50, x0 = 190 - L / 2, k = .2 / v.l, X = a => 50 + a * 700;
      let g = rect(x0, 30, L, 10) + pin(x0, 40) + roller(x0 + L, 40) + udl(x0, x0 + L, 30, 16, C.ink, Math.max(3, Math.round(L / 24)));
      g += rect(X(0), 92, X(.2) - X(0), 12, C.tau, 'none', 0, '', .3) + rect(X(.2), 92, X(.4) - X(.2), 12, C.plas, 'none', 0, '', .3) + line(X(.2), 86, X(.2), 110, C.ink, 2) + dot(X(Math.min(.4, k)), 98, 6, C.ink) + say(X(.2), 80, '1/5', C.ink) + say(X(0), 124, '0', C.soft, 'middle', 13) + say(X(.4), 124, '0.4'.replace('.', t('.', ',')), C.soft, 'middle', 13) + say(X(.3), 124, 'h / l', C.ink) + say(X(.09), 124, t('usual beams', 'grinzi curente'), C.tau, 'middle', 13);
      return g + gauge(70, 146, 220, 1, C.sig, 'σ / R') + gauge(70, 176, 220, k * 5, C.tau, 'τ / ' + Rf());
    },
    out: v => `h / l = 20 / ${nf(v.l * 100)} · σ = 15 → τ = <b>${nf(3 / v.l, 2)} MPa</b> · ${v.l === 1 ? t('at the limit', 'la limită') : v.l > 1 ? t('below 3: safe', 'sub 3: în regulă') : t('over 3: τ breaks it', 'peste 3: cedează la τ')}`,
  };
  V['17.7'] = { // h = 20 cm; σ reaches R first if h/l < R_s/R, τ first if h/l > R_s/R
    h: 190, c: [pick('m', '', [['w', 'Wood', 'Lemn'], ['s', 'Steel', 'Oțel']]), range('l', ['Span l', 'Deschiderea l'], .2, 3, .1, .5, v => nf(v.l, 1) + ' m')],
    play: [{ m: 'w', l: 3 }, { l: .5 }, { m: 's' }, { m: 'w' }],
    draw(v) {
      const L = v.l * 104, x0 = 190 - L / 2, x1 = x0 + L, k = .2 / v.l, lim = v.m === 'w' ? .2 : .6, tau = k > lim + 1e-9, y = 86, H = 40, sig = k < lim - 1e-9;
      let g = rect(x0, y - H / 2, L, H, v.m === 'w' ? C.body : '#cdd5df', v.m === 'w' ? C.edge : C.ink);
      if (v.m === 'w') for (const d of [-11, -4, 3, 11]) g += line(x0, y + d, x1, y + d, C.edge, .7);
      g += pin(x0, y + H / 2) + roller(x1, y + H / 2) + udl(x0, x1, y - H / 2, 22, C.ink, Math.max(3, Math.round(L / 28)));
      if (tau) g += line(x0, y, x0 + L * .34, y, C.tau, 4) + line(x1 - L * .34, y, x1, y, C.tau, 4) + arrow(x0, y - 7, x0 + Math.max(14, L * .2), y - 7, C.tau, 2) + arrow(x0 + Math.max(14, L * .2), y + 7, x0, y + 7, C.tau, 2);
      else if (sig) g += path([[190, y + H / 2], [185, y + H / 4], [193, y + 3], [189, y - 4]], C.sig, 3.5);
      g += say(190, 162, tau ? t('τ reaches its limit first', 'τ ajunge prima la limită') : sig ? t('σ reaches its limit first', 'σ ajunge prima la limită') : t('both at the same time', 'amândouă odată'), tau ? C.tau : sig ? C.sig : C.ink, 'middle', 16);
      return g;
    },
    out: v => { const k = .2 / v.l, lim = v.m === 'w' ? .2 : .6; return `h / l = <b>${nf(k, 2)}</b> ${k > lim + 1e-9 ? '>' : k < lim - 1e-9 ? '<' : '='} ${t('R_s', 'R_f').replace(/_(\w)/, '<sub>$1</sub>')} / R = ${nf(lim, 1)} · h = 20 cm`; },
  };
  V['17.8'] = { // A = 100 cm², b = A/h: W = A·h/6; R = 15, l = 4 m, force in the middle: P = 4M/l = M
    h: 222, c: [range('H', ['Height h', 'Înălțimea h'], 5, 30, 1, 10, v => nf(v.H) + ' cm')], play: [{ H: 5 }, { H: 30 }, { H: 10 }],
    draw(v) {
      const b = 100 / v.H, P = .25 * v.H, H = v.H * 5.6, w = b * 5.6, n = v.H / 2;
      let g = rect(62 - w / 2, 184 - H, w, H) + say(62, 206, 'A = 100 cm²', C.ink, 'middle', 14);
      g += rect(140, 46 - v.H * .6, 210, v.H * 1.2) + pin(140, 46 + v.H * .6) + roller(350, 46 + v.H * .6) + line(245, 46 + v.H * .6, 245, 98, C.ink, 1.6) + line(194, 98, 296, 98, C.ink, 1.6);
      for (let i = 0; i < Math.ceil(n); i++) g += rect(195 + i % 5 * 20.4, 101 + Math.floor(i / 5) * 22, 18, 19 * Math.min(1, n - i), '#cdd5df', C.ink, 1.2);
      return g + say(245, 190, t('1 block = 0.5 kN', '1 bloc = 0,5 kN'), C.soft, 'middle', 13) + say(306, 116, 'P', C.ink, 'start', 17);
    },
    out: v => `W / A = h / 6 = <b>${nf(v.H / 6, 2)} cm</b> · P = <b>${nf(.25 * v.H, 2)} kN</b> ${t('at midspan', 'la mijloc')}`,
  };
  V['17.9'] = { // 100 × 200 mm, a hole 80 wide and c high in the middle: A = 20000 − 80c, I = (100·200³ − 80c³)/12
    h: 214, c: [range('c', ['Middle removed', 'Scos din mijloc'], 0, 180, 10, 0, v => nf(v.c) + ' mm')], play: [{ c: 0 }, { c: 160 }, { c: 0 }, { c: 140 }],
    draw(v) {
      const Y = z => 108 + z * .86, h = v.c / 2, A = (20000 - 80 * v.c) / 200, W = (8e8 - 80 * v.c ** 3) / 8e6;
      let g = rect(30, Y(-100), 80, 172) + (v.c ? rect(38, Y(-h), 64, v.c * .86, '#f8fafc', C.edge) : '') + line(20, Y(0), 200, Y(0), C.soft, 1.2, '8 3 2 3');
      g += stress(170, Y(-100), Y(100), q => 2 * q - 1, 36, { n: 9 }) + (v.c ? rect(133, Y(-h), 74, v.c * .86, '#f8fafc', 'none', 0, '', .75) : '');
      const bar = (x, p, c, l) => rect(x, 176 - p * 1.4, 34, p * 1.4, c, c, 1.4, '', .4) + line(x - 4, 176, x + 38, 176, C.ink, 1.4) + say(x + 17, 170 - p * 1.4, nf(p) + ' %', c, 'middle', 14) + say(x + 17, 196, l, c, 'middle', 14);
      return g + bar(232, A, C.edge, 'A') + bar(308, W, C.sig, 'W');
    },
    out: v => { const A = (20000 - 80 * v.c) / 200, W = (8e8 - 80 * v.c ** 3) / 8e6; return `${t('material', 'material')}: <b>${nf(A)} %</b> · ${t('strength', 'rezistență')}: <b>${nf(W)} %</b>`; },
  };
  V['17.10'] = { // same height h: W/A as a part of h
    h: 214, c: [pick('s', '', [['r', '◇', '◇'], ['c', '○', '○'], ['q', '▯', '▯'], ['i', 'I', 'I'], ['d', '=', '=']])], play: [{ s: 'r' }, { s: 'c' }, { s: 'q' }, { s: 'i' }, { s: 'd' }],
    list: [['r', 1 / 12, ['rhombus', 'romb']], ['c', .125, ['circle', 'cerc']], ['q', 1 / 6, ['rectangle', 'dreptunghi']], ['i', .35, ['I-section', 'profil I']], ['d', .5, ['ideal', 'ideal']]],
    draw(v) {
      const x = 90, y = 44, h = 126; let g = line(27, y + h / 2, 154, y + h / 2, C.soft, 1.2, '8 3 2 3') + dimV(y, y + h, 8, 'h');
      g += v.s === 'r' ? poly([[x, y], [x + 48, y + h / 2], [x, y + h], [x - 48, y + h / 2]]) : v.s === 'c' ? circle(x, y + h / 2, h / 2) : v.s === 'q' ? rect(x - 30, y, 60, h) : v.s === 'i' ? sec('I', x, y, 76, h, 8, 13) : rect(x - 40, y, 80, 9) + rect(x - 40, y + h - 9, 80, 9);
      this.list.forEach(([k, a, name], i) => { const Y = 26 + i * 40, on = k === v.s, c = on ? C.sig : C.soft; g += say(156, Y - 4, t(...name), on ? C.ink : C.soft, 'start', 14, on ? 700 : 500) + rect(156, Y + 2, a * 340, 11, c, 'none', 0, '', on ? 1 : .35) + say(162 + a * 340, Y + 12, (k === 'i' ? '≈ ' : '') + nf(a, k === 'i' || k === 'd' ? 2 - (k === 'd') : 3) + 'h', c, 'start', 13); });
      return g;
    },
    out(v) { const [, a, name] = this.list.find(x => x[0] === v.s); return `${t(...name)}: W/A ${v.s === 'i' ? '≈' : '='} <b>${nf(a, v.s === 'i' ? 2 : v.s === 'd' ? 1 : 3)} h</b>${v.s === 'd' ? ' · ' + t('two strips only', 'doar două fâșii') : ''}`; },
  };
  V['17.11'] = { // without a web each strip bends alone about its own middle
    h: 186, c: [pick('w', '', [['yes', 'With web', 'Cu inimă'], ['no', 'No web', 'Fără inimă']]), range('F', ['Load', 'Sarcina'], 0, 100, 5, 70, v => nf(v.F) + ' %')],
    play: [{ w: 'yes', F: 0 }, { F: 100 }, { F: 0 }, { w: 'no' }, { F: 100 }, { F: 70 }],
    draw(v) {
      const no = v.w === 'no', sag = v.F * (no ? .5 : .05), f = s => sag * 3.2 * (s - 2 * s ** 3 + s ** 4), y = 68, X = s => 50 + s * 280, H = 52;
      const low = y + (no ? 8 : H / 2 + 4); let g = pin(50, low) + roller(330, low);
      const d = no ? 4 : H / 2;
      if (!no) g += beam(f, 50, 330, y, H - 8, 14, 1, '#fbf2de');
      g += beam(f, 50, 330, y - d, 8, 14, 1, '#e3c586') + beam(f, 50, 330, y + d, 8, 14, 1, '#d9b56c');
      const top = y - d - 4 + sag;
      return g + (v.F > 4 ? arrow(190, top - 4 - v.F * .22, 190, top, C.ink, 3) + say(202, Math.max(14, top - 8 - v.F * .1), 'F') : '') + say(190, 176, no ? t('two loose strips', 'două fâșii libere') : t('one I-section', 'un singur profil I'), C.soft, 'middle', 14);
    },
    out: v => v.F < 5 ? t('no load yet', 'încă fără sarcină') : v.w === 'yes' ? t('The web holds them apart and together: <b>stiff and strong</b>.', 'Inima le ține distanțate și legate: <b>rigid și rezistent</b>.') : t('Each thin strip bends alone: it sags <b>very much</b>.', 'Fiecare fâșie subțire se îndoaie singură: se lasă <b>foarte mult</b>.'),
  };
  V['17.12'] = { // board 20 × 100 mm, l = 2 m, F in the middle, E = 10 000 MPa: on edge W = 33.3 cm³, flat 6.67 cm³
    h: 190, c: [pick('s', '', [['e', 'On edge', 'Pe cant'], ['f', 'Flat', 'Pe lat']]), range('F', ['Load F', 'Sarcina F'], 0, 200, 20, 160, v => nf(v.F) + ' N')],
    play: [{ s: 'e', F: 0 }, { F: 200 }, { s: 'f', F: 0 }, { F: 200 }, { F: 160 }],
    draw(v) {
      const e = v.s === 'e', sag = v.F * (e ? .008 : .2), H = e ? 50 : 10, y = 64, f = s => { const u = Math.min(s, 1 - s); return sag * (3 * u - 4 * u ** 3); };
      let g = pin(30, y + H / 2) + roller(250, y + H / 2) + beam(f, 30, 250, y, H, 10, 1);
      const top = y + sag - H / 2; g += v.F ? arrow(140, top - 8 - v.F * .12, 140, top, C.ink, 3) + say(154, Math.max(14, top - 12), 'F') : '';
      return g + rect(318 - (e ? 10 : 50), y - (e ? 50 : 10), e ? 20 : 100, e ? 100 : 20) + line(262, y, 374, y, C.soft, 1, '8 3 2 3') + say(318, 140, t('section', 'secțiune'), C.soft, 'middle', 13) + say(318, 159, e ? 'h = 100 mm' : 'h = 20 mm', C.ink, 'middle', 14);
    },
    out: v => `σ = <b>${nf(v.F * (v.s === 'e' ? .015 : .075), 1)} MPa</b> · ${t('sag', 'săgeata')} <b>${nf(v.F * (v.s === 'e' ? .01 : .25), 1)} mm</b>`,
  };
});
VIZ.add((V, { C, r, t, nf, sub, mix, line, path, poly, rect, dot, arrow, arc, say, wall, dim, dimV, turn, axes, range, pick }) => {
  const skin = (pts, w, fill = C.body) => path(pts, C.edge, w + 2.4) + path(pts, fill, w);
  const len = pts => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
  // point at distance d along a polyline, with the unit direction there
  const at = (pts, d) => { for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= L + 1e-6 || i === pts.length - 1) { const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return { p: [a[0] + u[0] * d, a[1] + u[1] * d], u, i }; } d -= L; } };
  const upto = (pts, d) => { const e = at(pts, d); return [...pts.slice(0, e.i), e.p]; };
  const flow = (p, u, l, w = 2.4) => arrow(p[0] - u[0] * l / 2, p[1] - u[1] * l / 2, p[0] + u[0] * l / 2, p[1] + u[1] * l / 2, C.tau, w);
  V['18.1'] = { // middle line of a channel: 100 + 200 + 100 = 400 mm
    h: 222, c: [range('t', ['Thickness t', 'Grosimea t'], 4, 60, 4, 12, v => nf(v.t) + ' mm')], play: [{ t: 4 }, { t: 60 }, { t: 12 }],
    draw(v) {
      const U = [[210, 26], [150, 26], [150, 146], [210, 146]], w = v.t * .55, thin = v.t <= 40;
      let g = skin(U, w) + path(U, C.ink, 1.4, '5 3') + say(116, 91, 's', C.ink, 'middle', 17) + arrow(128, 91, 147, 91, C.soft, 1.3);
      g += rect(40, 196 - v.t * .5, 300, v.t * .5, C.body, C.edge) + line(40, 196 - v.t * .25, 340, 196 - v.t * .25, C.ink, 1.4, '5 3') + dim(40, 340, 201, '').replace(/<text.*<\/text>/, '') + say(190, 219, 's = 400 mm', C.ink, 'middle', 14);
      return g + dimV(196 - v.t * .5, 196, 352, 't') + say(262, 91, thin ? t('thin wall', 'perete subțire') : t('not thin', 'nu e subțire'), thin ? C.tau : C.plas, 'start', 16);
    },
    out: v => `t / s = ${nf(v.t)} / 400 = <b>${nf(v.t / 400, 2)}</b> ${v.t <= 40 ? '≤' : '>'} 1/10`,
  };
  // channel, flange b = 100, height h = 200 between middle lines: S along the middle line from the top tip, mm³ per mm of thickness
  const S = s => s <= 100 ? 100 * s : s <= 300 ? 10000 + 100 * (s - 100) - (s - 100) ** 2 / 2 : 100 * (400 - s);
    V['18.2'] = {
      h: 212, c: [range('T', 'T', 0, 40, 5, 25, v => nf(v.T) + ' kN')], play: [{ T: 0 }, { T: 40 }, { T: 25 }],
      draw(v) {
        const U = [[172, 30], [92, 30], [92, 190], [172, 190]]; let g = skin(U, 34);
        for (const s of [30, 68, 135, 200, 265, 332, 370]) { const e = at(U, s / 400 * len(U)), l = v.T * S(s) / 15000 * .95; for (const o of [-10, 0, 10]) g += flow([e.p[0] - e.u[1] * o, e.p[1] + e.u[0] * o], e.u, l, 1.8); }
        g += v.T ? arrow(260, 66, 260, 66 + v.T * 2, C.ink, 4) : '';
        return g + say(260, 56, 'T', C.ink, 'middle', 18);
      },
      out: v => v.T ? t('τ follows the wall: in along the top, down the web, out below.', 'τ urmează peretele: sus spre inimă, în jos pe inimă, jos spre vârf.') : t('no shear force, no τ', 'fără forță tăietoare, fără τ'),
    };
  V['18.3'] = { // flow 200 N per mm: τ1 = 200/20 = 10 MPa, τ2 = 200/t2
    h: 180, c: [range('t', ['Thickness 2', 'Grosimea 2'], 5, 40, 5, 10, v => nf(v.t) + ' mm')], play: [{ t: 40 }, { t: 5 }, { t: 10 }],
    draw(v) {
      const a = 20 * 2.2, b = v.t * 2.2, y = 84, tau = 200 / v.t;
      let g = poly([[14, y - a / 2], [160, y - a / 2], [200, y - b / 2], [366, y - b / 2], [366, y + b / 2], [200, y + b / 2], [160, y + a / 2], [14, y + a / 2]]);
      for (const k of [-.36, -.18, 0, .18, .36]) g += path([[14, y + k * a], [160, y + k * a], [200, y + k * b], [366, y + k * b]], C.tau, 1, '3 4');
      g += flow([86, y], [1, 0], 30, 3.4) + flow([283, y], [1, 0], tau * 3, 3.4);
      g += say(86, 24, `τ_1 = 10 MPa`, C.tau) + say(283, 24, `τ_2 = ${nf(tau)} MPa`, C.tau);
      return g + say(86, 158, `t_1 = 20`, C.ink) + say(283, 158, `t_2 = ${nf(v.t)}`, C.ink);
    },
    out: v => `τ · t: 10 · 20 = ${nf(200 / v.t)} · ${nf(v.t)} = <b>200 N/mm</b> · ${v.t < 20 ? t('thinner: faster', 'mai subțire: τ mai mare') : v.t > 20 ? t('thicker: slower', 'mai gros: τ mai mic') : t('same', 'la fel')}`,
  };
    V['18.4'] = {
      h: 214, c: [pick('s', '', [['U', 'U', 'U'], ['I', 'I', 'I']]), range('p', ['Walk', 'Mergi'], 0, 100, 5, 40, v => nf(v.p) + ' %')],
      play: [{ s: 'U', p: 0 }, { p: 50 }, { p: 100 }, { s: 'I', p: 0 }, { p: 60 }],
      // I: from the top left tip (50 mm) to the web, then 200 mm down; at the top joint the other half flange joins the total
      S(v) { if (v.s === 'U') return S(v.p * 4) / 100; const s = v.p * 2.5; return (s <= 50 ? 100 * s : 10000 + 100 * (s - 50) - (s - 50) ** 2 / 2) / 100; },
      draw(v) {
        const U = v.s === 'U', P = U ? [[142, 36], [70, 36], [70, 180], [142, 180]] : [[69, 36], [105, 36], [105, 180]], d = v.p / 100 * len(P), e = at(P, d);
        let g = skin(U ? P : [[69, 36], [141, 36]], 14) + (U ? '' : skin([[69, 180], [141, 180]], 14) + skin([[105, 36], [105, 180]], 14));
        g += line(24, 108, 190, 108, C.soft, 1.2, '8 3 2 3') + (v.p ? path(upto(P, d), C.tau, 9) : '');
        if (!U && v.p > 20) g += path([[141, 36], [105, 36]], C.tau, 9);
        g += Math.abs(e.p[1] - 108) > 8 ? arrow(e.p[0] + (U && e.i === 2 ? 16 : !U ? 18 : 0), 108, e.p[0] + (U && e.i === 2 ? 16 : !U ? 18 : 0), e.p[1], C.soft, 1.6) : '';
        g += dot(...e.p, 6, C.ink, '#fff') + say(U ? 158 : 46, 20, t('start', 'start'), C.ink, 'middle', 13);
        const h = this.S(v) * .9;
        return g + line(250, 180, 350, 180, C.ink, 1.5) + rect(280, 180 - h, 40, h, C.tau, C.tau, 1.4, '', .4) + say(300, 173 - h, nf(this.S(v)), C.tau, 'middle', 15) + say(300, 200, 'S_L (cm³)', C.tau, 'middle', 15);
      },
      out(v) { const na = v.s === 'U' ? 50 : 60; return `${sub('S', 'L')} = <b>${nf(this.S(v))} cm³</b> · ${v.p === 0 ? t('free end: nothing yet', 'capăt liber: încă nimic') : v.p === na ? t('neutral axis: the peak', 'axa neutră: vârful') : v.p < na ? t('growing', 'crește') : v.p < 100 ? t('shrinking', 'scade') : v.s === 'U' ? t('other end: back to zero', 'celălalt capăt: iar zero') : t('left for the two bottom halves', 'rămas pentru jumătățile de jos')}`; },
    };
  V['18.5'] = { // ⊔ shape: walls 120, bottom 160 (middle lines), neutral axis 36 above the bottom: S = 84s − s²/2 down a wall, 2880 − 36u along the bottom
    h: 212, c: [pick('s', '', [['U', '⊔', '⊔'], ['I', 'I', 'I']]), range('T', 'T', 0, 40, 5, 30, v => nf(v.T) + ' kN')], play: [{ s: 'U', T: 0 }, { T: 40 }, { T: 30 }, { s: 'I' }],
    draw(v) {
      const k = v.T / 30; let g = line(190, 8, 190, 204, C.soft, 1.4, '7 4');
      if (v.s === 'U') {
        const P = [[94, 36], [94, 168], [286, 168], [286, 36]], Y = 1.1;
        g += skin(P, 20);
        for (const s of [8, 40, 80, 112]) { const l = k * (84 * s - s * s / 2) / 3528 * 34; g += flow([94, 36 + s * Y], [0, 1], l) + flow([286, 36 + s * Y], [0, 1], l); }
        for (const u of [14, 44]) { const l = k * (2880 - 36 * u) / 3528 * 34; g += flow([94 + u * 1.2, 168], [1, 0], l) + flow([286 - u * 1.2, 168], [-1, 0], l); }
        g += dot(190, 168, 6, C.ink, '#fff') + say(198, 150, 'τ = 0', C.ink, 'start') + dot(94, 36, 5, C.ink, '#fff') + dot(286, 36, 5, C.ink, '#fff') + say(94, 22, 'τ = 0', C.ink) + say(286, 22, 'τ = 0', C.ink);
      } else {
        g += skin([[110, 46], [270, 46]], 20) + skin([[110, 168], [270, 168]], 20) + skin([[190, 46], [190, 168]], 20);
        for (const u of [22, 56]) { const l = k * (80 - u) / 80 * 34; g += flow([190 - u, 46], [1, 0], l) + flow([190 + u, 46], [-1, 0], l) + flow([190 - u, 168], [-1, 0], l) + flow([190 + u, 168], [1, 0], l); }
        for (const q of [.18, .5, .82]) g += flow([190, 46 + q * 122], [0, 1], k * (24 + 20 * (1 - (2 * q - 1) ** 2)));
        g += dot(110, 46, 5, C.ink, '#fff') + dot(270, 46, 5, C.ink, '#fff') + say(110, 30, 'τ = 0', C.ink) + say(270, 30, 'τ = 0', C.ink) + dot(190, 46, 6, C.tau) + say(198, 30, 'τ ≠ 0', C.tau, 'start');
      }
      return g + (v.T ? arrow(346, 84, 346, 84 + v.T * 1.6, C.ink, 4) : '') + say(346, 74, 'T', C.ink, 'middle', 18);
    },
    out: v => v.s === 'U' ? t('Middle of the bottom: both sides are mirror images, so τ = 0.', 'La mijlocul de jos cele două părți sunt în oglindă, deci τ = 0.') : t('The web joins the flange on the axis: τ is not zero there.', 'Inima se leagă de talpă pe axă: acolo τ nu este zero.'),
  };
    V['18.6'] = { // t = 10 mm, T = 20 kN, I = 26.67·10⁶ mm⁴: τ = S·10·20000 / (10·I)
      h: 228, c: [range('s', ['Walk', 'Mergi'], 0, 400, 10, 130, v => nf(v.s) + ' mm')], play: [{ s: 0 }, { s: 200 }, { s: 400 }, { s: 130 }],
      tau: s => S(s) * 10 * 20000 / (10 * 26.667e6),
      draw(v) {
        const U = [[88, 14], [52, 14], [52, 86], [88, 86]], e = at(U, v.s / 400 * len(U)), X = s => 40 + s * .76, Y = tau => 204 - tau * 8, pts = Array.from({ length: 81 }, (_, i) => [X(i * 5), Y(this.tau(i * 5))]);
        let g = skin(U, 9) + line(36, 50, 118, 50, C.soft, 1.2, '8 3 2 3') + (v.s ? path(upto(U, v.s / 400 * len(U)), C.tau, 5) : '') + dot(...e.p, 5, C.ink, '#fff');
        g += say(128, 55, t('neutral axis', 'axa neutră'), C.soft, 'start', 13) + axes(40, 204, 366, 98, 's', 'τ') + poly([[40, 204], ...pts, [X(400), 204]], C.tau, 'none', 0, '', .12) + path(pts, C.tau, 2.6);
        for (const s of [100, 300]) g += line(X(s), 204, X(s), Y(this.tau(s)), C.soft, 1.1, '3 3');
        g += line(X(200), 204, X(200), Y(this.tau(200)), C.soft, 1.3, '8 3 2 3') + say(X(200), Y(this.tau(200)) - 8, 'max', C.tau, 'middle', 14) + say(X(50), 219, t('flange', 'talpă'), C.soft, 'middle', 13) + say(X(200), 219, t('web', 'inimă'), C.soft, 'middle', 13) + say(X(340), 219, t('flange', 'talpă'), C.soft, 'middle', 13);
        return g + dot(X(v.s), Y(this.tau(v.s)), 5.5, C.tau);
      },
      out(v) { return `τ = <b>${nf(this.tau(v.s), 2)} MPa</b> · ${v.s === 200 ? t('on the neutral axis: the largest', 'în axa neutră: maxim') : v.s === 0 || v.s === 400 ? t('free end: zero', 'capăt liber: zero') : v.s < 100 || v.s > 300 ? t('in a flange', 'într-o talpă') : t('in the web', 'în inimă')}`; },
    };
  { // channel b = 100, h = 200 (middle lines), web 10 mm, flange t: I = 2·100·t·100² + 10·200³/12, T = 20 kN
    const f = (s, tf) => { const I = 2e6 * tf + 1e8 / 15, S = s <= 100 ? 100 * tf * s : s <= 300 ? 1e4 * tf + 1000 * (s - 100) - 5 * (s - 100) ** 2 : 100 * tf * (400 - s); return 20000 * S / I; };
    V['18.7'] = {
      h: 222, c: [range('t', ['Flange t', 'Talpa t'], 5, 20, 1, 16, v => nf(v.t) + ' mm')], play: [{ t: 10 }, { t: 5 }, { t: 20 }, { t: 16 }],
      draw(v) {
        const X = s => 62 + s * .74;
        // one graph per wall, so that the two sides of a corner can have different values
        const graph = (y0, k, th) => [[0, 100, 0], [100, 300, 1], [300, 400, 0]].map(([a, b, web]) => { const pts = Array.from({ length: 21 }, (_, i) => { const s = mix(a, b, i / 20); return [X(s), y0 - f(s, v.t) / th[web] * k]; }); return poly([[X(a), y0], ...pts, [X(b), y0]], C.tau, 'none', 0, '', .13) + path(pts, C.tau, 2.6); }).join('') + line(62, y0, 362, y0, C.ink, 1.4);
        let g = graph(98, .65, [1, 1]) + graph(204, 6, [v.t, 10]);
        for (const [s, side] of [[100, 1], [300, -1]]) { const q = f(s, v.t); g += line(X(s), 18, X(s), 206, C.soft, 1.1, '4 3') + line(X(s), 204 - q / v.t * 6, X(s), 204 - q / 10 * 6, C.tau, 2.6) + dot(X(s), 98 - q * .65, 4.5, C.tau) + dot(X(s), 204 - q / v.t * 6, 4, C.tau, '#fff') + dot(X(s), 204 - q / 10 * 6, 4, C.tau); }
        return g + say(30, 66, 'τ·t', C.tau, 'middle', 16) + say(30, 172, 'τ', C.tau, 'middle', 18) + say(X(50), 219, t('flange', 'talpă'), C.soft, 'middle', 13) + say(X(200), 219, t('web 10 mm', 'inima 10 mm'), C.soft, 'middle', 13) + say(X(350), 219, t('flange', 'talpă'), C.soft, 'middle', 13);
      },
      out(v) { const q = f(100, v.t); return `${t('corner', 'colț')}: τ·t = ${nf(q)} N/mm · τ: <b>${nf(q / v.t, 1)}</b> → <b>${nf(q / 10, 1)} MPa</b>`; },
    };
  }
  { // I section: b = 120, h = 200 (middle lines), flange 10, web 8, T = 40 kN, I = 29.33·10⁶ mm⁴
    const I = 2 * 120 * 10 * 1e4 + 8 * 8e6 / 12, t1 = y => 40000 * 1000 * (60 - Math.abs(y)) / (10 * I), t2 = z => 40000 * (120000 + 4 * (10000 - z * z)) / (8 * I);
    V['18.8'] = {
      h: 212, c: [range('y', ['From web y', 'De la inimă y'], 0, 60, 5, 30, v => nf(v.y) + ' mm')], play: [{ y: 60 }, { y: 0 }, { y: 30 }],
      draw(v) {
        const X = y => 190 + y * 2.4, y0 = 118, k = 8, x = X(-v.y), h = t1(v.y) * k;
        let g = skin([[X(-60), y0], [X(60), y0]], 16) + skin([[190, y0], [190, 182]], 12) + line(190, 182, 190, 196, C.edge, 1.2, '3 3');
        g += poly([[X(-60), y0 - 10], [190, y0 - 10 - t1(0) * k], [X(60), y0 - 10]], C.tau, C.tau, 2.2, '', .12) + path([[X(-60), y0], [x, y0]], C.tau, 8) + line(x, y0 - 10, x, y0 - 10 - h, C.tau, 3) + dot(x, y0 - 10 - h, 5.5, C.tau);
        g += say(190, y0 - 18 - t1(0) * k, `${nf(t1(0), 2)}`, C.tau, 'middle', 14) + say(X(-60) - 6, y0 + 5, '0', C.tau, 'end') + say(X(60) + 6, y0 + 5, '0', C.tau, 'start');
        return g + (v.y > 4 ? dim(x, 190, y0 + 24, v.y > 8 ? 'y' : '') : '') + say(262, 180, t('top flange', 'talpa de sus'), C.soft, 'middle', 13);
      },
      out: v => `${sub('τ', '1')} = <b>${nf(t1(v.y), 2)} MPa</b> · ${v.y === 60 ? t('at the tip: zero', 'la vârf: zero') : v.y === 0 ? t('next to the web: the largest', 'lângă inimă: maxim') : `${t('distance to the tip', 'distanța până la vârf')} ${nf(60 - v.y)} mm`}`,
    };
    V['18.9'] = {
      h: 214, c: [range('z', ['Level z', 'Nivelul z'], -100, 100, 10, 50, v => nf(v.z, 0, 1) + ' mm')], play: [{ z: -100 }, { z: 0 }, { z: 100 }, { z: 50 }],
      draw(v) {
        const Y = z => 112 + z * .9, x0 = 196, k = 5.6, pts = Array.from({ length: 41 }, (_, i) => { const z = -100 + i * 5; return [x0 + t2(z) * k, Y(z)]; }), y = Y(v.z), a = x0 + t1(0) * k;
        let g = skin([[30, Y(-100)], [138, Y(-100)]], 10) + skin([[30, Y(100)], [138, Y(100)]], 10) + skin([[84, Y(-100)], [84, Y(100)]], 9) + line(20, 112, 160, 112, C.soft, 1.2, '8 3 2 3');
        g += line(x0, Y(-100), x0, Y(100), C.ink, 1.6) + poly([[x0, Y(-100)], ...pts, [x0, Y(100)]], C.tau, 'none', 0, '', .13) + path(pts, C.tau, 2.6);
        for (const s of [-1, 1]) g += line(x0, Y(s * 100), pts[20 + s * 20][0], Y(s * 100), C.tau, 2.6) + dot(a, Y(s * 100), 4, C.tau, '#fff');
        g += say(a - 4, Y(-100) - 6, nf(t1(0), 1), C.tau, 'end', 13) + say(x0 + t2(100) * k + 6, Y(-100) + 4, nf(t2(100), 1), C.tau, 'start', 13) + say(x0 + t2(0) * k + 6, 117, nf(t2(0), 1), C.tau, 'start', 13);
        return g + rect(79, y - 3, 10, 6, C.tau, 'none') + line(89, y, x0 + t2(v.z) * k, y, C.ink, 1.2, '5 3') + dot(x0 + t2(v.z) * k, y, 5.5, C.tau) + say(12, y + 5, 'z', C.ink);
      },
      out: v => `${sub('τ', '2')} = <b>${nf(t2(v.z), 1)} MPa</b> · ${Math.abs(v.z) === 100 ? `${t('jump from', 'salt de la')} ${nf(t1(0), 1)}` : v.z === 0 ? t('middle: the largest', 'mijloc: maxim') : t('on the parabola', 'pe parabolă')}`,
    };
    V['18.10'] = {
      h: 222, more: { p: 0 }, c: [range('T', 'T', -40, 40, 10, 40, v => nf(v.T, 0, 1) + ' kN')], play: [{ T: 40, p: 0 }, { p: 3 }, { T: -40, p: 3 }, { p: 0 }, { T: 40, p: 0 }],
      draw(v) {
        const k = Math.abs(v.T) / 40, d = v.T < 0 ? -1 : 1, ph = ((v.p % 1) + 1) % 1;
        let g = skin([[60, 36], [260, 36]], 24) + skin([[60, 186], [260, 186]], 24) + skin([[160, 36], [160, 186]], 22);
        if (!v.T) return g + say(320, 116, 'T = 0', C.ink);
        // T > 0: top flange towards the web, bottom flange away from it
        for (let i = 0; i < 2; i++) for (const [x1, y, dir] of [[64, 36, d], [178, 36, -d], [64, 186, -d], [178, 186, d]]) { const a = (i + ph) / 2, x = dir > 0 ? x1 + a * 78 : x1 + 78 - a * 78, near = Math.max(0, 1 - (Math.abs(x - 160) - 18) / 78); g += flow([x, y], [dir, 0], (8 + 20 * near) * k, 2.6); }
        for (let i = 0; i < 3; i++) { const a = (i + ph) / 3, y = d > 0 ? 54 + a * 114 : 168 - a * 114; g += flow([160, y], [0, d], (22 + 14 * (1 - (2 * a - 1) ** 2)) * k, 3); }
        return g + arrow(318, 111 - d * 40 * k, 318, 111 + d * 40 * k, C.ink, 4.5) + say(340, 116, 'T', C.ink, 'middle', 18);
      },
      out: v => !v.T ? t('no shear force, no flow', 'fără forță tăietoare, fără flux') : v.T > 0 ? t('T down: top flows in, web down, bottom flows out.', 'T în jos: sus intră, pe inimă coboară, jos iese.') : t('T up: everything turns around.', 'T în sus: totul își schimbă sensul.'),
    };
  }
  V['18.11'] = { // channel b = 100, h = 200: shear centre 3b²/(h + 6b) = 37.5 mm behind the web; angle: in the corner. F = 10 kN
    h: 222, c: [pick('s', '', [['U', 'U', 'U'], ['L', 'L', 'L']]), range('x', ['Force at', 'Forța la'], -75, 100, 12.5, 0, v => nf(v.x, v.x % 1 ? 1 : 0, 1) + ' mm')],
    play: [{ s: 'U', x: 0 }, { x: 100 }, { x: -37.5 }, { s: 'L', x: 50 }, { x: 0 }],
    e: s => s === 'U' ? -37.5 : 0,
    draw(v) {
      const k = .9, x0 = 150, X = x => x0 + x * k, y0 = 66, H = 120, cx = X(this.e(v.s)), cy = y0 + (v.s === 'U' ? H / 2 : H), a = (v.x - this.e(v.s)) * .085, P = v.s === 'U' ? [[X(100), y0], [x0, y0], [x0, y0 + H], [X(100), y0 + H]] : [[x0, y0], [x0, y0 + H], [X(100), y0 + H]];
      let g = path(P, C.soft, 1.3, '5 4') + turn(-a, cx, cy, skin(P, 11)) + dot(cx, cy, 6, C.ink, '#fff') + line(cx - 9, cy, cx + 9, cy, C.ink, 1.4) + line(cx, cy - 9, cx, cy + 9, C.ink, 1.4);
      g += arrow(X(v.x), 14, X(v.x), 50, C.ink, 4) + say(X(v.x) + 10, 26, 'F', C.ink, 'start', 17) + (Math.abs(v.x - this.e(v.s)) > 1 ? line(cx, 56, X(v.x), 56, C.plas, 2) + line(cx, 51, cx, cy - 12, C.soft, 1, '3 3') : '');
      if (Math.abs(a) > 2) g += arc(cx, cy, 34, a > 0 ? 150 : 30, a > 0 ? 40 : 140, C.plas, 3, 1);
      return g + say(262, 118, Math.abs(a) < .5 ? t('only bends', 'doar se îndoaie') : t('twists', 'se răsucește'), Math.abs(a) < .5 ? C.tau : C.plas, 'start', 15) + dot(64, 206, 5, C.ink, '#fff') + line(56, 206, 72, 206, C.ink, 1.4) + line(64, 198, 64, 214, C.ink, 1.4) + say(76, 211, t('shear centre', 'centrul de lunecare'), C.ink, 'start', 13);
    },
    out(v) { const d = v.x - this.e(v.s); return `${sub('M', 't')} = F · d = 10 kN · ${nf(Math.abs(d), d % 1 ? 1 : 0)} mm = <b>${nf(Math.abs(d) / 100, 2)} kN·m</b> ${!d ? '· ' + t('no torsion', 'fără torsiune') : ''}`; },
  };
});
VIZ.add((V, { C, r, t, nf, rad, mix, line, path, poly, rect, circle, dot, arrow, arc, say, wall, pin, roller, mesh, beam, udl, curve, diagram, sec, turn, axes, range, pick }) => {
  const mid = s => s <= .5 ? 3 * s - 4 * s ** 3 : 3 * (1 - s) - 4 * (1 - s) ** 3; // midspan load, 1 at the middle
  const cant = s => (3 * s * s - s ** 3) / 2;
  V['19.1'] = {
    h: 200, c: [range('F', ['Weight', 'Greutate'], -400, 800, 50, 600, v => nf(v.F, 0) + ' N'), range('x', ['Point x', 'Punctul x'], 0, 2, .1, 2, v => nf(v.x, 1) + ' m')],
    play: [{ F: 0, x: 2 }, { F: 800 }, { x: .6 }, { x: 2 }, { F: -400 }, { F: 600 }],
    draw(v) {
      const x0 = 40, L = 280, y0 = 80, f = s => v.F * .1 * cant(s), s = v.x / 2, X = x0 + s * L, w = f(s), e = f(1), P = x0 + L - 16, b = y0 + f(.94) - 6;
      let g = wall(x0, 50, 116) + line(x0, y0, 350, y0, C.soft, 1.2, '5 4') + beam(f, x0, x0 + L, y0, 12);
      if (v.F > 0) g += circle(P, b - 40, 6, '#fff', C.ink, 2) + path([[P, b - 34], [P, b - 16], [P - 8, b]], C.ink, 2.2) + line(P, b - 16, P + 8, b, C.ink, 2.2) + path([[P - 10, b - 22], [P, b - 30], [P + 10, b - 22]], C.ink, 2.2);
      else if (v.F < 0) g += arrow(x0 + L - 22, y0 + f(.93) + 8 + -v.F * .1, x0 + L - 22, y0 + f(.93) + 8, C.ink, 3);
      return g + arrow(X, y0, X, y0 + w, C.mov, 3) + dot(X, y0 + w, 5, C.mov) + (Math.abs(w) > 9 ? say(X + 9, y0 + w / 2 + 5, 'w', C.mov, 'start', 17) : '');
    },
    out: v => { const w = v.F / 10 * cant(v.x / 2); return `x = ${nf(v.x, 1)} m: w = <b>${nf(w, 1)} mm</b> · ${Math.abs(w) < .05 ? t('has not moved', 'nu s-a mișcat') : w > 0 ? t('down', 'în jos') : t('up', 'în sus')}`; },
  };
  V['19.2'] = {
    h: 185, c: [range('x', ['Section at', 'Secțiunea la'], 0, 4, .2, 0, v => nf(v.x, 1) + ' m')],
    play: [{ x: 0 }, { x: 2 }, { x: 4 }, { x: .4 }],
    draw(v) {
      const x0 = 40, L = 300, y0 = 92, f = s => 36 * mid(s), s = v.x / 4, X = x0 + s * L, y = y0 + f(s), k = 36 * (s <= .5 ? 3 - 12 * s * s : -(3 - 12 * (1 - s) ** 2)) / L, a = Math.atan(k), d = a * 180 / Math.PI;
      const ex = 46 * Math.sin(a), ey = 46 * Math.cos(a);
      return pin(x0, y0 + 13) + roller(x0 + L, y0 + 13) + beam(f, x0, x0 + L, y0, 26) + arrow(190, 30 + f(.5), 190, y0 - 13 + f(.5), C.ink, 3)
        + line(X, y - 50, X, y + 46, C.soft, 1.3, '4 3') + line(X + ex, y - ey, X - ex, y + ey, C.mov, 3.5) + arc(X, y, 40, 90, 90 - d, C.mov, 2.5, 1) + dot(X, y, 3.5, C.ink)
        + (Math.abs(d) > 4 ? say(X + (k > 0 ? 1 : -1) * 36, y - 52, 'φ', C.mov, 'middle', 18) : '') + say(190, 16, t('the angle is drawn much larger', 'unghiul e desenat mult mărit'), C.soft, 'middle', 13);
    },
    out: v => { const s = v.x / 4, p = .0025 * (s <= .5 ? 3 - 12 * s * s : -(3 - 12 * (1 - s) ** 2)); return `φ = <b>${nf(p, 4, 1)} rad</b> (${nf(p * 180 / Math.PI, 2, 1)}°) · ${Math.abs(p) < 1e-5 ? t('not turned', 'nu s-a rotit') : p > 0 ? t('turned clockwise', 'rotită în sens orar') : t('turned the other way', 'rotită în sens antiorar')}`; },
  };
  V['19.3'] = { // udl on two supports, l = 5 m, w at middle 16 mm
    h: 232, c: [range('x', 'x', 0, 5, .25, .75, v => nf(v.x, 2) + ' m')], play: [{ x: 0 }, { x: 2.5 }, { x: 5 }, { x: .75 }],
    phi: s => 16 * 3.2 / 5000 * (1 - 6 * s * s + 4 * s ** 3),
    draw(v) {
      const x0 = 40, L = 300, y0 = 36, f = s => 40 * 3.2 * (s - 2 * s ** 3 + s ** 4), s = v.x / 5, X = x0 + s * L, y = y0 + f(s), k = 128 * (1 - 6 * s * s + 4 * s ** 3) / L;
      const run = s > .7 ? -60 : 60, rise = k * run, n = Math.hypot(1, k), Y = q => 174 - this.phi(q) * 3000;
      let g = line(x0, y0, x0 + L, y0, C.soft, 1.2, '5 4') + pin(x0, y0 + 2) + roller(x0 + L, y0 + 2) + curve(x => y0 + f((x - x0) / L), x0, x0 + L, C.edge, 4);
      g += line(X - 36 / n, y - 36 * k / n, X + 36 / n, y + 36 * k / n, C.mov, 2.4) + path([[X, y], [X + run, y], [X + run, y + rise]], C.ink, 1.5) + dot(X, y, 4.5, C.mov);
      g += say(X + run / 2, y + (rise >= 0 ? -6 : 16), 'dx', C.ink, 'middle', 14) + (Math.abs(rise) > 9 ? say(X + run + (run > 0 ? 6 : -6), y + rise / 2 + 5, 'dw', C.ink, run > 0 ? 'start' : 'end', 14) : '');
      return g + line(X, y + 6, X, 212, C.soft, 1, '3 3') + axes(x0, 174, 372, 116, 'x', 'φ') + curve(x => Y((x - x0) / L), x0, x0 + L, C.mov) + dot(X, Y(s), 5, C.mov);
    },
    out(v) { const p = this.phi(v.x / 5); return `dw / dx = ${nf(p * 1000, 1)} mm / 1000 mm → φ = <b>${nf(p, 4)}</b>`; },
  };
  V['19.4'] = { // wooden shelf 900 × 250 mm, E = 10 000 MPa, allowed 10 MPa
    h: 200, c: [range('m', ['Books', 'Cărți'], 0, 50, 5, 40, v => nf(v.m) + ' kg'), pick('h', ['Board', 'Scândura'], [['18', '18 mm', '18 mm'], ['12', '12 mm', '12 mm'], ['25', '25 mm', '25 mm']])],
    play: [{ h: '18', m: 0 }, { m: 50 }, { h: '12' }, { h: '25' }, { h: '18', m: 40 }],
    res(v) { const q = v.m * 10 / 900, h = +v.h; return { w: 5 * q * 900 ** 4 / (384 * 1e4 * 250 * h ** 3 / 12), s: q * 900 * 900 / 8 / (250 * h * h / 6) }; },
    draw(v) {
      const x0 = 50, L = 280, y0 = 100, th = +v.h * .7 + 2, w = this.res(v).w, f = s => w * 3.5 * 3.2 * (s - 2 * s ** 3 + s ** 4), n = v.m / 5, lim = y0 + th / 2 + 10.5;
      let g = pin(x0, y0 + th / 2) + roller(x0 + L, y0 + th / 2) + beam(f, x0, x0 + L, y0, th);
      const col = ['#8fb0d8', '#d99a8f', '#a9c48a', '#c3a9d6'];
      for (let i = 0; i < n; i++) { const X = 190 + (i - (n - 1) / 2) * 26, s = (X - x0) / L, b = y0 + f(s) - th / 2 - 1, a = Math.atan((f(s + .01) - f(s - .01)) / (.02 * L)) * 180 / Math.PI; g += turn(-a, X, b, rect(X - 11, b - (i % 3 ? 42 : 48), 22, i % 3 ? 42 : 48, col[i % 4], C.ink, 1.2)); }
      return g + line(x0, lim, x0 + L, lim, C.sig, 1.6, '6 4') + say(190, 190, t('red line: allowed, l/300 = 3 mm', 'linia roșie: admis, l/300 = 3 mm'), C.sig, 'middle', 14);
    },
    out(v) { const { w, s } = this.res(v); return `w = <b>${nf(w, 1)} mm</b> ${w > 3 ? t('too bendy', 'prea flexibil') : t('rigid enough', 'destul de rigid')} · σ = ${nf(s, 1)} ${t('of', 'din')} 10 MPa: ${t('strong', 'rezistă')}`; },
  };
  V['19.5'] = { // cantilever, rectangle, ν = 0.3, shear factor 1.2: w_T / w_M = 0.78 (h/l)²
    h: 222, c: [range('k', 'l / h', 3, 10, .5, 5, v => nf(v.k, 1))], play: [{ k: 10 }, { k: 3 }, { k: 5 }],
    draw(v) {
      const x0 = 36, L = v.k * 30, q = .78 / v.k ** 2, wm = 30;
      let g = say(x0 + 4, 16, t('from M: the beam bends', 'din M: grinda se îndoaie'), C.sig, 'start', 14) + wall(x0, 22, 66) + rect(x0, 30, L, 30, 'none', C.soft, 1.2, '4 3') + beam(s => wm * cant(s), x0, x0 + L, 45, 30);
      g += say(x0 + 4, 112, t('from T: the slices slide', 'din T: feliile alunecă'), C.tau, 'start', 14) + wall(x0, 118, 162) + rect(x0, 126, L, 30, 'none', C.soft, 1.2, '4 3') + mesh((s, p) => [x0 + s * L, 126 + p * 30 + wm * q * s], 10, 1);
      g += arrow(x0 + L + 12, 45, x0 + L + 12, 45 + wm, C.mov) + (wm * q > 1.5 ? line(x0 + L + 6, 141, x0 + L + 18, 141, C.mov, 1.5) + line(x0 + L + 6, 141 + wm * q, x0 + L + 18, 141 + wm * q, C.mov, 1.5) : '');
      return g + rect(36, 184, 300, 16, C.sig, C.sig, 1, '', .35) + rect(336 - 300 * q / (1 + q), 184, 300 * q / (1 + q), 16, C.tau, C.tau) + say(36, 217, t('all of w', 'toată săgeata'), C.soft, 'start', 13) + say(336, 217, t('green: from T', 'verde: din T'), C.tau, 'end', 13);
    },
    out: v => { const q = 78 / v.k ** 2; return `${t('T adds', 'T adaugă')} <b>${nf(q, 1)} %</b> ${t('to the deflection from M', 'la săgeata din M')}${q < 4 ? ' · ' + t('we neglect it', 'se neglijează') : ' · ' + t('short beam: too much', 'grindă scurtă: contează')}`; },
  };
  V['19.6'] = {
    h: 200, c: [pick('see', '', [['beam', 'Whole beam', 'Toată grinda'], ['axis', 'Only the axis', 'Doar axa']]), range('F', ['Load', 'Sarcina'], 0, 100, 5, 70, v => nf(v.F) + ' %')],
    play: [{ see: 'beam', F: 0 }, { F: 100 }, { F: 70 }, { see: 'axis', F: 0 }, { F: 100 }],
    draw(v) {
      const x0 = 40, L = 300, y0 = 82, s = .3, X = x0 + s * L, k = v.F * .34, f = q => k * mid(q), w = f(s), a = Math.atan(k * (3 - 12 * s * s) / L), Z = v.see === 'beam' ? [-36, 0, 36] : [0];
      let g = pin(x0, y0 + 40) + roller(x0 + L, y0 + 40) + (v.see === 'beam' ? beam(f, x0, x0 + L, y0, 80, 10, 1) : line(x0, y0, x0 + L, y0, C.soft, 1.3, '5 4') + curve(x => y0 + f((x - x0) / L), x0, x0 + L, C.edge, 4) + line(x0, y0, x0, y0 + 40, C.soft) + line(x0 + L, y0, x0 + L, y0 + 40, C.soft));
      g += line(X, y0 - 40, X, y0 + 40, C.soft, 1.3, '4 3') + line(X + 40 * Math.sin(a), y0 + w - 40 * Math.cos(a), X - 40 * Math.sin(a), y0 + w + 40 * Math.cos(a), C.ink, 1.8);
      for (const z of Z) { const x = X - z * Math.sin(a), y = y0 + w + z * Math.cos(a); g += circle(X, y0 + z, 4, '#fff', C.mov, 2) + arrow(X, y0 + z, X, y, C.mov, 2.4) + dot(x, y, 4, C.mov); }
      return g + arrow(190, 6 + k, 190, y0 + k - (v.see === 'beam' ? 40 : 3), C.ink, 3);
    },
    out: v => { const w = v.F * .1 * mid(.3); return v.see === 'beam' ? `${t('top', 'sus')}: ${nf(w, 1)} mm · ${t('middle', 'mijloc')}: ${nf(w, 1)} mm · ${t('bottom', 'jos')}: ${nf(w, 1)} mm` : `${t('one number for the whole section', 'o singură valoare pentru toată secțiunea')}: w = <b>${nf(w, 1)} mm</b>`; },
  };
  V['19.7'] = {
    h: 222, c: [range('p', 'dw/dx', -20, 20, 1, 20, v => nf(v.p / 1000, 3, 1)), range('z', ['Point z', 'Punctul z'], -100, 100, 10, 100, v => nf(v.z) + ' mm')],
    play: [{ p: 0, z: 100 }, { p: 20 }, { z: -100 }, { p: -20 }, { p: 20, z: 100 }],
    draw(v) {
      const x = 215, y = 112, H = 84, a = rad(v.p * 1.3), X = z => x - z * Math.tan(a), yz = v.z * H / 100;
      let g = poly([[70, y - H], [X(-H), y - H], [X(H), y + H], [70, y + H]], C.body, C.edge) + line(70, y, 300, y, C.soft, 1.2, '10 4 2 4') + line(x, y - H - 12, x, y + H + 12, C.soft, 1.5, '5 4');
      for (let z = -H; z <= H; z += 28) g += arrow(x, y + z, X(z), y + z, C.mov, 2);
      g += line(X(-H), y - H, X(H), y + H, C.ink, 3) + dot(x, y, 4, C.ink) + dot(X(yz), y + yz, 5.5, C.mov) + (Math.abs(X(yz) - x) > 3 ? say(Math.max(x, X(yz)) + 12, y + yz + (v.z ? 5 : -6), 'u', C.mov, 'start', 18) : '');
      return g + arrow(318, 100, 362, 100, C.soft, 1.5) + say(366, 95, 'x', C.soft) + arrow(318, 100, 318, 146, C.soft, 1.5) + say(318, 162, 'z', C.soft) + say(78, y - 8, t('axis', 'axa'), C.soft, 'start', 13);
    },
    out: v => { const u = -v.z * v.p / 1000; return `u = −(${nf(v.z)}) · (${nf(v.p / 1000, 3)}) = <b>${nf(u, 1)} mm</b> · ${Math.abs(u) < .05 ? t('does not move', 'nu se mută') : u > 0 ? t('forwards (+x)', 'înainte (+x)') : t('backwards (−x)', 'înapoi (−x)')}`; },
  };
  { // ruler 30 cm, fixed at the left: 1/ρ = 5 (1 − x/l) per metre; 280 px = 0.3 m
    const L = 280, k0 = 5 * .3 / L, th = s => k0 * L * (s - s * s / 2), P = [[40, 50]], N = 120;
    for (let i = 1; i <= N; i++) { const a = th((i - .5) / N), q = P[i - 1]; P.push([q[0] + Math.cos(a) * L / N, q[1] + Math.sin(a) * L / N]); }
    V['19.8'] = {
      h: 240, c: [range('x', ['Place x', 'Locul x'], 0, 30, 1, 6, v => nf(v.x) + ' cm')], play: [{ x: 0 }, { x: 15 }, { x: 30 }, { x: 6 }],
      draw(v) {
        const s = v.x / 30, [x, y] = P[Math.round(s * N)], a = th(s), k = k0 * (1 - s), n = [-Math.sin(a), Math.cos(a)];
        let g = wall(40, 16, 90) + path(P, C.edge, 7);
        if (k > 1e-6) {
          const R = 1 / k, cx = x + n[0] * R, cy = y + n[1] * R, lim = Math.min(Math.PI * R, 700); let seg = [];
          for (let i = 0; i <= 260; i++) { const b = (i / 260 * 2 - 1) * lim / R, px = cx + R * Math.sin(a + b), py = cy - R * Math.cos(a + b); if (px > 3 && px < 377 && py > 3 && py < 237) seg.push([px, py]); else { if (seg.length > 1) g += path(seg, C.sig, 1.8, '6 4'); seg = []; } }
          if (seg.length > 1) g += path(seg, C.sig, 1.8, '6 4');
          if (cx > 8 && cx < 372 && cy < 234) g += line(cx, cy, x, y, C.sig, 2) + dot(cx, cy, 3.5, C.sig) + say(mix(cx, x, .5) + 9, mix(cy, y, .5) + 5, 'ρ', C.sig, 'start', 18);
          else { const d = Math.min((234 - y) / n[1], 120); g += arrow(x + n[0] * d, y + n[1] * d, x, y, C.sig, 2) + say(x + n[0] * d / 2 + 9, y + n[1] * d / 2 + 5, 'ρ', C.sig, 'start', 18); }
        } else g += line(x - 130 * Math.cos(a), y - 130 * Math.sin(a), x + 40 * Math.cos(a), y + 40 * Math.sin(a), C.sig, 1.8, '6 4');
        return g + dot(x, y, 5.5, C.ink);
      },
      out: v => { const k = 5 * (1 - v.x / 30); return k > .001 ? `1/ρ = <b>${nf(k, 2)} 1/m</b> → ρ = ${nf(1 / k, 2)} m` : `1/ρ = <b>0</b> · ${t('straight here: the circle is endlessly big', 'dreaptă aici: cercul e oricât de mare')}`; },
    };
  }
  V['19.9'] = {
    h: 200, c: [range('M', 'M', -40, 40, 2, 20, v => nf(v.M) + ' kN·m'), range('E', ['EI', 'EI'], 2000, 8000, 500, 4000, v => nf(v.E) + ' kN·m²')],
    play: [{ M: 0, E: 2000 }, { M: 40 }, { E: 8000 }, { M: -40 }, { M: 20, E: 4000 }],
    draw(v) {
      const k = v.M / v.E / .02 / 190, l = 115, th = 12 + v.E / 500, at = s => Math.abs(k) < 1e-7 ? [190 + s, 0] : [190 + Math.sin(k * s) / k, -(1 - Math.cos(k * s)) / k], y0 = 105 - at(l)[1] / 2;
      let g = rect(75, 105 - th / 2, 230, th, 'none', C.soft, 1.2, '5 4') + mesh((p, q) => { const s = (p * 2 - 1) * l, [x, y] = at(s), a = -k * s, z = (q - .5) * th; return [x - z * Math.sin(a), y0 + y + z * Math.cos(a)]; }, 10, 1);
      if (Math.abs(v.M) > 1) { const [xr, yr] = at(l), [xl] = at(-l), Y = y0 + yr, R = 20 + Math.abs(v.M) * .35, p = v.M > 0;
        g += arc(xl, Y, R, p ? 250 : 110, p ? 110 : 250, C.sig, 3.5, 1) + arc(xr, Y, R, p ? -70 : 70, p ? 70 : -70, C.sig, 3.5, 1) + say(xl - 6, Y - R - 8, 'M', C.sig) + say(xr + 6, Y - R - 8, 'M', C.sig); }
      return g + say(190, 192, t('the bending is drawn much larger', 'îndoirea e desenată mult mărită'), C.soft, 'middle', 13);
    },
    out: v => Math.abs(v.M) < 1 ? t('M = 0 → 1/ρ = 0: the beam stays straight', 'M = 0 → 1/ρ = 0: grinda rămâne dreaptă') : `1/ρ = ${nf(v.M)} / ${nf(v.E)} = <b>${nf(v.M / v.E, 4)} 1/m</b> · ρ = ${nf(Math.abs(v.E / v.M))} m`,
  };
  V['19.10'] = {
    h: 222, c: [range('p', 'φ', 0, .5, .02, .02, v => nf(v.p, 2) + ' rad')], play: [{ p: .02 }, { p: .5 }, { p: .02 }],
    draw(v) {
      const x0 = 40, L = 260, y0 = 30, f = s => v.p * L / 3 * (3 * s * s - s ** 3), ye = y0 + f(1), den = (1 + v.p * v.p) ** 1.5, a = Math.atan(v.p) * 180 / Math.PI;
      let g = wall(x0, 12, 52) + curve(x => y0 + f((x - x0) / L), x0, x0 + L, C.edge, 5) + line(x0 + L - 10, ye, 370, ye, C.soft, 1.3, '5 4') + line(x0 + L - 50, ye - 50 * v.p, x0 + L + 56, ye + 56 * v.p, C.mov, 2) + arc(x0 + L, ye, 44, 0, -a, C.mov, 2.5) + say(362, ye - 8, 'φ', C.mov, 'middle', 17);
      g += say(40, 150, '1', C.ink, 'start', 14) + rect(40, 155, 230, 14, C.soft, C.soft, 1, '', .45);
      g += say(40, 188, t('the bottom of the fraction', 'numitorul fracției'), C.sig, 'start', 14) + rect(40, 193, 230 * den, 14, C.sig, C.sig, 1, '', .45) + line(270, 148, 270, 214, C.ink, 1.2, '4 3');
      return g + (v.p < .03 ? say(190, 122, t('a real beam: you cannot see the slope', 'o grindă reală: panta nu se vede'), C.soft, 'middle', 13) : '');
    },
    out: v => { const d = (1 + v.p * v.p) ** 1.5; return `[1 + ${nf(v.p * v.p, 4)}]^1.5 = <b>${nf(d, 4)}</b> ${d < 1.01 ? '≈ 1' : t('· no longer 1', '· nu mai e 1')}`; },
  };
  V['19.11'] = { // end moments, l = 4 m, EI = 4000: φ = M/2000 · (1 − 2x/l)
    h: 232, c: [range('M', 'M', -10, 10, 1, 10, v => nf(v.M, 0, 1) + ' kN·m')], play: [{ M: 10 }, { M: 0 }, { M: -10 }, { M: 10 }],
    draw(v) {
      const x0 = 60, L = 260, y0 = 58, f = s => v.M * 13 * s * (1 - s), p = v.M > 0;
      let g = line(x0, y0, x0 + L, y0, C.soft, 1.2, '5 4') + pin(x0, y0 + 7) + roller(x0 + L, y0 + 7) + beam(f, x0, x0 + L, y0, 14);
      if (v.M) g += arc(x0, y0, 24, p ? 250 : 110, p ? 110 : 250, C.sig, 3, 1) + arc(x0 + L, y0, 24, p ? -70 : 70, p ? 70 : -70, C.sig, 3, 1);
      for (const s of [.12, .5, .88]) { const x = x0 + s * L, y = y0 + f(s), k = v.M * 13 * (1 - 2 * s) / L, n = Math.hypot(1, k); g += line(x - 34 / n, y - 34 * k / n, x + 34 / n, y + 34 * k / n, C.mov, 2.4) + dot(x, y, 3, C.mov); }
      g += arrow(20, 36, 20, 90, C.ink, 1.4) + say(20, 106, 'z, w', C.ink, 'middle', 13);
      const Y = s => 175 - v.M * 3.4 * (1 - 2 * s);
      g += axes(x0, 175, 372, 124, 'x', 'φ') + line(x0, Y(0), x0 + L, Y(1), C.mov, 3) + dot(x0, Y(0), 4, C.mov) + dot(x0 + L, Y(1), 4, C.mov);
      return g + (v.M ? say(x0 - 6, Y(0) + 4, nf(v.M / 2000, 4, 1), C.mov, 'end', 13) + say(x0 + L, Y(1) + (p ? 18 : -9), nf(-v.M / 2000, 4, 1), C.mov, 'middle', 13) : '') + say(190, 228, t('slope φ along the beam', 'rotirea φ în lungul grinzii'), C.soft, 'middle', 13);
    },
    out: v => !v.M ? t('M = 0: the slope does not change', 'M = 0: rotirea nu se schimbă') : `φ ${v.M > 0 ? t('decreases', 'scade') : t('increases', 'crește')} → d²w/dx² = −M/EI = <b>${nf(-v.M / 4000, 4, 1)} 1/m</b>`,
  };
  V['19.12'] = {
    h: 170, c: [pick('how', '', [['ok', 'Smooth', 'Netedă'], ['jump', 'Jump in w', 'Salt de w'], ['corner', 'Corner', 'Colț']]), range('a', ['How much', 'Cât'], 0, 100, 5, 70, v => nf(v.a) + ' %')],
    play: [{ how: 'jump', a: 0 }, { a: 100 }, { a: 0 }, { how: 'corner', a: 0 }, { a: 100 }],
    draw(v) {
      const x0 = 50, L = 280, y0 = 64, b = s => 18 * Math.sin(Math.PI * s), j = v.a * .36, c = v.a * .42, broken = v.how !== 'ok' && v.a > 0;
      const l = s => b(s) + (v.how === 'corner' ? c * 2 * s : 0), rr = s => b(s) + (v.how === 'corner' ? c * 2 * (1 - s) : v.how === 'jump' ? j * 2 * (1 - s) : 0);
      let g = line(x0, y0, x0 + L, y0, C.soft, 1.2, '5 4') + pin(x0, y0 + 14) + roller(x0 + L, y0 + 14);
      if (!broken) return g + beam(b, x0, x0 + L, y0, 28);
      g += beam(s => l(s / 2), x0, x0 + L / 2, y0, 28, 5) + beam(s => rr(.5 + s / 2), x0 + L / 2, x0 + L, y0, 28, 5);
      const X = x0 + L / 2;
      if (v.how === 'jump') g += arrow(X + 14, y0 + l(.5), X + 14, y0 + rr(.5), C.plas, 3) + line(X - 30, y0 + l(.5), X + 20, y0 + l(.5), C.plas, 1.2, '3 3') + say(X + 14, y0 + rr(.5) + 34, t('jump', 'salt'), C.plas);
      else g += circle(X, y0 + l(.5), 24, 'none', C.plas, 2, '5 4') + say(X, y0 + l(.5) - 32, t('corner', 'colț'), C.plas);
      return g;
    },
    out: v => v.how === 'ok' || !v.a ? t('One whole beam: w and φ change gradually.', 'O grindă întreagă: w și φ se schimbă treptat.') : v.how === 'jump' ? t('Two values of w at one point: the beam is <b>torn</b>.', 'Două valori de w în același punct: grinda e <b>ruptă</b>.') : t('Two values of φ at one point: the beam is <b>broken</b>.', 'Două valori de φ în același punct: grinda e <b>frântă</b>.'),
  };
  V['19.13'] = { // supports 4 m apart + overhang 1.5 m, P = 20 kN at 2 m, Q at the tip, EI = 4000
    h: 232, c: [range('Q', ['Load Q', 'Sarcina Q'], 0, 25, 1, 20, v => nf(v.Q) + ' kN')], play: [{ Q: 0 }, { Q: 25 }, { Q: 8 }, { Q: 20 }],
    draw(v) {
      const Ra = 10 - .375 * v.Q, M = x => x <= 2 ? Ra * x : x <= 4 ? Ra * x - 20 * (x - 2) : -v.Q * (5.5 - x), dx = .01, W = [0]; let p = 0, w = 0;
      for (let i = 1; i <= 550; i++) { const q = p - M((i - .5) * dx) / 4000 * dx; w += (p + q) / 2 * dx; p = q; W.push(w); }
      const A = -W[400] / 4, X = x => 30 + x * 60, y0 = 68, Y = x => y0 + (W[Math.round(x * 100)] + A * x) * 2000, x = 40 / (10 + .375 * v.Q);
      let g = line(X(0), y0, X(5.5), y0, C.soft, 1.2, '5 4') + pin(X(0), y0 + 6) + roller(X(4), y0 + 6) + beam(s => Y(s * 5.5) - y0, X(0), X(5.5), y0, 12, 1);
      g += arrow(X(2), Y(2) - 40, X(2), Y(2) - 6, C.ink, 3) + say(X(2) - 9, Y(2) - 30, 'P', C.ink, 'end') + (v.Q ? arrow(X(5.5) - 2, Y(5.5) - 14 - v.Q * 1.1, X(5.5) - 2, Y(5.5) - 6, C.ink, 3) + say(X(5.5) - 11, Y(5.5) - 18 - v.Q * .5, 'Q', C.ink, 'end') : '');
      g += diagram(s => M(s * 5.5), X(0), X(5.5), 172, 1, { down: true, lines: 22 }) + say(14, 177, 'M', C.sig);
      if (v.Q) g += line(X(x), Y(x), X(x), 172, C.plas, 1.4, '4 3') + dot(X(x), Y(x), 6, C.plas) + dot(X(x), 172, 4, C.plas) + say(X(x), 222, 'M = 0', C.plas);
      return g;
    },
    out: v => !v.Q ? t('M never becomes negative: the curve never becomes a frown.', 'M nu devine negativ: curba nu devine niciodată grimasă.') : `M = 0 ${t('at', 'la')} x = <b>${nf(40 / (10 + .375 * v.Q), 2)} m</b>: ${t('smile turns into frown', 'din zâmbet în grimasă')}`,
  };
  V['19.14'] = { // l = 4 m, EI = 4000; two supports: P = 30 kN at 3 m; cantilever: P = 5 kN at the tip
    h: 196, c: [pick('b', '', [['two', 'Two supports', 'Două reazeme'], ['cant', 'Cantilever', 'Consolă']]), range('x', 'x', 0, 4, .04, 1, v => nf(v.x, 2) + ' m')],
    play: [{ b: 'two', x: 0 }, { x: 4 }, { x: 2.24 }, { b: 'cant', x: 0 }, { x: 4 }],
    at(b, x) { if (b === 'cant') return [5 * x * x * (12 - x) / 6 / 4000, 5 * x * (8 - x) / 2 / 4000]; if (x <= 3) return [30 * x * (15 - x * x) / 96000, 30 * (15 - 3 * x * x) / 96000]; const u = 4 - x; return [90 * u * (7 - u * u) / 96000, -90 * (7 - 3 * u * u) / 96000]; },
    draw(v) {
      const two = v.b === 'two', X = x => 50 + x * 70, y0 = two ? 74 : 56, m = two ? 5000 : 3000, Y = x => y0 + this.at(v.b, x)[0] * m, x = X(v.x), y = Y(v.x), k = this.at(v.b, v.x)[1] * m / 70, n = Math.hypot(1, k), flat = Math.abs(this.at(v.b, v.x)[1]) < .00008, low = Y(two ? 2.236 : 4), a = two ? 3 : 4;
      let g = line(50, y0, 330, y0, C.soft, 1.2, '5 4') + line(50, low, 356, low, C.soft, 1.2, '2 4') + (two ? pin(50, y0 + 2) + roller(330, y0 + 2) : wall(50, y0 - 30, y0 + 30)) + curve(q => Y((q - 50) / 70), 50, 330, C.edge, 5) + arrow(X(a), Y(a) - 42, X(a), Y(a) - 4, C.ink, 3);
      g += line(x, y0, x, y, C.mov, 2, '3 3') + line(x - 46 / n, y - 46 * k / n, x + 46 / n, y + 46 * k / n, flat ? C.tau : C.mov, flat ? 4 : 2.4) + dot(x, y, 5.5, flat ? C.tau : C.mov);
      return g + say(190, 188, t('dotted line: the lowest the beam gets', 'linia punctată: cât de jos ajunge grinda'), C.soft, 'middle', 13);
    },
    out(v) { const [w, p] = this.at(v.b, v.x), flat = Math.abs(p) < .00008; return `φ = ${nf(p, 4)} · w = <b>${nf(w * 1000, 1)} mm</b>${v.b === 'two' && flat && v.x > 1 ? ' · ' + t('flat: the lowest point', 'orizontal: punctul cel mai jos') : v.b === 'cant' && v.x > 3.99 ? ' · ' + t('end of the bar: largest', 'capătul barei: maximă') : ''}`; },
  };
});
VIZ.add((V, { C, r, t, nf, sub, rad, tan, mix, line, path, poly, rect, circle, dot, arrow, arc, say, wall, floor, pin, roller, dim, beam, udl, curve, diagram, turn, axes, range, pick }) => {
  const pts = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = mix(a, b, i / n); return [x, f(x)]; });
  const area = (f, a, b, y, c, o = .3) => b - a < .5 ? '' : poly([[a, y], ...pts(f, a, b), [b, y]], c, 'none', 0, '', o);
  V['20.1'] = { // cantilever, l = 2 m, q = 12 kN/m, EI = 2000: M = −q(l − x)²/2
    h: 238, c: [range('x', 'x', 0, 2, .1, 1, v => nf(v.x, 1) + ' m')], play: [{ x: 0 }, { x: 2 }, { x: 1 }],
    phi: x => 12 * (8 - (2 - x) ** 3) / 12000, w: x => 12 * (x ** 4 - 8 * x ** 3 + 24 * x * x) / 48000,
    draw(v) {
      const x0 = 60, X = x => x0 + x * 135, x = X(v.x), Ym = p => 52 - 1.5 * 6 * (2 - (p - x0) / 135) ** 2, Yp = p => 128 - this.phi((p - x0) / 135) * 5000, Yw = p => 162 + this.w((p - x0) / 135) * 5000;
      let g = wall(x0, 14, 52) + line(x0, 52, 330, 52, C.ink, 1.4) + area(Ym, x0, x, 52, C.sig) + curve(Ym, x0, 330, C.sig) + say(12, 34, 'M', C.sig, 'start', 17);
      g += wall(x0, 80, 128) + line(x0, 128, 330, 128, C.ink, 1.4) + area(Yp, x0, x, 128, C.mov) + curve(Yp, x0, 330, C.mov) + say(12, 112, 'φ', C.mov, 'start', 17);
      g += wall(x0, 146, 184) + line(x0, 162, 330, 162, C.soft, 1.2, '5 4') + curve(Yw, x0, 330, C.line, 2) + curve(Yw, x0, Math.max(x0 + .1, x), C.edge, 6) + say(12, 186, 'w', C.mov, 'start', 17);
      return g + line(x, 18, x, 230, C.ink, 1.2, '4 3') + dot(x, Ym(x), 4, C.sig) + dot(x, Yp(x), 4.5, C.mov) + dot(x, Yw(x), 4.5, C.mov) + say(x, 236, 'x', C.ink, 'middle', 13);
    },
    out(v) { return `φ = <b>${nf(this.phi(v.x), 4)}</b> (${t('area of M ÷ EI', 'aria M ÷ EI')}) · w = <b>${nf(this.w(v.x) * 1000, 1)} mm</b> (${t('area of φ', 'aria φ')})`; },
  };
  V['20.2'] = { // udl 12 kN/m on 4 m, EI = 4000; the right values are A = 8 mrad, B = 0
    h: 205, c: [range('A', 'A', -4, 14, 1, 0, v => nf(v.A / 1000, 3)), range('B', 'B', -20, 20, 1, 12, v => nf(v.B) + ' mm')],
    play: [{ A: 0, B: 0 }, { B: -18 }, { B: 0 }, { A: 14 }, { A: 8 }],
    w: (v, x) => 3 * (x ** 4 / 24 - 4 * x ** 3 / 12) + v.A * x + v.B,
    draw(v) {
      const x0 = 50, X = x => x0 + x * 70, y0 = 112, Y = x => y0 + 1.4 * this.w(v, x), ok = v.A === 8 && v.B === 0;
      let g = line(x0, y0, X(4), y0, C.soft, 1.2, '5 4') + pin(X(0), y0) + roller(X(4), y0) + path(pts(x => Y((x - x0) / 70), x0, X(4)), ok ? C.tau : C.mov, 4);
      for (const x of [0, 4]) { const w = this.w(v, x); g += Math.abs(w) < .1 ? dot(X(x), y0, 6, C.tau) : line(X(x), y0, X(x), Y(x), C.sig, 2, '3 3') + dot(X(x), Y(x), 5, C.sig); }
      return g + say(X(0) - 6, y0 - 9, 'A', C.soft, 'end', 13) + say(X(4) + 6, y0 - 9, 'B', C.soft, 'start', 13);
    },
    out(v) { const a = this.w(v, 0), b = this.w(v, 4); return `${t('left end', 'capătul stâng')}: w = ${nf(a)} mm · ${t('right end', 'capătul drept')}: w = ${nf(b)} mm ${Math.abs(a) < .1 && Math.abs(b) < .1 ? '<b>✓</b>' : ''}`; },
  };
  V['20.3'] = { // constant M = 8 kN·m, l = 4 m, EI = 4000: w = −x² + A x + B (mm, A in mrad)
    h: 208, c: [pick('s', '', [['two', 'Both ends', 'Ambele capete'], ['left', 'Wall left', 'Zid stânga'], ['right', 'Wall right', 'Zid dreapta'], ['in', 'Inner supports', 'Reazeme interioare']]), range('k', ['Put in place', 'Așază'], 0, 100, 5, 100, v => nf(v.k) + ' %')],
    play: [{ s: 'two', k: 0 }, { k: 100 }, { s: 'left', k: 100 }, { s: 'right' }, { s: 'in' }, { s: 'two' }],
    AB: { two: [4, 0], left: [0, 0], right: [8, -16], in: [4, -3] },
    draw(v) {
      const x0 = 70, X = x => x0 + x * 60, y0 = 96, [A, B] = this.AB[v.s], k = v.k / 100, w = x => -x * x + A * x + B + (1 - k) * 8, Y = p => y0 + 5 * w((p - x0) / 60);
      let g = line(x0, y0, X(4), y0, C.soft, 1.2, '5 4');
      if (v.s === 'left' || v.s === 'right') { const x = v.s === 'left' ? 0 : 4; g += wall(X(x), y0 - 28, y0 + 28, x ? 1 : -1); }
      else for (const x of v.s === 'two' ? [0, 4] : [1, 3]) g += (x < 2 ? pin : roller)(X(x), y0 + 3);
      return g + curve(Y, x0, X(4), k > .99 ? C.edge : C.mov, 5) + say(190, 200, t('the same curve every time', 'mereu aceeași curbă'), C.soft, 'middle', 13);
    },
    out(v) { const [A, B] = this.AB[v.s]; return v.k < 99 ? t('Not yet on the supports.', 'Încă nu stă pe reazeme.') : `A = <b>${nf(A / 1000, 3)}</b> · B = <b>${nf(B)} mm</b> · ${v.s === 'two' ? t('w = 0 at both ends', 'w = 0 la ambele capete') : v.s === 'in' ? t('w = 0 at both supports', 'w = 0 în ambele reazeme') : t('w = 0 and φ = 0 at the wall', 'w = 0 și φ = 0 în zid')}`; },
  };
  V['20.4'] = { // P = 30 kN, l = 4 m, EI = 4000
    h: 182, c: [range('a', ['Force at', 'Forța la'], 0, 4, .2, 1.6, v => nf(v.a, 1) + ' m')], play: [{ a: 0 }, { a: 1.6 }, { a: 3.4 }, { a: 1.6 }],
    res(a) { const b = 4 - a; return { b, w: x => x <= a ? 30 * b * x * (16 - b * b - x * x) / 96000 : 30 * a * (4 - x) * (16 - a * a - (4 - x) ** 2) / 96000, p: 30 * a * b * (4 + b) / 96000 }; },
    draw(v) {
      const x0 = 60, L = 280, y0 = 80, R = this.res(v.a), f = s => R.w(s * 4) * 4200, X = x0 + v.a * 70, k = R.p * 4200 * 4 / L, n = Math.hypot(1, k), a = Math.atan(k) * 180 / Math.PI;
      let g = line(x0, y0, x0 + L, y0, C.soft, 1.2, '5 4') + pin(x0, y0 + 9) + roller(x0 + L, y0 + 9) + beam(f, x0, x0 + L, y0, 18, 10, 1);
      g += arrow(X, y0 + f(v.a / 4) - 55, X, y0 + f(v.a / 4) - 10, C.ink, 3) + line(x0, y0 - 46, x0, y0 + 46, C.soft, 1.3, '4 3') + line(x0 + 42 * k / n, y0 - 42 / n, x0 - 42 * k / n, y0 + 42 / n, C.mov, 3.5) + arc(x0, y0, 36, 90, 90 - a, C.mov, 2.5);
      return g + dot(x0, y0, 5.5, C.tau) + say(x0 - 16, y0 + 5, 'A', C.ink, 'end') + (a > 4 ? say(x0 + 22, y0 - 50, 'φ', C.mov, 'start', 17) : '') + say(190, 172, t('bending drawn much larger', 'îndoirea e mult mărită'), C.soft, 'middle', 13);
    },
    out(v) { return `${t('at A', 'în A')}: w = <b>0</b> · φ = <b>${nf(this.res(v.a).p, 4)} rad</b>${v.a > 0 && v.a < 4 ? ' · ' + t('it turns', 'se rotește') : ''}`; },
  };
  V['20.5'] = {
    h: 196, c: [pick('s', '', [['fix', 'Fixed end', 'Încastrare'], ['hin', 'Hinge only', 'Doar articulație']]), range('P', 'P', 0, 12, 1, 8, v => nf(v.P) + ' kN')],
    play: [{ s: 'fix', P: 0 }, { P: 12 }, { P: 8 }, { s: 'hin', P: 0 }, { P: 12 }],
    draw(v) {
      const x0 = 70, L = 240, y0 = 62, fix = v.s === 'fix', a = fix ? 0 : v.P * 2.4, f = s => fix ? v.P * 5 * (3 * s * s - s ** 3) / 2 : s * L * tan(a), ye = y0 + f(1);
      let g = line(x0, y0, x0 + L + 20, y0, C.soft, 1.2, '5 4');
      g += fix ? wall(x0, 24, 110) + beam(f, x0, x0 + L, y0, 18) : turn(-a, x0, y0, rect(x0, y0 - 9, L, 18)) + circle(x0, y0, 7, '#fff', C.ink, 2.2) + path([[x0, y0 + 7], [x0 - 10, y0 + 26], [x0 + 10, y0 + 26], [x0, y0 + 7]], C.ink, 1.8) + floor(x0 - 17, x0 + 17, y0 + 26);
      const X = fix ? x0 + L : x0 + L * Math.cos(rad(a)), Y = fix ? ye : y0 + L * Math.sin(rad(a));
      g += arrow(X, Y - 10 - v.P * 3, X, Y - 10, C.ink, 3) + (v.P ? say(X + 9, Y - 16 - v.P, 'P', C.ink, 'start') : '');
      if (fix) g += line(x0, y0 - 30, x0, y0 + 30, C.tau, 4) + line(x0, y0, x0 + 75, y0, C.tau, 2.5);
      else if (a > 2) g += arc(x0, y0, 70, 0, -a, C.sig, 3, 1) + say(x0 + 94, y0 + 70 * Math.sin(rad(a)) / 2 - 8, 'φ', C.sig, 'middle', 17);
      return g;
    },
    out: v => v.s === 'fix' ? `${t('at the wall', 'în zid')}: w = <b>0</b> · φ = <b>0</b>` : v.P ? t('w = 0 at the hinge, but φ ≠ 0: the beam swings down', 'w = 0 în articulație, dar φ ≠ 0: grinda cade') : t('a hinge alone does not hold this beam', 'doar o articulație nu ține grinda asta'),
  };
  V['20.6'] = { // P = 30 kN at 1.6 m on 4 m, EI = 4000; the right part gets a wrong gap g and corner c
    h: 182, c: [range('g', ['Gap', 'Gol'], -8, 8, 1, 6, v => nf(v.g, 0, 1) + ' mm'), range('c', ['Corner', 'Colț'], -4, 4, 1, -3, v => nf(v.c / 1000, 3, 1))],
    play: [{ g: 8, c: -4 }, { g: 0 }, { c: 0 }],
    draw(v) {
      const x0 = 50, X = x => x0 + x * 70, y0 = 84, w = x => x <= 1.6 ? 30 * 2.4 * x * (16 - 5.76 - x * x) / 96 : 30 * 1.6 * (4 - x) * (16 - 2.56 - (4 - x) ** 2) / 96, k = 4, L = p => y0 + k * w((p - x0) / 70), R = p => { const x = (p - x0) / 70; return y0 + k * (w(x) + v.g + v.c * (x - 1.6)); };
      const J = X(1.6), ok = !v.g && !v.c;
      let g = line(x0, y0, X(4), y0, C.soft, 1.2, '5 4') + pin(X(0), y0 + 4) + roller(X(4), y0 + 4) + curve(L, x0, J, C.edge, 6) + curve(R, J, X(4), ok ? C.edge : C.mov, 6);
      g += arrow(J, L(J) - 60, J, L(J) - 6, C.ink, 3) + say(J - 9, L(J) - 48, 'P', C.ink, 'end');
      if (v.g) g += line(J, L(J), J, R(J), C.plas, 3, '4 3');
      return g + dot(J, L(J), 4.5, ok ? C.tau : C.plas) + dot(J, R(J), 4.5, ok ? C.tau : C.plas) + say(96, 176, t('interval 1', 'intervalul 1'), C.soft, 'middle', 13) + say(246, 176, t('interval 2', 'intervalul 2'), C.soft, 'middle', 13);
    },
    out: v => !v.g && !v.c ? t('<b>same w, same φ</b>: one whole beam', '<b>același w, același φ</b>: o grindă întreagă') : `${t('right minus left', 'dreapta minus stânga')}: w ${v.g ? `<b>${nf(v.g, 0, 1)} mm</b>` : '✓'} · φ ${v.c ? `<b>${nf(v.c / 1000, 3, 1)}</b>` : '✓'}`,
  };
  V['20.7'] = {
    h: 218, c: [pick('n', ['Intervals', 'Intervale'], [['1', '1', '1'], ['2', '2', '2'], ['3', '3', '3']])], play: [{ n: '1' }, { n: '2' }, { n: '3' }, { n: '2' }],
    draw(v) {
      const x0 = 40, L = 300, y0 = 70, n = +v.n, J = n === 1 ? [] : n === 2 ? [.4] : [.3, .7];
      const one = (a, s) => s <= a ? (1 - a) * s * (1 - (1 - a) ** 2 - s * s) : a * (1 - s) * (1 - a * a - (1 - s) ** 2), f = s => n === 1 ? 110 * (s - 2 * s ** 3 + s ** 4) : J.reduce((y, a) => y + (n === 2 ? 270 : 180) * one(a, s), 0);
      let g = line(x0, y0, x0 + L, y0, C.soft, 1.2, '5 4') + pin(x0, y0 + 4) + roller(x0 + L, y0 + 4) + curve(p => y0 + f((p - x0) / L), x0, x0 + L, C.edge, 6);
      g += n === 1 ? udl(x0, x0 + L, y0 - 6, 30) : J.map(a => arrow(x0 + a * L, y0 + f(a) - 48, x0 + a * L, y0 + f(a) - 5, C.ink, 3)).join('');
      let k = 0; const num = (x, y) => circle(x, y, 9.5, C.tau, C.tau) + say(x, y + 5, ++k, '#fff', 'middle', 13);
      g += num(x0, y0 + 34); for (const a of J) { const x = x0 + a * L; g += line(x, y0 + f(a), x, 186, C.soft, 1.2, '4 3') + num(x - 12, y0 + f(a) + 22) + num(x + 12, y0 + f(a) + 22); } g += num(x0 + L, y0 + 34);
      const E = [0, ...J, 1];
      for (let i = 0; i < n; i++) { const a = x0 + E[i] * L, b = x0 + E[i + 1] * L; g += rect(a + 3, 160, b - a - 6, 26, C.body, C.edge, 1.4) + say((a + b) / 2, 178, n === 1 ? 'A, B' : `A_${i + 1}, B_${i + 1}`); }
      return g + say(190, 209, t('green circles: conditions', 'cercurile verzi: condiții'), C.tau, 'middle', 13);
    },
    out: v => `${v.n} ${v.n === '1' ? t('interval', 'interval') : t('intervals', 'intervale')} → <b>${2 * v.n}</b> ${t('constants', 'constante')} → <b>${2 * v.n}</b> ${t('conditions', 'condiții')}`,
  };
  // cantilever of the example: l = 2 m, P = 12 kN, EI = 2000
  const kap = x => 6 * (2 - x) / 1000, phi = x => 6 * (2 * x - x * x / 2) / 1000, wmm = x => 6 * (x * x - x ** 3 / 6), X = x => 50 + x * 135, bent = p => wmm((p - 50) / 135);
  V['20.8'] = {
    h: 205, c: [range('x', ['Cut at x', 'Secțiunea x'], 0, 2, .1, .5, v => nf(v.x, 1) + ' m')], play: [{ x: 2 }, { x: 0 }, { x: .5 }],
    draw(v) {
      const x = X(v.x), y0 = 62, f = s => 22 * (3 * s * s - s ** 3) / 2, s = v.x / 2, y = y0 + f(s), M = 12 * (2 - v.x), e = y0 + f(1);
      let g = wall(50, 30, 96) + beam(f, 50, 320, y0, 22) + curve(p => y0 + f((p - 50) / 270) - 12, 50, 320, C.sig, 3) + arrow(320, e - 56, 320, e - 13, C.ink, 3) + say(330, e - 40, 'P', C.ink, 'start');
      g += line(x, y - 30, x, y + 24, C.ink, 2.6) + (v.x < 1.9 ? dim(x, 320, 26, 'l − x') : '') + say(185, 120, t('red fibre: the top is stretched', 'fibra roșie: sus e întins'), C.sig, 'middle', 13);
      g += diagram(q => -12 * (2 - 2 * q), 50, 320, 180, 1.8, { down: true }) + say(20, 160, 'M', C.sig);
      return g + line(x, y + 24, x, 180, C.soft, 1.2, '4 3') + dot(x, 180 - M * 1.8, 5, C.sig);
    },
    out: v => `M = −12 · (2 − ${nf(v.x, 1)}) = <b>${nf(-12 * (2 - v.x), 1)} kN·m</b>${v.x < .05 ? ' · ' + t('largest, at the wall', 'maxim, în zid') : v.x > 1.95 ? ' · ' + t('free end', 'capătul liber') : ''}`,
  };
  V['20.9'] = {
    h: 216, c: [range('x', 'x', 0, 2, .1, 1, v => nf(v.x, 1) + ' m')], play: [{ x: 0 }, { x: 2 }, { x: 1 }],
    draw(v) {
      const x = X(v.x), K = p => 92 - kap((p - 50) / 135) * 5000, F = p => 188 - phi((p - 50) / 135) * 5000;
      return say(58, 16, '−M / EI', C.sig, 'start') + area(K, 50, x, 92, C.mov, .4) + curve(K, 50, 320, C.sig) + axes(50, 92, 350, 14, 'x', '') + say(58, 114, 'φ', C.mov, 'start') + curve(F, 50, 320, C.mov, 3) + axes(50, 188, 350, 106, 'x', '')
        + line(x, K(x), x, 188, C.soft, 1.2, '4 3') + dot(x, K(x), 4, C.sig) + dot(x, F(x), 5.5, C.mov) + say(190, 212, t('shaded area above = height below', 'aria colorată de sus = înălțimea de jos'), C.soft, 'middle', 13);
    },
    out: v => `${t('area', 'aria')} = (0${t('.', ',')}012 + ${nf(kap(v.x), 3)}) / 2 · ${nf(v.x, 1)} → φ = <b>${nf(phi(v.x), 4)}</b>`,
  };
  V['20.10'] = {
    h: 216, c: [range('x', 'x', 0, 2, .1, 1, v => nf(v.x, 1) + ' m')], play: [{ x: 0 }, { x: 2 }],
    draw(v) {
      const x = X(v.x), F = p => 82 - phi((p - 50) / 135) * 5000, y0 = 122, Y = p => y0 + bent(p) * 4;
      return say(58, 19, 'φ', C.mov, 'start') + area(F, 50, x, 82, C.mov, .4) + curve(F, 50, 320, C.mov) + axes(50, 82, 350, 12, 'x', '') + wall(50, 98, 148)
        + line(50, y0, 320, y0, C.soft, 1.2, '5 4') + curve(Y, 50, 320, C.line, 3) + curve(Y, 50, Math.max(50.1, x), C.edge, 7) + line(x, F(x), x, y0, C.soft, 1.2, '4 3') + arrow(x, y0, x, Y(x), C.mov, 3) + dot(x, Y(x), 5, C.mov)
        + say(x + (v.x > 1.6 ? -9 : 9), Y(x) + 20, 'w', C.mov, 'middle', 16) + say(190, 212, t('shaded area above = w below', 'aria colorată de sus = w de jos'), C.soft, 'middle', 13);
    },
    out: v => `${t('area under φ up to x', 'aria de sub φ până la x')} → w = <b>${nf(wmm(v.x), 1)} mm</b>${v.x > 1.95 ? ` = Pl³ / 3EI` : ''}`,
  };
  V['20.11'] = {
    h: 208, c: [range('l', ['Length l', 'Lungimea l'], 1, 3, .25, 1, v => nf(v.l, 2) + ' m')], play: [{ l: 1 }, { l: 2 }, { l: 3 }, { l: 2 }],
    draw(v) {
      const x0 = 40, y0 = 40, L = v.l * 95, w = 2 * v.l ** 3, f = (L, w) => s => w * 2.6 * (3 * s * s - s ** 3) / 2, e = y0 + w * 2.6;
      let g = wall(x0, 14, 72) + line(x0, y0, 340, y0, C.soft, 1.2, '5 4') + beam(f(L, w), x0, x0 + L, y0, 12);
      if (v.l > 1) g += curve(p => y0 + f(95, 2)((p - x0) / 95), x0, x0 + 95, C.plas, 2, '5 4') + say(x0 + 92, y0 - 13, '1 m', C.plas, 'middle', 13);
      return g + arrow(x0 + L, e - 36, x0 + L, e - 8, C.ink, 3) + arrow(x0 + L + 16, y0, x0 + L + 16, e, C.mov, 2.4) + (w > 6 ? say(x0 + L + 24, (y0 + e) / 2 + 5, 'w', C.mov, 'start', 16) : '') + say(x0 + L - 9, e - 24, 'P', C.ink, 'end');
    },
    out: v => `w = <b>${nf(2 * v.l ** 3, 1)} mm</b> (×${nf(v.l ** 3, 1)}) · φ = <b>${nf(.003 * v.l * v.l, 4)}</b> (×${nf(v.l * v.l, 1)}) ${t('against 1 m', 'față de 1 m')}`,
  };
  V['20.12'] = {
    h: 196, c: [pick('s', ['M taken as', 'M luat ca'], [['ok', '−P(l − x)', '−P(l − x)'], ['bad', '+P(l − x)', '+P(l − x)']]), range('P', 'P', 0, 12, 1, 12, v => nf(v.P) + ' kN')],
    play: [{ s: 'ok', P: 0 }, { P: 12 }, { s: 'bad' }, { s: 'ok' }],
    draw(v) {
      const k = v.s === 'ok' ? 1 : -1, y0 = 98, f = s => k * v.P * 4 / 3 * (3 * s * s - s ** 3) / 2 * 3, e = v.P * 4, c = k > 0 ? C.tau : C.sig;
      let g = wall(50, 40, 156) + line(50, y0, 350, y0, C.soft, 1.2, '5 4') + (k > 0 ? beam(f, 50, 320, y0, 14) : beam(s => e * (3 * s * s - s ** 3) / 2, 50, 320, y0, 14) + curve(p => y0 + f((p - 50) / 270), 50, 320, C.sig, 4, '8 5'));
      g += arrow(320, y0 + e - 50, 320, y0 + e - 9, C.ink, 3) + say(330, y0 + e - 30, 'P', C.ink, 'start');
      if (v.P) g += say(352, y0 + f(1) + 6, k > 0 ? '✓' : '✗', c, 'middle', 24);
      return g + (k < 0 && v.P > 3 ? say(190, 184, t('dashed: what the wrong sign says', 'punctat: ce spune semnul greșit'), C.sig, 'middle', 13) : '');
    },
    out: v => !v.P ? t('no force: nothing moves', 'fără forță: nimic nu se mișcă') : `w = <b>${nf((v.s === 'ok' ? 4 : -4) * v.P / 3, 1)} mm</b> · ${v.s === 'ok' ? t('down, like the force ✓', 'în jos, ca forța ✓') : t('up, against the force: wrong', 'în sus, invers față de forță: greșit')}`,
  };
});
VIZ.add((V, { C, r, t, nf, sub, mix, line, path, poly, rect, circle, dot, arrow, arc, say, wall, floor, pin, roller, dim, beam, udl, curve, diagram, turn, range, pick }) => {
  const pts = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = mix(a, b, i / n); return [x, f(x)]; });
  // distributed load on a beam at height y: f(s) > 0 pushes down (drawn above), f(s) < 0 pushes up (drawn below)
  const load = (f, x0, x1, y, k, n = 12) => { const p = Array.from({ length: 61 }, (_, i) => [mix(x0, x1, i / 60), y - k * f(i / 60)]); return poly([[x0, y], ...p, [x1, y]], C.ink, 'none', 0, '', .1) + path(p, C.ink, 1.5) + Array.from({ length: n + 1 }, (_, i) => { const s = i / n, x = mix(x0, x1, s), h = k * f(s); return Math.abs(h) < 5 ? '' : arrow(x, y - h, x, y - Math.sign(h) * 2, C.ink, 1.4); }).join(''); };
  const bar = (x0, x1, y) => line(x0, y, x1, y, C.edge, 5);
  const real = () => t('real beam', 'grinda reală'), conj = () => t('conjugate beam', 'grinda conjugată'), tag = (y, s) => say(12, y, s, C.soft, 'start', 13);
  const tri = s => 1 - Math.abs(2 * s - 1), mid = s => s <= .5 ? 3 * s - 4 * s ** 3 : 3 * (1 - s) - 4 * (1 - s) ** 3; // P at midspan
  const cant = s => (3 * s * s - s ** 3) / 2;
  V['21.1'] = { // l = 4 m: q = 2 kN/m gives T = 4 − 2x, M = x(4 − x); M/EI = 0.002 gives φ = 0.004 − 0.002x, w = x(4 − x) mm
    h: 236, c: [pick('n', ['Names', 'Nume'], [['f', 'Forces', 'Forțe'], ['s', 'Shape', 'Forma']]), range('x', 'x', 0, 4, .5, 1, v => nf(v.x, 1) + ' m')],
    play: [{ n: 'f', x: 0 }, { x: 4 }, { x: 1 }, { n: 's', x: 1 }, { x: 4 }, { x: 1 }],
    draw(v) {
      const x0 = 80, L = 260, X = x0 + v.x * L / 4, f = v.n === 'f';
      let g = f ? udl(x0, x0 + L, 34, 24) + bar(x0, x0 + L, 37) + pin(x0, 40) + roller(x0 + L, 40) : curve(p => 30 + 14 * 4 * ((p - x0) / L) * (1 - (p - x0) / L), x0, x0 + L, C.edge, 5) + pin(x0, 33) + roller(x0 + L, 33) + arc(x0, 30, 22, 250, 110, C.sig, 2.6, 1) + arc(x0 + L, 30, 22, -70, 70, C.sig, 2.6, 1);
      const row = (y, name, c) => line(x0, y, x0 + L, y, C.ink, 1.3) + say(14, y + 5, name, c, 'start', 15);
      g += rect(x0, 82, L, 20, C.ink, 'none', 0, '', .08) + line(x0, 82, x0 + L, 82, C.ink, 2.2) + row(102, f ? 'q' : 'M / EI', C.ink);
      g += poly([[x0, 143], [x0, 123], [x0 + L, 163], [x0 + L, 143]], C.tau, 'none', 0, '', .12) + line(x0, 123, x0 + L, 163, C.tau, 2.6) + row(143, f ? 'T' : 'φ', C.tau);
      const Y = p => 180 + 9 * ((p - x0) / L * 4) * (4 - (p - x0) / L * 4);
      g += poly([[x0, 180], ...pts(Y, x0, x0 + L), [x0 + L, 180]], C.sig, 'none', 0, '', .12) + curve(Y, x0, x0 + L, C.sig, 2.6) + row(180, f ? 'M' : 'w', C.sig);
      return g + line(X, 68, X, 224, C.ink, 1.2, '4 3') + dot(X, 82, 4, C.ink) + dot(X, 143 - 5 * (4 - 2 * v.x), 4, C.tau) + dot(X, Y(X), 4, C.sig) + say(X, 233, 'x', C.ink, 'middle', 13);
    },
    out: v => { const T = 4 - 2 * v.x, M = v.x * (4 - v.x); return v.n === 'f' ? `q = 2 kN/m · T = <b>${nf(T)} kN</b> · M = <b>${nf(M, M % 1 ? 2 : 0)} kN·m</b>` : `M/EI = 0${t('.', ',')}002 1/m · φ = <b>${nf(T / 1000, 3)}</b> · w = <b>${nf(M, M % 1 ? 2 : 0)} mm</b>`; },
  };
  V['21.2'] = { // l = 4 m, P = 24 kN, EI = 4000: M_f = 24x − 2x³, T_f = 24 − 6x² (left half)
    h: 218, c: [range('x', 'x', 0, 4, .2, 1, v => nf(v.x, 1) + ' m')], play: [{ x: 0 }, { x: 2 }, { x: 4 }, { x: 1 }],
    res(x) { const u = Math.min(x, 4 - x); return { M: 24 * u - 2 * u ** 3, T: (x > 2 ? -1 : 1) * (24 - 6 * u * u) }; },
    draw(v) {
      const x0 = 60, L = 260, X = x0 + v.x * L / 4, f = s => 30 * mid(s), y = 40 + f(v.x / 4), k = 30 * 4 * (v.x <= 2 ? 3 - 12 * (v.x / 4) ** 2 : -(3 - 12 * (1 - v.x / 4) ** 2)) / 4 / L, n = Math.hypot(1, k);
      let g = tag(14, real()) + line(x0, 40, x0 + L, 40, C.soft, 1.2, '5 4') + pin(x0, 43) + roller(x0 + L, 43) + curve(p => 40 + f((p - x0) / L), x0, x0 + L, C.edge, 5) + arrow(190, 30, 190, 66, C.ink, 3) + say(199, 30, 'P', C.ink, 'start');
      g += line(X, 40, X, y, C.mov, 3) + line(X - 32 / n, y - 32 * k / n, X + 32 / n, y + 32 * k / n, C.mov, 2) + dot(X, y, 5, C.mov);
      g += tag(116, conj()) + load(tri, x0, x0 + L, 178, 48) + bar(x0, x0 + L, 180) + pin(x0, 183) + roller(x0 + L, 183) + say(234, 128, 'M / EI', C.ink, 'start', 14);
      return g + line(X, y + 6, X, 204, C.sig, 1.4, '4 3') + dot(X, 180, 5, C.sig);
    },
    out(v) { const { M, T } = this.res(v.x); return `M<sub>f</sub> / EI = <b>${nf(M / 4, 1)} mm</b> = w · T<sub>f</sub> / EI = <b>${nf(T / 4000, 4)}</b> = φ`; },
  };
  V['21.3'] = { // right end of the beam; left side real, right side conjugate
    h: 176, c: [pick('s', ['Real end', 'Capătul real'], [['fix', 'no w, no φ', 'fără w, fără φ'], ['sup', 'only φ', 'doar φ'], ['free', 'w and φ', 'w și φ']]), range('a', ['Load', 'Sarcina'], 0, 100, 5, 70, v => nf(v.a) + ' %')],
    play: [{ s: 'fix', a: 0 }, { a: 100 }, { s: 'sup', a: 0 }, { a: 100 }, { s: 'free', a: 0 }, { a: 100 }],
    draw(v) {
      const k = v.a / 100, y = 76;
      let g = line(190, 8, 190, 170, C.line, 1.5) + say(92, 18, real(), C.soft, 'middle', 13) + say(286, 18, conj(), C.soft, 'middle', 13) + line(24, y, 166, y, C.soft, 1.2, '5 4');
      if (v.s === 'fix') g += beam(s => 28 * k * (1 - s) ** 2, 26, 150, y, 14) + wall(150, y - 28, y + 40, 1);
      else if (v.s === 'sup') g += beam(s => 30 * k * (1 - s * s), 26, 150, y, 14) + roller(150, y + 7);
      else g += wall(26, y - 28, y + 28) + beam(s => 34 * k * cant(s), 26, 150, y, 14) + arrow(160, y, 160, y + 34 * k, C.mov, 3) + say(169, y + 17 * k + 4, 'w', C.mov, 'start');
      if (v.s !== 'fix' && k > .2) { const a = v.s === 'sup' ? Math.atan(-60 * k / 124) : Math.atan(1.5 * 34 * k / 124), X = 150, Y = y + (v.s === 'free' ? 34 * k : 0); g += line(X - 34 * Math.cos(a), Y - 34 * Math.sin(a), X + 24 * Math.cos(a), Y + 24 * Math.sin(a), C.mov, 2) + say(X - 30, Y + (v.s === 'sup' ? -14 : 30), 'φ', C.mov); }
      g += bar(216, 326, y);
      if (v.s === 'sup') { g += roller(326, y + 3); if (k > .05) g += arrow(326, y + 26 + 34 * k, 326, y + 22, C.tau, 3.4) + say(335, y + 46, 'T_f', C.tau, 'start'); }
      if (v.s === 'free') { g += wall(326, y - 28, y + 28, 1); if (k > .05) g += arc(326, y, 20 + 18 * k, -65, 65, C.sig, 3.4, 1) + say(358, y - 28, 'M_f', C.sig) + arrow(314, y + 3, 314, y + 6 + 40 * k, C.tau, 3.4) + say(304, y + 40, 'T_f', C.tau, 'end'); }
      return g + say(92, 160, v.s === 'fix' ? t('fixed end', 'încastrare') : v.s === 'sup' ? t('end support', 'reazem de capăt') : t('free end', 'capăt liber'), C.ink) + say(286, 160, v.s === 'fix' ? t('free end', 'capăt liber') : v.s === 'sup' ? t('end support', 'reazem de capăt') : t('fixed end', 'încastrare'), C.ink);
    },
    out: v => v.s === 'fix' ? 'w = 0, φ = 0 → M<sub>f</sub> = 0, T<sub>f</sub> = 0' : v.s === 'sup' ? 'w = 0, φ ≠ 0 → M<sub>f</sub> = 0, T<sub>f</sub> ≠ 0' : 'w ≠ 0, φ ≠ 0 → M<sub>f</sub> ≠ 0, T<sub>f</sub> ≠ 0',
  };
  // cantilever: l = 2 m, EI = 2000, force at the free end; on the conjugate beam M is negative, so the load pushes up
  const conjCant = (y, k) => load(s => -(1 - s), 60, 300, y, k) + bar(60, 300, y) + wall(300, y - 26, y + 26, 1);
  V['21.4'] = {
    h: 208, c: [range('x', 'x', 0, 2, .1, 1.2, v => nf(v.x, 1) + ' m')], play: [{ x: 2 }, { x: 0 }],
    draw(v) {
      const X = 60 + v.x * 120;
      let g = tag(14, real()) + wall(60, 24, 80) + line(60, 46, 300, 46, C.soft, 1.2, '5 4') + curve(p => 46 + 34 * cant((p - 60) / 240), 60, 300, C.edge, 5) + arrow(300, 36, 300, 74, C.ink, 3) + say(309, 50, 'P', C.ink, 'start');
      g += tag(120, conj()) + conjCant(140, 40) + say(80, 196, 'M / EI', C.ink, 'start', 14) + line(X, 46, X, 140, C.sig, 1.4, '4 3') + dot(X, 46 + 34 * cant(v.x / 2), 5, C.mov) + dot(X, 140, 5, C.sig);
      return v.x < .05 ? g + circle(60, 46, 15, 'none', C.tau, 3) + circle(60, 140, 15, 'none', C.tau, 3) : g;
    },
    out: v => { const w = v.x * v.x * (6 - v.x), p = 6 * (2 * v.x - v.x * v.x / 2) / 1000; return `w = M<sub>f</sub>/EI = <b>${nf(w, 1)} mm</b> · φ = T<sub>f</sub>/EI = <b>${nf(p, 4)}</b>${v.x < .05 ? ' · ' + t('free end', 'capăt liber') : ''}`; },
  };
  V['21.5'] = {
    h: 218, c: [range('P', 'P', 0, 12, 1, 9, v => nf(v.P) + ' kN')], play: [{ P: 0 }, { P: 12 }, { P: 9 }],
    draw(v) {
      const k = v.P / 12, y = 46, f = s => 40 * k * cant(s), e = y + 40 * k;
      let g = tag(14, real()) + wall(60, 24, 80) + line(60, y, 340, y, C.soft, 1.2, '5 4') + curve(p => y + f((p - 60) / 240), 60, 300, C.edge, 5) + arrow(300, e - 32, 300, e - 4, C.ink, 3) + say(291, e - 20, 'P', C.ink, 'end');
      if (v.P) g += arrow(320, y, 320, e, C.mov, 3) + say(329, y + 20 * k + 5, 'w', C.mov, 'start') + line(300, e, 300 + 44, e + 44 * .25 * k, C.mov, 2) + say(352, e + 11 * k + 12, 'φ', C.mov);
      g += tag(122, conj()) + conjCant(154, 32 * k);
      if (v.P) g += arc(300, 154, 24 + 14 * k, -62, 62, C.sig, 3.5, 1) + say(354, 130, 'M_f', C.sig) + arrow(288, 157, 288, 162 + 42 * k, C.tau, 3.5) + say(278, 208, 'T_f', C.tau, 'end');
      return g;
    },
    out: v => `M<sub>f</sub> = ${nf(v.P * 8 / 3, 1)} → w = <b>${nf(v.P * 4 / 3, 1)} mm</b> · T<sub>f</sub> = ${nf(2 * v.P)} → φ = <b>${nf(v.P / 1000, 3)}</b>`,
  };
  V['21.6'] = { // l = 4 m, P at the middle, EI = 4000: V_f = P, φ_A = P/4000
    h: 212, c: [range('P', 'P', 0, 24, 2, 18, v => nf(v.P) + ' kN')], play: [{ P: 0 }, { P: 24 }, { P: 18 }],
    draw(v) {
      const x0 = 70, L = 250, y = 44, k = v.P / 24, a = Math.atan(3 * 34 * k / L);
      let g = tag(14, real()) + line(x0, y, x0 + L, y, C.soft, 1.2, '5 4') + pin(x0, y + 3) + roller(x0 + L, y + 3) + curve(p => y + 34 * k * mid((p - x0) / L), x0, x0 + L, C.edge, 5) + arrow(195, y - 24 + 34 * k, 195, y - 3 + 34 * k, C.ink, 3) + say(204, y - 10 + 34 * k, 'P', C.ink, 'start');
      if (v.P) g += line(x0, y, x0 + 62, y, C.soft, 1.2) + line(x0, y, x0 + 62 * Math.cos(a), y + 62 * Math.sin(a), C.mov, 2.4) + arc(x0, y, 48, 0, -a * 180 / Math.PI, C.mov, 2.5) + say(x0 - 16, y + 5, 'φ', C.mov, 'end', 17);
      g += tag(106, conj()) + load(tri, x0, x0 + L, 150, 38 * k) + bar(x0, x0 + L, 152) + pin(x0, 154) + roller(x0 + L, 154);
      if (v.P) g += arrow(x0, 172 + 36 * k, x0, 170, C.tau, 3.5) + arrow(x0 + L, 172 + 36 * k, x0 + L, 170, C.tau, 3.5) + say(x0 + 12, 198, 'V_f', C.tau, 'start');
      return g;
    },
    out: v => `T<sub>f</sub> = V<sub>f</sub> = ${nf(v.P)} kN·m² → φ<sub>A</sub> = ${nf(v.P)} / 4000 = <b>${nf(v.P / 4000, 4)}</b> · M<sub>f</sub> = 0`,
  };
  V['21.7'] = { // two spans of 3 m, P = 20 kN in the left one, EI = 2000: M_B = −P a (9 − a²)/36
    h: 236, c: [range('a', ['Force at', 'Forța la'], .2, 2.8, .2, 1.4, v => nf(v.a, 1) + ' m')], play: [{ a: .4 }, { a: 2.6 }, { a: 1.4 }],
    res(a) { const MB = -20 * a * (9 - a * a) / 36, RA = 20 * (3 - a) / 3 + MB / 3, M = x => x <= 3 ? RA * x - 20 * Math.max(0, x - a) : MB * (6 - x) / 3; const dx = .01, W = [0]; let p = 0, w = 0; for (let i = 1; i <= 600; i++) { const q = p - M((i - .5) * dx) / 2000 * dx; w += (p + q) / 2 * dx; p = q; W.push(w); } const A = -W[300] / 3; return { MB, M, w: x => W[Math.round(x * 100)] + A * x }; },
    draw(v) {
      const R = this.res(v.a), x0 = 40, X = x => x0 + x * 50, y = 48, Y = p => y + R.w((p - x0) / 50) * 6500, P = X(v.a);
      let g = tag(14, real()) + line(x0, y, X(6), y, C.soft, 1.2, '5 4') + pin(X(0), y + 3) + pin(X(3), y + 3) + roller(X(6), y + 3) + curve(Y, x0, X(6), C.edge, 5) + arrow(P, Y(P) - 30, P, Y(P) - 4, C.ink, 3) + say(P + 9, Y(P) - 16, 'P', C.ink, 'start') + say(X(3), 88, 'B', C.ink);
      g += tag(116, conj()) + load(s => R.M(s * 6), x0, X(6), 168, 2.8, 24) + bar(x0, X(6), 168) + pin(X(0), 171) + roller(X(6), 171) + circle(X(3), 168, 7, '#fff', C.ink, 2.6) + say(X(3), 222, t('hinge at B', 'articulație în B'), C.tau);
      return g + line(X(3), 92, X(3), 158, C.tau, 1.4, '4 3') + dot(X(3), y, 4.5, C.tau);
    },
    out(v) { const M = this.res(v.a).MB; return `${t('at B', 'în B')}: w = 0 → M<sub>f</sub> = 0 · φ = <b>${nf(M / 2000, 4)}</b> → T<sub>f</sub> = ${nf(M, 1)} kN·m²`; },
  };
  V['21.8'] = { // fixed A, hinge C at 2 m, support B at 4 m, P in the middle of CB, EI = 2000
    h: 236, c: [range('P', 'P', 0, 20, 2, 16, v => nf(v.P) + ' kN')], play: [{ P: 0 }, { P: 20 }, { P: 16 }],
    draw(v) {
      const x0 = 40, X = x => x0 + x * 75, y = 46, wc = v.P / 1.5, left = x => v.P / 2 * x * x * (6 - x) / 12, right = x => { const u = x - 2, m = Math.min(u, 2 - u); return wc * (1 - u / 2) + v.P * m * (12 - 4 * m * m) / 96; }, Y = p => y + 2.6 * ((p - x0) / 75 <= 2 ? left((p - x0) / 75) : right((p - x0) / 75));
      let g = tag(14, real()) + line(x0, y, X(4), y, C.soft, 1.2, '5 4') + wall(x0, y - 20, y + 30) + roller(X(4), y + 3) + curve(Y, x0, X(2), C.edge, 5) + curve(Y, X(2), X(4), C.edge, 5) + circle(X(2), Y(X(2)), 6, '#fff', C.ink, 2.4) + say(X(2), y - 9, 'C', C.ink);
      g += arrow(X(3), Y(X(3)) - 30, X(3), Y(X(3)) - 4, C.ink, 3) + say(X(3) + 9, Y(X(3)) - 22, 'P', C.ink, 'start');
      const M = s => { const x = s * 4; return x <= 2 ? -v.P / 2 * (2 - x) : v.P / 2 * (1 - Math.abs(x - 3)); };
      g += tag(116, conj()) + load(M, x0, X(4), 170, 2.3, 16) + bar(x0, X(4), 170) + pin(X(2), 173) + roller(X(4), 173) + say(X(2), 222, t('support at C', 'reazem în C'), C.tau);
      if (v.P) g += arrow(X(2), 164 - v.P * 2.4, X(2), 165, C.tau, 4);
      return g;
    },
    out: v => `${t('at C', 'în C')}: w = ${nf(v.P / 1.5, 1)} mm · ${t('φ jumps', 'salt φ')} <b>${nf(v.P * 17 / 24000, 4)}</b> → R = ${nf(v.P * 17 / 12, 1)} kN·m²`,
  };
  V['21.9'] = { // cantilever, l = 2 m, P = 12 kN, EI = 2000
    h: 232, c: [range('s', ['Step', 'Pasul'], 1, 5, 1, 1, v => nf(v.s))], play: [{ s: 1 }, { s: 2 }, { s: 3 }, { s: 4 }, { s: 5 }],
    fix(v) { v.s = Math.round(v.s); },
    draw(v) {
      const s = Math.round(v.s), y = 42, bent = s === 5;
      let g = tag(14, real()) + wall(60, 22, 68) + (bent ? line(60, y, 340, y, C.soft, 1.2, '5 4') + curve(p => y + 30 * cant((p - 60) / 240), 60, 300, C.edge, 5) : bar(60, 300, y)) + arrow(300, bent ? y - 2 : y - 34, 300, bent ? y + 26 : y - 5, C.ink, 3) + say(291, bent ? y + 4 : y - 20, 'P', C.ink, 'end');
      if (bent) g += arrow(320, y, 320, y + 30, C.mov, 3) + say(329, y + 20, 'w', C.mov, 'start');
      else g += diagram(q => -24 * (1 - q), 60, 300, 110, 1.25, { down: true }) + say(36, 100, 'M', C.sig);
      if (s > 1) g += tag(134, conj()) + bar(60, 300, 172) + wall(300, 148, 196, 1);
      if (s === 2) g += circle(60, 172, 14, 'none', C.tau, 3) + circle(300, 172, 14, 'none', C.tau, 3) + say(62, 214, t('free', 'liber'), C.tau) + say(286, 214, t('fixed', 'încastrat'), C.tau);
      if (s > 2) g += load(q => -(1 - q), 60, 300, 172, 40);
      if (s > 3) g += arc(300, 172, 36, -62, 62, C.sig, 3.5, 1) + say(354, 148, 'M_f', C.sig) + arrow(288, 175, 288, 214, C.tau, 3.5) + say(278, 220, 'T_f', C.tau, 'end');
      return g;
    },
    out: v => [t('1. M on the real beam: a triangle, 24 kN·m at the wall', '1. M pe grinda reală: triunghi, 24 kN·m în zid'), t('2. Left end becomes free, right end becomes fixed', '2. Stânga devine liber, dreapta devine încastrare'), t('3. Load = M. M is negative, so it pushes up', '3. Sarcina = M. M e negativ, deci împinge în sus'), t('4. At the right: M<sub>f</sub> = 32 kN·m³, T<sub>f</sub> = 24 kN·m²', '4. În dreapta: M<sub>f</sub> = 32 kN·m³, T<sub>f</sub> = 24 kN·m²'), t('5. EI = 2000: w = <b>16 mm</b>, φ = <b>0.012</b>', '5. EI = 2000: w = <b>16 mm</b>, φ = <b>0,012</b>')][Math.round(v.s) - 1],
  };
  V['21.10'] = { // l = 4 m, EI = 4000, end moments: w in mm = 2/3 · s(1 − s) · [M1(2 − s) + M2(1 + s)]
    h: 232, c: [range('a', ['M left', 'M stânga'], -10, 10, 1, 10, v => nf(v.a, 0, 1)), range('b', ['M right', 'M dreapta'], -10, 10, 1, -6, v => nf(v.b, 0, 1))],
    play: [{ a: 10, b: 10 }, { a: -10, b: -10 }, { a: 10, b: -10 }, { a: 10, b: -6 }],
    draw(v) {
      const x0 = 70, x1 = 330, M = s => mix(v.a, v.b, s), W = s => 2 / 3 * s * (1 - s) * (v.a * (2 - s) + v.b * (1 + s));
      let g = tag(15, real()) + line(x0, 34, x1, 34, C.soft, 1.2, '5 4') + pin(x0, 37) + roller(x1, 37) + curve(p => 34 + 3.6 * W((p - x0) / (x1 - x0)), x0, x1, C.edge, 5);
      g += diagram(M, x0, x1, 102, 2.4, { down: true }) + say(34, 107, 'M', C.sig);
      return g + tag(146, t('its load', 'sarcina ei')) + load(M, x0, x1, 188, 2.6) + bar(x0, x1, 188) + pin(x0, 191) + roller(x1, 191);
    },
    out: v => v.a > 0 && v.b > 0 || (v.a >= 0 && v.b >= 0 && v.a + v.b) ? t('M is + everywhere → the whole load pushes down', 'M e + peste tot → toată sarcina apasă în jos') : v.a <= 0 && v.b <= 0 && v.a + v.b ? t('M is − everywhere → the whole load pushes up', 'M e − peste tot → toată sarcina împinge în sus') : !v.a && !v.b ? t('M = 0 → no load', 'M = 0 → fără sarcină') : t('M changes sign: + part pushes down, − part pushes up', 'M schimbă semnul: partea + apasă, partea − împinge în sus'),
  };
  V['21.11'] = {
    h: 222, c: [range('P', 'P', 8, 32, 4, 24, v => nf(v.P) + ' kN'), range('l', 'l', 2, 6, 1, 4, v => nf(v.l) + ' m')], play: [{ P: 8, l: 4 }, { P: 32 }, { P: 24, l: 2 }, { l: 6 }, { l: 4 }],
    draw(v) {
      const L = v.l * 44, a = 190 - L / 2, b = 190 + L / 2, y = 108, H = v.P * v.l / 4 * 1.6, V = v.P * v.l ** 2 / 16, h = 10 + V * .85;
      return poly([[a, y], [190, y - H], [190, y]], C.tau, C.tau, 1.6, '', .3) + poly([[190, y], [190, y - H], [b, y]], C.mov, C.mov, 1.6, '', .3) + bar(a, b, y) + pin(a, y + 3) + roller(b, y + 3)
        + arrow(a, y + 24 + h, a, y + 22, C.tau, 4) + arrow(b, y + 24 + h, b, y + 22, C.mov, 4) + say(a + 10, y + 24 + h / 2 + 5, 'V_f', C.tau, 'start') + say(b - 10, y + 24 + h / 2 + 5, 'V_f', C.mov, 'end') + say(190, y - H - 8, 'Pl/4', C.ink);
    },
    out: v => `V<sub>f</sub> = ½ · ${nf(v.P * v.l / 4)} · ${nf(v.l / 2, v.l % 2 ? 1 : 0)} = <b>${nf(v.P * v.l ** 2 / 16, v.P * v.l ** 2 % 16 ? 1 : 0)} kN·m²</b> = Pl² / 16`,
  };
  V['21.12'] = { // l = 4 m, P = 24 kN, EI = 4000; left part of length x: V_f = 24 up, R = 6x² down at x/3 from the cut
    h: 232, c: [range('x', ['Cut at', 'Tăiat la'], 0, 2, .1, 2, v => nf(v.x, 1) + ' m')], play: [{ x: 0 }, { x: 2 }],
    draw(v) {
      const x0 = 60, X = x => x0 + x * 120, c = X(v.x), y = 122, R = 6 * v.x * v.x, a = X(v.x * 2 / 3);
      let g = line(x0, y, X(2.2), y, C.soft, 1.2, '5 4') + path([[x0, y], [X(2), y - 48], [X(2.2), y - 43]], C.soft, 1.2, '5 4');
      if (v.x > .05) g += poly([[x0, y], [c, y - 24 * v.x], [c, y]], C.ink, C.ink, 1.4, '', .1) + bar(x0, c, y);
      g += arrow(x0, y + 62, x0, y + 5, C.tau, 4) + say(x0 - 8, y + 48, 'V_f', C.tau, 'end') + line(c, y - 56, c, y + 24, C.ink, 2);
      if (R > 1) g += arrow(a, y - 30 - R * 1.6, a, y - 3, C.mov, 4) + say(a - 9, y - 16 - R * 1.6, 'R_f', C.mov, 'end');
      if (v.x > .7) g += dim(x0, c, y + 76, 'x') + dim(a, c, y + 38, 'x/3');
      if (v.x > .1) g += arc(c, y, 30, -65, 65, C.sig, 3.5, 1) + say(c + 40, y + 5, 'M_f', C.sig, 'start');
      return g;
    },
    out: v => { const x = v.x; return `M<sub>f</sub> = 24 · ${nf(x, 1)} − ${nf(6 * x * x, 1)} · ${nf(x / 3, 2)} = <b>${nf(24 * x - 2 * x ** 3, 1)}</b> → w = <b>${nf((24 * x - 2 * x ** 3) / 4, 1)} mm</b>`; },
  };
  V['21.13'] = {
    h: 236, c: [range('x', 'x', 0, 4, .2, 0, v => nf(v.x, 1) + ' m')], play: [{ x: 0 }, { x: 2 }, { x: 4 }, { x: 0 }],
    T: x => { const u = Math.min(x, 4 - x); return (x > 2 ? -1 : 1) * (24 - 6 * u * u); },
    draw(v) {
      const x0 = 60, L = 260, X = x0 + v.x * L / 4, T = this.T(v.x), f = s => 26 * mid(s), y = 24 + f(v.x / 4), k = 26 * T / 24 * 3 / L, n = Math.hypot(1, k);
      let g = line(x0, 24, x0 + L, 24, C.soft, 1.2, '5 4') + pin(x0, 27) + roller(x0 + L, 27) + curve(p => 24 + f((p - x0) / L), x0, x0 + L, C.edge, 5) + line(X - 40 / n, y - 40 * k / n, X + 40 / n, y + 40 * k / n, C.mov, 3) + dot(X, y, 5, C.mov);
      const P = Array.from({ length: 41 }, (_, i) => { const s = i / 40 * v.x / 4; return [x0 + s * L, 126 - 40 * tri(s)]; });
      g += load(tri, x0, x0 + L, 126, 40) + (v.x > .1 ? poly([[x0, 126], ...P, [X, 126]], C.mov, C.mov, 1.4, '', .45) : '') + bar(x0, x0 + L, 128) + pin(x0, 131) + roller(x0 + L, 131);
      const Y = p => 196 - this.T((p - x0) / L * 4) * 1.3;
      g += line(x0, 196, x0 + L, 196, C.ink, 1.3) + poly([[x0, 196], ...pts(Y, x0, X), [X, 196]], C.tau, 'none', 0, '', .2) + curve(Y, x0, x0 + L, C.tau) + say(20, 201, 'T_f', C.tau, 'start');
      return g + line(X, y + 5, X, Y(X), C.soft, 1.2, '4 3') + dot(X, Y(X), 5, C.tau);
    },
    out(v) { const T = this.T(v.x); return `T<sub>f</sub> = <b>${nf(T, 1)}</b> → φ = ${nf(T, 1)} / 4000 = <b>${nf(T / 4000, 4)}</b>${Math.abs(v.x - 2) < .05 ? ' · ' + t('middle', 'mijloc') : ''}`; },
  };
  V['21.14'] = { // height M at the left end, length a; finger at d/24 of a from that end
    h: 198, c: [pick('s', '', [['tri', 'Triangle', 'Triunghi'], ['full', 'Full parabola', 'Parabolă plină'], ['thin', 'Thin parabola', 'Parabolă subțiată']]), range('d', ['Finger', 'Degetul'], 2, 14, 1, 12, v => nf(v.d / 24, 2) + ' a')],
    play: [{ s: 'tri', d: 12 }, { d: 8 }, { s: 'full', d: 8 }, { d: 9 }, { s: 'thin', d: 9 }, { d: 6 }],
    S: { tri: { f: s => 1 - s, c: 8, A: '½', at: 'a/3' }, full: { f: s => 1 - s * s, c: 9, A: '⅔', at: '3a/8' }, thin: { f: s => (1 - s) ** 2, c: 6, A: '⅓', at: 'a/4' } },
    draw(v) {
      const S = this.S[v.s], x0 = 70, a = 240, y = 112, F = x0 + v.d / 24 * a, d = v.d - S.c, ang = Math.abs(d) < .3 ? 0 : Math.max(-14, Math.min(14, d * 2.4)), top = pts(p => y - 80 * S.f((p - x0) / a), x0, x0 + a);
      const G = x0 + S.c / 24 * a;
      const shape = poly([[x0, y], ...top, [x0 + a, y]], !ang ? '#d5e8c4' : C.body, !ang ? C.tau : C.edge, 2) + say(x0 - 10, y - 34, 'M', C.ink, 'end') + say(x0 + a - 8, y + 17, 'a', C.soft) + dot(G, y - 22, 4.5, C.ink);
      return turn(ang, F, y, shape) + rect(F - 9, y + 2, 18, 62, '#f0c9a8', '#a8724a') + circle(F, y + 9, 9, '#f0c9a8', '#a8724a') + rect(F - 8, y + 10, 16, 12, '#f0c9a8', 'none', 0) + floor(F - 24, F + 24, y + 66);
    },
    out(v) { const S = this.S[v.s], d = v.d - S.c; return d ? t(`It tips to the ${d < 0 ? 'right' : 'left'}: the centre is more to the ${d < 0 ? 'right' : 'left'}.`, `Se înclină spre ${d < 0 ? 'dreapta' : 'stânga'}: centrul e mai spre ${d < 0 ? 'dreapta' : 'stânga'}.`) : `${t('Balanced', 'În echilibru')}: <b>${S.at}</b> ${t('from the end with M', 'de capătul cu M')} · ${t('area', 'aria')} <b>${S.A} M·a</b>`; },
  };
  V['21.15'] = { // P = 24 kN, l = 4 m, EI = 4000: M_f = 32 kN·m³ when the load is M
    h: 212, c: [pick('s', ['Divide', 'Împarți'], [['load', 'in the load', 'în sarcină'], ['end', 'at the end', 'la final'], ['two', 'twice', 'de două ori'], ['no', 'never', 'deloc']])],
    play: [{ s: 'load' }, { s: 'end' }, { s: 'two' }, { s: 'no' }, { s: 'end' }],
    draw(v) {
      const inL = v.s === 'load' || v.s === 'two', inE = v.s === 'end' || v.s === 'two', ok = v.s === 'load' || v.s === 'end';
      const box = (x, w, s, on) => rect(x, 18, w, 40, on ? '#f6dcc0' : '#fff', on ? C.mov : C.line, on ? 2.4 : 1.6) + say(x + w / 2, 43, s);
      let g = box(20, 98, inL ? t('load M/EI', 'sarcină M/EI') : t('load M', 'sarcină M'), inL) + arrow(122, 38, 146, 38, C.soft, 2) + box(150, 56, 'M_f', false) + arrow(210, 38, 234, 38, C.soft, 2) + box(238, 122, inE ? 'w = M_f / EI' : 'w = M_f', inE);
      g += line(50, 96, 330, 96, C.soft, 1.2, '5 4') + pin(50, 99) + roller(330, 99);
      const amp = ok ? 36 : v.s === 'two' ? 0 : 100;
      g += curve(p => 96 + amp * mid((p - 50) / 280), 50, 330, ok ? C.tau : C.sig, 5);
      return g + say(352, 160, ok ? '✓' : '✗', ok ? C.tau : C.sig, 'middle', 28) + say(190, ok ? 170 : v.s === 'two' ? 150 : 90, ok ? 'w = 8 mm' : v.s === 'two' ? 'w = 0.000002 m'.replace('.', t('.', ',')) : 'w = 32 m', ok ? C.tau : C.sig);
    },
    out: v => v.s === 'load' || v.s === 'end' ? t('32 / 4000 = 0.008 m = <b>8 mm</b>: the same both ways', '32 / 4000 = 0,008 m = <b>8 mm</b>: la fel în ambele variante') : v.s === 'two' ? t('32 / 4000 / 4000: the beam would not move at all', '32 / 4000 / 4000: grinda nu s-ar mișca deloc') : t('32 m of deflection on a 4 m beam: impossible', '32 m săgeată la o grindă de 4 m: imposibil'),
  };
});
VIZ.add((V, { C, r, t, nf, sub, rad, mix, line, path, poly, rect, circle, dot, head, arrow, arc, couple, say, wall, dim, stress, sec, axes, range, pick }) => {
  // Round bar along x, fixed or held on the left; we look from the front, the right end face is slightly visible (its left half is the front).
  // Angle q around the axis: 0 = front, 90° = bottom. Positive twist (M_t > 0) moves front points down.
  const P = (x, cy, R, q) => [x - .3 * R * Math.cos(rad(q)), cy + R * Math.sin(rad(q))];
  const gen = (x0, x1, cy, R, q0, phi, c, w) => { let g = '', part = []; for (let i = 0; i <= 60; i++) { const s = i / 60, q = q0 + phi(s); if (Math.cos(rad(q)) >= 0) part.push(P(mix(x0, x1, s), cy, R, q)); else { if (part.length > 1) g += path(part, c, w); part = []; } } return g + (part.length > 1 ? path(part, c, w) : ''); };
  const ringAt = (x, cy, R, c, w, dash) => path(Array.from({ length: 19 }, (_, i) => P(x, cy, R, -90 + i * 10)), c, w, dash);
  const face = (x, cy, R, q, n, c = C.edge) => { let g = `<ellipse cx="${r(x)}" cy="${r(cy)}" rx="${r(.3 * R)}" ry="${r(R)}" fill="#fbf2de" stroke="${C.edge}" stroke-width="1.6"/>`; for (let i = 0; i < n; i++) g += line(x, cy, ...P(x, cy, R, q + i * 360 / n), c, 1.3); return g; };
  const cyl = (x0, x1, cy, R, phi, n = 8, rings = 0) => { let g = rect(x0, cy - R, x1 - x0, 2 * R); for (let i = 1; i < rings; i++) g += ringAt(mix(x0, x1, i / rings), cy, R, C.edge, 1); for (let i = 0; i < n; i++) g += gen(x0, x1, cy, R, (i + .5) * 360 / n, phi, C.edge, 1.3); return g + face(x1, cy, R, .5 * 360 / n + phi(1), n); };
  const spin = (x, cy, R, k, c = C.tau) => { if (Math.abs(k) < .02) return ''; const a = 70 * Math.min(1, .35 + Math.abs(k)), s = Math.sign(k), pts = Array.from({ length: 21 }, (_, i) => { const q = rad(mix(-a, a, i / 20) * s); return [x - 13 * Math.cos(q), cy + R * Math.sin(q)]; }); return path(pts.slice(0, -1), c, 3) + head(...pts[20], Math.atan2(pts[20][1] - pts[18][1], pts[20][0] - pts[18][0]), c, 11); };
  const vec = (xa, xb, y, c) => { const s = Math.sign(xb - xa); return arrow(xa, y, xb, y, c, 3) + head(xb - 9 * s, y, s > 0 ? 0 : Math.PI, c, 11); };
  const dial = (x, y, R, deg) => circle(x, y, R, '#fbf2de') + line(x, y, x, y - R, C.soft, 1.2, '3 3') + arc(x, y, R * .6, 90, 90 + deg, C.mov, 2.4) + line(x, y, x - R * Math.sin(rad(deg)), y - R * Math.cos(rad(deg)), C.mov, 3) + dot(x, y, 2.5, C.ink);
  const G = 81000, Ip = D => Math.PI * D ** 4 / 32, Wp = D => Math.PI * D ** 3 / 16, th = (M, D) => M * 1e6 / (G * Ip(D)) * 180 / Math.PI * 1000; // °/m, M in kN·m, D in mm
  const ringArrows = (x, y, R, n, len, c = C.tau, w = 2) => Array.from({ length: n }, (_, i) => { const a = (i + .5) / n * 2 * Math.PI, X = x + R * Math.cos(a), Y = y - R * Math.sin(a); return arrow(X + len / 2 * Math.sin(a), Y + len / 2 * Math.cos(a), X - len / 2 * Math.sin(a), Y - len / 2 * Math.cos(a), c, w); }).join(''); // counterclockwise

  V['22.1'] = {
    h: 180, c: [range('M', 'M_t', -4, 4, .5, 2, v => nf(v.M, 1, 1) + ' kN·m')], play: [{ M: 0 }, { M: 4 }, { M: -4 }, { M: 2 }],
    draw(v) {
      const x0 = 112, x1 = 268, cy = 86, R = 36, k = v.M / 4, L = 24 + Math.abs(v.M) * 13;
      let g = cyl(x0, x1, cy, R, s => 90 * k * (s - .5)) + spin(x1 - 24, cy, R + 14, k) + spin(x0 + 30, cy, R + 14, -k);
      if (Math.abs(v.M) > .1) g += (v.M > 0 ? vec(x1 + 14, x1 + 14 + L, cy, C.tau) + vec(x0 - 14, x0 - 14 - L, cy, C.tau) : vec(x1 + 14 + L, x1 + 14, cy, C.tau) + vec(x0 - 14 - L, x0 - 14, cy, C.tau)) + say(x1 + 44, cy - 12, 'M_t', C.tau) + say(x0 - 44, cy - 12, 'M_t', C.tau);
      return g + say(190, 168, Math.abs(v.M) < .1 ? 'M_t = 0' : v.M > 0 ? t('M_t + : arrows point out', 'M_t + : săgeți spre exterior') : t('M_t − : arrows point in', 'M_t − : săgeți spre interior'), Math.abs(v.M) < .1 ? C.soft : C.tau, 'middle', 16);
    },
    out: v => `M_t = <b>${nf(v.M, 1, 1)} kN·m</b> · N = 0 · T = 0 · M = 0 · ${t('pure torsion', 'torsiune pură')}`.replace('M_t', sub('M', 't')),
  };
  V['22.2'] = {
    h: 165, c: [range('f', ['Turn the end', 'Rotește capătul'], -100, 100, 5, 60, v => nf(v.f, 0, 1) + '°')], play: [{ f: 0 }, { f: 100 }, { f: -100 }, { f: 75 }],
    draw(v) {
      let g = wall(34, 24, 140); const tips = [];
      for (let i = 0; i < 6; i++) { const x = 62 + i * 54, cy = 84, R = 46, q = -90 + v.f * i / 5, tip = P(x, cy, R, q); tips.push(tip);
        g += circle(0, 0, 0) + `<ellipse cx="${x - 12}" cy="${cy}" rx="${.3 * R}" ry="${R}" fill="#e3cd9c" stroke="${C.edge}" stroke-width="1.4"/>` + rect(x - 12, cy - R, 12, 2 * R, '#e3cd9c', 'none') + line(x - 12, cy - R, x, cy - R, C.edge, 1.4) + line(x - 12, cy + R, x, cy + R, C.edge, 1.4) + face(x, cy, R, 0, 0) + line(x, cy, x, cy - R, C.soft, 1.2, '3 3') + line(x, cy, ...tip, C.mov, 3) + dot(x, cy, 2, C.ink) + say(x - 4, 152, nf(v.f * i / 5) + '°', i ? C.mov : C.soft, 'middle', 14); }
      return g + path(tips, C.mov, 1.6, '5 3');
    },
    out: v => t(`6 coins: each turns <b>${nf(v.f / 5)}°</b> more than the one before. Their shape does not change.`, `6 monede: fiecare cu <b>${nf(v.f / 5)}°</b> în plus față de cea dinainte. Forma nu se schimbă.`),
  };
  V['22.3'] = {
    h: 175, c: [pick('w', '', [['t', 'Twist', 'Răsucește'], ['p', 'Pull', 'Trage']]), range('a', ['How much', 'Cât'], 0, 100, 5, 70, v => nf(v.a) + ' %')],
    play: [{ w: 't', a: 0 }, { a: 100 }, { a: 0 }, { w: 'p', a: 0 }, { a: 100 }, { w: 't', a: 0 }, { a: 70 }],
    draw(v) {
      const x0 = 46, p = v.w === 'p', x1 = 280 + (p ? v.a * .4 : 0), cy = 72, R = 40 - (p ? v.a * .07 : 0);
      let g = wall(x0, 18, 128) + cyl(x0, x1, cy, R, p ? () => 0 : s => v.a * 1.2 * s, 8, 4) + rect(x0, 32, 234, 80, 'none', C.soft, 1.4, '5 4') + line(280, 24, 280, 150, C.soft, 1.2, '4 3');
      g += p ? arrow(x1 + 13, cy, x1 + 22 + v.a * .2, cy, C.ink, 3) : spin(x1 + 36, cy, 46, v.a / 100);
      return g + dim(x0, x1, 138, p && v.a > 2 ? t('longer', 'mai lungă') : t('same length', 'aceeași lungime'), p && v.a > 2 ? C.sig : C.soft);
    },
    out: v => v.w === 't' ? `l = 200${t('.', ',')}00 mm · D = 40${t('.', ',')}00 mm → ${sub('σ', 'x')} = <b>0</b>` : `l = ${nf(200 + v.a * .002, 2)} mm · D = ${nf(40 - v.a * .00012, 3)} mm → ${sub('σ', 'x')} = <b>${nf(210000 * v.a * .002 / 200, 0, 1)} MPa</b>`,
  };
  V['22.4'] = {
    h: 178, c: [range('f', ['Twist', 'Răsucire'], -90, 90, 5, 60, v => nf(v.f, 0, 1) + '°')], play: [{ f: 0 }, { f: 90 }, { f: -90 }, { f: 60 }],
    draw(v) {
      const x0 = 34, x1 = 214, cy = 88, R = 56, phi = s => v.f * (s - .5), n = 10, cell = [P(mix(x0, x1, .4), cy, R, -18 + phi(.4)), P(mix(x0, x1, .6), cy, R, -18 + phi(.6)), P(mix(x0, x1, .6), cy, R, 18 + phi(.6)), P(mix(x0, x1, .4), cy, R, 18 + phi(.4))];
      const d = (cell[1][1] - cell[0][1]) / (cell[1][0] - cell[0][0]), S = 76, a = 270, y = 88 - S / 2, dy = d * S, k = v.f / 90, L = 40 * Math.abs(k), s = Math.sign(v.f);
      let g = cyl(x0, x1, cy, R, phi, n, 5) + gen(x0, x1, cy, R, 18, phi, C.mov, 2.6) + poly(cell, C.tau, C.tau, 2, '', .3) + line(cell[2][0] + 4, cell[2][1], a - 8, y + S / 2 + 10, C.soft, 1.2, '4 3');
      const q = [[a, y - dy / 2], [a + S, y + dy / 2], [a + S, y + S + dy / 2], [a, y + S - dy / 2]];
      g += rect(a, y, S, S, 'none', C.soft, 1.2, '4 3') + poly(q, '#dcebc8', C.tau, 2.2, '', .7);
      if (Math.abs(v.f) > 8) { const mx = a + S / 2, my = y + S / 2;
        g += arrow(a + S + 8, my - s * L / 2, a + S + 8, my + s * L / 2, C.tau, 2.6) + arrow(a - 8, my + s * L / 2, a - 8, my - s * L / 2, C.tau, 2.6) + arrow(mx + s * L / 2, y - 12, mx - s * L / 2, y - 12, C.tau, 2.6) + arrow(mx - s * L / 2, y + S + 12, mx + s * L / 2, y + S + 12, C.tau, 2.6) + say(a + S + 22, my + 5, 'τ', C.tau, 'middle', 17) + say(mx, my + 6, 'γ', C.tau, 'middle', 19); }
      return g + say(308, 170, t('one square', 'un pătrățel'), C.soft, 'middle', 13);
    },
    out: v => Math.abs(v.f) < 3 ? t('Straight lines, right angles: γ = 0 and τ = 0', 'Linii drepte, unghiuri drepte: γ = 0 și τ = 0') : t('The long lines wind around, the squares lean: <b>γ</b>, so <b>τ = G·γ</b>', 'Generatoarele se înfășoară, pătrățelele se înclină: <b>γ</b>, deci <b>τ = G·γ</b>'),
  };
  V['22.5'] = {
    h: 198, c: [range('r', ['Point at r', 'Punct la r'], 0, 50, 5, 30, v => nf(v.r) + ' mm')], play: [{ r: 0 }, { r: 50 }, { r: 30 }],
    draw(v) {
      const cx = 100, cy = 82, R = 72, q = R * v.r / 50, a = rad(40), b = [cx - q * Math.cos(a), cy + q * Math.sin(a)], x = 218, L = 126, drop = q * a;
      let g = circle(cx, cy, R) + line(cx, cy, cx - R, cy, C.soft, 1.3, '5 4') + line(cx, cy, cx - R * Math.cos(a), cy + R * Math.sin(a), C.edge, 1.6) + dot(cx, cy, 3, C.ink) + arc(cx, cy, 24, 180, 220, C.ink, 1.8) + say(cx - 9, cy + 34, 'dφ', C.ink, 'middle', 14);
      g += rect(x, 28, L, 114, '#fbf5e8') + line(x, cy, x + L, cy, C.soft, 1.3, '5 4') + line(x, cy, x + L, cy + drop, C.tau, 3) + dim(x, x + L, 150, 'dx');
      if (v.r > 0) g += arc(cx, cy, q, 180, 220, C.mov, 4, 1) + dot(cx - q, cy, 4, C.soft) + dot(...b, 5, C.mov) + say(cx - q / 2, cy - 7, 'r', C.ink) + arrow(x + L, cy, x + L, cy + drop, C.mov, 3) + dot(x + L, cy + drop, 5, C.mov) + arc(x, cy, 70, 0, -Math.atan(drop / L) * 180 / Math.PI, C.tau, 2.4) + (v.r > 14 ? say(x + 82, cy + drop * .3 + 5, 'γ', C.tau, 'middle', 17) : '') + say(x + L - 6, cy - 9, 'r·dφ', C.mov, 'end', 14);
      return g + say(cx, 186, t('from the end', 'din capăt'), C.soft, 'middle', 13) + say(x + L / 2, 186, t('from the side', 'din lateral'), C.soft, 'middle', 13);
    },
    out: v => `θ = 0${t('.', ',')}02 rad/m · γ = r·θ = ${nf(v.r / 1000, 3)} m × 0${t('.', ',')}02 = <b>${nf(v.r / 1000 * .02, 4)} rad</b>`,
  };
  V['22.6'] = {
    h: 185, c: [range('th', 'θ', 0, 2, .1, 1.5, v => nf(v.th, 1) + ' °/m'), range('l', ['Length l', 'Lungimea l'], 1, 3, 1, 3, v => nf(v.l) + ' m')], play: [{ th: 0, l: 3 }, { th: 2 }, { th: 1.5 }, { l: 1 }, { l: 3 }],
    draw(v) {
      const x0 = 46, x1 = x0 + v.l * 100; let g = wall(x0, 16, 80) + cyl(x0, x1, 48, 24, s => 15 * v.th * v.l * s, 6, v.l);
      for (let i = 0; i <= v.l; i++) { const x = x0 + i * 100; g += line(x, 76, x, 96, C.soft, 1.2, '3 3') + dial(x, 126, 26, 15 * v.th * i) + say(x, 172, nf(v.th * i, 1) + '°', i ? C.mov : C.soft, 'middle', 15); }
      return g + say(372, 14, t('turns drawn 15×', 'rotiri desenate 15×'), C.soft, 'end', 13);
    },
    out: v => `θ = φ / l = ${nf(v.th * v.l, 1)}° / ${nf(v.l)} m = <b>${nf(v.th, 1)} °/m</b>`,
  };
  V['22.7'] = {
    h: 214, c: [range('th', 'θ', 0, 1.2, .1, .8, v => nf(v.th, 1) + ' °/m'), range('r', ['Point at r', 'Punct la r'], 0, 50, 5, 30, v => nf(v.r) + ' mm')], play: [{ th: .8, r: 0 }, { r: 50 }, { th: 0 }, { th: 1.2 }, { th: .8, r: 30 }],
    draw(v) {
      const cx = 165, cy = 108, R = 90, tm = G * rad(v.th) / 1000 * 50, k = 1, tau = tm * v.r / 50, x = cx + R * v.r / 50;
      let g = circle(cx, cy, R);
      if (tm > 1) { g += poly([[cx, cy], [cx + R, cy], [cx + R, cy - tm * k]], C.tau, C.tau, 1.6, '', .15) + poly([[cx, cy], [cx - R, cy], [cx - R, cy + tm * k]], C.tau, C.tau, 1.6, '', .15);
        for (let i = 1; i <= 5; i++) { const d = R * i / 5, h = tm * k * i / 5; g += arrow(cx + d, cy, cx + d, cy - h, C.tau, 1.8) + arrow(cx - d, cy, cx - d, cy + h, C.tau, 1.8); }
        g += ringArrows(cx, cy, R * .93, 4, tm * .34) + ringArrows(cx, cy, R * .5, 4, tm * .17); }
      g += line(cx - R, cy, cx + R, cy, C.soft, 1.2) + line(cx, cy, x, cy, C.ink, 2.6) + arrow(x, cy, x, cy - tau * k, C.ink, 3.4) + dot(x, cy, 4.5, C.ink) + dot(cx, cy, 2.5, C.ink);
      return g + say((cx + x) / 2, cy + 17, v.r > 8 ? 'r' : '', C.ink) + say(292, 56, 'τ = ' + nf(tau) + ' MPa', C.tau, 'start', 16);
    },
    out: v => `τ = G·θ·r = 81000 × ${nf(rad(v.th) / 1000, 7)} × ${nf(v.r)} = <b>${nf(G * rad(v.th) / 1000 * v.r, 1)} MPa</b>`,
  };
  V['22.8'] = { // D = 100 mm, τmax = 40 MPa → M_t = 40·π·100³/16 = 7.85 kN·m; the part inside r is (r/R)^4 of it
    h: 208, c: [range('r', ['Add up to r', 'Adună până la r'], 0, 50, 2.5, 35, v => nf(v.r, 1) + ' mm')], play: [{ r: 0 }, { r: 25 }, { r: 50 }, { r: 35 }],
    draw(v) {
      const cx = 92, cy = 102, R = 78, k = v.r / 50, q = R * k, M = 7.854, x0 = 210, x1 = 355, Y = m => 170 - m * 17, X = s => mix(x0, x1, s);
      let g = circle(cx, cy, R, '#fbf8f0') + circle(cx, cy, q, C.body, C.tau, 2.4);
      for (const s of [.3, .6, .9]) if (k >= s) g += ringArrows(cx, cy, R * s, Math.round(4 + s * 8), 30 * s);
      if (k > .02) g += line(cx, cy, cx + q * .7071, cy - q * .7071, C.ink, 2) + ringArrows(cx, cy, q, 8, Math.max(3, 34 * k), C.ink, 2.6) + say(cx + q * .35 + 10, cy - q * .35 + 10, k > .25 ? 'r' : '', C.ink);
      g += dot(cx, cy, 2.5, C.ink) + axes(x0, 170, 372, 20, 'r', 'M_t') + path(Array.from({ length: 31 }, (_, i) => [X(i / 30), Y(M * (i / 30) ** 4)]), C.soft, 1.5, '4 3') + path([...Array.from({ length: 31 }, (_, i) => [X(k * i / 30), Y(M * (k * i / 30) ** 4)])], C.tau, 3.2) + line(X(k), 170, X(k), Y(M * k ** 4), C.tau, 1.6) + dot(X(k), Y(M * k ** 4), 5, C.tau);
      return g + line(x1 - 4, Y(M), x1 + 4, Y(M), C.ink, 2) + say(x1 - 8, Y(M) + 5, nf(M, 2), C.ink, 'end', 13) + say(cx, 201, t('the section', 'secțiunea'), C.soft, 'middle', 13);
    },
    out: v => t(`Inside r = ${nf(v.r, 1)} mm: <b>${nf(7.854 * (v.r / 50) ** 4, 2)} kN·m</b> of 7.85 kN·m (${nf(100 * (v.r / 50) ** 4)} %)`, `Până la r = ${nf(v.r, 1)} mm: <b>${nf(7.854 * (v.r / 50) ** 4, 2)} kN·m</b> din 7,85 kN·m (${nf(100 * (v.r / 50) ** 4)} %)`),
  };
  V['22.9'] = {
    h: 178, c: [range('M', 'M_t', 1, 10, 1, 4, v => nf(v.M) + ' kN·m'), range('D', 'D', 60, 120, 10, 80, v => nf(v.D) + ' mm')], play: [{ M: 1, D: 60 }, { M: 10 }, { D: 120 }, { M: 4, D: 80 }],
    draw(v) {
      const cx = 160, cy = 89, R = v.D * .62, tm = v.M * 1e6 / Wp(v.D), k = .45;
      return circle(cx, cy, R) + stress(cx, cy - R, cy + R, q => tm * (2 * q - 1), k, { tau: true, n: 9 }) + dot(cx, cy, 3, C.ink) + say(cx - tm * k - 7, Math.max(17, cy - R + 5), 'τ_max', C.tau, 'end') + couple(326, cy, 16 + v.M * 2, 1, C.tau, 2 + v.M * .35) + say(326, cy + 6, 'M_t', C.tau);
    },
    out: v => `${sub('W', 'p')} = πD³/16 = ${nf(Wp(v.D) / 1000, 1)}·10³ mm³ · ${sub('τ', 'max')} = ${sub('M', 't')}/${sub('W', 'p')} = <b>${nf(v.M * 1e6 / Wp(v.D), 1)} MPa</b>`,
  };
  V['22.10'] = { // D = 80 mm steel, G = 81000 MPa
    h: 208, c: [range('M', 'M_t', 1, 6, 1, 4, v => nf(v.M) + ' kN·m'), range('l', ['Length l', 'Lungimea l'], .5, 3, .5, 2, v => nf(v.l, 1) + ' m')], play: [{ M: 4, l: .5 }, { l: 3 }, { M: 1 }, { M: 6 }, { M: 4, l: 2 }],
    draw(v) {
      const x0 = 46, x1 = x0 + v.l * 95, f = th(v.M, 80) * v.l, Y = 188 - f * 20;
      return wall(x0, 14, 90) + cyl(x0, x1, 52, 28, s => 20 * f * s, 6) + spin(x1 + 22, 52, 36, v.M / 6) + axes(x0, 188, 372, 104, 'x', 'φ') + poly([[x0, 188], [x1, Y], [x1, 188]], C.mov, 'none', 0, '', .18) + line(x0, 188, x1, Y, C.mov, 3) + line(x1, 188, x1, Y, C.mov, 1.6) + line(x1, 84, x1, Y, C.soft, 1.1, '3 3') + dot(x1, Y, 4.5, C.mov) + say(x1 + 9, Y + 5, nf(f, 2) + '°', C.mov, 'start', 15);
    },
    out: v => `θ = ${sub('M', 't')}/(G·${sub('I', 'p')}) = ${nf(th(v.M, 80), 2)} °/m · φ = θ·l = <b>${nf(th(v.M, 80) * v.l, 2)}°</b> (D = 80 mm)`,
  };
  V['22.11'] = {
    h: 210, c: [range('M', 'M_t', 0, 2, .2, 1.4, v => nf(v.M, 1) + ' kN·m'), range('D', ['Lower D', 'D de jos'], 50, 80, 5, 70, v => nf(v.D) + ' mm')], play: [{ M: 0, D: 70 }, { M: 2 }, { D: 50 }, { D: 80 }, { M: 1.4, D: 70 }],
    draw(v) {
      let g = wall(40, 16, 194);
      [[50, 54], [v.D, 152]].forEach(([D, cy]) => { const a = th(v.M, D), R = D * .46; g += cyl(40, 250, cy, R, s => 30 * a * s, 6) + dial(326, cy, 30, 30 * a) + say(326, cy - 37, nf(a, 2) + ' °/m', C.mov, 'middle', 14) + say(52, cy - R - 6, 'D = ' + nf(D) + ' mm', C.ink, 'start', 14); });
      return g;
    },
    out: v => `G·${sub('I', 'p')}: ${nf(G * Ip(50) / 1e9)} ${t('and', 'și')} ${nf(G * Ip(v.D) / 1e9)} kN·m² · ${t('the lower one is', 'cel de jos e de')} <b>${nf((v.D / 50) ** 4, 1)}×</b> ${t('stiffer', 'mai rigid')}`,
  };
  V['22.12'] = { // M_t = 3 kN·m, steel
    h: 188, c: [pick('a', 'θ_a', [['30', '0.30 °/m', '0,30 °/m'], ['15', '0.15 °/m', '0,15 °/m']]), range('D', 'D', 60, 120, 5, 80, v => nf(v.D) + ' mm')], play: [{ a: '30', D: 60 }, { D: 120 }, { D: 80 }, { D: 95 }],
    draw(v) {
      const a = th(3, v.D), lim = v.a / 100, X = q => 30 + q * 180, ok = a <= lim;
      return wall(70, 14, 106) + cyl(70, 300, 60, v.D * .36, s => 70 * a * s, 6) + spin(322, 60, v.D * .36 + 10, .7) + rect(30, 128, X(lim) - 30, 18, '#cfe6b8', 'none') + rect(X(lim), 128, X(1.8) - X(lim), 18, '#f4c5bf', 'none') + line(X(lim), 120, X(lim), 154, C.ink, 2) + say(X(lim), 170, 'θ_a', C.ink, 'middle', 14) + poly([[X(a), 132], [X(a) - 8, 114], [X(a) + 8, 114]], ok ? C.tau : C.sig, C.ink, 1.2) + say(30, 170, '0', C.soft, 'middle', 13) + say(354, 170, nf(1.8, 1) + ' °/m', C.soft, 'end', 13) + say(X(a) + (a > 1.3 ? -14 : 14), 119, 'θ = ' + nf(a, 2), ok ? C.tau : C.sig, a > 1.3 ? 'end' : 'start', 14);
    },
    out: v => { const a = th(3, v.D), l = v.a / 100; return `${sub('M', 't')} = 3 kN·m · θ = <b>${nf(a, 2)} °/m</b> ${a <= l ? '≤' : '&gt;'} ${nf(l, 2)} → ${a <= l ? t('stiff enough', 'destul de rigid') : t('twists too much', 'se răsucește prea mult')}`; },
  };
  V['22.13'] = { // R_s = 120 MPa
    h: 190, c: [pick('w', '', [['v', 'Verification', 'Verificare'], ['d', 'Design', 'Dimensionare'], ['c', 'Capacity', 'Efort capabil']]), range('M', 'M_t', 2, 16, 1, 8, v => v.w === 'c' ? '?' : nf(v.M) + ' kN·m'), range('D', 'D', 60, 120, 5, 80, v => v.w === 'd' ? '?' : nf(v.D) + ' mm')],
    play: [{ w: 'v', M: 8, D: 80 }, { M: 16 }, { w: 'd' }, { M: 8 }, { w: 'c' }, { D: 110 }, { D: 80 }],
    at: v => { const D = v.w === 'd' ? Math.cbrt(16 * v.M * 1e6 / (Math.PI * 120)) : v.D, M = v.w === 'c' ? Wp(D) * 120 / 1e6 : v.M; return { D, M, tau: M * 1e6 / Wp(D) }; },
    draw(v) {
      const { D, M, tau } = this.at(v), cx = 144, cy = 92, R = D * .5, k = Math.min(1, M / 20), Y = s => 164 - s * .8, bad = tau > 120.05;
      let g = circle(cx, cy, R, C.body, v.w === 'd' ? C.mov : C.edge, v.w === 'd' ? 2.6 : 1.6, v.w === 'd' ? '6 4' : '') + arc(cx, cy, R + 13, -60, 200, v.w === 'c' ? C.mov : C.tau, 2.5 + k * 3, 1) + dim(cx - R, cx + R, cy, v.w === 'd' ? 'D = ?' : 'D', C.ink) + say(cx - R - 30, cy - R + 8, v.w === 'c' ? 'M_t = ?' : 'M_t', v.w === 'c' ? C.mov : C.tau, 'end', 16);
      g += rect(280, Y(Math.min(tau, 165)), 34, 164 - Y(Math.min(tau, 165)), bad ? C.sig : C.tau, 'none') + rect(280, Y(165), 34, 164 - Y(165), 'none', C.ink, 1.2) + line(268, Y(120), 326, Y(120), C.ink, 2.4) + say(332, Y(120) + 5, t('R_s', 'R_f'), C.ink, 'start') + say(297, 182, 'τ_max', bad ? C.sig : C.tau, 'middle', 15);
      return g;
    },
    out(v) { const { D, M, tau } = this.at(v), R = t(sub('R', 's'), sub('R', 'f')); return v.w === 'v' ? `${sub('τ', 'max')} = <b>${nf(tau)} MPa</b> ${tau <= 120 ? '≤' : '&gt;'} ${R} = 120 → ${tau <= 120 ? t('it holds', 'rezistă') : t('it does not hold', 'nu rezistă')}` : v.w === 'd' ? `${sub('W', 'p,nec')} = ${sub('M', 't')}/${R} = ${nf(M * 1e3 / 120, 1)}·10³ mm³ → D ≥ <b>${nf(D, 1)} mm</b>` : `${sub('M', 't,cap')} = ${sub('W', 'p')}·${R} = ${nf(Wp(D) / 1000, 1)}·10³ × 120 = <b>${nf(M, 1)} kN·m</b>`; },
  };
  V['22.14'] = {
    h: 204, c: [range('k', ['Diameter', 'Diametrul'], 0, 30, 1, 10, v => '+' + nf(v.k) + ' %')], play: [{ k: 0 }, { k: 30 }, { k: 10 }],
    draw(v) {
      const s = 1 + v.k / 100, cx = 76, cy = 96, R = 52, B = 176, H = 46;
      let g = circle(cx, cy, R * s, '#f3d9a4', C.mov, 2) + circle(cx, cy, R, C.body) + dim(cx - R * s, cx + R * s, cy, nf(s, 2) + ' D', C.ink);
      [[2, t('material', 'material'), C.edge], [3, t('strength', 'rezistență'), C.tau], [4, t('stiffness', 'rigiditate'), C.mov]].forEach(([p, name, c], i) => { const x = 160 + i * 74, h = s ** p * H; g += rect(x + 6, B - h, 46, h, c, 'none', 0, '', .8) + say(x + 29, B - h - 6, '+' + nf((s ** p - 1) * 100) + ' %', c, 'middle', 15) + say(x + 29, B + 18, name, C.ink, 'middle', 13); });
      return g + line(160, B - H, 376, B - H, C.ink, 1.4, '5 4') + line(160, B, 376, B, C.ink, 1.6);
    },
    out: v => `D × ${nf(1 + v.k / 100, 2)} → ${sub('W', 'p')} × ${nf((1 + v.k / 100) ** 3, 2)} · ${sub('I', 'p')} × <b>${nf((1 + v.k / 100) ** 4, 2)}</b>`,
  };
  V['22.15'] = {
    h: 204, c: [range('k', 'd/D', 0, .9, .05, .5, v => nf(v.k, 2))], play: [{ k: 0 }, { k: .9 }, { k: .5 }],
    draw(v) {
      const cx = 108, cy = 102, R = 78, k = v.k, B = 164, H = 130;
      let g = circle(cx, cy, R) + (k > 0 ? circle(cx, cy, R * k, '#f8fafc') + line(cx - 52 * k, cy - R * k, cx + 52 * k, cy + R * k, C.soft, 1.6, '5 4') : '') + stress(cx, cy - R, cy + R, q => { const u = 2 * q - 1; return Math.abs(u) >= k - 1e-9 ? u * 66 : 0; }, 1, { tau: true, n: 17 });
      [[k * k, t('material', 'material'), t('saved', 'economisit'), C.mov], [k ** 4, t('strength', 'rezistență'), t('lost', 'pierdută'), C.sig]].forEach(([p, a, b, c], i) => { const x = 220 + i * 82; g += rect(x, B - H, 52, H, '#fff', C.line, 1.2) + rect(x, B - p * H, 52, p * H, c, 'none', 0, '', .75) + say(x + 26, B - H - 7, nf(p * 100) + ' %', c, 'middle', 15) + say(x + 26, B + 17, a, C.ink, 'middle', 13) + say(x + 26, B + 33, b, C.ink, 'middle', 13); });
      return g;
    },
    out: v => `d/D = ${nf(v.k, 2)}: ${t('material saved', 'material economisit')} (d/D)² = <b>${nf(v.k ** 2 * 100)} %</b> · ${sub('W', 'p')} ${t('lost', 'pierdut')} (d/D)⁴ = <b>${nf(v.k ** 4 * 100)} %</b>`,
  };
  V['22.16'] = { // D = 100 mm
    h: 208, c: [range('d', ['Hole d', 'Golul d'], 20, 90, 5, 70, v => nf(v.d) + ' mm')], play: [{ d: 20 }, { d: 90 }, { d: 70 }],
    at: v => ({ right: Math.PI * (100 ** 4 - v.d ** 4) / 32 / 50 / 1000, wrong: Math.PI * (100 ** 3 - v.d ** 3) / 16 / 1000 }),
    draw(v) {
      const x0 = 30, L = 196, x = x0 + L * v.d / 100, B = 170, H = 120, y = B - H * v.d / 100, { right, wrong } = this.at(v), h = w => w * .55;
      let g = poly([[x, B], [x, y], [x0 + L, B - H], [x0 + L, B]], C.tau, 'none', 0, '', .22) + line(x0, B, x0 + L, B - H, C.tau, 3) + line(x0, B, x, B - H, C.sig, 2.4, '7 4') + dot(x, y, 5, C.tau) + dot(x, B - H, 5, C.sig) + line(x, B, x, B - H, C.soft, 1.2, '4 3') + line(x0, B - H, x0 + L, B - H, C.soft, 1.2, '4 3') + line(x0, B, x0 + L, B, C.ink, 1.8) + rect(x, B, x0 + L - x, 9, C.body);
      g += say(x0, B - H - 7, 'τ_max', C.ink, 'start', 14) + say(x0, B + 20, '0', C.soft, 'middle', 14) + say(x, B + 20, 'd/2', C.ink, v.d > 75 ? 'end' : 'middle', 14) + say(x0 + L, B + 20, 'D/2', C.ink, 'middle', 14) + say(x + 4, B - H - 9, v.d > 30 ? t('assumed', 'presupus') : '', C.sig, 'middle', 13) + say(x + 8, y + 17, t('real', 'real'), C.tau, 'start', 13);
      for (const [i, w, c, s] of [[0, right, C.tau, t('right', 'corect')], [1, wrong, C.sig, t('wrong', 'greșit')]]) { const X = 262 + i * 58; g += rect(X, B - h(w), 40, h(w), c, 'none', 0, '', .75) + say(X + 20, B - h(w) - 6, nf(w), c, 'middle', 15) + say(X + 20, B + 20, s, c, 'middle', 13); }
      return g + say(311, 17, 'W_p (10³ mm³)', C.ink, 'middle', 13) + line(252, B, 372, B, C.ink, 1.6);
    },
    out(v) { const { right, wrong } = this.at(v); return `${sub('I', 'p')}/R = <b>${nf(right, 1)}</b>·10³ mm³ · ${t('wrong', 'greșit')} ${sub('W', 'D')} − ${sub('W', 'd')} = ${nf(wrong, 1)}·10³ (D = 100 mm)`; },
  };
});
VIZ.add((V, { C, t, nf, sub, rad, mix, line, path, poly, rect, circle, dot, arrow, couple, say, stress, turn, axes, range, pick }) => {
  const G = 81000, FILL = ['#f6e7c8', '#e3cd9c', '#d3b57a'], R = () => t(sub('R', 's'), sub('R', 'f'));
  { // I bar seen from the front and a little from the right: x right, y towards you (drawn left and down), z down. Warping of free torsion: u = θ·y·z
    const O = [[-45, -55], [45, -55], [45, -45], [4, -45], [4, 45], [45, 45], [45, 55], [-45, 55], [-45, 45], [-4, 45], [-4, -45], [-45, -45]];
    const P = (x, y, z, a) => { const Y = y * Math.cos(rad(a)) - z * Math.sin(rad(a)), Z = y * Math.sin(rad(a)) + z * Math.cos(rad(a)); return [94 + x - .62 * Y, 98 + Z + .36 * Y]; };
    const u = (y, z, f) => 26 * f / 20 * (y / 45) * (z / 50);
    const bar = (f, held) => { const L = 170, W = held ? () => 0 : (y, z) => u(y, z, f);
      let g = poly(O.map(([y, z]) => P(u(y, z, f), y, z, 0)), '#e9d6ad', C.edge, 1.2);
      for (const i of [0, 1, 6, 7, 2, 5]) { const [y, z] = O[i]; g += path(Array.from({ length: 21 }, (_, k) => { const s = k / 20; return P(s * L + (held ? u(y, z, f) * (1 - s * s) : u(y, z, f)), y, z, f * s); }), C.edge, 1.3); }
      return g + poly(O.map(([y, z]) => P(L + W(y, z), y, z, f)), FILL[0], C.edge, 2, '', .93); };
    V['23.1'] = {
      h: 205, c: [range('f', ['Twist', 'Răsucire'], -20, 20, 1, 15, v => nf(v.f, 0, 1) + '°')], play: [{ f: 0 }, { f: 20 }, { f: -20 }, { f: 15 }],
      draw(v) { let g = bar(v.f) + poly(O.map(([y, z]) => P(170, y, z, v.f)), 'none', C.soft, 1.5, '5 4');
        for (const [y, z] of [[45, -55], [-45, -55], [45, 55], [-45, 55]]) { const a = P(170, y, z, v.f), b = P(170 + u(y, z, v.f), y, z, v.f); g += arrow(...a, ...b, C.mov, 2.6) + dot(...b, 3, C.mov); }
        return g + say(372, 16, t('dashed: flat end', 'punctat: capăt plan'), C.soft, 'end', 13); },
      out: v => Math.abs(v.f) < 3 ? t('Not twisted: the end is flat.', 'Nerăsucit: capătul este plan.') : t('Orange: corners leave the flat plane. The section <b>warps</b>.', 'Portocaliu: colțurile ies din plan. Secțiunea <b>se deplanează</b>.'),
    };
    V['23.2'] = {
      h: 205, c: [pick('w', '', [['free', 'Free end', 'Capăt liber'], ['held', 'Welded plate', 'Placă sudată']]), range('f', ['Twist', 'Răsucire'], -20, 20, 1, 15, v => nf(v.f, 0, 1) + '°')],
      play: [{ w: 'free', f: 0 }, { f: 15 }, { w: 'held' }, { f: 0 }, { f: 20 }, { f: 15 }],
      draw(v) { const held = v.w === 'held'; let g = bar(v.f, held);
        if (held) { g += poly([[-58, -68], [58, -68], [58, 68], [-58, 68]].map(([y, z]) => P(172, y, z, v.f)), '#8d99ab', C.ink, 2, '', .45);
          for (const [y, z] of [[45, -55], [-45, -55], [45, 55], [-45, 55]]) { const q = P(174, y, z, v.f), s = -u(y, z, v.f); if (Math.abs(s) > 2) g += s > 0 ? arrow(q[0], q[1], q[0] + 10 + s * 2, q[1], C.sig, 3) : arrow(q[0] + 10 - s * 2, q[1], q[0], q[1], C.neg, 3); } }
        return g + say(372, 201, held ? t('the plate keeps it flat', 'placa îl ține plan') : t('free to warp', 'se deplanează liber'), C.soft, 'end', 13); },
      out: v => Math.abs(v.f) < 3 ? t('Not twisted: no stress.', 'Nerăsucit: nicio tensiune.') : v.w === 'free' ? t(`The end warps freely → ${sub('σ', 'x')} = <b>0</b>, only τ`, `Capătul se deplanează liber → ${sub('σ', 'x')} = <b>0</b>, doar τ`) : t(`The plate pulls and pushes the corners → ${sub('σ', 'x')} <b>≠ 0</b>`, `Placa trage și apasă colțurile → ${sub('σ', 'x')} <b>≠ 0</b>`),
    };
  }
  { // Saint-Venant rectangle h/b = 2 (half sides a = 1, c = 2), series solution; τ on the outline divided by the value at the middle of the long side
    const terms = Array.from({ length: 300 }, (_, i) => 2 * i + 1), K = 16 / Math.PI ** 2;
    const long = y => 2 - K * terms.reduce((s, n) => { const k = n * Math.PI / 2; return s + (Math.exp(k * (Math.abs(y) - 2)) + Math.exp(-k * (Math.abs(y) + 2))) / (1 + Math.exp(-4 * k)) / n ** 2; }, 0);
    const short = x => K * terms.reduce((s, n) => s + (n % 4 === 1 ? 1 : -1) / n ** 2 * Math.tanh(n * Math.PI) * Math.cos(n * Math.PI * x / 2), 0), top = long(0);
    const at = s => { s = ((s % 12) + 12) % 12; // 0 = middle of the right long side, counterclockwise, 12 units around
      const q = s <= 2 ? [1, s, 'R'] : s <= 4 ? [3 - s, 2, 'T'] : s <= 8 ? [-1, 6 - s, 'L'] : s <= 10 ? [s - 9, -2, 'B'] : [1, s - 12, 'R'];
      const [x, y, side] = q, corner = Math.abs(Math.abs(x) - 1) < 1e-6 && Math.abs(Math.abs(y) - 2) < 1e-6, v = corner ? 0 : (side === 'R' || side === 'L' ? long(y) : short(x)) / top;
      return { x, y, v: Math.max(0, v), n: { R: [1, 0], T: [0, -1], L: [-1, 0], B: [0, 1] }[side], d: { R: [0, -1], T: [-1, 0], L: [0, 1], B: [1, 0] }[side], side, corner }; };
    const pts = Array.from({ length: 97 }, (_, i) => at(i / 8)), S = p => [160 + p.x * 40, 112 - p.y * 40], O = (p, k) => [S(p)[0] + p.n[0] * p.v * k, S(p)[1] - p.n[1] * -p.v * k];
    V['23.3'] = {
      h: 224, c: [range('s', ['Point', 'Punctul'], 0, 24, 1, 0, () => '')], play: [{ s: 0 }, { s: 4 }, { s: 6 }, { s: 12 }, { s: 16 }, { s: 24 }],
      draw(v) { const p = at(v.s / 2), q = S(p), L = p.v * 52;
        let g = rect(120, 32, 80, 160) + poly([...pts.map(a => O(a, 30)), ...pts.map(S).reverse()], C.tau, 'none', 0, '', .2) + path(pts.map(a => O(a, 30)), C.tau, 1.8) + dot(160, 112, 3, C.ink);
        g += p.v > .03 ? arrow(q[0] - p.d[0] * L / 2, q[1] - p.d[1] * L / 2, q[0] + p.d[0] * L / 2, q[1] + p.d[1] * L / 2, C.ink, 3.4) : '';
        return g + dot(...q, 5, p.v > .99 ? C.sig : C.ink) + say(262, 60, 'τ / τ_max', C.soft, 'start', 14) + say(262, 98, nf(p.v * 100) + ' %', p.v > .99 ? C.sig : C.tau, 'start', 26) + say(130, 117, 'h', C.soft, 'start') + say(160, 182, 'b', C.soft); },
      out(v) { const p = at(v.s / 2); return p.corner ? t('Corner: τ = <b>0</b>', 'Colț: τ = <b>0</b>') : p.v > .99 ? t('Middle of the long side: <b>τ<sub>max</sub></b>', 'Mijlocul laturii lungi: <b>τ<sub>max</sub></b>') : `${p.side === 'R' || p.side === 'L' ? t('On a long side', 'Pe o latură lungă') : t('On a short side', 'Pe o latură scurtă')}: τ = ${nf(p.v * 100)} % · h / b = 2`; },
    };
  }
  { const X = [1, 1.5, 2, 3, 4, 6, 10], A = [.208, .231, .246, .267, .282, .299, .313], B = [.141, .196, .229, .263, .281, .299, .313];
    const get = (T, x) => { let i = 0; while (i < X.length - 2 && x > X[i + 1]) i++; return mix(T[i], T[i + 1], (x - X[i]) / (X[i + 1] - X[i])); };
    V['23.4'] = {
      h: 228, c: [range('k', 'h / b', 1, 10, .5, 2, v => nf(v.k, 1))], play: [{ k: 1 }, { k: 10 }, { k: 2 }],
      draw(v) { const b = Math.min(62, 300 / v.k), h = b * v.k, PX = k => 46 + (k - 1) * 32, Y = a => 208 - (a - .1) * 480;
        const c = (T, col) => path(Array.from({ length: 91 }, (_, i) => [PX(1 + i / 10), Y(get(T, 1 + i / 10))]), col, 2.2) + dot(PX(v.k), Y(get(T, v.k)), 4.5, col);
        return rect(190 - h / 2, 40 - b / 2, h, b) + say(190 - h / 2 - 9, 45, 'b', C.ink, 'end', 14) + say(190, 85, 'h', C.ink, 'middle', 14) + axes(46, 208, 368, 92, 'h/b', '') + line(46, Y(1 / 3), 346, Y(1 / 3), C.soft, 1.4, '6 4') + say(40, Y(1 / 3) + 5, '1/3', C.ink, 'end', 13) + c(A, C.tau) + c(B, C.mov) + say(200, Y(.3) + 34, 'α ' + nf(get(A, v.k), 3), C.tau, 'start', 15) + say(280, Y(.3) + 34, 'β ' + nf(get(B, v.k), 3), C.mov, 'start', 15) + line(PX(v.k), 208, PX(v.k), Y(get(A, v.k)), C.soft, 1.1, '3 3'); },
      out: v => `h/b = ${nf(v.k, 1)}: α = <b>${nf(get(A, v.k), 3)}</b> · β = <b>${nf(get(B, v.k), 3)}</b>${v.k >= 10 ? ' ≈ 1/3' : ''}`,
    };
  }
  // I, U or L: web 200 mm, flanges 100 mm, all thicknesses t
  const strips = (w, t2) => w === 'L' ? [200, 100] : [100, 200, 100], It = (w, tt) => strips(w).reduce((s, h) => s + h * tt ** 3 / 3, 0);
  V['23.5'] = {
    h: 225, c: [pick('w', '', [['I', 'I', 'I'], ['U', 'U', 'U'], ['L', 'L', 'L']]), range('t', 't', 6, 16, 2, 10, v => nf(v.t) + ' mm'), range('g', ['Take apart', 'Desfă'], 0, 100, 10, 60, () => '')],
    play: [{ w: 'I', t: 10, g: 0 }, { g: 100 }, { w: 'U' }, { w: 'L' }, { w: 'I', g: 60 }, { t: 16 }, { t: 10 }],
    draw(v) { const T = v.t * 1.6, H = 150, B = 76, gap = v.g * .2, w = v.w, x = 130, y = 38; const web = [x, y, T, H];
      const flange = (top) => { const Y = top ? y - gap : y + H - T + gap; return [w === 'I' ? x + T / 2 - B / 2 : x + (v.g > 0 ? T + gap : 0), Y, B, T]; };
      const list = w === 'L' ? [[web, '200'], [flange(false), '100']] : [[flange(true), '100'], [web, '200'], [flange(false), '100']];
      if (w !== 'I' && v.g > 0) web[2] = T;
      let g = ''; if (w === 'I' && v.g > 0) { web[1] = y + T; web[3] = H - 2 * T; }
      list.forEach(([q, l], i) => { g += rect(...q, FILL[l === '200' ? 0 : 1], C.edge, 1.6); g += l === '200' ? say(x - (w === 'I' ? 14 : 10), y + H / 2 + 5, 'h = 200', C.ink, 'end', 14) : say(q[0] + q[2] + 8, q[1] + q[3] / 2 + 5, 'h = 100', C.ink, 'start', 14); });
      return g + say(300, 92, 'I_t', C.ink, 'middle', 18) + say(300, 120, nf(It(w, v.t) / 1e4, 1) + ' cm⁴', C.tau, 'middle', 20); },
    out: v => `${sub('I', 't')} = ⅓ (${strips(v.w).join(' + ')}) · ${nf(v.t)}³ = <b>${nf(It(v.w, v.t) / 1e4, 1)} cm⁴</b>`,
  };
  // I section used below: web 200 × 8, top flange 100 × 10, bottom flange 100 × tb; drawn thickness = 2 px per mm
  const parts = tb => [[100, 10], [200, 8], [100, tb]], Ii = tb => parts(tb).map(([h, s]) => h * s ** 3 / 3), sum = a => a.reduce((x, y) => x + y, 0);
  const isec = (x, y, H, B, t1, t2, t3, fills = [FILL[1], FILL[0], FILL[2]]) => rect(x - t2 / 2, y + t1, t2, H - t1 - t3, fills[1]) + rect(x - B / 2, y, B, t1, fills[0]) + rect(x - B / 2, y + H - t3, B, t3, fills[2]);
  const names = () => [t('top', 'sus'), t('web', 'inimă'), t('bottom', 'jos')], dial = (x, y, R, deg) => circle(x, y, R, '#fbf2de') + line(x, y, x, y - R, C.soft, 1.2, '3 3') + line(x, y, x - R * Math.sin(rad(deg)), y - R * Math.cos(rad(deg)), C.mov, 3) + dot(x, y, 2.5, C.ink);
  V['23.6'] = {
    h: 196, c: [range('f', ['Turn', 'Rotește'], -30, 30, 2, 20, v => nf(v.f, 0, 1) + '°')], play: [{ f: 0 }, { f: 30 }, { f: -30 }, { f: 20 }],
    draw(v) { let g = turn(v.f, 112, 98, isec(112, 28, 140, 100, 20, 16, 30)) + turn(0, 112, 98, rect(62, 28, 100, 140, 'none', C.soft, 1.2, '5 4')) + couple(112, 98, 84, v.f / 30 || .01, C.tau, Math.abs(v.f) < 1 ? 0 : 3);
      names().forEach((n, i) => { const y = 38 + i * 60; g += rect(232, y - 9, 18, 18, [FILL[1], FILL[0], FILL[2]][i], C.edge) + say(260, y + 5, n, C.ink, 'start', 14) + dial(344, y, 24, v.f); });
      return g; },
    out: v => `θ₁ = θ₂ = θ₃ · ${t('each strip turns', 'fiecare fâșie se rotește cu')} <b>${nf(v.f, 0, 1)}°</b>`,
  };
  V['23.7'] = { // tb = 16 mm
    h: 210, c: [range('M', 'M_t', 0, 1000, 50, 600, v => nf(v.M) + ' N·m')], play: [{ M: 0 }, { M: 1000 }, { M: 600 }],
    draw(v) { const I = Ii(16), share = I.map(i => i / sum(I)), col = [C.mov, C.plas, C.tau], y = [33, 82, 133]; let g = isec(92, 20, 126, 100, 16, 13, 26); let x = 24;
      share.forEach((s, i) => { const m = v.M * s, k = m / 700; if (m > 5) g += couple(i === 1 ? 92 : 172, [28, 80, 133][i], 9 + 12 * Math.sqrt(k), 1, col[i], 1.6 + 4 * k); g += say(228, [34, 85, 139][i], `${names()[i]}: ${nf(m)} N·m`, col[i], 'start', 15); const w = v.M * s * .332; if (w > 0) g += rect(x, 166, w, 22, col[i], '#fff', 1.2); x += w; });
      return g + rect(24, 166, 332, 22, 'none', C.line, 1.2) + say(190, 205, `M_t = ${nf(v.M)} N·m`, C.ink, 'middle', 14); },
    out: v => `${Ii(16).map(i => nf(v.M * i / sum(Ii(16)), 0)).join(' + ')} ≈ <b>${nf(v.M)} N·m</b> = ${sub('M', 't')}`,
  };
  V['23.8'] = { // two strips of the same length, M_t = 900 N·m
    h: 196, c: [range('t', ['Right t', 't dreapta'], 8, 16, 1, 10, v => nf(v.t) + ' mm')], play: [{ t: 8 }, { t: 16 }, { t: 12 }],
    draw(v) { const k = (v.t / 8) ** 3, m = [900 / (1 + k), 900 * k / (1 + k)]; let g = '';
      [[96, 8], [268, v.t]].forEach(([x, s], i) => { const w = s * 3, q = m[i] / 900; g += rect(x - w / 2, 28, w, 118, FILL[i ? 2 : 0]) + couple(x, 87, 34 + q * 14, 1, C.tau, 1.5 + q * 7) + say(x, 18, `t = ${nf(s)} mm`, C.ink, 'middle', 14) + say(x, 174, nf(m[i]) + ' N·m', C.tau, 'middle', 17); });
      return g + say(182, 92, nf(k, 1) + ' ×', C.ink, 'middle', 19) + say(190, 192, t('torque of each strip', 'momentul fiecărei fâșii'), C.soft, 'middle', 13); },
    out: v => `(t₂/t₁)³ = (${nf(v.t)}/8)³ = <b>${nf((v.t / 8) ** 3, 1)}</b> · ${t('the right one takes that many times more', 'dreapta preia de atâtea ori mai mult')}`,
  };
  V['23.9'] = { // M_t = 500 N·m
    h: 232, c: [range('t', ['Bottom t', 't jos'], 6, 20, 1, 16, v => nf(v.t) + ' mm')], play: [{ t: 6 }, { t: 20 }, { t: 16 }],
    at: v => { const I = sum(Ii(v.t)); return parts(v.t).map(([h, s]) => 5e5 * s / I); },
    draw(v) { const tau = this.at(v), max = Math.max(...tau), k = .62, x = 150, y = 34, H = 164, T = [20, 16, v.t * 2];
      let g = isec(x, y, H, 180, T[0], T[1], T[2]);
      const flat = (X, Y, th, L) => { let s = path([[X - L, Y - th / 2], [X + L, Y + th / 2]], C.tau, 1.6); for (const q of [-1, -.4, .4, 1]) s += arrow(X, Y + q * th / 2, X + q * L, Y + q * th / 2, C.tau, 1.8); return s + line(X, Y - th / 2 - 3, X, Y + th / 2 + 3, C.ink, 1.2); };
      g += flat(x, y + T[0] / 2, T[0], tau[0] * k) + flat(x, y + H - T[2] / 2, T[2], tau[2] * k);
      const X = x, Y = y + H / 2 - 4, L = tau[1] * k, w = T[1]; g += path([[X - w / 2, Y + L], [X + w / 2, Y - L]], C.tau, 1.6) + line(X - w / 2 - 3, Y, X + w / 2 + 3, Y, C.ink, 1.2); for (const q of [-1, -.4, .4, 1]) g += arrow(X + q * w / 2, Y, X + q * w / 2, Y - q * L, C.tau, 1.8);
      [y + 15, Y + 5, y + H - 4].forEach((Yl, i) => { const hot = tau[i] > max - .01; g += say(372, Yl, `${nf(tau[i])} MPa`, hot ? C.sig : C.soft, 'end', hot ? 18 : 14); });
      return g + say(20, y + 15, 't = 10', C.ink, 'start', 14) + say(20, Y + 5, 't = 8', C.ink, 'start', 14) + say(20, y + H - 4, 't = ' + nf(v.t), C.ink, 'start', 14) + say(190, 226, 'M_t = 500 N·m', C.soft, 'middle', 13); },
    out(v) { const tau = this.at(v), m = Math.max(...tau), i = tau.indexOf(m); return `${sub('τ', 'max')} = ${sub('M', 't')}·${sub('t', 'max')}/${sub('I', 't')} = <b>${nf(m, 1)} MPa</b> · ${t('thickest:', 'cel mai gros:')} ${names()[i]}`; },
  };
  const theta = (M, I) => M * 1000 / (G * I) * 180 / Math.PI * 1000; // °/m, M in N·m
  V['23.10'] = { // I with all walls t: 100 + 200 + 100
    h: 205, c: [range('M', 'M_t', 0, 300, 20, 200, v => nf(v.M) + ' N·m'), range('t', 't', 6, 16, 1, 8, v => nf(v.t) + ' mm')], play: [{ M: 0, t: 8 }, { M: 300 }, { t: 16 }, { M: 200, t: 8 }],
    draw(v) { const a = theta(v.M, It('I', v.t)), s = v.t * 1.5, d = Math.min(150, a * 15);
      return rect(48, 30, 100, 140, 'none', C.soft, 1.2, '5 4') + turn(d, 98, 100, isec(98, 30, 140, 100, s, s, s)) + dial(262, 88, 52, d) + say(262, 166, nf(a, 2) + ' °/m', C.mov, 'middle', 20) + say(262, 24, t('turn in 1 m', 'rotirea pe 1 m'), C.soft, 'middle', 13) + say(262, 188, t('drawn 15×', 'desenat 15×'), C.soft, 'middle', 13); },
    out: v => `${sub('I', 't')} = ${nf(It('I', v.t) / 1e4, 1)} cm⁴ · θ = ${sub('M', 't')}/(G·${sub('I', 't')}) = <b>${nf(theta(v.M, It('I', v.t)), 2)} °/m</b>`,
  };
  V['23.11'] = { // R_s = 120 MPa, θ_a = 0.30 °/m
    h: 208, c: [pick('t', 't', ['8', '10', '12', '16'].map(a => [a, a + ' mm', a + ' mm'])), range('M', 'M_t', 50, 300, 10, 100, v => nf(v.M) + ' N·m')], play: [{ t: '8', M: 100 }, { t: '10' }, { t: '12' }, { t: '16' }, { M: 300 }, { t: '12', M: 100 }],
    at: v => { const I = It('I', +v.t); return { tau: v.M * 1000 * v.t / I, th: theta(v.M, I) }; },
    draw(v) { const a = this.at(v), s = +v.t * 1.5; let g = isec(72, 30, 140, 100, s, s, s) + say(72, 190, 't = ' + v.t + ' mm', C.ink, 'middle', 14);
      [[196, a.tau / 120, 'τ_max', t('R_s', 'R_f')], [292, a.th / .3, 'θ', 'θ_a']].forEach(([x, q, n, lim]) => { const ok = q <= 1.0001, B = 164, H = 100, h = Math.min(1.45, q) * H; g += rect(x, B - h, 40, h, ok ? C.tau : C.sig, 'none') + rect(x, B - 145, 40, 145, 'none', C.line, 1.2) + line(x - 8, B - H, x + 48, B - H, C.ink, 2.2) + say(x + 52, B - H + 5, lim, C.ink, 'start', 14) + say(x + 20, B + 18, n, C.ink, 'middle', 15) + say(x + 20, B + 39, ok ? t('passes', 'trece') : t('fails', 'nu trece'), ok ? C.tau : C.sig, 'middle', 14); });
      return g; },
    out(v) { const a = this.at(v); return `${sub('τ', 'max')} = ${nf(a.tau, 1)} ${a.tau <= 120 ? '≤' : '&gt;'} 120 MPa · θ = <b>${nf(a.th, 2)}</b> ${a.th <= .3 ? '≤' : '&gt;'} ${nf(.3, 2)} °/m`; },
  };
  V['23.12'] = { // t = 10 mm, flanges 100 mm, web h between their middle lines
    h: 236, c: [range('h', ['Height h', 'Înălțimea h'], 100, 300, 25, 200, v => nf(v.h) + ' mm')], play: [{ h: 100 }, { h: 300 }, { h: 200 }],
    at: v => ({ Ip: (10 * v.h ** 3 / 12 + 2 * 1000 * (v.h / 2) ** 2 + 2 * 10 * 100 ** 3 / 12) / 1e4, It: (200 + v.h) * 1000 / 3 / 1e4 }),
    draw(v) { const { Ip, It } = this.at(v), H = v.h * .55, y = 106 - H / 2, B = 188, k = 150 / 7700;
      let g = isec(80, y, H + 8, 76, 8, 8, 8) + say(80, 212, 'h = ' + nf(v.h), C.ink, 'middle', 14);
      for (const [x, q, n, c] of [[196, Ip, 'I_p', C.soft], [292, It, 'I_t', C.tau]]) g += rect(x, B - Math.max(1.5, q * k), 46, Math.max(1.5, q * k), c, 'none') + say(x + 23, B - q * k - 8, nf(q) + ' cm⁴', c, 'middle', 15) + say(x + 23, B + 19, n, c, 'middle', 17);
      return g + line(184, B, 350, B, C.ink, 1.6) + say(219, 230, t('wrong', 'greșit'), C.sig, 'middle', 13) + say(315, 230, t('right', 'corect'), C.tau, 'middle', 13); },
    out(v) { const { Ip, It } = this.at(v); return t(`${sub('I', 'p')} is <b>${nf(Ip / It)}×</b> larger than ${sub('I', 't')}: with it the twist looks ${nf(Ip / It)}× too small`, `${sub('I', 'p')} e de <b>${nf(Ip / It)}×</b> mai mare ca ${sub('I', 't')}: cu el rotirea pare de ${nf(Ip / It)}× mai mică`); },
  };
});
VIZ.add((V, { C, r, t, nf, sub, rad, mix, line, path, poly, rect, circle, dot, arrow, arc, couple, say, wall, stress, range, pick }) => {
  const BG = '#f8fafc', G = 81000, R = () => t(sub('R', 's'), sub('R', 'f'));
  // box: middle line x, y, w, h; wall thicknesses in pixels [top, right, bottom, left]
  const box = (x, y, w, h, [a, b, c, d], fill = C.body) => rect(x - d / 2, y - a / 2, w + d / 2 + b / 2, h + a / 2 + c / 2, fill) + rect(x + d / 2, y + a / 2, w - d / 2 - b / 2, h - a / 2 - c / 2, BG);
  const mid = (x, y, w, h) => path([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], C.soft, 1.1, '6 3 2 3');
  // point on the middle line, counterclockwise from the lower right corner (positive M_t): right side up, top to the left, left side down, bottom to the right
  const at = (x, y, w, h, s) => { const L = 2 * (w + h); s = ((s % L) + L) % L; return s < h ? { p: [x + w, y + h - s], d: [0, -1], i: 1 } : s < h + w ? { p: [x + w - (s - h), y], d: [-1, 0], i: 0 } : s < 2 * h + w ? { p: [x, y + s - h - w], d: [0, 1], i: 3 } : { p: [x + s - 2 * h - w, y + h], d: [1, 0], i: 2 }; };
  const along = (p, d, L, c = C.tau, w = 2.6) => arrow(p[0] - d[0] * L / 2, p[1] - d[1] * L / 2, p[0] + d[0] * L / 2, p[1] + d[1] * L / 2, c, w);
  const sides = (x, y, w, h) => [[[x + w / 2, y], [-1, 0]], [[x + w, y + h / 2], [0, -1]], [[x + w / 2, y + h], [1, 0]], [[x, y + h / 2], [0, 1]]]; // top, right, bottom, left

  V['24.1'] = {
    h: 196, c: [range('M', 'M_t', -10, 10, 1, 6, v => nf(v.M, 0, 1) + ' kN·m')], more: { p: 0 }, play: [{ M: 0, p: 0 }, { M: 10, p: 1 }, { p: 2 }, { M: -10, p: 1 }, { p: 0 }, { M: 6, p: .5 }],
    draw(v) { const x = 90, y = 46, w = 200, h = 104, k = v.M / 10, s = Math.sign(v.M); let g = box(x, y, w, h, [20, 20, 20, 20]) + mid(x, y, w, h);
      if (s) { for (let i = 0; i < 16; i++) { const q = at(x, y, w, h, (i + .5) * 38 + v.p * 190); g += dot(...q.p, 3, C.neg); }
        for (const [p, d] of sides(x, y, w, h)) g += along(p, [d[0] * s, d[1] * s], 18 + Math.abs(k) * 56, C.tau, 4); }
      return g + (s ? couple(190, 98, 28, s, C.tau, 2 + Math.abs(k) * 3) + say(190, 103, 'M_t', C.tau) : say(190, 103, 'M_t = 0', C.soft)); },
    out: v => !v.M ? t('No torque: nothing flows.', 'Fără moment: nimic nu curge.') : t(`τ goes around the wall ${v.M > 0 ? 'counterclockwise' : 'clockwise'}, the same way as ${sub('M', 't')}.`, `τ merge prin perete ${v.M > 0 ? 'în sens trigonometric' : 'în sensul acelor de ceas'}, ca ${sub('M', 't')}.`),
  };
  V['24.2'] = {
    h: 196, c: [range('s', ['Glass at', 'Lupa'], 0, 100, 2, 12, () => '')], play: [{ s: 12 }, { s: 38 }, { s: 62 }, { s: 88 }],
    draw(v) { const x = 34, y = 50, w = 124, h = 96, q = at(x, y, w, h, v.s / 100 * 440), [dx, dy] = q.d, cx = 284, cy = 98, n = [-dy, dx];
      let g = box(x, y, w, h, [14, 14, 14, 14]) + mid(x, y, w, h) + circle(...q.p, 16, 'none', C.ink, 2.4) + line(q.p[0] + 16, q.p[1], cx - 80, cy, C.soft, 1.1, '4 3') + circle(cx, cy, 80, '#fff', C.ink, 2.4);
      const P = (a, b) => [cx + dx * a + n[0] * b, cy + dy * a + n[1] * b];
      g += poly([P(-68, -32), P(68, -32), P(68, 32), P(-68, 32)], C.body, 'none') + line(...P(-68, -32), ...P(68, -32), C.edge, 2.4) + line(...P(-68, 32), ...P(68, 32), C.edge, 2.4) + line(...P(-68, 0), ...P(68, 0), C.soft, 1.2, '6 3 2 3');
      for (const b of [-22, -7, 8, 23]) for (const a of [-27, 27]) g += along(P(a, b), q.d, 40, C.tau, 2.2);
      return g + say(96, 188, t('the tube', 'tubul'), C.soft, 'middle', 13) + say(cx, 194, t('the wall, enlarged', 'peretele, mărit'), C.soft, 'middle', 13); },
    out: v => t('τ is parallel to the middle line and <b>equal</b> across the thickness t.', 'τ este paralelă cu linia mediană și <b>egală</b> pe toată grosimea t.'),
  };
  V['24.3'] = { // middle line 200 × 100 mm, M_t = 4 kN·m → τ·t = 4e6 / 40000 = 100 N/mm
    h: 205, c: [range('t', ['Bottom t', 't jos'], 5, 20, 1, 6, v => nf(v.t) + ' mm')], more: { p: 0 }, play: [{ t: 10, p: 0 }, { p: 1 }, { t: 5, p: 2 }, { p: 3 }, { t: 20, p: 4 }, { t: 6, p: 5 }],
    draw(v) { const x = 90, y = 40, w = 200, h = 100, k = 2, T = [10, 10, v.t, 10]; let g = box(x, y, w, h, T.map(a => a * k)) + mid(x, y, w, h);
      // dots keep the same flow: where the wall is thinner they are farther apart and faster
      const len = [w, h, w, h], order = [1, 0, 3, 2], time = order.map(i => len[i] * T[i] / 10), total = time.reduce((a, b) => a + b, 0);
      for (let n = 0; n < 24; n++) { let u = ((n / 24 + v.p / 6) % 1) * total, s = 0, j = 0; while (j < 3 && u > time[j]) { u -= time[j]; s += len[order[j]]; j++; } const q = at(x, y, w, h, s + u * 10 / T[order[j]]); g += dot(...q.p, 3, C.neg); }
      sides(x, y, w, h).forEach(([p, d], i) => { const tau = 100 / T[i], L = tau * 4, o = [[0, -1], [1, 0], [0, 1], [-1, 0]][i], m = T[i] + 11; g += along([p[0] + o[0] * m, p[1] + o[1] * m], d, L, C.tau, 3.4); });
      return g + say(190, 96, `τ = ${nf(10)} MPa`, C.tau, 'middle', 14) + say(190, 198, `τ = ${nf(100 / v.t, 1)} MPa`, C.sig, 'middle', 16); },
    out: v => `τ·t: ${nf(10)} × 10 = ${nf(100 / v.t, 1)} × ${nf(v.t)} = <b>100 N/mm</b>`,
  };
  V['24.4'] = { // middle line 200 × 100 mm, τ·t = 100 N/mm, ds = 20 mm
    h: 205, c: [range('s', ['Piece', 'Porțiunea'], 0, 29, 1, 3, () => ''), range('o', ['Point O', 'Punctul O'], -60, 60, 10, 0, v => nf(v.o, 0, 1) + ' mm')], play: [{ s: 2, o: 0 }, { s: 9 }, { s: 17 }, { s: 24 }, { o: -60 }, { s: 3, o: 0 }],
    at(v) { const q = at(0, 0, 200, 100, v.s * 20 + 10), O = [100 + v.o, 50]; return { ...q, O, h: q.i % 2 ? Math.abs(q.p[0] - O[0]) : Math.abs(q.p[1] - O[1]) }; },
    draw(v) { const x = 80, y = 46, k = 1.1, q = this.at(v), S = p => [x + p[0] * k, y + p[1] * k], p = S(q.p), O = S(q.O), [dx, dy] = q.d, foot = q.i % 2 ? [p[0], O[1]] : [O[0], p[1]];
      let g = box(x, y, 220, 110, [16, 16, 16, 16]) + mid(x, y, 220, 110) + line(...[-80, 80].flatMap(e => [Math.max(4, Math.min(376, p[0] + dx * e)), Math.max(28, Math.min(201, p[1] + dy * e))]), C.soft, 1, '3 3') + line(...O, ...foot, C.mov, 2.4, '6 4') + poly([O, [p[0] - dx * 11, p[1] - dy * 11], [p[0] + dx * 11, p[1] + dy * 11]], C.mov, C.mov, 1, '', .18);
      g += line(p[0] - dx * 11, p[1] - dy * 11, p[0] + dx * 11, p[1] + dy * 11, C.ink, 8) + arrow(...p, p[0] + dx * 46, p[1] + dy * 46, C.tau, 4) + dot(...O, 4, C.ink) + say(O[0] - 9, O[1] + 18, 'O', C.ink) + say((O[0] + foot[0]) / 2 + (q.i % 2 ? 0 : 12), (O[1] + foot[1]) / 2 + (q.i % 2 ? -7 : 5), q.h > 12 ? 'h' : '', C.mov, 'middle', 17);
      return g + say(190, 18, '(τt)·ds = 100 N/mm × 20 mm = 2 kN', C.tau, 'middle', 14); },
    out(v) { const q = this.at(v); return `h = ${nf(q.h)} mm · ${t('turning effect', 'moment')} 2 kN × ${nf(q.h)} mm = <b>${nf(2 * q.h)} N·m</b>`; },
  };
  V['24.5'] = { // the same box, point O inside, perimeter 600 mm in pieces of 25 mm
    h: 205, c: [range('n', ['Pieces', 'Porțiuni'], 0, 24, 1, 10, v => nf(v.n) + ' / 24'), range('o', ['Point O', 'Punctul O'], -60, 60, 10, -20, v => nf(v.o, 0, 1) + ' mm')], play: [{ n: 0, o: -20 }, { n: 24 }, { o: 60 }, { o: -20 }],
    area(v) { const O = [100 + v.o, 50]; let a = 0; for (let i = 0; i < v.n; i++) { const q = at(0, 0, 200, 100, i * 25 + 12.5); a += 25 * (q.i % 2 ? Math.abs(q.p[0] - O[0]) : Math.abs(q.p[1] - O[1])) / 2; } return a; },
    draw(v) { const x = 80, y = 36, k = 1.1, O = [x + (100 + v.o) * k, y + 50 * k], S = s => { const q = at(0, 0, 200, 100, s).p; return [x + q[0] * k, y + q[1] * k]; };
      let g = box(x, y, 220, 110, [14, 14, 14, 14], '#e3cd9c');
      for (let i = 0; i < v.n; i++) g += poly([O, S(i * 25), S(i * 25 + 25)], i % 2 ? '#9fc77a' : '#c5dfab', C.tau, 1);
      return g + mid(x, y, 220, 110) + dot(...O, 4, C.ink) + say(O[0], O[1] + 19, 'O', C.ink) + say(190, 190, v.n === 24 ? t('the whole area inside the middle line', 'toată aria din linia mediană') : '', C.tau, 'middle', 14); },
    out(v) { const a = this.area(v); return `Σ h·ds = 2 × ${nf(a)} = <b>${nf(2 * a)} mm²</b>${v.n === 24 ? ` = Ω = 2 × 200 × 100` : ''}`; },
  };
  V['24.6'] = { // height 100 mm, t = 5 mm, M_t = 2 kN·m
    h: 190, c: [range('b', ['Width', 'Lățimea'], 90, 250, 10, 120, v => nf(v.b) + ' mm')], play: [{ b: 90 }, { b: 250 }, { b: 120 }],
    draw(v) { const w = v.b * 1.2, x = 190 - w / 2, y = 30, h = 120, tau = 2000 / v.b; let g = rect(x, y, w, h, C.tau, 'none', 0, '', .12) + box(x, y, w, h, [10, 10, 10, 10]).replace(new RegExp(`fill="${BG}"`), 'fill="#e4efd9"');
      for (const [p, d] of sides(x, y, w, h)) g += along(p, d, tau * 1.15, C.tau, 3.6);
      return g + say(190, 86, 'Ω = 2 A_int', C.ink, 'middle', 15) + say(190, 114, nf(tau, 1) + ' MPa', C.tau, 'middle', 18) + say(190, 180, `b = ${nf(v.b)} mm`, C.soft, 'middle', 14); },
    out: v => `Ω = 2 × ${nf(v.b)} × 100 = ${nf(200 * v.b)} mm² · τ = ${sub('M', 't')}/(t·Ω) = <b>${nf(2000 / v.b, 1)} MPa</b>`,
  };
  V['24.7'] = { // middle line 200 × 100 mm, M_t = 4 kN·m → τ·t = 100 N/mm
    h: 220, c: [range('t', ['Left t', 't stânga'], 3, 14, 1, 4, v => nf(v.t) + ' mm')], play: [{ t: 14 }, { t: 3 }, { t: 4 }],
    draw(v) { const x = 90, y = 56, w = 200, h = 100, T = [8, 10, 6, v.t], min = Math.min(...T), O = [[0, -1], [1, 0], [0, 1], [-1, 0]]; let g = box(x, y, w, h, T.map(a => a * 1.6));
      const C4 = [[[x, y], [x + w, y]], [[x + w, y], [x + w, y + h]], [[x, y + h], [x + w, y + h]], [[x, y], [x, y + h]]];
      C4.forEach(([a, b], i) => { const [ox, oy] = O[i], off = T[i] * .8 + 3, H = 100 / T[i] * 1.1, P = (p, d) => [p[0] + ox * d, p[1] + oy * d], c = T[i] === min ? C.sig : C.tau;
        g += poly([P(a, off), P(b, off), P(b, off + H), P(a, off + H)], c, c, 1.6, '', .3); });
      const lab = (i, X, Y, a) => say(X, Y, `t = ${nf(T[i])}`, T[i] === min ? C.sig : C.ink, a, 14) + say(X, Y + 17, `τ = ${nf(100 / T[i], 1)}`, T[i] === min ? C.sig : C.tau, a, 14);
      return g + lab(0, 190, y + 24, 'middle') + lab(2, 190, y + h - 30, 'middle') + lab(1, x + w - 16, y + h / 2 - 4, 'end') + lab(3, x + 18, y + h / 2 - 4, 'start'); },
    out: v => { const m = Math.min(8, 10, 6, v.t); return `${sub('τ', 'max')} = 100 / ${nf(m)} = <b>${nf(100 / m, 1)} MPa</b> · ${t('in the thinnest wall', 'în peretele cel mai subțire')}`; },
  };
  V['24.8'] = { // middle line 200 × 100 mm, M_t = 4 kN·m
    h: 205, c: [pick('w', '', [['in', 'Inner', 'Interior'], ['mid', 'Middle', 'Median'], ['out', 'Outer', 'Exterior']]), range('t', 't', 4, 30, 2, 20, v => nf(v.t) + ' mm')], play: [{ w: 'in', t: 24 }, { w: 'out' }, { w: 'mid' }, { t: 4 }, { t: 20 }],
    area: v => { const d = v.w === 'in' ? -v.t : v.w === 'out' ? v.t : 0; return { d, A: (200 + d) * (100 + d) }; },
    draw(v) { const x = 66, y = 40, k = 1.25, T = v.t * k, { d } = this.area(v), c = v.w === 'mid' ? C.tau : C.sig, e = d * k / 2;
      return box(x, y, 250, 125, [T, T, T, T]) + rect(x - e, y - e, 250 + 2 * e, 125 + 2 * e, c, c, 2.6, '', .25) + mid(x, y, 250, 125) + say(191, 98, 'A', c, 'middle', 24) + say(191, 122, v.w === 'mid' ? t('correct', 'corect') : t('wrong', 'greșit'), c, 'middle', 16); },
    out(v) { const { d, A } = this.area(v); return `A = ${nf(200 + d)} × ${nf(100 + d)} = ${nf(A)} mm² · τ = ${sub('M', 't')}/(2At) = <b>${nf(4e6 / (2 * A * v.t), 1)} MPa</b>`; },
  };
  V['24.9'] = { // other walls 10 mm, M_t = 4 kN·m, G = 81000 MPa
    h: 222, c: [range('t', ['Bottom t', 't jos'], 2, 20, 1, 5, v => nf(v.t) + ' mm')], play: [{ t: 20 }, { t: 2 }, { t: 5 }],
    at: v => { const parts = [20, 10, 200 / v.t, 10], S = parts.reduce((a, b) => a + b, 0), It = 40000 ** 2 / S; return { parts, S, It, th: 4e6 / (G * It) * 180 / Math.PI * 1000 }; },
    draw(v) { const { parts, S, th } = this.at(v), col = [C.soft, C.edge, C.mov, C.line], x = 34, y = 30, w = 160, h = 80, T = [10, 10, v.t, 10].map(a => a * 1.1);
      let g = box(x, y, w, h, T) + sides(x, y, w, h).map(([p], i) => i === 0 ? rect(x, y - 2, w, 4, col[0], 'none') : i === 1 ? rect(x + w - 2, y, 4, h, col[1], 'none') : i === 2 ? rect(x, y + h - 2, w, 4, col[2], 'none') : rect(x - 2, y, 4, h, col[3], 'none')).join('');
      const a = th * 250; g += circle(300, 68, 46, '#fbf2de') + line(300, 68, 300, 22, C.soft, 1.2, '3 3') + line(300, 68, 300 - 46 * Math.sin(rad(a)), 68 - 46 * Math.cos(rad(a)), C.mov, 3) + arc(300, 68, 28, 90, 90 + a, C.mov, 2.4) + say(300, 134, nf(th, 3) + ' °/m', C.mov, 'middle', 16) + say(372, 14, t('drawn 250×', 'desenat 250×'), C.soft, 'end', 13);
      let X = 24; for (const i of [0, 1, 2, 3]) { const W = parts[i] * 2.3; g += rect(X, 162, W, 24, col[i], '#fff', 1.4) + (W > 26 ? say(X + W / 2, 179, nf(parts[i], parts[i] % 1 ? 1 : 0), '#fff', 'middle', 13) : ''); X += W; }
      return g + say(24, 154, 'h / t', C.ink, 'start', 14) + say(24, 213, `∮ds/t = ${nf(S, 1)}`, C.ink, 'start', 15); },
    out(v) { const { S, It, th } = this.at(v); return `${sub('I', 't')} = Ω²/∮ds/t = 40000²/${nf(S, 1)} = ${nf(It / 1e4)} cm⁴ · θ = <b>${nf(th, 3)} °/m</b>`; },
  };
  V['24.10'] = { // Ω = 40000 mm², R_s = 120 MPa
    h: 190, c: [pick('w', '', [['v', 'Verification', 'Verificare'], ['d', 'Design', 'Dimensionare'], ['c', 'Capacity', 'Efort capabil']]), range('M', 'M_t', 4, 40, 2, 24, v => v.w === 'c' ? '?' : nf(v.M) + ' kN·m'), range('t', 't_min', 2, 10, 1, 6, v => v.w === 'd' ? '?' : nf(v.t) + ' mm')],
    play: [{ w: 'v', M: 24, t: 6 }, { t: 3 }, { w: 'd' }, { M: 40 }, { w: 'c' }, { t: 9 }, { t: 6 }],
    at: v => { const T = v.w === 'd' ? v.M * 1e6 / (40000 * 120) : v.t, M = v.w === 'c' ? T * 40000 * 120 / 1e6 : v.M; return { T, M, tau: M * 1e6 / (T * 40000) }; },
    draw(v) { const { T, M, tau } = this.at(v), x = 64, y = 40, w = 160, h = 90, p = T * 2.2, B = 160, Y = s => B - s * .8, bad = tau > 120.05, hh = Math.min(tau, 165) * .8;
      let g = box(x, y, w, h, [p, p, p, p], v.w === 'd' ? '#f3c98a' : C.body);
      g += couple(x + w / 2, y + h / 2, 22, 1, v.w === 'c' ? C.mov : C.tau, 2 + M / 10) + say(x + w / 2, y + h / 2 + 5, v.w === 'c' ? '?' : 'M_t', v.w === 'c' ? C.mov : C.tau, 'middle', 15) + say(x + w / 2, y + h + 34, v.w === 'd' ? 't = ?' : 't', v.w === 'd' ? C.mov : C.ink, 'middle', 16);
      return g + rect(280, B - hh, 34, hh, bad ? C.sig : C.tau, 'none') + rect(280, Y(165), 34, B - Y(165), 'none', C.ink, 1.2) + line(268, Y(120), 326, Y(120), C.ink, 2.4) + say(332, Y(120) + 5, t('R_s', 'R_f'), C.ink, 'start') + say(297, 182, 'τ_max', bad ? C.sig : C.tau, 'middle', 15); },
    out(v) { const { T, M, tau } = this.at(v); return v.w === 'v' ? `τ = ${sub('M', 't')}/(tΩ) = <b>${nf(tau)} MPa</b> ${tau <= 120.05 ? '≤' : '&gt;'} ${R()} = 120 → ${tau <= 120.05 ? t('it holds', 'rezistă') : t('it does not hold', 'nu rezistă')}` : v.w === 'd' ? `${sub('t', 'min')} ≥ ${sub('M', 't')}/(Ω${R()}) = ${nf(v.M)}·10⁶/(40000·120) = <b>${nf(T, 2)} mm</b>` : `${sub('M', 't,cap')} = ${sub('t', 'min')}·Ω·${R()} = ${nf(T)}·40000·120 = <b>${nf(M, 1)} kN·m</b>`; },
  };
  V['24.11'] = {
    h: 196, c: [pick('w', '', [['o', 'Open', 'Deschis'], ['c', 'Closed', 'Închis']]), range('M', 'M_t', 0, 100, 5, 70, v => nf(v.M) + ' %')], play: [{ w: 'o', M: 0 }, { M: 100 }, { w: 'c', M: 0 }, { M: 100 }, { M: 70 }],
    draw(v) { const o = v.w === 'o', k = v.M / 100, x = 40, y = 50, s = 96, x0 = 204, x1 = 350, ym = 98, H = 40;
      let g = box(x, y, s, s, [16, 16, 16, 16]) + mid(x, y, s, s) + (o ? rect(x + s - 9, y + s / 2 - 6, 18, 12, BG, 'none') + line(x + s - 9, y + s / 2 - 6, x + s + 9, y + s / 2 - 6, C.edge) + line(x + s - 9, y + s / 2 + 6, x + s + 9, y + s / 2 + 6, C.edge) : '') + rect(x + s / 2 - 12, y - 11, 24, 22, 'none', C.ink, 2.2) + line(x + s / 2 + 12, y - 11, x0, ym - H, C.soft, 1.1, '4 3');
      g += rect(x0, ym - H, x1 - x0, 2 * H, C.body, 'none') + line(x0, ym - H, x1, ym - H, C.edge, 2.4) + line(x0, ym + H, x1, ym + H, C.edge, 2.4) + line(x0, ym, x1, ym, C.soft, 1.2, '6 3 2 3');
      const X = (x0 + x1) / 2, L = 62 * k;
      if (k > .03) for (const q of [-1, -.6, -.2, .2, .6, 1]) { const a = o ? -L * q * -1 : -L * .7; g += arrow(X, ym + q * H * .9, X + a, ym + q * H * .9, C.tau, 2.4); }
      if (k > .03) g += o ? path([[X - L, ym - H * .9], [X + L, ym + H * .9]], C.tau, 2) : line(X - L * .7, ym - H * .9, X - L * .7, ym + H * .9, C.tau, 2);
      return g + line(X, ym - H - 5, X, ym + H + 5, C.ink, 1.6) + say(88, 182, o ? t('slit tube', 'tub crăpat') : t('closed tube', 'tub închis'), C.soft, 'middle', 14) + say(277, 160, t('across the top wall', 'pe grosimea peretelui'), C.soft, 'middle', 13) + say(277, 34, o ? t('zero in the middle', 'zero la mijloc') : t('the same all across', 'aceeași peste tot'), C.tau, 'middle', 14); },
    out: v => v.M < 3 ? t('no stress', 'fără tensiune') : v.w === 'o' ? t('Open: τ is <b>linear</b> and turns back: the two faces pull opposite ways.', 'Deschis: τ e <b>liniară</b>, cu sensuri opuse pe cele două fețe.') : t('Closed: τ is <b>constant</b> and flows one way around the tube.', 'Închis: τ e <b>constantă</b> și curge într-un singur sens pe tot tubul.'),
  };
  V['24.12'] = { // same torque: twist of the cut tube = 3 (r/t)² × twist of the closed one (drawn: closed 0.15°)
    h: 215, c: [range('k', 'r / t', 5, 20, 1, 10, v => nf(v.k))], play: [{ k: 5 }, { k: 20 }, { k: 10 }],
    draw(v) { const x0 = 56, x1 = 266, Rr = 36, P = (x, cy, q) => [x - .3 * Rr * Math.cos(rad(q)), cy + Rr * Math.sin(rad(q))];
      const tube = (cy, f, cut) => { let g = rect(x0, cy - Rr, x1 - x0, 2 * Rr);
        for (let i = 0; i < 8; i++) { let part = []; const red = cut && i === 0, draw = () => { if (part.length > 1) g += path(part, red ? C.sig : C.edge, red ? 3.6 : 1.2); part = []; }; for (let k = 0; k <= 50; k++) { const s = k / 50, q = i * 45 - 40 + f * s; if (Math.cos(rad(q)) >= 0) part.push(P(mix(x0, x1, s), cy, q)); else draw(); } draw(); }
        g += `<ellipse cx="${x1}" cy="${cy}" rx="${.3 * Rr}" ry="${Rr}" fill="#fbf2de" stroke="${C.edge}" stroke-width="3"/><ellipse cx="${x1}" cy="${cy}" rx="${.22 * Rr}" ry="${.78 * Rr}" fill="#e3cd9c" stroke="${C.edge}" stroke-width="1"/>`;
        const a = dot(326, cy, 0, 'none') + circle(336, cy, 30, '#fbf2de') + line(336, cy, 336, cy - 30, C.soft, 1.2, '3 3') + line(336, cy, 336 - 30 * Math.sin(rad(f)), cy - 30 * Math.cos(rad(f)), C.mov, 3) + arc(336, cy, 18, 90, 90 + f, C.mov, 2.4);
        return g + a; };
      const f = .15 * 3 * v.k ** 2;
      return wall(x0, 16, 100) + wall(x0, 116, 200) + tube(58, .15, false) + tube(158, f, true) + say(62, 15, t('closed', 'închis'), C.ink, 'start', 14) + say(62, 115, t('cut along its length', 'tăiat în lung'), C.sig, 'start', 14); },
    out: v => `3·(r/t)² = 3 × ${nf(v.k)}² = <b>${nf(3 * v.k ** 2)}</b> ${t('times more twist for the cut tube', 'ori mai multă rotire la tubul tăiat')}`,
  };
});
VIZ.add((V, { C, r, t, nf, sub, rad, line, path, poly, rect, circle, dot, arrow, arc, say, ceil, floor, dim, curve, stress, fade, turn, axes, range, pick }) => {
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), AX = ['x', 'y', 'z'];
  // stresses on the four sides of a small square seen from the side (x right, z down), turned by a from x towards z; computed from the tensor, so directions are always right
  const el = (x, y, S, a, sx, sz, q, k = .5) => {
    const c = Math.cos(rad(a)), s = Math.sin(rad(a)), H = S / 2, R = (u, w) => [x + u * c - w * s, y + u * s + w * c]; let g = poly([R(-H, -H), R(H, -H), R(H, H), R(-H, H)]);
    for (const n of [[c, s], [-s, c], [-c, -s], [s, -c]]) {
      const p = [sx * n[0] + q * n[1], q * n[0] + sz * n[1]], m = p[0] * n[0] + p[1] * n[1], e = [p[0] - m * n[0], p[1] - m * n[1]], T = Math.hypot(...e), at = d => [x + n[0] * (H + d), y + n[1] * (H + d)], L = Math.abs(m) * k, b = at(6);
      if (L > 3) g += m > 0 ? arrow(...at(12), ...at(12 + L), C.sig, 2.6) : arrow(...at(12 + L), ...at(12), C.neg, 2.6);
      if (T * k > 2) g += arrow(b[0] - e[0] * k / 2, b[1] - e[1] * k / 2, b[0] + e[0] * k / 2, b[1] + e[1] * k / 2, C.tau, 2.6);
    }
    return g;
  };
  const at = (a, sx, sz, q) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [sx * c * c + sz * s * s + 2 * q * s * c, (sx - sz) * s * c - q * (c * c - s * s)]; };
  const mat = (x, y, f, w = 48, h = 36) => AX.map((a, i) => AX.map((b, j) => { const z = f(a, b) || {}; return (z.fill ? rect(x + j * w + 3, y + i * h + 3, w - 6, h - 6, z.fill, 'none', 0, '', .22) : '') + fade(z.o ?? 1, say(x + (j + .5) * w, y + (i + .5) * h + 5, (a === b ? 'σ_' + a : 'τ_' + a + b), a === b ? C.sig : C.tau, 'middle', 17)); }).join('')).join('') + path([[x + 6, y - 4], [x - 2, y - 4], [x - 2, y + 3 * h + 4], [x + 6, y + 3 * h + 4]], C.ink, 1.8) + path([[x + 3 * w - 6, y - 4], [x + 3 * w + 2, y - 4], [x + 3 * w + 2, y + 3 * h + 4], [x + 3 * w - 6, y + 3 * h + 4]], C.ink, 1.8);
  const U = { x: [88, 0], y: [-38, 28], z: [0, 88] }, Q = (x0, y0) => (x, y, z) => [x0 + x * U.x[0] + y * U.y[0] + z * U.z[0], y0 + x * U.x[1] + y * U.y[1] + z * U.z[1]];
  const small = (x, y) => arrow(x, y, x + 34, y, C.soft, 1.4) + say(x + 42, y + 5, 'x', C.soft) + arrow(x, y, x, y + 30, C.soft, 1.4) + say(x, y + 45, 'z', C.soft);

  V['25.1'] = {
    h: 218, c: [pick('n', ['Face ⟂', 'Fața ⟂'], AX.map(a => [a, a, a]))], more: { w: 0 }, play: [{ n: 'x', w: 0 }, { w: 1 }, { n: 'y', w: 0 }, { w: 1 }, { n: 'z', w: 0 }, { w: 1 }, { n: 'x', w: 0 }, { w: 1 }],
    draw(v) {
      const q = Q(66, 78), c = { x: [(a, b) => q(1, a, b)], y: [(a, b) => q(a, 1, b)], z: [(a, b) => q(a, b, 0)] }, F = n => { const f = c[n][0]; return poly([f(0, 0), f(1, 0), f(1, 1), f(0, 1)], n === v.n ? '#f3c98a' : n === 'y' ? C.body : '#eddcb6', C.edge, 1.5); }, m = c[v.n][0](.5, .5), up = v.n === 'z' ? -1 : 1;
      let g = F('z') + F('x') + F('y');
      for (const d of AX) { const u = U[d], k = up * (d === v.n ? (d === 'y' ? 46 : 58) : d === 'y' ? 44 : 38) / Math.hypot(...u), e = [m[0] + u[0] * k, m[1] + u[1] * k], col = d === v.n ? C.sig : C.tau, o = (d === 'x' ? 19 : 14) / Math.hypot(...u) * up; g += arrow(...m, ...e, col, 3.2) + say(e[0] + u[0] * o + (d === 'y' ? up * -5 : 0), e[1] + u[1] * o + (d === 'z' ? 7 : 5), d === v.n ? 'σ_' + d : 'τ_' + v.n + d, col, 'middle', 15); }
      return g + mat(222, 44, (a, b) => ({ o: a === v.n ? 1 : .35, fill: a === v.n ? '#e8a33a' : '' })) + say(296, 180, t('one row = one face', 'un rând = o față'), C.soft, 'middle', 13);
    },
    out: v => `${t('face perpendicular to', 'fața perpendiculară pe')} ${v.n}: ${AX.map(d => d === v.n ? sub('σ', d) : sub('τ', v.n + d)).join(', ')}`,
  };
  V['25.2'] = {
    h: 205, c: [range('b', 'τ<sub>zx</sub>', 0, 60, 5, 60, v => nf(v.b) + ' MPa')], play: [{ b: 0 }, { b: 30 }, { b: 60 }],
    draw(v) {
      const x = 100, y = 98, S = 74, a = (60 - v.b) * -.5, H = S / 2, k = .95, A = 60 * k / 2, B = v.b * k / 2; let g = rect(x - H, y - H, S, S, 'none', C.soft, 1.3, '5 4');
      g += turn(a, x, y, rect(x - H, y - H, S, S) + arrow(x + H + 8, y - A, x + H + 8, y + A, C.tau, 3) + arrow(x - H - 8, y + A, x - H - 8, y - A, C.tau, 3) + arrow(x - B, y + H + 8, x + B, y + H + 8, C.tau, 3) + arrow(x + B, y - H - 8, x - B, y - H - 8, C.tau, 3)) + (v.b < 58 ? arc(x, y, 16, 60, -200, C.mov, 2.6, 1) : '');
      const same = v.b > 58, P = { xy: '#4b8412', yx: '#4b8412', xz: '#b86400', zx: '#b86400', yz: '#7a3fa0', zy: '#7a3fa0' };
      return g + mat(222, 34, (a, b) => ({ fill: same && a !== b ? P[a + b] : '' })) + say(296, 170, same ? '9 → 6' : '9', C.ink, 'middle', 19);
    },
    out: v => v.b > 58 ? t(`Equal: it stands still. ${sub('τ', 'zx')} = ${sub('τ', 'xz')}, so 3 of the 9 are copies.`, `Egale: stă pe loc. ${sub('τ', 'zx')} = ${sub('τ', 'xz')}, deci 3 din cele 9 se repetă.`) : t(`${sub('τ', 'xz')} = 60, ${sub('τ', 'zx')} = ${nf(v.b)}: not equal, so the cube would spin.`, `${sub('τ', 'xz')} = 60, ${sub('τ', 'zx')} = ${nf(v.b)}: nu sunt egale, deci cubul s-ar roti.`),
  };
  { // σx = 70, σz = 10, τxz = 30: principal directions at 22.5° and 112.5°
    const s0 = [70, 10, 30];
    V['25.3'] = {
      h: 226, c: [range('a', ['Turn', 'Rotește'], 0, 90, .5, 22.5, v => nf(v.a, v.a % 1 ? 1 : 0) + '°')], play: [{ a: 0 }, { a: 90 }, { a: 22.5 }],
      draw(v) {
        const [s, q] = at(v.a, ...s0), X = 254, Y = 136, k = 1.15, ok = Math.abs(q) < 1, bar = (i, z, c, l) => rect(X + i * 58, z > 0 ? Y - z * k : Y, 34, Math.abs(z) * k, c, 'none', 0, '', .75) + say(X + 17 + i * 58, z > 0 ? Y + 18 : Y - 8, l, c, 'middle', 16), c = Math.cos(rad(v.a)), z = Math.sin(rad(v.a)), f = [112 + 31 * c, 112 + 31 * z];
        return el(112, 112, 62, v.a, ...s0, .6) + line(f[0] + 31 * z, f[1] - 31 * c, f[0] - 31 * z, f[1] + 31 * c, C.ink, 4) + (ok ? circle(112, 112, 21, 'none', C.plas, 2.4) : '') + line(X - 12, Y, 372, Y, C.ink, 1.5) + bar(0, s, C.sig, 'σ') + (ok ? say(X + 76, Y - 8, 'τ = 0', C.plas, 'middle', 15) : bar(1, q, C.tau, 'τ')) + small(20, 172);
      },
      out(v) { const [s, q] = at(v.a, ...s0); return `σ = ${nf(s)} · τ = ${nf(Math.abs(q) < .5 ? 0 : q)} MPa${Math.abs(q) < 1 ? ` · <b>${t('principal faces', 'fețe principale')}</b>` : ''}`; },
    };
  }
  V['25.4'] = {
    h: 212, c: [range('a', ['Pull →', 'Trage →'], -100, 100, 10, 80, v => nf(v.a, 0, 1)), range('b', ['Pull ↙', 'Trage ↙'], -100, 100, 10, 30, v => nf(v.b, 0, 1)), range('c', ['Pull ↓', 'Trage ↓'], -100, 100, 10, -60, v => nf(v.c, 0, 1))],
    play: [{ a: 80, b: 30, c: -60 }, { a: -20 }, { c: 60 }, { a: 80, c: -60 }],
    names(v) { const s = [['a', v.a], ['b', v.b], ['c', v.c]].sort((x, y) => y[1] - x[1]); return Object.fromEntries(s.map((x, i) => [x[0], 'σ_' + (i + 1)])); },
    draw(v) {
      const q = Q(118, 44), nm = this.names(v), n = { a: [1, .5, .5, 'x'], b: [.5, 1, .5, 'y'], c: [.5, .5, 1, 'z'] }; let g = poly([q(0, 0, 0), q(1, 0, 0), q(1, 1, 0), q(0, 1, 0)], '#fbf2de') + poly([q(1, 0, 0), q(1, 1, 0), q(1, 1, 1), q(1, 0, 1)], '#eddcb6') + poly([q(0, 1, 0), q(1, 1, 0), q(1, 1, 1), q(0, 1, 1)]);
      for (const k of ['a', 'b', 'c']) { const [x, y, z, d] = n[k], m = q(x, y, z), u = U[d], L = Math.abs(v[k]) * .36, o = 1 / Math.hypot(...u), P = l => [m[0] + u[0] * o * l, m[1] + u[1] * o * l], far = P(L + 17); if (L > 3) g += (v[k] > 0 ? arrow(...m, ...P(L), C.sig, 3.6) : arrow(...P(L), ...m, C.neg, 3.6)); g += say(far[0] + (d === 'z' ? 16 : 0), far[1] + (d === 'z' ? -6 : 5), nm[k], v[k] < 0 ? C.neg : C.sig, 'middle', 16); }
      const Y = s => 102 - s * .78; g += line(300, 14, 300, 190, C.ink, 1.6) + line(294, 102, 306, 102, C.ink, 1.6) + say(290, 107, '0', C.soft, 'end', 13); const o = ['a', 'b', 'c'].map(k => [nm[k], v[k]]).sort((x, y) => y[1] - x[1]); const y = o.map(z => Y(z[1]) + 5); y[1] = Math.max(y[1], y[0] + 19); y[2] = Math.min(194, Math.max(y[2], y[1] + 19)); y[1] = Math.min(y[1], y[2] - 19); y[0] = Math.min(y[0], y[1] - 19);
      o.forEach(([l, s], i) => { g += dot(300, Y(s), 4.5, s < 0 ? C.neg : C.sig) + say(312, y[i], l, s < 0 ? C.neg : C.sig, 'start', 15); });
      return g;
    },
    out(v) { const s = [v.a, v.b, v.c].sort((x, y) => y - x); return `${sub('σ', 1)} = ${nf(s[0], 0, 1)} · ${sub('σ', 2)} = ${nf(s[1], 0, 1)} · ${sub('σ', 3)} = ${nf(s[2], 0, 1)} MPa`; },
  };
  V['25.5'] = {
    h: 215, c: [range('a', ['Turn left / right', 'Stânga / dreapta'], 30, 60, 1, 42, v => nf(v.a) + '°'), range('b', ['Tilt', 'Înclină'], 22, 46, 1, 35, v => nf(v.b) + '°')], play: [{ a: 42, b: 35 }, { a: 60 }, { a: 30 }, { a: 42 }, { b: 46 }, { b: 22 }, { b: 35 }],
    n: v => [Math.cos(rad(v.b)) * Math.cos(rad(v.a)), Math.cos(rad(v.b)) * Math.sin(rad(v.a)), Math.sin(rad(v.b))],
    draw(v) {
      const N = this.n(v), d = .52, u = [[96, 0], [-52, 38], [0, 96]], q = (x, y, z) => [92 + x * u[0][0] + y * u[1][0] + z * u[2][0], 50 + x * u[0][1] + y * u[1][1] + z * u[2][1]], A = q(d / N[0], 0, 0), B = q(0, d / N[1], 0), D = q(0, 0, d / N[2]), O = q(0, 0, 0), m = [(A[0] + B[0] + D[0]) / 3, (A[1] + B[1] + D[1]) / 3], e = q(...N), L = 62 / Math.hypot(e[0] - O[0], e[1] - O[1]), tip = [m[0] + (e[0] - O[0]) * L, m[1] + (e[1] - O[1]) * L];
      let g = poly([O, A, B], '#fbf2de') + poly([O, A, D], '#eddcb6') + poly([O, B, D], '#f0e1bd') + poly([A, B, D], '#f3c98a', C.edge, 1.8, '', .82) + say(A[0] + 11, A[1] + 5, 'x', C.soft, 'middle', 14) + say(B[0] - 4, B[1] + 18, 'y', C.soft, 'middle', 14) + say(D[0], D[1] + 17, 'z', C.soft, 'middle', 14) + arrow(...m, ...tip, C.ink, 3.4) + say(tip[0] + 12, tip[1] + 5, 'n', C.ink, 'middle', 17);
      [['l', 'x'], ['m', 'y'], ['n', 'z']].forEach(([a, b], i) => { const y = 40 + i * 48; g += rect(262, y, 96, 13, '#e6ebf1', 'none', 0) + rect(262, y, 96 * N[i], 13, C.mov, 'none', 0) + say(254, y + 12, a, C.ink, 'end', 16) + say(262, y - 5, t('towards ', 'spre ') + b, C.soft, 'start', 13); });
      return g;
    },
    out(v) { const N = this.n(v); return `l = ${nf(N[0], 2)} · m = ${nf(N[1], 2)} · n = ${nf(N[2], 2)} · l² + m² + n² = <b>1</b>`; },
  };
  V['25.6'] = { // roots 80, 30 and −40 MPa
    h: 210, c: [range('s', ['Try σ', 'Încearcă σ'], -60, 100, 1, 30, v => nf(v.s, 0, 1))], play: [{ s: -60 }, { s: -40 }, { s: 30 }, { s: 80 }, { s: 100 }, { s: 30 }], f: s => (s - 80) * (s - 30) * (s + 40),
    draw(v) {
      const X = s => 40 + (s + 60) * 2, Y = f => 108 - clamp(f, -230000, 230000) * .00042, y = Y(this.f(v.s)), R = [[-40, 'σ_3'], [30, 'σ_2'], [80, 'σ_1']], hit = R.find(r => Math.abs(r[0] - v.s) < .5);
      return line(24, 108, 370, 108, C.ink, 1.5) + say(372, 126, 'σ', C.ink, 'end', 14) + curve(x => Y(this.f((x - 40) / 2 - 60)), 40, 360, C.sig, 2.6) + R.map(r => dot(X(r[0]), 108, 5, C.plas, hit === r ? C.plas : '#fff') + say(X(r[0]) + (r[0] === 30 ? -14 : 17), 128, r[1], C.plas, 'middle', 16)).join('') + (hit ? '' : line(X(v.s), 108, X(v.s), y, C.soft, 1.4, '4 3')) + dot(X(v.s), y, 6, hit ? C.plas : C.ink);
    },
    out(v) { const h = { '-40': 3, 30: 2, 80: 1 }[Math.round(v.s)]; return h ? `σ = ${nf(v.s, 0, 1)} → 0 · <b>${t('found', 'găsită')}: ${sub('σ', h)}</b>` : `σ = ${nf(v.s, 0, 1)} → ${t(this.f(v.s) > 0 ? 'above 0' : 'below 0', this.f(v.s) > 0 ? 'peste 0' : 'sub 0')} · ${t('not a principal stress', 'nu este tensiune principală')}`; },
  };
  V['25.7'] = { // σx = 70, σz = 10, τxz = 30, σy = 40, turned around y
    h: 215, c: [range('a', ['Turn', 'Rotește'], 0, 90, 1, 30, v => nf(v.a) + '°')], play: [{ a: 0 }, { a: 90 }, { a: 30 }], s: v => [at(v.a, 70, 10, 30)[0], 40, at(v.a + 90, 70, 10, 30)[0], at(v.a, 70, 10, 30)[1]],
    draw(v) {
      const [a, b, c] = this.s(v), k = 1.18; let x = 212, g = el(100, 104, 54, v.a, 70, 10, 30, .46), i = 0;
      const seg = (z, col, l, o) => { const w = z * k, p = rect(x, 82, w, 34, col, '#fff', 1.6, '', o) + (w > 26 ? say(x + w / 2, 105, l, '#fff', 'middle', 15) : ''); x += w; i++; return p; };
      return g + seg(a, C.sig, 'σ_x', .95) + seg(b, C.sig, 'σ_y', .72) + seg(c, C.sig, 'σ_z', .95) + dim(212, 212 + 120 * k, 134, 'I_1 = 120') + say(283, 66, t('always the same length', 'mereu aceeași lungime'), C.soft, 'middle', 13);
    },
    out(v) { const [a, b, c, q] = this.s(v); return `${[a, b, c].map(x => x < 0 ? `(${nf(x, 1)})` : nf(x, 1)).join(' + ')} = <b>${nf(a + b + c)}</b> · ${sub('I', 2)} = ${nf(a * b + b * c + c * a - q * q)} · ${sub('I', 3)} = ${nf(b * (a * c - q * q))}`; },
  };
  V['25.8'] = { // σ1 = 80, σ3 = −40 MPa
    h: 222, c: [range('a', ['Turn', 'Rotește'], 0, 90, 1, 45, v => nf(v.a) + '°')], play: [{ a: 0 }, { a: 90 }, { a: 45 }],
    draw(v) {
      const X = a => 230 + a * 1.45, Y = q => 176 - q * 1.9, q = Math.abs(at(v.a, 80, -40, 0)[1]);
      return el(106, 110, 62, v.a, 80, -40, 0, .5) + axes(230, 176, 374, 44, '', 'τ') + curve(x => Y(60 * Math.sin(rad(2 * (x - 230) / 1.45))), 230, X(90), C.tau, 2.6) + line(X(45), 176, X(45), Y(60), C.soft, 1.2, '4 3') + say(X(45), 194, '45°', C.soft, 'middle', 13) + say(X(0), 194, '0°', C.soft, 'middle', 13) + say(X(90), 194, '90°', C.soft, 'middle', 13) + dot(X(v.a), Y(q), 5.5, C.tau);
    },
    out: v => `τ = <b>${nf(Math.abs(at(v.a, 80, -40, 0)[1]))} MPa</b>${Math.abs(v.a - 45) < .6 ? ` · ${t('the largest, halfway', 'cea mai mare, la jumătatea drumului')}` : v.a < .6 || v.a > 89.4 ? ` · ${t('principal faces', 'fețe principale')}` : ''}`,
  };
  V['25.9'] = {
    h: 205, c: [range('a', 'σ₁', -80, 100, 5, 80, v => nf(v.a, 0, 1)), range('b', 'σ₂', -80, 100, 5, 30, v => nf(v.b, 0, 1)), range('c', 'σ₃', -80, 100, 5, -40, v => nf(v.c, 0, 1))], play: [{ a: 80, b: 30, c: -40 }, { b: 80 }, { b: -40 }, { b: 30 }, { a: 100, c: -80 }, { a: 80, c: -40 }],
    fix(v) { v.b = Math.min(v.b, v.a); v.c = Math.min(v.c, v.b); },
    draw(v) {
      const X = s => 40 + (s + 80) * 1.7, Y = 172, A = (p, q, c, w) => q - p < 2 ? '' : arc((X(p) + X(q)) / 2, Y, (X(q) - X(p)) / 2, 0, 180, c, w), m = (v.a + v.c) / 2, R = (v.a - v.c) / 2 * 1.7, D = [[v.a, 'σ_1'], [v.b, 'σ_2'], [v.c, 'σ_3']];
      let g = line(28, Y, 366, Y, C.ink, 1.5) + line(X(0), Y - 5, X(0), Y + 5, C.ink, 1.5) + A(v.c, v.a, C.tau, 3.4) + A(v.b, v.a, C.soft, 1.6) + A(v.c, v.b, C.soft, 1.6) + (R > 24 ? arrow(X(m), Y, X(m), Y - R, C.tau, 2.6) + say(X(m) + 9, Y - R * .55, 'τ_{max}', C.tau, 'start', 16) : ''), last = 999;
      for (const [s, l] of D) { const x = Math.min(X(s), last - 25); last = x; g += dot(X(s), Y, 4.5, s < 0 ? C.neg : C.sig) + say(Math.max(x, l === 'σ_1' ? 66 : l === 'σ_2' ? 41 : 16), Y + 23, l, s < 0 ? C.neg : C.sig, 'middle', 15); }
      return g;
    },
    out: v => `${sub('τ', 'max')} = (${nf(v.a)} − ${v.c < 0 ? `(${nf(v.c)})` : nf(v.c)}) / 2 = <b>${nf((v.a - v.c) / 2, 1)} MPa</b>`,
  };
  const box = (x0, y0, a, b, c, S = 96) => { const q = (x, y, z) => [x0 + x * S * a - y * 42 * b, y0 + z * S * c + y * 30 * b]; return [[q(0, 0, 0), q(1, 0, 0), q(1, 1, 0), q(0, 1, 0)], [q(1, 0, 0), q(1, 1, 0), q(1, 1, 1), q(1, 0, 1)], [q(0, 1, 0), q(1, 1, 0), q(1, 1, 1), q(0, 1, 1)]]; };
  const boxes = (x0, y0, a, b, c, S) => { const f = box(x0, y0, a, b, c, S), o = box(x0, y0, 1, 1, 1, S); return poly(f[0], '#fbf2de') + poly(f[1], '#eddcb6') + poly(f[2]) + o.map(p => poly(p, 'none', C.soft, 1.1, '4 4')).join(''); };
  const E = 210000, nu = .3, mm = x => nf(x * 1e6, 0, 1);
  V['25.10'] = {
    h: 196, c: [range('s', 'σ₁', -210, 210, 10, 210, v => nf(v.s, 0, 1) + ' MPa')], play: [{ s: 0 }, { s: 210 }, { s: -210 }, { s: 210 }],
    draw(v) { const k = v.s / 210, a = 1 + .3 * k, b = 1 - .11 * k, y = 40, x = 160, m = [x + 96 * a - 21 * b, y + 48 * b + 15 * b], m2 = [x - 42 * b, y + 48 * b + 30 * b], c = v.s < 0 ? C.neg : C.sig, L = 14 + Math.abs(k) * 40; return boxes(x, y, a, b, b) + (Math.abs(k) > .04 ? (k > 0 ? arrow(m[0], m[1], m[0] + L, m[1], c, 4) + arrow(m2[0], m[1], m2[0] - L, m[1], c, 4) : arrow(m[0] + L, m[1], m[0], m[1], c, 4) + arrow(m2[0] - L, m[1], m2[0], m[1], c, 4)) + say(m[0] + 34, m[1] - 14, 'σ_1', c, 'middle', 17) : ''); },
    out: v => `${sub('ε', 1)} = <b>${mm(v.s / E)}</b> · ${sub('ε', 2)} = ${sub('ε', 3)} = <b>${mm(-nu * v.s / E)}</b> · 10⁻⁶`,
  };
  V['25.11'] = {
    h: 212, c: [range('a', 'σ₁', -200, 200, 10, 150, v => nf(v.a, 0, 1)), range('b', 'σ₂', -200, 200, 10, 100, v => nf(v.b, 0, 1)), range('c', 'σ₃', -200, 200, 10, -50, v => nf(v.c, 0, 1))], play: [{ a: 0, b: 0, c: 0 }, { a: 150 }, { b: 100 }, { c: -50 }],
    draw(v) {
      const e = (p, q, r) => (p - nu * (q + r)) / 210, a = e(v.a, v.b, v.c), b = e(v.b, v.a, v.c), c = e(v.c, v.a, v.b), g = boxes(80, 46, 1 + .22 * a, 1 + .22 * b, 1 + .22 * c, 92), X = 292, k = .25, P = [[v.a, 'σ_1'], [-nu * v.b, '−ν·σ_2'], [-nu * v.c, '−ν·σ_3']], f = n => lang() ? n.replace('ν', 'μ') : n, tot = P.reduce((s, p) => s + p[0], 0);
      return g + line(X, 14, X, 186, C.ink, 1.4) + P.map(([z, l], i) => { const y = 20 + i * 40, w = z * k; return rect(Math.min(X, X + w), y + 6, Math.abs(w), 15, z < 0 ? C.neg : C.sig, 'none', 0, '', .75) + say(z < 0 ? X + 7 : X - 7, y + 18, f(l), C.ink, z < 0 ? 'start' : 'end', 13); }).join('') + line(228, 142, 370, 142, C.soft, 1.2) + rect(Math.min(X, X + tot * k), 152, Math.abs(tot * k), 18, tot < 0 ? C.neg : C.sig, C.ink, 1.2, '', .9) + say(tot < 0 ? X + 7 : X - 7, 167, 'E·ε_1', C.ink, tot < 0 ? 'start' : 'end', 14);
    },
    out: v => { const s = v.b + v.c, z = v.a - nu * s; return `E·${sub('ε', 1)} = ${nf(v.a)} − ${nf(.3, 1)}·${s < 0 ? `(${nf(s)})` : nf(s)} = <b>${nf(z, 0, 1)} MPa</b> → ${sub('ε', 1)} = ${mm(z / E)} · 10⁻⁶`; },
  };
  const lang = () => t('', 'x') === 'x';
  V['25.12'] = {
    h: 196, c: [pick('w', '', [['xz', 'τ<sub>xz</sub>', 'τ<sub>xz</sub>'], ['xy', 'τ<sub>xy</sub>', 'τ<sub>xy</sub>'], ['yz', 'τ<sub>yz</sub>', 'τ<sub>yz</sub>']]), range('s', 'τ', 0, 100, 5, 80, v => nf(v.s) + ' MPa')], play: [{ w: 'xz', s: 0 }, { s: 100 }, { w: 'xy', s: 0 }, { s: 100 }, { w: 'yz', s: 0 }, { s: 100 }, { w: 'xz', s: 80 }],
    draw(v) {
      const k = v.s / 100 * .3, S = 96, m = (x, y, z) => v.w === 'xz' ? [x, y, z + (x - .5) * k * 1.1] : v.w === 'xy' ? [x, y + (x - .5) * k * 2.2, z] : [x, y, z + (y - .5) * k * 1.1], P = (f => (x, y, z) => { const [a, b, c] = f(x, y, z); return [146 + a * S - b * 46, 36 + c * S + b * 33]; }), q = P(m), o = P((...a) => a), F = f => [[f(0, 0, 0), f(1, 0, 0), f(1, 1, 0), f(0, 1, 0)], [f(1, 0, 0), f(1, 1, 0), f(1, 1, 1), f(1, 0, 1)], [f(0, 1, 0), f(1, 1, 0), f(1, 1, 1), f(0, 1, 1)]], [a, b, c] = F(q), L = .14 + v.s * .0026;
      let g = poly(a, '#fbf2de') + poly(b, '#eddcb6') + poly(c) + F(o).map(p => poly(p, 'none', C.soft, 1.1, '4 4')).join(''); const A = (p, d) => arrow(...q(...p.map((z, i) => z - d[i] * L)), ...q(...p.map((z, i) => z + d[i] * L)), C.tau, 3.2);
      if (v.s > 3) g += v.w === 'xz' ? A([1, .5, .5], [0, 0, 1]) + A([.5, .5, 0], [-1, 0, 0]) : v.w === 'xy' ? A([1, .5, .5], [0, 1, 0]) + A([.5, 1, .5], [1, 0, 0]) : A([.5, 1, .5], [0, 0, 1]) + A([.5, .5, 0], [0, -1, 0]);
      return g;
    },
    out: v => `${sub('γ', v.w)} = ${sub('τ', v.w)} / G = ${nf(v.s)} / 81 000 = <b>${nf(v.s / 81000 * 1e6)} · 10⁻⁶</b>`,
  };
  V['25.13'] = {
    h: 190, c: [pick('m', '', [['free', 'Free sides', 'Laturi libere'], ['held', 'Held by walls', 'Ținută de pereți']]), range('s', 'σ₁', 0, 200, 10, 200, v => nf(v.s) + ' MPa')], play: [{ m: 'free', s: 0 }, { s: 200 }, { m: 'held', s: 0 }, { s: 200 }, { m: 'free', s: 200 }],
    draw(v) {
      const k = v.s / 200, L = 170 + 26 * k, H = v.m === 'free' ? 84 - 14 * k : 84, x = 190 - L / 2, y = 95 - H / 2; let g = (v.m === 'held' ? ceil(90, 290, 53) + floor(90, 290, 137) : '') + rect(x, y, L, H) + rect(105, 53, 170, 84, 'none', C.soft, 1.2, '5 4');
      if (k > .03) g += arrow(x + L, 95, x + L + 14 + 32 * k, 95, C.sig, 4) + arrow(x, 95, x - 14 - 32 * k, 95, C.sig, 4) + say(x + L + 24, 82, 'σ_1', C.sig, 'middle', 17);
      if (v.m === 'held') for (const a of [130, 170, 210, 250]) g += (k > .03 ? arrow(a, 57 + 24 * k, a, 55, C.sig, 2.2) + arrow(a, 133 - 24 * k, a, 135, C.sig, 2.2) : '');
      return g + (v.m === 'held' && k > .3 ? say(190, 100, 'σ_2', C.sig, 'middle', 17) : '') + (v.m === 'free' && k > .3 ? arrow(150, 40, 150, 40 + 14 * k + 4, C.mov, 2.6) + arrow(150, 150, 150, 150 - 14 * k - 4, C.mov, 2.6) + say(162, 164, 'ε_2 < 0', C.mov, 'start', 14) : '');
    },
    out: v => v.s < 1 ? t('no pull yet', 'încă fără întindere') : v.m === 'free' ? `${sub('σ', 2)} = 0, ${t('but', 'dar')} ${sub('ε', 2)} = <b>${mm(-nu * v.s / E)} · 10⁻⁶</b>` : `${sub('ε', 2)} = 0, ${t('but', 'dar')} ${sub('σ', 2)} = <b>${nf(nu * v.s, 0, 1)} MPa</b>`,
  };
});
VIZ.add((V, { C, r, t, nf, sub, rad, line, path, poly, rect, circle, dot, arrow, say, pin, roller, beam, udl, curve, stress, fade, axes, range, pick }) => {
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), sgn = x => x < 0 ? `(${nf(x)})` : nf(x);
  // stresses on the four sides of a small square seen from the side (x right, z down), turned by a from x towards z; computed from the tensor, so directions are always right
  const el = (x, y, S, a, sx, sz, q, k = .5) => {
    const c = Math.cos(rad(a)), s = Math.sin(rad(a)), H = S / 2, R = (u, w) => [x + u * c - w * s, y + u * s + w * c]; let g = poly([R(-H, -H), R(H, -H), R(H, H), R(-H, H)]);
    for (const n of [[c, s], [-s, c], [-c, -s], [s, -c]]) {
      const p = [sx * n[0] + q * n[1], q * n[0] + sz * n[1]], m = p[0] * n[0] + p[1] * n[1], e = [p[0] - m * n[0], p[1] - m * n[1]], T = Math.hypot(...e), at = d => [x + n[0] * (H + d), y + n[1] * (H + d)], L = Math.abs(m) * k, b = at(6);
      if (L > 3) g += m > 0 ? arrow(...at(12), ...at(12 + L), C.sig, 2.6) : arrow(...at(12 + L), ...at(12), C.neg, 2.6);
      if (T * k > 2) g += arrow(b[0] - e[0] * k / 2, b[1] - e[1] * k / 2, b[0] + e[0] * k / 2, b[1] + e[1] * k / 2, C.tau, 2.6);
    }
    return g;
  };
  const at = (a, sx, sz, q) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [sx * c * c + sz * s * s + 2 * q * s * c, (sx - sz) * s * c - q * (c * c - s * s)]; };
  const main = (sx, sz, q) => { const m = (sx + sz) / 2, R = Math.hypot(sx - sz, 2 * q) / 2; return { m, R, s1: m + R, s2: m - R, a: Math.atan2(2 * q, sx - sz) * 90 / Math.PI }; }; // a = direction of σ1, from x towards z
  const xz = (x, y) => arrow(x, y, x + 34, y, C.soft, 1.4) + say(x + 42, y + 5, 'x', C.soft) + arrow(x, y, x, y + 28, C.soft, 1.4) + say(x, y + 43, 'z', C.soft);
  const both = (x, y, a, L, c, w = 3) => { const X = Math.cos(rad(a)), Y = Math.sin(rad(a)); return arrow(x + X * 4, y + Y * 4, x + X * L, y + Y * L, c, w) + arrow(x - X * 4, y - Y * 4, x - X * L, y - Y * L, c, w); };

  V['26.1'] = {
    h: 205, c: [range('k', ['Front face', 'Fața din față'], 0, 50, 1, 0, v => v.k < 1 ? t('empty', 'liberă') : nf(v.k) + ' MPa')], play: [{ k: 50 }, { k: 0 }],
    draw(v) {
      const q = (x, y, z) => [84 + x * 92 - y * 36, 40 + z * 92 + y * 27], o = v.k / 50, m = q(.5, 1, .5), M = [['x', 'x'], ['x', 'y'], ['x', 'z'], ['y', 'x'], ['y', 'y'], ['y', 'z'], ['z', 'x'], ['z', 'y'], ['z', 'z']]; let g = poly([q(0, 0, 0), q(1, 0, 0), q(1, 1, 0), q(0, 1, 0)], '#fbf2de') + poly([q(1, 0, 0), q(1, 1, 0), q(1, 1, 1), q(1, 0, 1)], '#eddcb6') + poly([q(0, 1, 0), q(1, 1, 0), q(1, 1, 1), q(0, 1, 1)]);
      const a = q(1, .5, .5), b = q(.5, .5, 0), l = q(0, .5, .5); g += arrow(...a, a[0] + 42, a[1], C.sig, 3.4) + arrow(a[0] - 5, a[1] - 22, a[0] - 5, a[1] + 24, C.tau, 3) + arrow(...b, b[0], b[1] - 30, C.sig, 3.4) + arrow(b[0] + 24, b[1] + 2, b[0] - 22, b[1] + 2, C.tau, 3);
      if (v.k > 1) g += arrow(...m, m[0] - 36 * o, m[1] + 27 * o, C.plas, 3.4) + arrow(...m, m[0] + 32 * o, m[1], C.plas, 2.6) + arrow(...m, m[0], m[1] + 32 * o, C.plas, 2.6);
      const x = 226, y = 52, w = 46, h = 36; g += M.map(([a, b], i) => { const z = a === 'y' || b === 'y'; return z && o < .02 ? say(x + (i % 3 + .5) * w, y + (Math.floor(i / 3) + .5) * h + 5, '0', C.ink, 'middle', 17) : fade(z ? .3 + .7 * o : 1, say(x + (i % 3 + .5) * w, y + (Math.floor(i / 3) + .5) * h + 5, a === b ? 'σ_' + a : 'τ_' + a + b, z ? C.plas : a === b ? C.sig : C.tau, 'middle', 17)); }).join('');
      return g + path([[x + 6, y - 4], [x - 2, y - 4], [x - 2, y + 112], [x + 6, y + 112]], C.ink, 1.8) + path([[x + 132, y - 4], [x + 140, y - 4], [x + 140, y + 112], [x + 132, y + 112]], C.ink, 1.8);
    },
    out: v => v.k < 1 ? t(`<b>Plane</b>: the front face is empty. Left are ${sub('σ', 'x')}, ${sub('σ', 'z')} and ${sub('τ', 'xz')} = ${sub('τ', 'zx')}.`, `<b>Plană</b>: fața din față este liberă. Rămân ${sub('σ', 'x')}, ${sub('σ', 'z')} și ${sub('τ', 'xz')} = ${sub('τ', 'zx')}.`) : t('Stress on the front face too: no longer plane.', 'Tensiuni și pe fața din față: nu mai este plană.'),
  };
  V['26.2'] = { // σx = 80, σz = 20, τxz = 30 on the element, as in the example of the lesson
    h: 226, c: [range('a', 'α', 0, 90, 1, 35, v => nf(v.a) + '°')], play: [{ a: 0 }, { a: 90 }, { a: 35 }],
    draw(v) {
      const c = Math.cos(rad(v.a)), s = Math.sin(rad(v.a)), L = 116, x = 120, y = 52, A = [x, y], B = [x + L * s, y], D = [x, y + L * c], m = [(B[0] + D[0]) / 2, (B[1] + D[1]) / 2], [sa, ta] = at(v.a, 80, 20, 30), k = .62;
      let g = poly([A, B, D]) + (s * c > .05 ? line(...A, ...m, C.soft, 1, '3 3') : '') + line(...B, ...D, C.ink, 3); const F = (p, d, z, col) => Math.abs(z) < 4 ? '' : z > 0 ? arrow(...p, p[0] + d[0] * z, p[1] + d[1] * z, col, 3) : arrow(p[0] - d[0] * z, p[1] - d[1] * z, ...p, C.neg, 3);
      if (c > .12) g += F([x - 12, y + L * c / 2], [-1, 0], 80 * c * k, C.sig) + arrow(x - 7, y + L * c / 2 + 30 * c * k / 2, x - 7, y + L * c / 2 - 30 * c * k / 2, C.tau, 2.6);
      if (s > .12) g += F([x + L * s / 2, y - 12], [0, -1], 20 * s * k, C.sig) + arrow(x + L * s / 2 + 30 * s * k / 2, y - 7, x + L * s / 2 - 30 * s * k / 2, y - 7, C.tau, 2.6);
      const n = [c, s], T = [s, -c], P = [m[0] + n[0] * 8, m[1] + n[1] * 8]; g += F([m[0] + n[0] * 13, m[1] + n[1] * 13], n, sa * k, C.sig) + arrow(P[0] - T[0] * ta * k / 2, P[1] - T[1] * ta * k / 2, P[0] + T[0] * ta * k / 2, P[1] + T[1] * ta * k / 2, C.tau, 3);
      const e = [m[0] + n[0] * (13 + sa * k + 14), m[1] + n[1] * (13 + sa * k + 14)];
      g += say(e[0] + 4, e[1] + 6, 'σ_α', C.sig, 'middle', 17); const b = (i, w, l) => rect(296, 62 + i * 46, 72, 12, '#e6ebf1', 'none', 0) + rect(296, 62 + i * 46, 72 * w, 12, C.body, C.edge, 1.2) + say(296, 56 + i * 46, l, C.soft, 'start', 13);
      return g + b(0, 1, t('slanted', 'înclinată')) + b(1, c, '⟂ x') + b(2, s, '⟂ z');
    },
    out(v) { const [s, q] = at(v.a, 80, 20, 30); return `${t('areas', 'arii')}: 1 · ${nf(Math.cos(rad(v.a)), 2)} · ${nf(Math.sin(rad(v.a)), 2)} → ${sub('σ', 'α')} = <b>${nf(s, 1)}</b>, ${sub('τ', 'α')} = <b>${nf(q, 1)}</b> MPa`; },
  };
  V['26.3'] = {
    h: 226, c: [range('a', 'α', 0, 180, 1, 60, v => nf(v.a) + '°')], play: [{ a: 0 }, { a: 180 }, { a: 60 }],
    draw(v) {
      const X = a => 212 + a * .86, Y = s => 128 - s * 1.02, [s, q] = at(v.a, 80, 20, 30);
      return el(98, 100, 54, v.a, 80, 20, 30, .42) + arrow(212, 128, 376, 128, C.ink, 1.4) + line(212, 22, 212, 190, C.ink, 1.4) + say(374, 146, 'α', C.ink, 'end', 14) + curve(x => Y(at((x - 212) / .86, 80, 20, 30)[0]), 212, X(180), C.sig, 2.4) + curve(x => Y(at((x - 212) / .86, 80, 20, 30)[1]), 212, X(180), C.tau, 2.4) + line(X(v.a), 22, X(v.a), 190, C.soft, 1.2, '4 3') + dot(X(v.a), Y(s), 5, C.sig) + dot(X(v.a), Y(q), 5, C.tau) + say(X(74), Y(88), 'σ_α', C.sig, 'middle', 16) + say(X(118), Y(-34), 'τ_α', C.tau, 'middle', 16) + xz(18, 172);
    },
    out(v) { const [s, q] = at(v.a, 80, 20, 30); return `α = ${nf(v.a)}°: ${sub('σ', 'α')} = <b>${nf(s, 1)}</b> · ${sub('τ', 'α')} = <b>${nf(q, 1)}</b> MPa`; },
  };
  V['26.4'] = {
    h: 220, c: [range('a', 'α', 0, 90, .5, 22.5, v => nf(v.a, v.a % 1 ? 1 : 0) + '°')], play: [{ a: 0 }, { a: 60 }, { a: 22.5 }],
    draw(v) {
      const [s, q] = at(v.a, 80, 20, 30), ok = Math.abs(q) < .5, w = Math.min(1, Math.abs(q) / 42.4), G = (y, z, c, l) => rect(238, y, 126, 16, '#e6ebf1', 'none', 0) + rect(238, y, 126 * z, 16, c, 'none', 0, '', .85) + say(238, y - 7, l, c, 'start', 16);
      return el(112, 108, 62, v.a, 80, 20, 30, .56) + (ok ? circle(112, 108, 21, 'none', C.plas, 2.4) : '') + G(66, s / 92.43, C.sig, 'σ_α') + G(124, w, C.tau, 'τ_α') + (ok ? say(301, 176, t('found', 'găsit'), C.plas, 'middle', 17) : '');
    },
    out(v) { const [s, q] = at(v.a, 80, 20, 30); return Math.abs(q) < .5 ? t(`τ = 0 and σ = <b>${nf(s, 1)} MPa</b>, the largest: principal direction`, `τ = 0 și σ = <b>${nf(s, 1)} MPa</b>, cea mai mare: direcție principală`) : `σ = ${nf(s, 1)} · τ = ${nf(q, 1)} MPa`; },
  };
  V['26.5'] = {
    h: 220, c: [range('sx', 'σ<sub>x</sub>', -100, 100, 10, 80, v => nf(v.sx, 0, 1)), range('sz', 'σ<sub>z</sub>', -100, 100, 10, 20, v => nf(v.sz, 0, 1)), range('q', 'τ<sub>xz</sub>', -60, 60, 5, 30, v => nf(v.q, 0, 1))], play: [{ sx: 80, sz: 20, q: 0 }, { q: 60 }, { q: 30 }, { sx: 20 }, { sx: 80 }],
    draw(v) {
      const p = main(v.sx, v.sz, v.q), a = p.a, none = p.R < .5, x = 282, y = 108; let g = el(92, 108, 52, 0, v.sx, v.sz, v.q, .36);
      if (none) return g + circle(x, y, 40, C.body) + say(x, y + 70, t('all directions are equal', 'toate direcțiile sunt egale'), C.soft, 'middle', 13);
      const D = (b, c, l) => { const X = Math.cos(rad(b)), Y = Math.sin(rad(b)); return line(x - X * 78, y - Y * 78, x + X * 78, y + Y * 78, c, 2.6) + say(x + X * 92, y + Y * 92 + 5, l, c, 'middle', 15); };
      return g + line(x - 60, y, x + 60, y, C.soft, 1.2, '5 4') + D(a, C.sig, '1') + D(a + 90 > 135 ? a - 90 : a + 90, C.neg, '2') + poly([0, 90, 180, 270].map(b => [x + 24 * Math.cos(rad(a + b + 45)), y + 24 * Math.sin(rad(a + b + 45))]), C.body);
    },
    out(v) { const p = main(v.sx, v.sz, v.q); if (p.R < .5) return t('No difference, no τ: every direction is principal.', 'Nicio diferență, niciun τ: orice direcție este principală.'); const b = p.a + 90; return `${sub('α', 1)} = <b>${nf(p.a, 1)}°</b> · ${sub('α', 2)} = <b>${nf(b, 1)}°</b> · ${t('always 90° between them', 'mereu 90° între ele')}`; },
  };
  V['26.6'] = {
    h: 176, c: [range('sx', 'σ<sub>x</sub>', -100, 100, 10, 80, v => nf(v.sx, 0, 1)), range('sz', 'σ<sub>z</sub>', -100, 100, 10, 20, v => nf(v.sz, 0, 1)), range('q', 'τ<sub>xz</sub>', 0, 60, 5, 30, v => nf(v.q))], play: [{ sx: 80, sz: 20, q: 0 }, { q: 60 }, { q: 30 }],
    draw(v) {
      const p = main(v.sx, v.sz, v.q), X = s => 190 + s * 1.05, Y = 92; let g = line(8, Y, 372, Y, C.ink, 1.5) + line(X(0), Y - 5, X(0), Y + 5, C.ink, 1.5) + line(X(p.m), 30, X(p.m), 134, C.soft, 1.3, '4 3') + say(X(p.m), 22, t('average', 'media'), C.soft, 'middle', 13);
      g += arrow(X(p.m), 56, X(p.s1), 56, C.sig, 3) + arrow(X(p.m), 56, X(p.s2), 56, p.s2 < 0 ? C.neg : C.sig, 3) + dot(X(v.sx), Y, 5, C.ink, '#fff') + dot(X(v.sz), Y, 5, C.ink, '#fff') + dot(X(p.s1), Y, 5.5, p.s1 < 0 ? C.neg : C.sig) + dot(X(p.s2), Y, 5.5, p.s2 < 0 ? C.neg : C.sig);
      const far = Math.abs(X(v.sx) - X(v.sz)) > 30; g += (far ? say(X(v.sx), Y + 25, 'σ_x', C.ink, 'middle', 15) + say(X(v.sz), Y + 25, 'σ_z', C.ink, 'middle', 15) : say(X(p.m), Y + 25, 'σ_x, σ_z', C.ink, 'middle', 15)) + (p.R > 12 ? say(X(p.s1), Y + 54, 'σ_1', p.s1 < 0 ? C.neg : C.sig, 'middle', 17) + say(X(p.s2), Y + 54, 'σ_2', p.s2 < 0 ? C.neg : C.sig, 'middle', 17) : say(X(p.m), Y + 54, 'σ_1, σ_2', C.sig, 'middle', 17));
      return g;
    },
    out(v) { const p = main(v.sx, v.sz, v.q); return `${nf(p.m)} ± ${nf(p.R, 1)} → ${sub('σ', 1)} = <b>${nf(p.s1, 1)}</b>, ${sub('σ', 2)} = <b>${nf(p.s2, 1)}</b> · ${t('sum', 'suma')} ${nf(v.sx + v.sz)}`; },
  };
  V['26.7'] = {
    h: 220, c: [range('sx', 'σ<sub>x</sub>', 0, 100, 10, 40, v => nf(v.sx)), range('q', 'τ<sub>xz</sub>', -50, 50, 5, 40, v => nf(v.q, 0, 1))], play: [{ sx: 0, q: 50 }, { q: -50 }, { q: 50 }, { sx: 100 }, { sx: 40, q: 40 }],
    draw(v) {
      const p = main(v.sx, 0, v.q), x = 110, y = 108, S = 62, X = 282, k = p.R < .5 ? 0 : p.s1 / 300, l = p.s2 / 300, a = rad(p.a), c = Math.cos(a), s = Math.sin(a), f = (u, w) => { const m = u * c + w * s, n = -u * s + w * c, M = m * (1 + k), N = n * (1 + l); return [X + M * c - N * s, y + M * s + N * c]; }; // the square stretched along σ1 and pressed along σ2
      let g = el(x, y, S, 0, v.sx, 0, v.q, .5) + rect(X - 40, y - 40, 80, 80, 'none', C.soft, 1.2, '5 4') + poly([f(-40, -40), f(40, -40), f(40, 40), f(-40, 40)]);
      return g + (p.R > 1 ? both(X, y, p.a, 68, C.sig, 3.6) + say(X + 84 * c, y + 84 * s + 5, 'σ_1', C.sig, 'middle', 17) : '') + xz(18, 170);
    },
    out(v) { const p = main(v.sx, 0, v.q); return p.R < .5 ? t('no stress', 'fără tensiune') : `${sub('σ', 1)} = ${nf(p.s1, 1)} MPa ${t('at', 'la')} ${sub('α', 1)} = <b>${nf(p.a, 1)}°</b> · ${Math.abs(v.q) < 1 ? t('along x', 'în lungul lui x') : v.q > 0 ? t('leans down to the right', 'înclinată în jos spre dreapta') : t('leans up to the right', 'înclinată în sus spre dreapta')}`; },
  };
  V['26.8'] = {
    h: 222, c: [range('a', ['Turn from σ₁', 'Rotește de la σ₁'], 0, 90, 1, 45, v => nf(v.a) + '°')], play: [{ a: 0 }, { a: 90 }, { a: 45 }],
    draw(v) { // seen in the principal position: σ1 = 92.4 horizontal, σ2 = 7.6 vertical
      const p = main(80, 20, 30), [s, q] = at(v.a, p.s1, p.s2, 0), X = a => 226 + a * 1.5, Y = z => 178 - z * 1.45;
      return el(106, 108, 60, v.a, p.s1, p.s2, 0, .52) + axes(226, 178, 376, 26, '', '') + curve(x => Y(at((x - 226) / 1.5, p.s1, p.s2, 0)[0]), 226, X(90), C.sig, 2.4) + curve(x => Y(at((x - 226) / 1.5, p.s1, p.s2, 0)[1]), 226, X(90), C.tau, 2.4) + line(X(45), 178, X(45), Y(p.m), C.soft, 1.2, '4 3') + dot(X(v.a), Y(s), 5, C.sig) + dot(X(v.a), Y(q), 5, C.tau) + say(X(24), Y(94), 'σ', C.sig, 'middle', 17) + say(X(7), Y(24), 'τ', C.tau, 'middle', 17) + say(X(45), 196, '45°', C.soft, 'middle', 13) + say(X(0), 196, '0°', C.soft, 'middle', 13) + say(X(90) - 4, 196, '90°', C.soft, 'middle', 13);
    },
    out(v) { const p = main(80, 20, 30), [s, q] = at(v.a, p.s1, p.s2, 0); return `τ = <b>${nf(q, 1)}</b> · σ = <b>${nf(s, 1)}</b> MPa${v.a === 45 ? ` · ${t('τ largest, but σ is not 0', 'τ maximă, dar σ nu este 0')}` : ''}`; },
  };
  V['26.9'] = {
    h: 190, c: [range('s', 'σ', -100, 100, 5, 60, v => nf(v.s, 0, 1)), range('q', 'τ', 0, 60, 5, 40, v => nf(v.q))], play: [{ s: 60, q: 0 }, { q: 60 }, { s: 0 }, { s: -80 }, { s: 60, q: 40 }],
    draw(v) { const p = main(v.s, 0, v.q), Y = z => 96 - z * .62, b = (x, z, l) => (Math.abs(z) > .5 ? rect(x, Math.min(96, Y(z)), 38, Math.abs(z) * .62, z < 0 ? C.neg : C.sig, 'none', 0, '', .85) : '') + say(x + 19, z < -.5 || (l === 'σ_2' && z < .5) ? 88 : 114, l, l === 'σ_2' ? C.neg : C.sig, 'middle', 17); return el(112, 94, 52, 0, v.s, 0, v.q, .52) + line(232, 96, 370, 96, C.ink, 1.6) + b(248, p.s1, 'σ_1') + b(312, p.s2, 'σ_2'); },
    out(v) { const p = main(v.s, 0, v.q); return `${sub('σ', 1)} = <b>${nf(p.s1, 1)}</b> ≥ 0 · ${sub('σ', 2)} = <b>${nf(p.s2, 1)}</b> ≤ 0 MPa`; },
  };
  V['26.10'] = {
    h: 222, c: [pick('m', '', [['g', 'Given', 'Date'], ['p', 'Principal', 'Principale'], ['t', 'Largest τ', 'τ maximă']])], more: { a: 0 }, play: [{ m: 'g', a: 0 }, { a: 1 }, { m: 'p', a: 0 }, { a: 1 }, { m: 't', a: 0 }, { a: 1 }],
    draw(v) {
      const A = { g: 0, p: 22.5, t: 67.5 }[v.m], [s, q] = at(A, 80, 20, 30), [z] = at(A + 90, 80, 20, 30), r = [[80, 20, 30], [92.4, 7.6, 0], [50, 50, 42.4]][['g', 'p', 't'].indexOf(v.m)];
      return el(112, 110, 60, A, 80, 20, 30, .52) + [['σ', r[0], C.sig], ['σ', r[1], C.sig], ['τ', r[2], C.tau]].map(([l, x, c], i) => rect(262, 56 + i * 42, 100, 16, '#e6ebf1', 'none', 0) + rect(262, 56 + i * 42, x, 16, c, 'none', 0, '', .85) + say(254, 69 + i * 42, l, c, 'end', 17) + say(362, 50 + i * 42, nf(x, x % 1 ? 1 : 0), c, 'end', 14)).join('');
    },
    out: v => v.m === 'g' ? `${sub('σ', 'x')} = 80 · ${sub('σ', 'z')} = 20 · ${sub('τ', 'xz')} = 30 N/mm²` : v.m === 'p' ? t(`Turned by <b>${nf(22.5, 1)}°</b>: 50 ± ${nf(42.4, 1)} → <b>${nf(92.4, 1)}</b> and <b>${nf(7.6, 1)}</b>, τ = 0`, `Rotit cu <b>${nf(22.5, 1)}°</b>: 50 ± ${nf(42.4, 1)} → <b>${nf(92.4, 1)}</b> și <b>${nf(7.6, 1)}</b>, τ = 0`) : t(`45° farther: τ = <b>${nf(42.4, 1)}</b>, both σ = 50 (the average)`, `Cu încă 45°: τ = <b>${nf(42.4, 1)}</b>, ambele σ = 50 (media)`),
  };
  { // beam on two supports with q, l = 4h, rectangle: σ = 8(s − s²)·p, τ = (½ − s)(1 − p²) in units of q·l·h/(16·I)·…; s = x/l, p = 2z/h from −1 (top) to 1 (bottom)
    const X0 = 34, LX = 312, Y0 = 92, HH = 39, S = (s, p) => 8 * (s - s * s) * p, Q = (s, p) => (.5 - s) * (1 - p * p), dir = (s, p) => Math.atan2(2 * Q(s, p), S(s, p)) / 2, P = (s, p) => [X0 + s * LX, Y0 + p * HH];
    const walk = (s, p, f, sg) => { const pts = [[s, p]]; let last = dir(s, p) + (f ? Math.PI / 2 : 0) + (sg < 0 ? Math.PI : 0); for (let i = 0; i < 1500; i++) { let a = dir(s, p) + (f ? Math.PI / 2 : 0); while (a - last > Math.PI / 2) a -= Math.PI; while (last - a > Math.PI / 2) a += Math.PI; last = a; s += Math.cos(a) * .7 / LX; p += Math.sin(a) * .7 / HH; if (s < .004 || s > .996 || Math.abs(p) > .995) break; pts.push([s, p]); } return pts; };
    const track = (s, p, f) => [...walk(s, p, f, -1).reverse(), ...walk(s, p, f, 1).slice(1)], T1 = [.05, .12, .2, .29, .39].map(s => track(s, 0, 0)), T2 = [.05, .12, .2, .29, .39].map(s => track(s, 0, 1));
    const draw = (a, c, w = 1.8, dash = '') => a.map(l => path(l.filter((_, i) => i % 5 === 0 || i === l.length - 1).map(z => P(...z)), c, w, dash)).join(''), base = q => rect(X0, Y0 - HH, LX, 2 * HH) + pin(X0 + 8, Y0 + HH) + roller(X0 + LX - 8, Y0 + HH) + (q ? udl(X0, X0 + LX, Y0 - HH - 3, 20, C.ink, 13) : ''), na = () => line(X0 - 14, Y0, X0 + LX + 14, Y0, C.soft, 1, '10 4 2 4');
    const cross = (s, p, k = 1) => { const [x, y] = P(s, p), a = dir(s, p) * 180 / Math.PI; return both(x, y, a, 27 * k, C.sig, 2.8) + (z => { const X = Math.cos(rad(a + 90)), Y = Math.sin(rad(a + 90)); return arrow(x + X * 27 * k, y + Y * 27 * k, x + X * 5, y + Y * 5, C.neg, 2.8) + arrow(x - X * 27 * k, y - Y * 27 * k, x - X * 5, y - Y * 5, C.neg, 2.8); })(); };
    const one = track(.13, 0, 0);
    V['26.11'] = {
      h: 168, c: [range('k', ['Walk', 'Mergi'], 0, 100, 1, 45, v => nf(v.k) + ' %')], play: [{ k: 0 }, { k: 100 }, { k: 45 }],
      draw(v) { const i = Math.round(v.k / 100 * (one.length - 1)), [s, p] = one[i], a = dir(s, p) * 180 / Math.PI, [x, y] = P(s, p); return base(1) + na() + draw([one], C.line, 3) + draw([one.slice(0, i + 1)], C.sig, 3.4) + both(x, y, a, 34, C.ink, 2.4) + dot(x, y, 5, C.sig); },
      out(v) { const [s, p] = one[Math.round(v.k / 100 * (one.length - 1))], a = dir(s, p) * 180 / Math.PI; return t(`direction of ${sub('σ', 1)} here: <b>${nf(Math.abs(a))}°</b> from the axis`, `direcția lui ${sub('σ', 1)} aici: <b>${nf(Math.abs(a))}°</b> față de axă`); },
    };
    V['26.12'] = {
      h: 168, c: [pick('f', '', [['b', 'Both', 'Ambele'], ['1', 'Tension', 'Întindere'], ['2', 'Compression', 'Compresiune']]), range('s', ['Along x', 'În lungul x'], .06, .94, .01, .22, v => nf(v.s, 2) + ' l')], play: [{ f: '1', s: .1 }, { s: .22 }, { f: '2', s: .1 }, { s: .22 }, { f: 'b', s: .06 }, { s: .94 }, { s: .22 }],
      draw(v) { const [x, y] = P(v.s, .3), a = dir(v.s, .3), u = 13; return base(1) + (v.f !== '2' ? draw(T1, C.sig, 2) : '') + (v.f !== '1' ? draw(T2, C.neg, 2, '6 4') : '') + (v.f === 'b' ? poly([[0, 0], [1, 0], [1, 1], [0, 1]].map(([m, n]) => [x + u * (m * Math.cos(a) - n * Math.sin(a)), y + u * (m * Math.sin(a) + n * Math.cos(a))]), '#fff', C.ink, 1.8) + dot(x, y, 2.6, C.ink) : ''); },
      out: v => v.f === 'b' ? t('Wherever a red and a blue line cross: <b>90°</b>', 'Oriunde se taie o linie roșie cu una albastră: <b>90°</b>') : v.f === '1' ? t(`Red: the beam is pulled along these lines (${sub('σ', 1)})`, `Roșu: grinda este întinsă în lungul acestor linii (${sub('σ', 1)})`) : t(`Blue: the beam is pressed along these lines (${sub('σ', 2)})`, `Albastru: grinda este comprimată în lungul acestor linii (${sub('σ', 2)})`),
    };
    V['26.13'] = {
      h: 168, c: [range('s', ['Along x', 'În lungul x'], .04, .96, .01, .16, v => nf(v.s, 2) + ' l'), range('p', ['Height z', 'Înălțimea z'], -1, 1, .1, 0, v => Math.abs(v.p) < .05 ? '0' : nf(v.p / 2, 2, 1) + ' h')], play: [{ s: .16, p: 0 }, { p: 1 }, { p: -1 }, { p: 0 }, { s: .5, p: .5 }, { s: .16, p: 0 }],
      handle: v => [X0 + v.s * LX, Y0 + v.p * HH], drag(v, x, y) { v.s = clamp(Math.round((x - X0) / LX * 100) / 100, .04, .96); v.p = clamp(Math.round((y - Y0) / HH * 10) / 10, -1, 1); },
      draw(v) { const mid = Math.abs(v.s - .5) < .005 && Math.abs(v.p) < .05; return base(0) + na() + line(X0 + LX / 2, Y0 - HH - 10, X0 + LX / 2, Y0 + HH + 10, C.soft, 1, '4 4') + (mid ? '' : cross(v.s, v.p)); },
      out(v) { const a = dir(v.s, v.p) * 180 / Math.PI, m = Math.abs(v.s - .5) < .005, n = Math.abs(v.p) < .05; return m && n ? t('σ = 0 and τ = 0: no stress here', 'σ = 0 și τ = 0: aici nu este tensiune') : n ? t('neutral axis: only τ → <b>45°</b>', 'axa neutră: doar τ → <b>45°</b>') : Math.abs(v.p) > .99 ? t('edge: τ = 0 → <b>parallel and perpendicular</b> to the edge', 'margine: τ = 0 → <b>paralel și perpendicular</b> pe margine') : m ? t('midspan: T = 0 → <b>horizontal and vertical</b>', 'mijloc: T = 0 → <b>orizontal și vertical</b>') : t(`σ and τ together: tension at ${nf(Math.abs(a))}° from the axis`, `σ și τ împreună: întinderea la ${nf(Math.abs(a))}° față de axă`); },
    };
    const cracks = [.07, .14, .22, .31, .41, .5, .59, .69, .78, .86, .93].map((s, i) => { const l = walk(s, .97, 1, dir(s, .97) + Math.PI / 2 > 0 ? -1 : 1), e = l.findIndex(z => z[1] < -.5 || Math.abs(z[0] - s) > .09); return [e > 0 ? l.slice(0, e) : l, Math.abs(s - .5)]; });
    V['26.14'] = {
      h: 176, c: [range('F', ['Load', 'Încărcare'], 0, 100, 1, 70, v => nf(v.F) + ' %'), pick('r', ['Steel', 'Armătură'], [['n', 'Hide', 'Ascunde'], ['y', 'Show', 'Arată']])], play: [{ r: 'n', F: 0 }, { F: 100 }, { F: 70 }, { r: 'y', F: 0 }, { F: 70 }],
      draw(v) {
        const steel = v.r === 'y', U = X0 + LX; let g = poly([[X0, Y0 - HH], [U, Y0 - HH], [U, Y0 + HH], [X0, Y0 + HH]], '#e3e5e8', '#8b9099', 1.8) + pin(X0 + 8, Y0 + HH) + roller(U - 8, Y0 + HH) + udl(X0, U, Y0 - HH - 3, 4 + v.F * .18, C.ink, 13);
        for (const [l, m] of cracks) { const k = clamp((v.F / 100 - m * .9) * (steel ? .75 : 1.5), 0, steel ? .45 : 1), n = Math.round(l.length * k); if (n > 6) g += path(l.slice(0, n).filter((_, i) => i % 4 === 0).map(z => P(...z)), C.plas, steel ? 1.2 : 1.6 + k * 2.2); }
        if (steel) g += path([[X0 + 6, Y0 + HH - 8], [U - 6, Y0 + HH - 8]], C.sig, 3.6) + path([[X0 + 6, Y0 - HH + 9], [X0 + 34, Y0 - HH + 9], [X0 + 88, Y0 + HH - 14], [U - 88, Y0 + HH - 14], [U - 34, Y0 - HH + 9], [U - 6, Y0 - HH + 9]], C.sig, 3);
        return g;
      },
      out: v => v.F < 5 ? t('no load', 'fără încărcare') : v.r === 'y' ? t(`Steel along ${sub('σ', 1)} (red) holds the concrete together: short, thin cracks`, `Armătura după ${sub('σ', 1)} (roșu) ține betonul: fisuri scurte și subțiri`) : t(`Cracks (purple) open <b>across</b> the pull ${sub('σ', 1)}`, `Fisurile (mov) se deschid <b>perpendicular</b> pe întinderea ${sub('σ', 1)}`),
    };
  }
});
