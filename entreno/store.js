/* Guardado: primero en este dispositivo y, si la página se abre en Claude, también en la cuenta
   (colección privada data/users/<id>). Gana siempre la versión más reciente de cada ficha. */
const Store = (() => {
  const KEY = 'entreno.v1'; let docs = {}, dirty = new Set(), base = {}, col = null, ready = false, busy = false, subs = [], wait = 4000;
  const st = { mode: 'local', err: '' };
  try { const j = JSON.parse(localStorage.getItem(KEY) || '{}'); docs = j.docs || {}; dirty = new Set(j.dirty || []); base = j.base || {}; } catch { }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ docs, dirty: [...dirty], base })); st.full = false; } catch { st.full = true; } };
  const tell = why => subs.forEach(f => f(why));
  const clone = x => JSON.parse(JSON.stringify(x));
  function put(id, doc) { docs[id] = { ...doc, u: Date.now() }; dirty.add(id); save(); flush(); }
  const del = id => put(id, { del: 1, t: docs[id]?.t || '' });
  async function flush() {
    if (!col || !ready || busy) return; busy = true;
    for (const id of [...dirty]) {
      const d = docs[id]; if (!d) { dirty.delete(id); continue; }
      try { await col.doc(id).set(clone(d)); base[id] = d.u; if (docs[id].u === d.u) dirty.delete(id); st.mode = 'cloud'; st.err = ''; wait = 4000; }
      catch (e) {
        if (['invalid_argument', 'quota_exceeded', 'not_granted', 'revoked', 'capability_disabled'].includes(e?.code)) { st.mode = 'blocked'; st.err = e.code; }
        else { st.err = 'retry'; setTimeout(flush, wait); wait = Math.min(wait * 2, 12e4); }
        break;
      }
    }
    busy = false; save(); tell('status');
    if (!st.err && dirty.size) flush();
  }
  async function connect() {
    if (!window.claude?.use) return;
    st.mode = 'connecting'; tell('status');
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]).catch(() => []);
    const uid = db && user ? await user.id().catch(() => null) : null;
    if (!uid) { st.mode = 'local'; tell('status'); return; }
    col = db.collection('data/users/' + uid);
    const slow = setTimeout(() => { if (!ready) { st.mode = 'slow'; tell('status'); } }, 1e4);
    col.onSnapshot(snap => {
      let ch = false;
      for (const d of snap.docs) {
        const r = d.data(), l = docs[d.id]; if (!r) continue;
        if (!snap.metadata.fromCache && d.id === 'plan' && l && dirty.has('plan') && base.plan !== r.u && !r.del && r.v) {
          const k = 'o' + (r.u || 0); if (!docs[k]) { docs[k] = { t: 'old', v: clone(r.v), at: r.u || Date.now(), u: Date.now() }; dirty.add(k); }
        }
        if (!l || (r.u || 0) > (l.u || 0)) { docs[d.id] = clone(r); base[d.id] = r.u || 0; dirty.delete(d.id); ch = true; }
      }
      if (!snap.metadata.fromCache && !ready) {
        clearTimeout(slow); ready = true; st.mode = 'cloud'; const have = new Set(snap.docs.map(d => d.id));
        for (const id in docs) if (!have.has(id)) dirty.add(id);
        tell('status');
      }
      if (ch) { save(); tell('data'); }
      if (ready) flush();
    }, e => { clearTimeout(slow); ready = false; st.mode = 'blocked'; st.err = e?.code || ''; tell('status'); });
  }
  return { get docs() { return docs; }, st, put, del, connect, on: f => subs.push(f), pending: () => dirty.size, clone };
})();
