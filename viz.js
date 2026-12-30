'use strict';
// Tools and controls for the interactive drawings of the Idea step. The drawings themselves are in viz/sNN.js (one file per subject), added with VIZ.add; build-app.js joins them into drawings.js. Rules: IDEA-BRIEF.md
// V['subject.item'] = { h, c: controls, draw(v), out(v), fix?(v), play?, handle?(v), drag?(v, x, y) }.
// v = the current values; draw returns SVG (380 wide, h high), out returns the line of numbers under it.
// Colours as in the lecture sketches: σ, ε, N, M red; τ, γ, T green. Compression blue, displacement orange.
window.VIZ = (() => {
  const C = { ink: '#1c232d', soft: '#566173', line: '#b9c3cf', body: '#f6e7c8', edge: '#8a7446', sig: '#c8372a', neg: '#2f6db5', tau: '#4b8412', mov: '#b86400', plas: '#7a3fa0' };
  const V = {}, W = 380;
  let lang = 'en';
  const t = (en, ro) => lang === 'ro' ? ro : en, at = x => typeof x === 'function' ? x : Array.isArray(x) ? t(...x) : x;
  const nf = (x, d = 0, sign) => { const s = Math.abs(x).toLocaleString(lang === 'ro' ? 'ro-RO' : 'en-GB', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: false }); return (Number(Math.abs(x).toFixed(d)) === 0 ? '' : x < 0 ? '−' : sign ? '+' : '') + s; };
  const low = s => String(s).replace(/_\{([^}]+)\}|_([A-Za-z0-9]+)/g, (m, a, b) => `<sub>${a || b}</sub>`), sub = (a, b) => `${a}<sub>${b}</sub>`, rad = a => a * Math.PI / 180, tan = a => Math.tan(rad(a)), mix = (a, b, k) => a + (b - a) * k;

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
  const say = (x, y, s, c = C.ink, a = 'middle', size = 15, b = 600) => `<text x="${r(x)}" y="${r(y)}" fill="${c}" text-anchor="${a}" font-size="${size}" font-weight="${b}">${String(s).replace(/_(?:\{([^}]*)\}|([A-Za-z0-9α-ω]+))/g, (_, a, b) => `<tspan dy="4" font-size="72%">${a || b}</tspan><tspan dy="-4">&#8203;</tspan>`)}</text>`;
  const wall = (x, y1, y2, side = -1) => line(x, y1, x, y2, C.ink, 2.4) + Array.from({ length: Math.floor((y2 - y1) / 9) }, (_, i) => line(x, y1 + 9 * i + 4, x + 8 * side, y1 + 9 * i + 12, C.ink, 1.1)).join(''); // side −1 = body on the right of the wall, 1 = body on the left
  const dim = (x1, x2, y, s, c = C.soft) => line(x1, y, x2, y, c, 1.3) + line(x1, y - 5, x1, y + 5, c, 1.3) + line(x2, y - 5, x2, y + 5, c, 1.3) + say((x1 + x2) / 2, y + 17, s, c, 'middle', 14);
  const mesh = (f, nx, ny, fill = C.body) => { const row = (j, k = 24) => Array.from({ length: k + 1 }, (_, i) => f(i / k, j)), col = i => Array.from({ length: 9 }, (_, j) => f(i, j / 8)); let g = poly([...row(0), ...col(1), ...row(1).reverse(), ...col(0).reverse()], fill, C.edge, 1.8); for (let i = 1; i < nx; i++) g += path(col(i / nx), C.edge, .8); for (let j = 1; j < ny; j++) g += path(row(j / ny), C.edge, .8); return g; };
  const axes = (x0, y0, x1, y1, sx, sy) => arrow(x0, y0, x1, y0, C.ink, 1.4) + arrow(x0, y0, x0, y1, C.ink, 1.4) + say(x1, y0 + 17, sx, C.ink, 'end', 13) + say(x0 + 7, y1 + 8, sy, C.ink, 'start', 13);
  const range = (k, l, min, max, step, v, show) => ({ k, l, min, max, step, v, show }), pick = (k, l, o) => ({ k, l, o, v: o[0][0] }), push = (l, to) => ({ l, to });

  // more shapes for beams, bars and sections
  const circle = (x, y, R, fill = C.body, c = C.edge, w = 1.6, dash = '') => `<circle cx="${r(x)}" cy="${r(y)}" r="${r(Math.max(0, R))}" fill="${fill}" stroke="${c}" stroke-width="${w}" ${dash && `stroke-dasharray="${dash}"`}/>`;
  const fade = (o, g) => `<g opacity="${Math.round(Math.max(0, Math.min(1, o)) * 100) / 100}">${g}</g>`, turn = (a, x, y, g) => `<g transform="rotate(${r(-a)} ${r(x)} ${r(y)})">${g}</g>`; // degrees, counterclockwise
  const ground = (x1, x2, y, k) => line(x1, y, x2, y, C.ink, 2.4) + Array.from({ length: Math.floor((x2 - x1) / 9) }, (_, i) => line(x1 + 9 * i + (k < 0 ? 0 : 9), y, x1 + 9 * i + (k < 0 ? 9 : 0), y + 8 * k, C.ink, 1.1)).join('');
  const ceil = (x1, x2, y) => ground(x1, x2, y, -1), floor = (x1, x2, y) => ground(x1, x2, y, 1);
  const pin = (x, y) => poly([[x, y], [x - 9, y + 15], [x + 9, y + 15]], '#fff', C.ink, 1.8) + floor(x - 15, x + 15, y + 15), roller = (x, y) => circle(x, y + 7, 6.5, '#fff', C.ink, 1.8) + line(x - 14, y + 15, x + 14, y + 15, C.ink, 2);
  const couple = (x, y, R, k, c, w = 3) => k > 0 ? arc(x, y, R, -130, 130, c, w, 1) : arc(x, y, R, 130 + 180, -130 + 180, c, w, 1); // k > 0 counterclockwise, k < 0 clockwise
  const dimV = (y1, y2, x, s, c = C.soft, a = 'start') => line(x, y1, x, y2, c, 1.3) + line(x - 5, y1, x + 5, y1, c, 1.3) + line(x - 5, y2, x + 5, y2, c, 1.3) + say(x + (a === 'end' ? -9 : 9), (y1 + y2) / 2 + 5, s, c, a, 14);
  const beam = (f, x0, x1, y0, th, nx = 10, ny = 1, fill) => { const L = x1 - x0, h = .004; return mesh((s, q) => { const a = Math.atan((f(Math.min(1, s + h)) - f(Math.max(0, s - h))) / ((Math.min(1, s + h) - Math.max(0, s - h)) * L)), z = (q - .5) * th; return [x0 + s * L - z * Math.sin(a), y0 + f(s) + z * Math.cos(a)]; }, nx, ny, fill); };
  const udl = (x0, x1, y, h, c = C.ink, n = 9) => h < 3 ? '' : line(x0, y - h, x1, y - h, c, 1.6) + Array.from({ length: n }, (_, i) => arrow(mix(x0, x1, i / (n - 1)), y - h, mix(x0, x1, i / (n - 1)), y, c, 1.6)).join('');
  const curve = (f, x0, x1, c = C.ink, w = 2.4, dash = '', n = 80) => path(Array.from({ length: n + 1 }, (_, i) => { const x = mix(x0, x1, i / n); return [x, f(x)]; }), c, w, dash);
  const diagram = (f, x0, x1, y0, k, { c = C.sig, down = false, lines = 12, signs = true, n = 160 } = {}) => { // f(s), s = 0…1 from x0 to x1; k = pixels per unit; down = positive values below the axis
    const g = down ? 1 : -1, pts = Array.from({ length: n + 1 }, (_, i) => [mix(x0, x1, i / n), y0 + g * k * f(i / n)]); let out = poly([[x0, y0], ...pts, [x1, y0]], c, 'none', 0, '', .13) + Array.from({ length: lines - 1 }, (_, i) => { const p = pts[Math.round((i + 1) / lines * n)]; return Math.abs(p[1] - y0) > 1.5 ? line(p[0], y0, ...p, c, .8) : ''; }).join('') + line(x0, y0, x1, y0, C.ink, 1.5) + path([[x0, y0], ...pts, [x1, y0]], c, 2.4);
    if (signs) for (let i = 0, a = 0; i <= n; i++) { const s = Math.sign(Math.round(f(i / n) * k)), e = i === n || Math.sign(Math.round(f((i + 1) / n) * k)) !== s; if (e) { if (s) { let m = a; for (let j = a; j <= i; j++) if (Math.abs(pts[j][1] - y0) > Math.abs(pts[m][1] - y0) + .5) m = j; const u = pts.slice(a, i + 1), mid = u[Math.floor(u.length / 2)], p = Math.abs(mid[1] - y0) > 24 ? mid : pts[m]; if (Math.abs(p[1] - y0) > 24 && pts[i][0] - pts[a][0] > 26) { const X = Math.max(pts[a][0] + 11, Math.min(pts[i][0] - 11, p[0])), Y = (p[1] + y0) / 2; out += circle(X, Y, 8, '#fff', c, 1.4) + line(X - 4, Y, X + 4, Y, c, 1.6) + (s > 0 ? line(X, Y - 4, X, Y + 4, c, 1.6) : ''); } } a = i + 1; } }
    return out; };
  const stress = (x, y0, y1, f, k, { n = 7, tau = false, w = 2.2 } = {}) => { // values along a vertical cut at x, f(q), q = 0 at y0 … 1 at y1; k = pixels per unit; + to the right (red), − to the left (blue); tau = green
    const N = 60, v = Array.from({ length: N + 1 }, (_, i) => f(i / N) * k), Y = q => mix(y0, y1, q), col = a => tau ? C.tau : a >= 0 ? C.sig : C.neg; let out = '';
    for (const s of [1, -1]) if (v.some(a => a * s > .4)) out += poly([[x, y0], ...v.map((a, i) => [x + (a * s > 0 ? a : 0), Y(i / N)]), [x, y1]], col(s), 'none', 0, '', .2);
    for (let i = 0; i < N; i++) if (Math.max(Math.abs(v[i]), Math.abs(v[i + 1])) > .4) out += line(x + v[i], Y(i / N), x + v[i + 1], Y((i + 1) / N), col(v[i] + v[i + 1]), w);
    for (let i = 0; i < n; i++) { const q = n > 1 ? i / (n - 1) : .5, a = f(q) * k; out += arrow(x, Y(q), x + a, Y(q), col(a), 1.7); }
    return out + line(x, y0 - 6, x, y1 + 6, C.ink, 2); };
  const sec = (kind, x, y, b, h, tw = b * .2, tf = h * .16, fill = C.body, c = C.edge) => { // cross-section, x = middle, y = top edge; tw = web (or wall), tf = flange (or wall)
    const l = x - b / 2, R = x + b / 2, B = y + h, a = x - tw / 2, d = x + tw / 2;
    if (kind === 'rect') return rect(l, y, b, h, fill, c); if (kind === 'circle') return circle(x, y + h / 2, h / 2, fill, c); if (kind === 'ring') return circle(x, y + h / 2, h / 2, fill, c) + circle(x, y + h / 2, h / 2 - tw, '#f8fafc', c); if (kind === 'box') return rect(l, y, b, h, fill, c) + rect(l + tw, y + tf, b - 2 * tw, h - 2 * tf, '#f8fafc', c);
    return poly({ I: [[l, y], [R, y], [R, y + tf], [d, y + tf], [d, B - tf], [R, B - tf], [R, B], [l, B], [l, B - tf], [a, B - tf], [a, y + tf], [l, y + tf]], T: [[l, y], [R, y], [R, y + tf], [d, y + tf], [d, B], [a, B], [a, y + tf], [l, y + tf]], U: [[l, y], [R, y], [R, y + tf], [l + tw, y + tf], [l + tw, B - tf], [R, B - tf], [R, B], [l, B]], L: [[l, y], [l + tw, y], [l + tw, B - tf], [R, B - tf], [R, B], [l, B]] }[kind], fill, c); };
  const tools = { C, r, t, nf, sub, rad, tan, mix, line, path, poly, rect, circle, dot, head, arrow, arc, couple, say, wall, ceil, floor, pin, roller, dim, dimV, mesh, beam, udl, curve, diagram, stress, sec, fade, turn, axes, range, pick, push };

  // ---------- controls ----------
  const state = {}, seen = new Set(), calm = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches; let run = {}, eye;
  const start = d => Object.assign({}, d.more, ...d.c.filter(c => c.k).map(c => ({ [c.k]: c.v })));
  const def = id => V[id.replace('?', '')]; // "1.16?" = drawing 1.16 used as a question of the idea quiz: own state, no play button, the line of numbers hidden by the styles
  const mask = (g, hide, put) => hide ? g.replace(/<text [\s\S]*?<\/text>/g, x => new RegExp(hide).test(x.replace(/<[^>]*>|&#8203;/g, '')) ? put && x.replace(/>[\s\S]*/, `>${put}</text>`) : x) : g; // hide = pattern of the labels that would give the answer away
  const snap = (id, v, { hide, box, put = '?' } = {}) => { const d = V[id], s = Object.assign(start(d), v); if (d.fix) d.fix(s); return `<svg viewBox="${(box || [0, 0, W, d.h]).join(' ')}" aria-hidden="true">${mask(d.draw(s), hide, put)}</svg>`; }; // a still picture in one state
  const paint = (el, id) => {
    const d = def(id), v = state[id]; if (d.fix) d.fix(v);
    el.querySelector('.d').innerHTML = mask(d.draw(v), el.dataset.hide, '?'); el.querySelector('.out').innerHTML = d.out(v);
    if (d.handle) { const [x, y] = d.handle(v), h = el.querySelector('.hd'); h.setAttribute('cx', x); h.setAttribute('cy', y); }
    d.c.forEach((c, i) => {
      if (c.o) el.querySelectorAll(`[data-ch="${i}"]`).forEach(b => b.setAttribute('aria-pressed', b.value === v[c.k]));
      else if (c.k) { const x = el.querySelector(`[data-rg="${i}"]`); x.value = v[c.k]; const s = c.show(v); el.querySelector(`[data-val="${i}"]`).innerHTML = low(s); if (s) x.setAttribute('aria-valuetext', s); if (typeof c.l === 'function') el.querySelector(`[data-lab="${i}"]`).innerHTML = low(c.l(v)); }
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
      const id = el.dataset.viz, d = def(id), ask = id.endsWith('?'), v = state[id] = state[id] || start(d);
      el.innerHTML = `<svg viewBox="0 0 ${W} ${d.h}" aria-hidden="true"><g class="d"></g>${d.handle ? '<circle class="hd" r="17"/>' : ''}</svg><p class="out"></p><div class="ctl">${d.c.map((c, i) => c.o ? `<div class="seg" role="group">${c.l ? `<span>${low(at(c.l))}</span>` : ''}${c.o.map(o => `<button type="button" data-ch="${i}" value="${o[0]}">${low(t(o[1], o[2]))}</button>`).join('')}</div>` : c.k ? `<label class="rg"><span data-lab="${i}">${low(typeof c.l === 'function' ? c.l(v) : at(c.l))}</span><input type="range" data-rg="${i}" min="${c.min}" max="${c.max}" step="${c.step}"><output data-val="${i}"></output></label>` : `<button type="button" data-push="${i}">${at(c.l)}</button>`).join('')}${d.play && !ask ? `<button type="button" class="pl"><i></i>${playText}</button>` : ''}</div>`;
      paint(el, id);
      el.addEventListener('input', e => { const c = d.c[+e.target.dataset.rg]; if (!c) return; stop(id); v[c.k] = +e.target.value; paint(el, id); });
      el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.ch) { stop(id); v[d.c[+b.dataset.ch].k] = b.value; paint(el, id); } else if (b.dataset.push) go(el, id, d.c[+b.dataset.push].to); else if (run[id]) stop(id); else go(el, id, d.play); });
      if (d.handle) { const s = el.querySelector('svg'), h = el.querySelector('.hd'), move = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); d.drag(v, p.x, p.y); paint(el, id); }; h.addEventListener('pointerdown', e => { stop(id); h.setPointerCapture(e.pointerId); h.onpointermove = move; e.preventDefault(); }); h.onpointerup = h.onpointercancel = () => { h.onpointermove = null; }; }
      if (d.play && !ask) eye.observe(el);
    });
  };
  return { snap, add: f => f(V, tools), has: id => id in V, start, setLang: l => { lang = l; }, mount, ids: () => Object.keys(V), V, state, seen };
})();
