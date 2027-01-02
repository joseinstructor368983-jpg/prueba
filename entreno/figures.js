/* Dibujos animados de los ejercicios.
   Cada figura es un cuerpo articulado: se definen dos posturas (A = inicio, B = final)
   y el material de gimnasio. El motor resuelve codos y rodillas (cinemática inversa). */
const Fig = (() => {
  const TH = 44, SH = 42, TO = 50, UA = 30, FA = 28, D = Math.PI / 180;
  const add = (p, q, k = 1) => [p[0] + q[0] * k, p[1] + q[1] * k];
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
  const len = p => Math.hypot(p[0], p[1]);
  const rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
  const dir = a => [Math.sin(a * D), Math.cos(a * D)]; // 0 = abajo, 90 = delante, 180 = arriba
  const n1 = x => x.toFixed(1);
  const pt = p => n1(p[0]) + ' ' + n1(p[1]);
  const C = {
    skin: '#d49b76', skin2: '#a9744f', shirt: '#24566b', shirt2: '#1b4353', short: '#122b38', short2: '#0c1f29',
    shoe: '#f7faf7', shoe2: '#c3cfc8', hair: '#3a2a22', hot: '#ff5a36', hot2: '#c9421f',
    frame: '#8fa59c', pad: '#33454e', iron: '#1b2a32', cable: '#4b5d66', lime: '#8fd14f'
  };
  const ik = (P, T, l1, l2, s) => {
    let v = sub(T, P), d = len(v) || .01, u = [v[0] / d, v[1] / d];
    const dd = Math.max(Math.abs(l1 - l2) + .5, Math.min(d, l1 + l2 - .2));
    const a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd))));
    return { m: add(P, rot(u, s * a), l1), e: add(P, u, dd), miss: Math.max(0, d - l1 - l2) };
  };
  /* segmento cónico redondeado */
  const cap = (p, r1, q, r2, c) => {
    const v = sub(q, p), d = len(v) || .01, u = [v[0] / d, v[1] / d], n = [-u[1], u[0]];
    return `<path fill="${c}" d="M${pt(add(p, n, r1))}A${n1(r1)} ${n1(r1)} 0 1 1 ${pt(add(p, n, -r1))}L${pt(add(q, n, -r2))}A${n1(r2)} ${n1(r2)} 0 1 1 ${pt(add(q, n, r2))}Z"/>`
      .replace(/A(\S+) (\S+) 0 1 1 /g, 'A$1 $2 0 0 1 ');
  };
  const mid = (p, q, k) => add(p, sub(q, p), k);
  const ln = (p, q, w, c, o = '') => `<line x1="${n1(p[0])}" y1="${n1(p[1])}" x2="${n1(q[0])}" y2="${n1(q[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${o}/>`;
  const ci = (p, r, c, o = '') => `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${r}" fill="${c}" ${o}/>`;
  const el = (p, rx, ry, c, a = 0) => `<ellipse cx="${n1(p[0])}" cy="${n1(p[1])}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${n1(a)} ${pt(p)})"/>`;
  const bx = (p, w, h, a = 0, c = C.pad, r = 5) => `<rect x="${n1(p[0] - w / 2)}" y="${n1(p[1] - h / 2)}" width="${w}" height="${h}" rx="${r}" fill="${c}" transform="rotate(${n1(a)} ${pt(p)})"/>`;
  const fr = (...ps) => `<polyline points="${ps.map(pt).join(' ')}" fill="none" stroke="${C.frame}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
  const plate = (p, r = 18) => ci(p, r, C.iron) + ci(p, r - 4, '#2d414b') + ci(p, 4, '#b9c6c0');
  const dbEnd = p => ci(p, 9, C.iron) + ci(p, 5.5, '#2d414b') + ci(p, 2.4, '#b9c6c0');
  const db = (p, a) => `<g transform="rotate(${n1(a)} ${pt(p)})">${bx(p, 24, 4, 0, '#9aaba4', 2)}${bx([p[0] - 11, p[1]], 8, 15, 0, C.iron, 2.5)}${bx([p[0] + 11, p[1]], 8, 15, 0, C.iron, 2.5)}</g>`;
  const pulley = p => ci(p, 7, C.iron) + ci(p, 3, '#b9c6c0');
  const cable = (p, q) => ln(p, q, 1.8, C.cable);
  const tower = (x, y = 20) => bx([x, (y + 216) / 2], 16, 216 - y, 0, C.frame, 3) + [0, 1, 2, 3, 4, 5].map(i => bx([x, 205 - i * 9], 24, 7, 0, i > 3 ? '#5d717a' : C.iron, 1.5)).join('');
  const roll = p => ci(p, 7.5, C.pad) + ci(p, 2.5, '#b9c6c0');
  const ang = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) / D;

  /* ---------- cuerpo de perfil ---------- */
  function side(p) {
    const J = {}, u = [Math.sin(p.t * D), -Math.cos(p.t * D)], n = [Math.cos(p.t * D), Math.sin(p.t * D)];
    J.u = u; J.n = n; J.hip = p.h; J.sh = add(p.h, u, TO); J.miss = 0;
    const arm = (sh, a, ar, ag, e) => {
      if (ag) { const m = add(sh, dir(ag[0]), UA); return { m, e: add(m, dir(ag[1]), FA) }; }
      const r = ik(sh, ar ? add(add(sh, n, ar[0]), u, ar[1]) : a, UA, FA, e); J.miss = Math.max(J.miss, r.miss); return r;
    };
    const leg = (h, f, lg, k) => {
      if (lg) { const m = add(h, dir(lg[0]), TH); return { m, e: add(m, dir(lg[1]), SH) }; }
      const r = ik(h, f, TH, SH, k); J.miss = Math.max(J.miss, r.miss); return r;
    };
    const o = [5, -2];
    const A = arm(J.sh, p.a, p.ar, p.ag, p.e ?? 1); J.el = A.m; J.ha = A.e;
    const L = leg(J.hip, p.f, p.lg, p.k ?? -1); J.kn = L.m; J.an = L.e;
    J.sh2 = add(J.sh, o); J.hip2 = add(J.hip, o);
    const A2 = arm(J.sh2, p.a2 || (p.a && add(p.a, o)), p.ar, p.ag2 || p.ag, p.e ?? 1); J.el2 = A2.m; J.ha2 = A2.e;
    const L2 = leg(J.hip2, p.f2 || (p.f && add(p.f, o)), p.lg2 || p.lg, p.k ?? -1); J.kn2 = L2.m; J.an2 = L2.e;
    J.fr = p.fr || 0; J.fr2 = p.fr2 ?? J.fr;
    J.hd = add(add(J.sh, u, 23), rot(n, 0), 2 + (p.hd || 0));
    return J;
  }
  const foot = (an, a, c) => `<g transform="translate(${pt(an)}) rotate(${n1(a)})"><path fill="${c}" d="M-7 -4Q-9 7 -7 7.5L17 7.5Q19 3 13 1.5L5 -4Z"/><path fill="#00000030" d="M-7.6 5L17.8 5L17 8L-7 8Z"/></g>`;
  function drawSide(J, hot, eq) {
    const H = m => hot.includes(m), q = [];
    const legs = (h, k, a, f, far) => {
      const s = far ? C.skin2 : C.skin, sh = far ? C.short2 : C.short, hc = far ? C.hot2 : C.hot;
      const tf = d => [d[1], -d[0]], dt = (v => { const l = len(v); return [v[0] / l, v[1] / l]; }), th = dt(sub(k, h)), si = dt(sub(a, k));
      q.push(foot(a, f, far ? C.shoe2 : C.shoe), cap(k, 7.4, a, 4.6, s));
      q.push(el(add(mid(k, a, .33), tf(si), -2.6), 11, 5.6, H('calf') ? hc : s, ang(k, a)));
      if (H('tib')) q.push(el(add(mid(k, a, .4), tf(si), 2), 11, 3, hc, ang(k, a)));
      q.push(cap(h, 12, k, 7.8, s), cap(h, 12.6, mid(h, k, .62), 10.6, sh));
      if (H('quad')) q.push(el(add(mid(h, k, .56), tf(th), 4.2), 17, 5.2, hc, ang(h, k)));
      if (H('ham')) q.push(el(add(mid(h, k, .55), tf(th), -4.4), 17, 5, hc, ang(h, k)));
    };
    const arms = (s0, e, h, far) => {
      const s = far ? C.skin2 : C.skin, hc = far ? C.hot2 : C.hot, v = sub(e, s0), l = len(v), f = [v[1] / l, -v[0] / l];
      q.push(cap(s0, 7.6, e, 5.6, s));
      if (H('bi')) q.push(el(add(mid(s0, e, .58), f, 2.2), 10.5, 4.6, hc, ang(s0, e)));
      if (H('tri')) q.push(el(add(mid(s0, e, .52), f, -2.4), 11.5, 4.4, hc, ang(s0, e)));
      q.push(cap(e, 5.6, h, 3.8, s));
      if (H('fore')) q.push(el(mid(e, h, .35), 9, 4.6, hc, ang(e, h)));
      q.push(ci(h, 5, s), cap(s0, 8.8, mid(s0, e, .36), 7.4, H('delt') ? hc : far ? C.shirt2 : C.shirt));
    };
    q.push(eq.b || '');
    arms(J.sh2, J.el2, J.ha2, 1);
    legs(J.hip2, J.kn2, J.an2, J.fr2, 1);
    q.push(eq.m || '');
    // cuello y cabeza
    q.push(cap(add(J.sh, J.u, 4), 6, add(J.hd, J.u, -4), 5.4, C.skin));
    const ha = Math.atan2(J.u[0], -J.u[1]) / D;
    q.push(`<g transform="translate(${pt(J.hd)}) rotate(${n1(ha)})"><path fill="${C.skin}" d="M-10 -3A10.5 11 0 0 1 10.5 -3L12.6 1.6L10.4 3.2Q10.5 11.5 3 11.5Q-9 9 -10 -3Z"/><path fill="${C.hair}" d="M-10.6 3.5Q-13.5 -12.5 1 -13.5Q10 -13 10.8 -5.5Q3 -7 -1.5 -4.5L-2.5 2Q-5 7 -7.5 8Q-10 7 -10.6 3.5Z"/><circle cx="7" cy="-.6" r="1.2" fill="#22303a"/></g>`);
    legs(J.hip, J.kn, J.an, J.fr, 0);
    // tronco
    const P = (k, d) => add(add(J.hip, J.u, k), J.n, d);
    const poly = (ps, c) => `<path fill="${c}" d="M${pt(ps[0])}${ps.slice(1).map(x => 'C' + x.map(pt).join(' ')).join('')}Z"/>`;
    q.push(poly([P(-3, -12), [P(12, -12), P(20, -10), P(30, -13)], [P(42, -15), P(54, -12), P(56, -3)], [P(57, 5), P(50, 12), P(40, 13.5)], [P(28, 14), P(14, 10), P(-3, 11)], [P(-8, 8), P(-8, -8), P(-3, -12)]], C.shirt));
    q.push(poly([P(6, -11.6), [P(6, -4), P(6, 4), P(6, 10.6)], [P(0, 12), P(-9, 10), P(-9, 0)], [P(-9, -10), P(0, -14), P(6, -11.6)]], C.short));
    if (H('chest')) q.push(el(P(41, 8), 10, 5.2, C.hot, J.a0 = ang(P(0, 0), P(1, 0)) + 8));
    if (H('lats')) q.push(el(P(33, -8), 14, 5, C.hot, ang(P(0, 0), P(1, 0))));
    if (H('abs')) q.push(el(P(21, 6.5), 13, 4.4, C.hot, ang(P(0, 0), P(1, 0))));
    if (H('low')) q.push(el(P(16, -8), 11, 3.6, C.hot, ang(P(0, 0), P(1, 0))));
    if (H('glute')) q.push(el(P(-1, -7), 9.5, 7.6, C.hot, ang(P(0, 0), P(1, 0))));
    q.push(eq.f || '');
    arms(J.sh, J.el, J.ha, 0);
    if (H('rdelt')) q.push(ci(add(J.sh, J.n, -4), 6, C.hot));
    q.push(eq.t || '');
    return q.join('');
  }

  /* ---------- cuerpo de frente / espalda ---------- */
  function front(p) {
    const J = { c: p.c, sides: [] }, sy = p.c[1] - 48; J.sy = sy; J.miss = 0; J.hd = [p.c[0], sy - 23];
    for (const s of [-1, 1]) {
      const sh = [p.c[0] + 20 * s, sy], as = p.as || [1, 1];
      const t = [p.c[0] + p.a[0] * s, p.a[1]], r = ik(sh, t, UA * as[0], FA * as[1], (p.e ?? 1) * s);
      J.miss = Math.max(J.miss, r.miss);
      J.sides.push({ s, sh, el: r.m, ha: r.e, hip: [p.c[0] + 9 * s, p.c[1]], kn: [p.c[0] + p.kn[0] * s, p.kn[1]], an: [p.c[0] + p.f[0] * s, p.f[1]] });
    }
    return J;
  }
  function drawFront(J, hot, eq, back) {
    const H = m => hot.includes(m), q = [eq.b || ''], [cx, hy] = J.c, sy = J.sy;
    for (const L of J.sides) {
      q.push(`<path fill="${C.shoe}" d="M${n1(L.an[0] - 6)} ${n1(L.an[1] - 2)}h12l${L.s > 0 ? 3 : 0} 9h-15z"/>`, cap(L.kn, 7.4, L.an, 4.8, C.skin));
      q.push(el(add(mid(L.kn, L.an, .32), [L.s * 2, 0]), 5.5, 11, H('calf') ? C.hot : C.skin), cap(L.hip, 11, L.kn, 7.6, C.skin), cap(L.hip, 11.6, mid(L.hip, L.kn, .62), 10, C.short));
      if (H('quad')) q.push(el(mid(L.hip, L.kn, .6), 6, 14, C.hot, -ang(L.hip, L.kn) + 90));
    }
    q.push(eq.m || '', cap([cx, sy + 2], 6.4, [cx, sy - 14], 5.8, C.skin));
    q.push(`<path fill="${C.shirt}" d="M${n1(cx - 24)} ${n1(sy)}Q${n1(cx - 20)} ${n1(sy - 8)} ${cx} ${n1(sy - 8)}Q${n1(cx + 20)} ${n1(sy - 8)} ${n1(cx + 24)} ${n1(sy)}Q${n1(cx + 21)} ${n1(sy + 20)} ${n1(cx + 15.5)} ${n1(hy - 10)}L${n1(cx + 16)} ${n1(hy + 2)}L${n1(cx - 16)} ${n1(hy + 2)}L${n1(cx - 15.5)} ${n1(hy - 10)}Q${n1(cx - 21)} ${n1(sy + 20)} ${n1(cx - 24)} ${n1(sy)}Z"/>`);
    q.push(`<path fill="${C.short}" d="M${n1(cx - 16.5)} ${n1(hy - 5)}H${n1(cx + 16.5)}L${n1(cx + 19)} ${n1(hy + 9)}H${n1(cx - 19)}Z"/>`);
    for (const s of [-1, 1]) {
      if (H('chest')) q.push(el([cx + 9.5 * s, sy + 10], 9, 7, C.hot, 12 * s));
      if (H('lats')) q.push(`<path fill="${C.hot}" d="M${n1(cx + 2 * s)} ${n1(sy + 8)}Q${n1(cx + 14 * s)} ${n1(sy + 4)} ${n1(cx + 21 * s)} ${n1(sy + 9)}Q${n1(cx + 16 * s)} ${n1(sy + 24)} ${n1(cx + 4 * s)} ${n1(sy + 34)}Z"/>`);
      if (H('trap')) q.push(`<path fill="${C.hot}" d="M${n1(cx + 2 * s)} ${n1(sy - 7)}L${n1(cx + 15 * s)} ${n1(sy - 4)}L${n1(cx + 2 * s)} ${n1(sy + 14)}Z"/>`);
      if (H('abs')) for (const k of [22, 29, 36]) q.push(bx([cx + 4 * s, sy + k], 7, 5.6, 0, C.hot, 2));
    }
    q.push(ci(J.hd, 11, C.skin));
    q.push(back ? `<path fill="${C.hair}" d="M${n1(cx - 11.6)} ${n1(J.hd[1] + 2)}a11.6 12.5 0 1 1 23.2 0q-3 7.5-11.6 7.5t-11.6-7.5z"/>`
      : `<path fill="${C.hair}" d="M${n1(cx - 11.6)} ${n1(J.hd[1] - 1)}a11.6 12.5 0 1 1 23.2 0q-4-6-11.6-6t-11.6 6z"/><circle cx="${n1(cx - 4)}" cy="${n1(J.hd[1] + 1)}" r="1.2" fill="#22303a"/><circle cx="${n1(cx + 4)}" cy="${n1(J.hd[1] + 1)}" r="1.2" fill="#22303a"/>`);
    q.push(eq.f || '');
    for (const A of J.sides) {
      q.push(cap(A.sh, 7.8, A.el, 5.6, C.skin));
      if (H('bi')) q.push(el(mid(A.sh, A.el, .58), 9, 5, C.hot, ang(A.sh, A.el)));
      if (H('tri')) q.push(el(mid(A.sh, A.el, .58), 10, 4, C.hot, ang(A.sh, A.el)));
      q.push(cap(A.el, 5.6, A.ha, 3.9, C.skin), ci(A.ha, 5, C.skin), cap(A.sh, 9, mid(A.sh, A.el, .36), 7.4, H('delt') ? C.hot : C.shirt));
    }
    q.push(eq.t || '');
    return q.join('');
  }

  /* ---------- cuerpo desde arriba ---------- */
  function top(p) {
    const J = { c: p.c, sides: [], miss: 0 };
    for (const s of [-1, 1]) {
      const sh = [p.c[0] + 24 * s, p.c[1]], t = [p.c[0] + p.a[0] * s, p.a[1]], as = p.as || [1, 1], r = ik(sh, t, UA * as[0], FA * as[1], (p.e ?? 1) * s);
      J.miss = Math.max(J.miss, r.miss); J.sides.push({ s, sh, el: r.m, ha: r.e });
    }
    return J;
  }
  function drawTop(J, hot, eq, p) {
    const H = m => hot.includes(m), [x, y] = J.c, q = [eq.b || ''];
    if (p.seat) for (const s of [-1, 1]) q.push(cap([x + 10 * s, y + 2], 11, [x + 15 * s, y - 42], 8, C.skin), cap([x + 10 * s, y + 2], 11.6, [x + 13 * s, y - 26], 10, C.short), el([x + 16 * s, y - 52], 6, 11, C.shoe));
    else for (const s of [-1, 1]) q.push(el([x + 13 * s, y - 10], 6, 13, C.shoe));
    q.push(eq.m || '', `<path fill="${C.shirt}" d="M${x - 30} ${y}Q${x - 28} ${y - 14} ${x} ${y - 15}Q${x + 28} ${y - 14} ${x + 30} ${y}Q${x + 26} ${y + 14} ${x} ${y + 14}Q${x - 26} ${y + 14} ${x - 30} ${y}Z"/>`);
    for (const s of [-1, 1]) {
      if (H('chest')) q.push(el([x + 11 * s, y - 10], 11, 5, C.hot, 8 * s));
      if (H('lats') || H('trap')) q.push(el([x + 11 * s, y + 9], 12, 4, C.hot, -8 * s));
    }
    for (const A of J.sides) {
      q.push(cap(A.sh, 8, A.el, 5.8, C.skin), cap(A.el, 5.8, A.ha, 4, C.skin), ci(A.ha, 5, C.skin), cap(A.sh, 9, mid(A.sh, A.el, .36), 7.6, H('delt') ? C.hot : C.shirt));
      if (H('rdelt')) q.push(ci(add(A.sh, [0, 4]), 6.5, C.hot));
    }
    q.push(el([x, y - 2], 10, 12, C.hair), el([x, y - 13], 2.6, 3, C.skin));
    if (H('abs')) q.push(el([x, y - 15], 9, 4, C.hot));
    q.push(eq.f || '', eq.t || '');
    return q.join('');
  }

  /* ---------- material ---------- */
  const FL = 216;
  const along = (J, k, d) => add(add(J.hip, J.u, k), J.n, d);
  const back = (J, l = 62, k = 27, w = 10) => { const c = along(J, k, -17); return bx(c, l, w, ang(J.hip, J.sh)); };
  const seat = (J, w = 46, dx = 8) => bx([J.hip[0] + dx, J.hip[1] + 18], w, 10) + fr([J.hip[0] + dx, J.hip[1] + 24], [J.hip[0] + dx, FL - 2]) + bx([J.hip[0] + dx, FL - 2], 54, 5, 0, C.frame, 2);
  const bench = (x, y, w = 110) => bx([x, y], w, 10) + fr([x - w / 2 + 14, y + 6], [x - w / 2 + 14, FL - 2]) + fr([x + w / 2 - 14, y + 6], [x + w / 2 - 14, FL - 2]);
  const lever = (piv, h) => fr(piv, h) + ci(piv, 5, C.iron);
  const grip = h => bx(h, 7, 20, 0, C.iron, 3);
  const SEATED = { lg: [86, 4] };
  const walk = (x, y, ph, st = 26, lift = 12) => { const a = ph * 2 * Math.PI; return [x + st * Math.cos(a), y - lift * Math.max(0, Math.sin(a))]; };

  const F = {
    bench: { m: ['chest', 'tri'], A: { h: [180, 134], t: -90, a: [130, 78], f: [214, 209] }, B: { a: [142, 117] }, eq: J => ({ b: fr([104, 82], [104, FL]) + bench(150, 153, 130), t: plate(J.ha) }) },
    incdb: { m: ['chest', 'delt'], A: { h: [172, 162], t: -60, a: [134, 81], f: [222, 209] }, B: { a: [142, 126] }, eq: J => ({ b: back(J, 74) + seat(J, 40, 10) + fr([128, 166], [118, FL]), t: dbEnd(J.ha), m: dbEnd(J.ha2) }) },
    incbar: { m: ['chest', 'delt'], A: { h: [172, 162], t: -60, a: [134, 81], f: [222, 209] }, B: { a: [143, 124] }, eq: J => ({ b: fr([100, 80], [100, FL]) + back(J, 74) + seat(J, 40, 10), t: plate(J.ha) }) },
    incmach: { m: ['chest', 'delt'], A: { h: [122, 166], t: -18, a: [132, 120], ...SEATED }, B: { a: [152, 92] }, eq: J => ({ b: fr([78, 60], [78, FL]) + lever([78, 66], [J.ha[0], J.ha[1]]) + back(J) + seat(J), t: grip(J.ha) }) },
    machpress: { m: ['chest', 'tri'], A: { h: [122, 166], t: -8, a: [136, 126], ...SEATED }, B: { a: [170, 122] }, eq: J => ({ b: fr([84, 40], [84, FL]) + fr([84, 44], [J.ha[0], 52], J.ha) + back(J) + seat(J), t: grip(J.ha) }) },
    decmach: { m: ['chest', 'tri'], A: { h: [122, 166], t: -12, a: [134, 130], ...SEATED }, B: { a: [157, 148] }, eq: J => ({ b: fr([78, 60], [78, FL]) + fr([78, 64], [J.ha[0] - 4, J.ha[1] - 40], J.ha) + back(J) + seat(J), t: grip(J.ha) }) },
    dip: { m: ['tri', 'chest'], A: { h: [158, 117], t: 4, a: [163, 124], lg: [12, -55], fr: 40 }, B: { h: [154, 143], t: 20, lg: [18, -50] }, eq: J => ({ b: fr([126, 132], [236, 132]) + fr([226, 132], [226, FL]), t: bx([J.ha[0] + 2, 130], 24, 6, 0, C.iron, 3) }) },
    pushupinc: { m: ['chest', 'tri'], A: { h: [145, 155], t: 55, a: [212, 174], f: [76, 201], fr: 46 }, B: { h: [154, 172], t: 68 }, eq: () => ({ b: bx([226, 198], 54, 36, 0, C.pad, 4) + bx([226, 181], 58, 7, 0, C.frame, 3) }) },
    pushup: { m: ['chest', 'tri'], A: { h: [145, 176], t: 73, a: [194, 212], f: [64, 202], fr: 46 }, B: { h: [147, 191], t: 83 }, eq: () => ({}) },
    fly: { v: 'f', m: ['chest'], A: { c: [160, 128], a: [76, 84], kn: [13, 168], f: [15, 208], as: [1, 1] }, B: { a: [6, 112], as: [.85, .8] }, eq: J => ({ b: tower(34) + tower(286), f: cable([42, 50], J.sides[0].ha) + cable([278, 50], J.sides[1].ha) + pulley([42, 50]) + pulley([278, 50]), t: J.sides.map(s => bx(s.ha, 5, 15, 0, C.iron, 2)).join('') }) },
    pecdeck: { v: 't', seat: 1, m: ['chest'], A: { c: [160, 150], a: [78, 128] }, B: { a: [9, 94] }, eq: J => ({ b: bx([160, 172], 66, 13) + bx([160, 200], 90, 12, 0, C.frame), t: J.sides.map(s => fr([160 + s.s * 96, 184], [s.ha[0] + s.s * 9, s.ha[1] - 2]) + bx([s.ha[0] + s.s * 4, s.ha[1]], 7, 20, 0, C.iron, 3)).join('') }) },
    revfly: { v: 't', seat: 1, m: ['rdelt', 'trap'], A: { c: [160, 164], a: [16, 108], e: 1 }, B: { a: [80, 166] }, eq: J => ({ b: bx([160, 64], 90, 12, 0, C.frame), m: bx([160, 142], 48, 12), f: J.sides.map(s => fr([160 + s.s * 12, 70], [160 + s.s * (30 + Math.abs(s.ha[0] - 160) * .9), 92 + (s.ha[1] - 108) * .5], s.ha) + bx(s.ha, 7, 20, 0, C.iron, 3)).join('') }) },
    birds: { v: 't', m: ['rdelt', 'trap'], A: { c: [160, 126], a: [22, 112], as: [.35, .35] }, B: { a: [80, 122], as: [1, 1] }, eq: J => ({ b: bx([160, 158], 42, 100), t: J.sides.map(s => db(s.ha, 90)).join('') }) },
    ohpdb: { v: 'f', m: ['delt', 'tri'], A: { c: [160, 166], a: [42, 103], kn: [24, 176], f: [26, 208] }, B: { a: [22, 62] }, eq: J => ({ b: bx([160, 128], 50, 84) + bx([160, 180], 56, 10) + fr([160, 184], [160, FL]), t: J.sides.map(s => db(s.ha, 0)).join('') }) },
    ohpmach: { v: 'f', m: ['delt', 'tri'], A: { c: [160, 166], a: [42, 103], kn: [24, 176], f: [26, 208] }, B: { a: [34, 64] }, eq: J => ({ b: fr([92, 30], [92, FL]) + fr([228, 30], [228, FL]) + fr([92, 32], [228, 32]) + bx([160, 128], 50, 84) + bx([160, 180], 56, 10), t: J.sides.map(s => fr([160 + s.s * 68, s.ha[1] + 8], s.ha) + bx(s.ha, 20, 7, 0, C.iron, 3)).join('') }) },
    ohpbar: { m: ['delt', 'tri'], A: { h: [150, 123.6], t: -2, a: [162, 82], f: [151, 209] }, B: { a: [154, 21] }, eq: J => ({ t: plate(J.ha, 16) }) },
    lat: { v: 'f', m: ['delt'], A: { c: [160, 126], a: [30, 132], kn: [12, 167], f: [14, 208] }, B: { a: [76, 76] }, eq: J => ({ t: J.sides.map(s => db(s.ha, ang(s.el, s.ha) + 90)).join('') }) },
    latmach: { v: 'f', m: ['delt'], A: { c: [160, 166], a: [36, 142], kn: [24, 176], f: [26, 208], as: [1, .45] }, B: { a: [62, 112], as: [1, .45] }, eq: J => ({ b: bx([160, 60], 120, 10, 0, C.frame) + fr([104, 60], [104, FL]) + fr([216, 60], [216, FL]) + bx([160, 128], 46, 80) + bx([160, 180], 56, 10), t: J.sides.map(s => bx(add(mid(s.sh, s.el, .8), [s.s * 5, -7]), 26, 9, ang(s.sh, s.el))).join('') }) },
    latcable: { v: 'f', m: ['delt'], A: { c: [160, 126], a: [30, 132], kn: [12, 167], f: [14, 208] }, B: { a: [76, 76] }, eq: J => ({ b: tower(34) + tower(286), t: J.sides.map(s => cable([160 - s.s * 118, 198], s.ha) + pulley([160 - s.s * 118, 198]) + bx(s.ha, 5, 14, 0, C.iron, 2)).join('') }) },
    facepull: { m: ['rdelt', 'lats'], A: { h: [136, 123.6], t: -4, a: [187, 68], e: -1, f: [140, 209] }, B: { a: [157, 53] }, eq: J => ({ b: tower(284), t: cable([272, 56], add(J.ha, [16, 0])) + pulley([272, 56]) + ln(add(J.ha, [16, 0]), add(J.ha, [-2, -4]), 4, '#d9cba0') + ln(add(J.ha, [16, 0]), add(J.ha, [-2, 5]), 4, '#d9cba0') }) },
    pullup: { v: 'f', back: 1, m: ['lats', 'bi'], A: { c: [160, 133], a: [25, 29], kn: [12, 172], f: [9, 200] }, B: { c: [160, 101], kn: [13, 139], f: [9, 168] }, eq: J => ({ b: fr([78, 18], [242, 18]) + fr([78, 18], [78, FL]) + fr([242, 18], [242, FL]), t: J.sides.map(s => ln([s.ha[0], 18], [s.ha[0], 34], 6, C.iron)).join('') }) },
    pullupA: { v: 'f', back: 1, m: ['lats', 'bi'], A: { c: [160, 133], a: [25, 29], kn: [13, 172], f: [11, 182] }, B: { c: [160, 101], kn: [13, 140], f: [11, 150] }, eq: J => ({ b: fr([78, 18], [242, 18]) + fr([78, 18], [78, FL]) + fr([242, 18], [242, FL]), t: bx([160, J.sides[0].kn[1] + 12], 62, 11) + fr([160, J.sides[0].kn[1] + 19], [160, FL]) + fr([160, J.sides[0].kn[1] + 30], [242, J.sides[0].kn[1] + 30]) + J.sides.map(s => ln([s.ha[0], 18], [s.ha[0], 34], 6, C.iron)).join('') }) },
    pulldown: { v: 'f', back: 1, m: ['lats', 'bi'], A: { c: [160, 166], a: [32, 63], kn: [20, 182], f: [22, 208] }, B: { a: [32, 108] }, eq: J => { const y = J.sides[0].ha[1]; return { b: fr([92, 16], [228, 16]) + fr([92, 16], [92, FL]) + fr([228, 16], [228, FL]) + bx([160, 180], 58, 10), m: bx([160, 166], 74, 10), t: cable([160, 18], [160, y - 18]) + pulley([160, 18]) + ln([160, y - 18], [128, y - 8], 4, C.iron) + ln([160, y - 18], [192, y - 8], 4, C.iron) + J.sides.map(s => ln([s.ha[0], y - 9], [s.ha[0], y + 8], 6, C.iron)).join('') }; } },
    row: { m: ['lats', 'bi'], A: { h: [112, 176], t: 14, a: [180, 138], f: [188, 186], fr: -75 }, B: { t: -4, a: [131, 153] }, eq: J => ({ b: tower(276, 60) + bx([118, 194], 84, 9) + fr([94, 200], [94, FL]) + fr([140, 200], [140, FL]) + bx([201, 184], 7, 40, 14, C.frame, 3), t: cable([264, 146], add(J.ha, [12, 0])) + pulley([264, 146]) + ln(add(J.ha, [12, 0]), add(J.ha, [0, -6]), 4, C.iron) + ln(add(J.ha, [12, 0]), add(J.ha, [0, 7]), 4, C.iron) }) },
    csrow: { m: ['lats', 'rdelt'], A: { h: [118, 146], t: 52, a: [162, 170], f: [92, 208], fr: 12 }, B: { a: [132, 142] }, eq: J => ({ b: bx(along(J, 26, 19), 80, 10, ang(J.hip, J.sh)) + fr(along(J, 20, 26), [170, FL]) + fr(along(J, 46, 26), [206, FL]) + fr([124, FL - 1], [216, FL - 1]), t: db(J.ha, 0), m: db(J.ha2, 0) }) },
    barrow: { m: ['lats', 'bi'], A: { h: [126, 133], t: 58, a: [168, 161], f: [146, 209] }, B: { a: [146, 138] }, eq: J => ({ t: plate(J.ha) }) },
    dbrow: { m: ['lats', 'bi'], A: { h: [122, 135], t: 74, a: [170, 177], a2: [188, 168], f: [136, 209], f2: [138, 168], fr2: 90 }, B: { a: [140, 138] }, eq: J => ({ b: bench(190, 176, 124), t: db(J.ha, 0) }) },
    straight: { m: ['lats'], A: { h: [126, 128], t: 24, ag: [128, 130], f: [138, 209] }, B: { t: 18, ag: [20, 24] }, eq: J => ({ b: tower(266), t: cable([252, 28], J.ha) + pulley([252, 28]) + ci(J.ha, 4.5, C.iron) }) },
    pullover: { m: ['lats'], A: { h: [136, 166], t: -8, ag: [178, 176], ...SEATED }, B: { ag: [28, 34] }, eq: J => ({ b: fr([96, 40], [96, FL]) + back(J) + seat(J) + lever(J.sh, J.ha), t: bx(J.ha, 9, 16, 0, C.iron, 3) }) },
    curlinc: { m: ['bi'], A: { h: [162, 164], t: -38, ag: [0, 8], f: [212, 209] }, B: { ag: [6, 138] }, eq: J => ({ b: back(J, 76) + seat(J, 40, 10), t: dbEnd(J.ha), m: dbEnd(J.ha2) }) },
    curlbar: { m: ['bi'], A: { h: [152, 123.6], t: -1, ag: [2, 14], f: [153, 209] }, B: { ag: [10, 146] }, eq: J => ({ t: plate(J.ha, 14) }) },
    curldb: { m: ['bi'], A: { h: [152, 123.6], t: -1, ag: [0, 10], f: [153, 209] }, B: { ag: [8, 146] }, eq: J => ({ m: dbEnd(J.ha2), t: dbEnd(J.ha) }) },
    hammer: { m: ['bi', 'fore'], A: { h: [152, 123.6], t: -1, ag: [0, 10], f: [153, 209] }, B: { ag: [8, 142] }, eq: J => ({ m: db(J.ha2, ang(J.el2, J.ha2) + 90), t: db(J.ha, ang(J.el, J.ha) + 90) }) },
    curlcable: { m: ['bi'], A: { h: [136, 123.6], t: -2, ag: [4, 24], f: [138, 209] }, B: { ag: [10, 142] }, eq: J => ({ b: tower(262), t: cable([248, 200], J.ha) + pulley([248, 200]) + ci(J.ha, 5, C.iron) }) },
    curlrope: { m: ['bi', 'fore'], A: { h: [136, 123.6], t: -2, ag: [4, 24], f: [138, 209] }, B: { ag: [10, 142] }, eq: J => { const k = add(J.ha, [9, 14]); return { b: tower(262), t: cable([248, 200], k) + pulley([248, 200]) + ln(k, add(J.ha, [-2, -5]), 4.5, '#d9cba0') }; } },
    pushdown: { m: ['tri'], A: { h: [138, 123.6], t: 10, ag: [2, 112], f: [140, 209] }, B: { ag: [0, 12] }, eq: J => { const k = add(J.ha, [8, -16]); return { b: tower(262), t: cable([190, 24], k) + fr([262, 22], [192, 22]) + pulley([190, 24]) + ln(k, add(J.ha, [1, 7]), 4.5, '#d9cba0') }; } },
    pushbar: { m: ['tri'], A: { h: [138, 123.6], t: 10, ag: [2, 112], f: [140, 209] }, B: { ag: [0, 12] }, eq: J => ({ b: tower(262), t: cable([190, 24], J.ha) + fr([262, 22], [192, 22]) + pulley([190, 24]) + bx(J.ha, 13, 9, 0, C.iron, 4) }) },
    ohtri: { m: ['tri'], A: { h: [158, 128], t: 20, ag: [158, 284], f: [186, 209], f2: [128, 206], fr2: 30 }, B: { ag: [152, 150] }, eq: J => ({ b: tower(56), t: cable([70, 120], J.ha) + pulley([70, 120]) + ln(J.ha, add(J.ha, [-8, 3]), 5, '#d9cba0') }) },
    trimach: { m: ['tri'], A: { h: [126, 166], t: 4, ag: [52, 142], ...SEATED }, B: { ag: [52, 62] }, eq: J => ({ b: back(J) + seat(J) + bx(add(J.el, [-6, 12]), 40, 9, 38) + fr([212, 176], [212, FL]) + fr(add(J.el, [0, 14]), [212, 180]), t: lever(J.el, J.ha) + grip(J.ha) }) },
    squat: { m: ['quad', 'glute'], A: { h: [150, 123.6], t: 5, ar: [-7, 1], e: -1, f: [152, 209] }, B: { h: [126, 172], t: 38 }, eq: J => ({ b: fr([222, 40], [222, FL]) + fr([222, 150], [206, 150]), t: plate(add(add(J.sh, J.n, -8), J.u, 3)) }) },
    goblet: { m: ['quad', 'glute'], A: { h: [150, 123.6], t: 2, ar: [17, -10], f: [152, 209] }, B: { h: [128, 172], t: 26 }, eq: J => ({ t: db(add(J.ha, [3, 2]), 90) }) },
    hack: { m: ['quad', 'glute'], A: { h: [136, 124], t: -24, ar: [9, 2], f: [176, 196], fr: -18 }, B: { h: [154, 163] }, eq: J => ({ b: fr([78, 26], [176, FL]) + bx(along(J, 28, -17), 78, 11, ang(J.hip, J.sh)) + bx([188, 209], 62, 8, -18, C.frame, 3), t: bx(add(J.sh, [3, -12]), 20, 9, -24) }) },
    legpress: { m: ['quad', 'glute'], A: { h: [116, 178], t: -52, a: [134, 186], f: [176, 120], fr: -135 }, B: { f: [149, 145] }, eq: J => { const p = add(J.an, [8, -8]); return { b: fr([150, FL - 2], [262, 84]) + back(J, 76) + bx([120, 196], 42, 9, 8) + fr([66, FL - 2], [160, FL - 2]) + fr([104, 200], [104, FL]), m: bx(p, 10, 62, 45, C.frame, 3) + plate(add(p, [26, -6]), 15) }; } },
    calfpress: { m: ['calf'], A: { h: [116, 178], t: -52, a: [134, 186], f: [174, 122], fr: -152 }, B: { f: [172, 124], fr: -112 }, eq: J => { const d = J.fr + 135, p = [188 + d * .22, 108 - d * .22]; return { b: fr([150, FL - 2], [262, 84]) + back(J, 76) + bx([120, 196], 42, 9, 8) + fr([66, FL - 2], [160, FL - 2]), m: bx(p, 9, 58, 45, C.frame, 3) + plate(add(p, [24, -8]), 15) }; } },
    legext: { m: ['quad'], A: { h: [122, 158], t: -12, a: [126, 168], lg: [88, 2] }, B: { lg: [88, 84] }, eq: J => ({ b: back(J) + bx([138, 176], 66, 10) + fr([138, 182], [138, FL]) + bx([138, FL - 2], 80, 5, 0, C.frame, 2) + lever(J.kn, J.an), t: roll(add(J.an, rot([9, 0], (ang(J.kn, J.an) - 90) * D))) }) },
    legcurlseat: { m: ['ham'], A: { h: [122, 158], t: -14, a: [150, 138], lg: [89, 86] }, B: { lg: [89, -16] }, eq: J => ({ b: back(J) + bx([134, 176], 58, 10) + fr([134, 182], [134, FL]) + bx([134, FL - 2], 80, 5, 0, C.frame, 2) + lever(J.kn, J.an), t: bx([150, 145], 28, 9) + roll(add(J.an, rot([-10, 0], (ang(J.kn, J.an) - 90) * D))) }) },
    legcurllie: { m: ['ham'], A: { h: [152, 144], t: 88, a: [218, 176], lg: [-91, -93], fr: 88 }, B: { lg: [-91, -198], fr: 192 }, eq: J => ({ b: bench(176, 164, 128) + lever(J.kn, J.an) + fr([J.kn[0], J.kn[1]], [120, 172]), t: roll(add(J.an, rot([-10, 0], (ang(J.kn, J.an) - 90) * D))) + ln([218, 170], [218, 184], 6, C.iron) }) },
    calfstand: { m: ['calf'], A: { h: [152, 113], t: 0, ar: [14, -8], f: [150, 197], fr: -16 }, B: { h: [158, 103], f: [158, 186], fr: 35 }, eq: J => ({ b: fr([222, 30], [222, FL]) + fr([222, J.sh[1] - 11], [J.sh[0], J.sh[1] - 11]) + bx([178, 209], 40, 14, 0, C.frame, 3), t: bx([J.sh[0], J.sh[1] - 12], 30, 10) }) },
    calfseat: { m: ['calf'], A: { h: [118, 170], t: 2, a: [150, 148], f: [162, 205], fr: -12 }, B: { f: [168, 195], fr: 30 }, eq: J => ({ b: bx([118, 188], 50, 10) + fr([118, 192], [118, FL]) + fr([J.kn[0] + 4, J.kn[1] - 14], [232, 176], [232, FL]) + plate([214, J.kn[1] + 2], 14) + bx([188, 213], 34, 7, 0, C.frame, 2), t: bx([J.kn[0] - 4, J.kn[1] - 13], 34, 10) }) },
    rdl: { m: ['ham', 'glute'], A: { h: [152, 123.6], t: 3, a: [157, 132], f: [152, 209] }, B: { h: [126, 133], t: 74, a: [170, 174] }, eq: J => ({ t: plate(J.ha) }) },
    rdldb: { m: ['ham', 'glute'], A: { h: [152, 123.6], t: 3, a: [158, 132], f: [152, 209] }, B: { h: [126, 133], t: 74, a: [170, 174] }, eq: J => ({ m: dbEnd(J.ha2), t: dbEnd(J.ha) }) },
    deadlift: { m: ['ham', 'glute', 'low'], A: { h: [122, 160], t: 56, a: [163, 188], f: [148, 209] }, B: { h: [152, 123.6], t: 0, a: [156, 132] }, eq: J => ({ t: plate(J.ha, 22) }) },
    thrust: { m: ['glute'], A: { h: [138, 190], t: -53, a: [146, 172], f: [192, 209] }, B: { h: [148, 161], t: -89, a: [152, 146] }, eq: J => ({ b: fr([60, 192], [60, FL]) + bx([88, 182], 62, 14) + fr([88, 188], [88, FL]) + fr([232, 196], along(J, 2, 18)) + fr([232, 196], [232, FL]) + plate([216, along(J, 2, 18)[1] * .35 + 125], 14), t: bx(along(J, 2, 17), 24, 12, 0) }) },
    bridge: { m: ['glute'], A: { h: [145, 202], t: -87, a: [148, 186], f: [188, 209] }, B: { h: [141, 178], t: -116, a: [143, 163] }, eq: J => ({ b: bx([118, 218], 170, 5, 0, C.lime, 2), t: plate(along(J, 2, 20), 15) }) },
    lunge: { m: ['quad', 'glute'], A: { h: [168, 123.6], t: 2, a: [170, 132], f: [172, 209], f2: [168, 209], fr2: 0 }, B: { h: [148, 161], t: 8, a: [155, 167], f2: [96, 202], fr2: 52 }, eq: J => ({ m: db(J.ha2, 0), t: db(J.ha, 0) }) },
    splitsquat: { m: ['quad', 'glute'], A: { h: [136, 136], t: 2, a: [139, 142], f: [172, 209], f2: [96, 202], fr2: 46 }, B: { h: [146, 161], t: 6, a: [151, 167], fr2: 52 }, eq: J => ({ b: fr([230, 110], [230, FL]), m: db(J.ha2, 0), t: db(J.ha, 0) }) },
    bulgarian: { m: ['quad', 'glute'], A: { h: [144, 129], t: 8, a: [151, 135], f: [166, 209], f2: [86, 172], fr2: 120 }, B: { h: [134, 164], t: 20, a: [151, 171] }, eq: J => ({ b: bench(72, 186, 60), m: db(J.ha2, 0), t: db(J.ha, 0) }) },
    cablecrunch: { m: ['abs'], A: { h: [132, 166], t: 14, ar: [14, 16], lg: [8, -88], fr: 172 }, B: { h: [128, 167], t: 84 }, eq: J => ({ b: tower(266) + bx([126, 217], 110, 5, 0, C.lime, 2), t: cable([252, 30], J.ha) + pulley([252, 30]) + ln(J.ha, add(J.ha, [7, -11]), 5, '#d9cba0') }) },
    machcrunch: { m: ['abs'], A: { h: [130, 166], t: -8, ar: [16, 4], ...SEATED }, B: { t: 42 }, eq: J => ({ b: fr([84, 60], [84, FL]) + seat(J) + fr([84, 166], [84, 100], along(J, 46, 22)), t: bx(along(J, 42, 20), 38, 11, ang(J.hip, J.sh)) }) },
    crunch: { m: ['abs'], A: { h: [162, 202], t: -87, ar: [3, 18], f: [212, 209] }, B: { t: -56 }, eq: () => ({ b: bx([150, 218], 190, 5, 0, C.lime, 2) }) },
    revcrunch: { m: ['abs'], A: { h: [166, 146], t: -90, a: [88, 150], e: -1, lg: [128, 32], fr: 10 }, B: { h: [163, 134], t: -104, lg: [206, 108], fr: -50 }, eq: () => ({ b: bench(140, 165, 140) }) },
    legraise: { m: ['abs'], A: { h: [158, 138], t: 0, a: [160, 32], lg: [4, 2], fr: 30 }, B: { lg: [96, 88], t: -8, h: [162, 138] }, eq: () => ({ b: fr([90, 28], [230, 28]) + fr([90, 28], [90, FL]) + fr([230, 28], [230, FL]), t: ln([148, 28], [172, 28], 7, C.iron) }) },
    plank: { m: ['abs'], A: { h: [140, 184], t: 82, ag: [2, 92], f: [57, 203], fr: 46 }, B: { h: [140, 181], t: 84 }, eq: () => ({ b: bx([130, 219], 200, 5, 0, C.lime, 2) }) },
    pallof: { v: 't', m: ['abs'], A: { c: [176, 158], a: [4, 130], e: 1 }, B: { a: [4, 104] }, eq: J => { const h = [J.c[0], J.sides[0].ha[1] - 2]; return { b: bx([34, h[1]], 26, 74, 0, C.frame, 4), t: cable([48, h[1]], h) + pulley([48, h[1]]) + bx(h, 14, 8, 0, C.iron, 3) }; } },
    farmer: { m: ['fore', 'lats'], fn: p => ({ h: [156, 125], t: 1, a: [158, 133], f: walk(154, 207, p, 22, 9), f2: walk(158, 205, p + .5, 22, 9), fr: 0 }), eq: J => ({ m: db(J.ha2, 0), t: db(J.ha, 0) }) },
    walk: { m: ['calf'], fn: p => ({ h: [150, 122], t: 3, ag: [24 * Math.cos(p * 2 * Math.PI + Math.PI), 38 + 24 * Math.cos(p * 2 * Math.PI + Math.PI)], ag2: [24 * Math.cos(p * 2 * Math.PI), 38 + 24 * Math.cos(p * 2 * Math.PI)], f: walk(148, 201, p, 24, 9), f2: walk(152, 200, p + .5, 24, 9) }), eq: () => ({ b: fr([226, 92], [238, 206]) + bx([222, 90], 36, 8, -12, C.iron, 3) + bx([150, 213], 196, 10, 0, C.pad, 4) }) },
    bike: { m: ['quad'], fn: p => { const a = p * 2 * Math.PI; return { h: [126, 126], t: 24, a: [194, 112], f: [158 + 15 * Math.cos(a), 184 + 15 * Math.sin(a)], f2: [158 - 15 * Math.cos(a), 184 - 15 * Math.sin(a)], fr: 8 }; }, eq: J => ({ b: ci([222, 184], 27, C.iron) + ci([222, 184], 21, '#5d717a') + ci([222, 184], 5, C.lime) + fr([158, 186], [222, 184]) + fr([158, 186], [130, 146]) + fr([158, 186], [196, 126]) + bx([126, 143], 36, 9, -4) + bx([174, 214], 130, 6, 0, C.frame, 3) + ln([158, 186], [J.an2[0], J.an2[1] + 8], 5, C.iron), m: ln([158, 186], [J.an[0], J.an[1] + 8], 5, C.iron), t: ln([196, 126], [198, 108], 6, C.iron) }) },
    mobility: { m: ['glute', 'quad'], A: { h: [140, 158], t: 4, a: [172, 146], f: [184, 209], lg2: [-20, -88], fr2: 176 }, B: { h: [154, 168], t: -4, a: [184, 158], lg2: [-38, -88] }, eq: () => ({ b: bx([140, 219], 180, 5, 0, C.lime, 2) }) },
  };

  const lerp = (a, b, t) => a === undefined ? b : b === undefined ? a : Array.isArray(a) ? a.map((x, i) => x + (b[i] - x) * t) : a + (b - a) * t;
  function pose(f, t) {
    if (f.fn) return f.fn(t);
    const o = {}; for (const k of new Set([...Object.keys(f.A), ...Object.keys(f.B)])) o[k] = lerp(f.A[k], f.B[k], t); return o;
  }
  function body(id, t) {
    const f = F[id] || F.mobility, p = pose(f, t);
    if (f.v === 'f') { const J = front(p); return [drawFront(J, f.m, f.eq(J), f.back), J.miss]; }
    if (f.v === 't') { const J = top(p); return [drawTop(J, f.m, f.eq(J), f), J.miss]; }
    const J = side(p); return [drawSide(J, f.m, f.eq(J)), J.miss];
  }
  const ground = id => (F[id] || {}).v === 't' ? '' : '<path d="M14 217.5H306" stroke="#12303d" stroke-opacity=".22" stroke-width="2" stroke-linecap="round"/><ellipse cx="160" cy="219" rx="104" ry="4" fill="#12303d" opacity=".1"/>';
  const svg = (id, t = 0, label = "", crop = 0) => `<svg class="fig" viewBox="${crop ? "56 8 214 214" : "0 0 320 232"}" ${label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`}>${ground(id)}<g>${body(id, t)[0]}</g></svg>`;
  /* anima un <svg class="fig">; devuelve función para parar */
  function play(el, id, ms = 3200) {
    const g = el.querySelector('g'), f = F[id] || F.mobility; let raf, t0;
    const step = now => {
      if (!el.isConnected) return; t0 ??= now;
      const x = ((now - t0) % ms) / ms;
      g.innerHTML = body(id, f.fn ? x * 2 % 1 : (1 - Math.cos(x * 2 * Math.PI)) / 2)[0]; raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
  }
  const set = (el, id, t) => { el.querySelector('g').innerHTML = body(id, t)[0]; };
  return { svg, play, set, ids: Object.keys(F), has: id => id in F, loop: id => !!F[id]?.fn, _body: body };
})();
if (typeof module !== 'undefined') module.exports = Fig;
