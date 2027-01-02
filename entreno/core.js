/* Lógica pura: fechas, ciclo, progresión, resúmenes y lectura de tablas. Sin interfaz. */
const Core = (() => {
  const N = typeof module !== 'undefined' ? require('./data.js') : { PLAN0, LIB, LOADS, GROUPS };
  const pad = n => String(n).padStart(2, '0');
  const iso = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const addD = (s, n) => { const d = day(s); d.setDate(d.getDate() + n); return iso(d); };
  const diff = (a, b) => Math.round((day(b) - day(a)) / 864e5);
  const monday = s => addD(s, -((day(s).getDay() + 6) % 7));
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const num = v => { const x = parseFloat(String(v ?? '').replace(',', '.')); return Number.isFinite(x) ? x : null; };
  const kg = x => x == null ? '' : String(Math.round(x * 100) / 100).replace('.', ',');
  const big = x => Math.round(x).toString().replace(/\B(?=(\d{3})+$)/g, '.');

  const week = (plan, d) => Math.floor(diff(plan.start, d) / 7) + 1;
  const phase = (plan, w) => (plan.phases || []).find(p => w >= p.a && w <= p.b);
  /* series y reserva que tocan según la semana del ciclo */
  function target(plan, ex, i, w, unload) {
    const p = phase(plan, Math.max(1, w)), iso = !ex.bas && ex.g !== 'Abdomen';
    let sets = ex.sets, rir = iso ? '1-2' : '2';
    if (p?.s === 1) { sets = Math.min(2, sets); rir = '3'; }
    if (p?.s === 2) { sets = Math.min(i < 2 ? 3 : 2, sets); rir = '2-3'; }
    if (unload) { sets = Math.max(1, ex.sets - 1); rir = '4'; }
    return { sets, rir };
  }

  /* ---- marcas ---- k siempre en kg; e.as = el número es ayuda (dominada asistida) */
  const done = e => (e.s || []).filter(s => s.d && s.r > 0);
  const eff = (e, s) => e.l === 'corp' ? (e.as ? -(s.k || 0) : (s.k || 0)) : (s.k || 0);
  const load = (e, s) => e.l === 'corp' ? (e.bw ? e.bw + eff(e, s) : null) : e.l === 'nada' ? null : (s.k || 0);
  const vol = e => done(e).reduce((t, s) => t + (load(e, s) || 0) * s.r * (e.l === 'manc' ? 2 : 1) * (e.side ? 2 : 1), 0);
  const e1 = (e, s) => { const l = load(e, s); return l ? l * (1 + Math.min(s.r, 20) / 30) : null; };
  const best = e => done(e).reduce((b, s) => !b || eff(e, s) > eff(e, b) || (eff(e, s) === eff(e, b) && s.r > b.r) ? s : b, null);
  const best1 = e => { const v = done(e).map(s => e1(e, s)).filter(Boolean); return v.length ? Math.max(...v) : null; };
  const label = (e, s) => e.l === 'nada' ? `${s.r} rep.` : e.l === 'corp' ? `${s.k ? (e.as ? '−' : '+') + kg(s.k) + ' kg' : 'Sin ayuda'} × ${s.r}` : `${kg(s.k)} kg × ${s.r}`;

  const sessions = docs => Object.entries(docs).filter(([, d]) => d.t === 'ses' && !d.del).map(([id, d]) => ({ id, ...d })).sort((a, b) => a.a - b.a);
  function history(docs, name, not) {
    const k = norm(name), out = [];
    for (const s of sessions(docs)) if (s.id !== not) for (const e of s.ex || []) if (norm(e.n) === k && done(e).length) out.push({ id: s.id, d: s.d, e });
    return out;
  }
  /* regla de la tabla: subir solo tras completar el máximo en todas las series dos visitas seguidas */
  function suggest(hist, ex, sets) {
    if (!hist.length) return null;
    const last = hist.at(-1).e, prev = hist.at(-2)?.e, b = best(last), step = ex.step || N.LOADS[ex.l]?.[1] || 2.5;
    const full = e => { const d = done(e); return d.length >= Math.min(2, sets || 2) && d.length >= (e.p || d.length) && d.every(s => s.r >= ex.hi && eff(e, s) === eff(e, best(e))); };
    const low = done(last).some(s => s.r < ex.lo), x = eff(last, b);
    if (ex.l === 'nada') return { k: null, c: 'keep', t: full(last) ? 'Máximo completado. Añade una pausa o hazlo más lento.' : 'Busca una repetición más que la última vez.' };
    const word = ex.l === 'corp' ? v => v < 0 ? `${kg(-v)} kg de ayuda` : v > 0 ? `${kg(v)} kg de lastre` : 'sin ayuda' : v => `${kg(v)} kg`;
    if (full(last) && prev && full(prev) && eff(prev, best(prev)) === x) {
      let y = x + step; if (ex.l === 'corp' && x < 0 && y > 0) y = 0;
      return { k: y, c: 'up', t: `Dos visitas al máximo. Sube a ${word(y)}.` };
    }
    if (full(last)) return { k: x, c: 'keep', t: `Máximo completado con ${word(x)}. Repítelo para confirmar.` };
    if (low) {
      const y = ex.l === 'corp' ? x - step : Math.min(x - step, Math.round(x * .93 / step) * step);
      if (ex.l !== 'corp' && y <= 0) return { k: x, c: 'keep', t: `Mantén ${word(x)} y cuida la técnica.` };
      return { k: y, c: 'down', t: `No llegaste a ${ex.lo} repeticiones. Prueba ${word(y)}.` };
    }
    return { k: x, c: 'keep', t: `Mantén ${word(x)} y suma repeticiones hasta ${ex.hi}.` };
  }
  /* récords de una sesión frente a todo lo anterior */
  function records(docs, ses) {
    const out = [];
    for (const e of ses.ex || []) {
      const b = best(e); if (!b || e.l === 'nada') continue;
      const h = history(docs, e.n, ses.id).filter(x => x.d < ses.d || (x.d === ses.d && docs[x.id].a < ses.a)); if (!h.length) continue;
      const pk = Math.max(...h.map(x => eff(x.e, best(x.e)))), p1 = Math.max(0, ...h.map(x => best1(x.e) || 0)), n1 = best1(e);
      if (eff(e, b) > pk) out.push({ n: e.n, t: label(e, b), why: 'más peso' });
      else if (n1 && p1 && n1 > p1 + .05) out.push({ n: e.n, t: label(e, done(e).find(s => e1(e, s) === n1)), why: 'más repeticiones' });
    }
    return out;
  }
  function month(docs, ym, plan, today) {
    const all = sessions(docs), ses = all.filter(s => s.d.startsWith(ym) && s.z && !(today && s.d > today)), r = { ses, sets: 0, vol: 0, min: 0, recs: [], groups: {}, ex: [] };
    const m = new Map();
    for (const s of ses) {
      r.min += Math.max(0, Math.min(240, (s.z - s.a) / 6e4)); r.recs.push(...records(docs, s).map(x => ({ ...x, d: s.d })));
      for (const e of s.ex || []) { const d = done(e); if (!d.length) continue; r.sets += d.length; r.vol += vol(e); r.groups[e.g] = (r.groups[e.g] || 0) + d.length; m.set(norm(e.n), e.n); }
    }
    for (const n of m.values()) {
      const h = history(docs, n), inM = h.filter(x => x.d.startsWith(ym)), bef = h.filter(x => x.d.slice(0, 7) < ym), top = L => L.reduce((b, x) => { const s = best(x.e); return !b || eff(x.e, s) > b.v || (eff(x.e, s) === b.v && s.r > b.s.r) ? { v: eff(x.e, s), s, e: x.e, d: x.d } : b; }, null);
      const last = bef.length ? bef.filter(x => x.d.slice(0, 7) === bef.at(-1).d.slice(0, 7)) : [], now = top(inM), ref = last.length ? top(last) : top(inM.slice(0, 1));
      r.ex.push({ n, g: inM[0].e.g, l: inM[0].e.l, now, ref, prev: !!last.length, one: !last.length && inM.length < 2, diff: now.v - ref.v, dr: now.s.r - ref.s.r, pts: h.filter(x => x.d.slice(0, 7) <= ym).map(x => eff(x.e, best(x.e))) });
    }
    const a = [plan.start, ym + '-01'].sort().at(-1), z = [addD(addD(ym + '-01', 32).slice(0, 7) + '-01', -1), today].sort()[0];
    r.planned = 0; for (let d = a; d <= z; d = addD(d, 1)) if (plan.days.some(x => !x.free && x.wd === day(d).getDay())) r.planned++;
    return r;
  }

  /* ---- reconocer ejercicios ---- */
  const STOP = new Set('de con en al la el a o y para por barra maquina mancuernas mancuerna polea'.split(' '));
  const RULES = [[/hip thrust|empuje de cadera/, 'Hip thrust en máquina'], [/puente/, 'Puente de glúteos con carga'], [/bulgar/, 'Sentadilla búlgara'], [/zancada|lunge|desplante/, 'Zancada atrás con mancuernas'], [/hack/, 'Sentadilla hack guiada'], [/goblet/, 'Sentadilla goblet'], [/sentadilla|squat/, 'Sentadilla con barra'], [/prensa.*gemel|gemel.*prensa/, 'Gemelos en prensa'], [/gemel.*sentad|soleo/, 'Gemelo sentado'], [/gemel|pantorrill|calf/, 'Gemelo de pie en máquina'], [/prensa|leg press/, 'Prensa de piernas'],
    [/femoral.*(tumb|acost)/, 'Curl femoral tumbado'], [/femoral|isqui|leg curl/, 'Curl femoral sentado'], [/extension.*(cuadri|pierna|rodilla)|leg extension/, 'Extensión de cuádriceps'], [/rumano|rdl/, 'Peso muerto rumano con barra'], [/peso muerto|deadlift/, 'Peso muerto convencional'],
    [/flexion.*inclin/, 'Flexión inclinada'], [/flexion|push ?up|lagartija/, 'Flexiones'], [/fondos|dips/, 'Fondos en paralelas'], [/(contractora|pec ?deck|aperturas?)(?!.*(inver|poster|polea))/, 'Aperturas en máquina'], [/inver.*(apertura|contractora|pec)|apertura.*(inver|poster)|reverse fly/, 'Apertura inversa en máquina'], [/pajaro|posterior/, 'Pájaros con mancuernas y pecho apoyado'], [/face ?pull|tiron a la cara/, 'Tirón a la cara con cuerda'], [/cruce|crossover/, 'Cruces en polea'],
    [/inclin.*mancuern.*|mancuern.*inclin/, 'Press inclinado con mancuernas'], [/press.*inclin.*maq/, 'Press inclinado en máquina'], [/press.*inclin|inclin.*press/, 'Press inclinado con barra'], [/declin/, 'Press declinado en máquina'], [/militar/, 'Press militar con barra'], [/press.*hombro.*maq/, 'Press de hombro en máquina'], [/press.*(hombro|arnold)|hombro.*press/, 'Press de hombros sentado'], [/press.*(pecho|horizontal).*|chest press/, 'Press de pecho en máquina'], [/banca|bench/, 'Press de banca con barra'],
    [/lateral.*maq/, 'Elevación lateral en máquina'], [/lateral.*polea/, 'Elevación lateral en polea'], [/lateral/, 'Elevación lateral con mancuernas'], [/asistid/, 'Dominada asistida neutra'], [/dominada|pull ?up|chin/, 'Dominadas'], [/brazos rectos|pull ?down recto/, 'Jalón de brazos rectos'], [/pullover/, 'Pullover en máquina'], [/jalon|pull ?down/, 'Jalón al pecho con agarre neutro'], [/remo.*(sentad|polea|gironda)/, 'Remo sentado en polea'], [/remo.*mancuern/, 'Remo con mancuerna'], [/remo.*barra/, 'Remo con barra'], [/remo|row/, 'Remo con pecho apoyado'],
    [/martillo.*(cuerda|polea)/, 'Curl martillo con cuerda'], [/martillo|hammer/, 'Curl martillo con mancuernas'], [/curl.*inclin/, 'Curl inclinado con mancuernas'], [/(curl|biceps).*polea/, 'Curl en polea baja'], [/(curl|biceps).*mancuern/, 'Curl de bíceps con mancuernas'], [/curl|biceps/, 'Curl de bíceps con barra Z'], [/triceps.*(cabeza|frances)|frances|copa/, 'Tríceps por encima de la cabeza'], [/triceps.*maq/, 'Extensión de tríceps en máquina'], [/triceps.*barra/, 'Extensión en polea con barra'], [/triceps|pushdown/, 'Extensión de tríceps con cuerda'],
    [/pallof/, 'Press Pallof en polea'], [/plancha|plank/, 'Plancha'], [/elevacion.*pierna|leg raise/, 'Elevación de piernas colgado'], [/crunch.*inver|inver.*crunch/, 'Crunch inverso en banco'], [/crunch.*polea/, 'Crunch en polea alta'], [/crunch.*maq/, 'Crunch en máquina'], [/crunch|abdominal|encogimiento/, 'Crunch sobre colchoneta'], [/granjero|farmer/, 'Paseo del granjero'], [/bici|cycling/, 'Bicicleta'], [/cinta|paseo|caminar|correr/, 'Cinta o paseo'], [/movilidad|estiramiento/, 'Movilidad de cadera']];
  function guess(name) {
    const k = norm(name), hit = N.LIB.find(x => norm(x.n) === k); if (hit) return hit;
    const T = s => norm(s).split(' ').filter(w => w && !STOP.has(w)), a = T(name); let b = null, bs = 0;
    for (const x of N.LIB) { const c = T(x.n), i = a.filter(w => c.includes(w)).length, sc = i / Math.max(a.length, c.length, 1); if (sc > bs) { bs = sc; b = x; } }
    if (bs >= .99 && a.length > 1) { const same = N.LIB.filter(x => { const c = T(x.n); return c.length === a.length && a.every(w => c.includes(w)); }); return same.sort((p, q) => ov(q.n, k) - ov(p.n, k))[0]; }
    const r = RULES.find(([re]) => re.test(k)); if (r) return N.LIB.find(x => x.n === r[1]);
    return bs >= .6 ? b : null;
  }
  const ov = (n, k) => norm(n).split(' ').filter(w => k.split(' ').includes(w)).length;
  const LOADW = [[/mancuern/, 'manc'], [/polea|cable|cuerda/, 'polea'], [/maquina|prensa|hack|multipower/, 'maq'], [/barra/, 'barra'], [/dominada|fondos/, 'corp']];
  let uid = 0; const rid = p => p + Date.now().toString(36) + (uid++).toString(36) + Math.random().toString(36).slice(2, 6);
  function mkEx(o) {
    const g = guess(o.n), k = norm(o.n), int = (v, d, a, b) => { const x = Math.round(num(v) ?? d); return Math.min(b, Math.max(a, x)); };
    const lo = int(o.lo, 8, 1, 300), l = o.l in N.LOADS ? o.l : LOADW.find(([r]) => r.test(k))?.[1] || g?.l || 'maq';
    const grp = N.GROUPS.includes(o.g) ? o.g : g?.g || 'Cardio y agarre';
    const e = { id: rid('e'), n: String(o.n).slice(0, 80), f: o.f || g?.f || 'mobility', g: grp, l, sets: int(o.sets, 3, 1, 12), lo, hi: Math.max(lo, int(o.hi, lo, 1, 300)), rest: int(o.rest, 90, 0, 900), alt: String(o.alt || '').slice(0, 80), tech: String(o.tech || (g && g.t) || '').slice(0, 400) };
    if (o.side) e.side = 1; if (num(o.w)) e.w = num(o.w); if (o.bas || e.rest >= 90) e.bas = 1; return e;
  }
  const mkDay = (wd, title, ex, i) => ({ id: rid('d'), wd, title: String(title || 'Entreno ' + (i + 1)).slice(0, 60), min: 60, ex });

  /* ---- leer una tabla desde texto, CSV o las líneas de un PDF ---- */
  const DAYS = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
  const dayOf = s => { const k = norm(s), i = DAYS.findIndex(d => k === d || k.startsWith(d + ' ')); return i < 0 ? null : i; };
  const SET = /(\d{1,2})\s*(?:[x×*]|series?\s*(?:de|x|×)\s*)\s*(\d{1,3})(?:\s*(?:-|–|—|a|\/)\s*(\d{1,3}))?/i;
  const secs = s => { let m = /(\d+(?:[.,]\d+)?)\s*(?:min(?:utos?)?\b|['’′](?!['’′]))\s*(\d{1,2})?/i.exec(s); if (m) return Math.round(num(m[1]) * 60) + (+m[2] || 0); m = /(\d{2,3})\s*(?:s(?:eg(?:undos?)?)?\b|["”″]|''|´´)/i.exec(s); return m ? +m[1] : null; };
  function parse(text) {
    const lines = String(text).split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const sep = [';', '\t', ',', '|'].find(c => lines.slice(0, 15).some(l => { const k = norm(l); return l.split(c).length > 2 && /ejercicio/.test(k) && /serie/.test(k); }));
    const out = [], get = (wd, title, key) => { let d = out.find(x => x.key === key); if (!d) out.push(d = { key, wd, title, ex: [] }); return d; };
    if (sep) {
      const split = l => { const r = []; let c = '', q = 0; for (const ch of l) { if (ch === '"') q = !q; else if (ch === sep && !q) { r.push(c.trim()); c = ''; } else c += ch; } r.push(c.trim()); return r; };
      const hi = lines.findIndex(l => { const k = norm(l); return /ejercicio/.test(k) && /serie/.test(k); }), H = split(lines[hi]).map(norm), col = re => H.findIndex(h => re.test(h));
      const c = { d: col(/^dia/), t: col(/titulo|sesion|entreno/), n: col(/ejercicio/), s: col(/serie/), r: col(/rep/), p: col(/descanso|pausa/), w: col(/peso|kg|carga/), te: col(/tecnica|nota/), a: col(/alternativa/) };
      const isH = l => { const k = norm(l); return l.split(sep).length > 2 && /ejercicio/.test(k) && /serie/.test(k); };
      let cur = null, curT = '';
      for (let i = 0; i < lines.length; i++) {
        const l = lines[i], v = split(l), one = v.filter(Boolean);
        if (isH(l)) continue;
        if (one.length === 1) { // título suelto: «Jueves: Tirón», «Día 2», el nombre de una hoja
          const t = one[0].replace(/^\W+/, ''), wd = dayOf(t.replace(/[:·|,(–-]/g, ' '));
          if (wd != null) { cur = t; curT = t.replace(/^\S+[\s:·.–|-]*/, ''); }
          else if (/^(d[ií]a|sesi[oó]n|entreno|entrenamiento)\s*[0-9a-d]\b/i.test(t) || (t.length < 50 && lines[i + 1] && isH(lines[i + 1]))) { cur = t; curT = t; }
          continue;
        }
        if (i < hi) continue;
        const n = v[c.n]; if (c.d >= 0 && v[c.d]) { cur = v[c.d]; curT = ''; } if (c.t >= 0 && v[c.t]) curT = v[c.t];
        if (!n) continue;
        const m = /(\d+)(?:\s*(?:-|–|a|\/)\s*(\d+))?/.exec(v[c.r] || '') || [], sx = SET.exec(v[c.s] || ''), lo = sx ? sx[2] : m[1], up = sx ? sx[3] || sx[2] : m[2] || m[1];
        const wd = cur == null ? null : dayOf(cur.replace(/[:·|,(–-]/g, ' ')), d = get(wd, curT || (wd == null && cur) || '', norm(cur || 'x'));
        d.ex.push(mkEx({ n, sets: sx ? sx[1] : v[c.s], lo, hi: up, rest: secs(v[c.p] || '') ?? num(v[c.p]) ?? 90, w: v[c.w], tech: v[c.te], alt: v[c.a], side: /lado|pierna|brazo/i.test(v[c.r] || '') }));
      }
    } else {
      let cur = { wd: null, title: '', key: 'x' }, last = null, n = 0;
      for (const raw of lines) {
        const l = raw.replace(/^[-–•·*▪●]+\s*/, ''), m = SET.exec(l), wd = dayOf(l.replace(/[:·|,(–-]/g, ' ')), dx = /^(?:d[ií]a|sesi[oó]n|entreno|entrenamiento)\s*([0-9a-d])\b[\s:·.–-]*(.*)/i.exec(l);
        if (!m && (wd != null || dx)) {
          if (l.length > 90) { last = null; continue; }
          const t = wd != null ? l.replace(/^\S+[\s:·.–|-]*/, '').replace(/\s*\d+\s*(series|min).*$/i, '') : dx[2];
          cur = { wd, title: t, key: wd != null ? 'w' + wd : 'd' + dx[1].toLowerCase() }; last = null; continue;
        }
        if (m) {
          let name = l.slice(0, m.index).replace(/^\d{1,2}\s*[-–:]\s*\d{1,2}\s+/, '').replace(/^\d{1,2}[.)ºª]\s*/, '').replace(/[\s:;,·|(–-]+$/, '').trim(), rest = l.slice(m.index + m[0].length);
          if (!name) name = rest.replace(/^(\s*(reps?|repeticiones)\.?)?\s*(de\s+)?/i, '').replace(/[,(|;·–-].*$/, '').replace(/\d.*$/, '').trim();
          const k = norm(name); if (k.length < 3 || name.length > 62 || /^(que|como|elige|haz|extra|semana|min|ejemplo|series?)\b/.test(k)) { last = null; continue; }
          const w = /(\d+(?:[.,]\d+)?)\s*kg/i.exec(rest), d = get(cur.wd, cur.title, cur.key); if (cur.title) d.title = cur.title;
          last = mkEx({ n: name, sets: m[1], lo: m[2], hi: m[3] || m[2], rest: secs(rest) ?? 90, w: w?.[1], side: /lado|por pierna|por brazo|cada/i.test(rest) }); last._t = []; d.ex.push(last); n++; continue;
        }
        if (last) {
          const a = /^alternativa\s*[·:\-–]?\s*(.+)/i.exec(l);
          if (a) { last.alt = a[1].slice(0, 80); last = null; }
          else if (/^(min \d|extra|inicio|entrenamiento)/i.test(l)) last = null;
          else if (last._t.length < 3) { last._t.push(l.replace(/^ver( alt\.?)?\s+/i, '')); last.tech = last._t.join(' ').slice(0, 400); }
        }
      }
    }
    const ok = out.filter(d => d.ex.length); ok.forEach(d => d.ex.forEach(e => delete e._t));
    return place(ok);
  }
  /* reparte los días sin nombre por la semana */
  function place(list) {
    const slots = { 1: [1], 2: [1, 4], 3: [1, 3, 5], 4: [1, 2, 4, 5], 5: [1, 2, 3, 4, 5], 6: [1, 2, 3, 4, 5, 6] }[list.length] || [1, 2, 3, 4, 5, 6, 0], used = new Set(list.map(d => d.wd).filter(x => x != null));
    return list.slice(0, 7).map((d, i) => { let wd = d.wd; if (wd == null) { wd = slots.find(x => !used.has(x)) ?? [1, 2, 3, 4, 5, 6, 0].find(x => !used.has(x)) ?? 1; used.add(wd); } return mkDay(wd, d.title, d.ex, i); }).sort((a, b) => (a.wd + 6) % 7 - (b.wd + 6) % 7);
  }
  /* valida lo que devuelve Claude o una copia de seguridad */
  function fromJson(j) {
    const L = Array.isArray(j) ? j : j?.days || j?.dias; if (!Array.isArray(L)) return [];
    return place(L.map(d => ({ wd: d.wd != null && d.wd >= 0 && d.wd <= 6 ? Math.round(d.wd) : d.day ? dayOf(d.day) : null, title: d.title, ex: (d.ex || d.exercises || []).filter(e => e && (e.n || e.name)).slice(0, 25).map(e => mkEx({ ...e, n: e.n || e.name })) })).filter(d => d.ex.length));
  }
  const toCsv = plan => '\ufeffDía;Sesión;Ejercicio;Series;Repeticiones;Descanso (s);Peso (kg);Alternativa;Técnica\n' + plan.days.filter(d => !d.free).flatMap(d => d.ex.map(e => [['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'][d.wd], d.title, e.n, e.sets, e.lo + '-' + e.hi + (e.side ? ' por lado' : ''), e.rest, kg(e.w), e.alt, e.tech].map(q).join(';'))).join('\n');
  const q = v => { let s = String(v ?? ''); if (/^[=+@]/.test(s)) s = "'" + s; return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  return { iso, day, addD, diff, monday, norm, num, kg, big, week, phase, target, done, eff, load, vol, e1, best, best1, label, sessions, history, suggest, records, month, guess, mkEx, mkDay, parse, fromJson, toCsv, q, rid, pad };
})();
if (typeof module !== 'undefined') module.exports = Core;
