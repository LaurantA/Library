// Photographs live in this browser's own database (IndexedDB), never in the repository.
// Each is kept once at a size good for the loupe and once as a small copy for the cases, both as JPEG.
//   { id, name, type, w, h, bytes, added, blob, thumb }
(function () {
  const NAME = 'laurants-library', LONG = 3000, SMALL = 760, QUALITY = .86; let open;
  const db = () => open || (open = new Promise((ok, no) => { if (!window.indexedDB) return no(new Error('This browser cannot keep pictures.')); const r = indexedDB.open(NAME, 1); r.onupgradeneeded = () => r.result.createObjectStore('media', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
  const run = (mode, f) => db().then((d) => new Promise((ok, no) => { const t = d.transaction('media', mode); let out; const r = f(t.objectStore('media')); if (r) r.onsuccess = () => { out = r.result; }; t.oncomplete = () => ok(out); t.onerror = t.onabort = () => no(t.error || new Error('The pictures could not be saved.')); }));
  const load = (blob) => new Promise((ok, no) => { const u = URL.createObjectURL(blob), m = new Image(); m.onload = () => { URL.revokeObjectURL(u); ok(m); }; m.onerror = () => { URL.revokeObjectURL(u); no(new Error('That picture could not be read.')); }; m.src = u; });
  const draw = (m, long, q) => { const k = Math.min(1, long / Math.max(m.naturalWidth, m.naturalHeight)), w = Math.round(m.naturalWidth * k), h = Math.round(m.naturalHeight * k), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.imageSmoothingQuality = 'high'; g.drawImage(m, 0, 0, w, h); return new Promise((ok, no) => c.toBlob((b) => { c.width = c.height = 0; b ? ok({ blob: b, w, h }) : no(new Error('That picture could not be made smaller.')); }, 'image/jpeg', q)); };
  // A picture that is already small enough is kept as it is; anything else is made compact.
  const compact = async (r) => { const m = await load(r.blob), px = m.naturalWidth * m.naturalHeight, fine = r.blob.type === 'image/jpeg' && Math.max(m.naturalWidth, m.naturalHeight) <= LONG && r.blob.size < px * .45 + 2e5, big = fine ? { blob: r.blob, w: m.naturalWidth, h: m.naturalHeight } : await draw(m, LONG, QUALITY), small = await draw(m, SMALL, .8); return { id: r.id, name: r.name || 'photo', type: 'image/jpeg', w: big.w, h: big.h, bytes: big.blob.size, added: r.added || new Date().toISOString(), blob: big.blob, thumb: small.blob }; };
  const urls = {};
  const forget = (id) => { if (urls[id]) { URL.revokeObjectURL(urls[id].src); URL.revokeObjectURL(urls[id].th); delete urls[id]; } };
  const know = (r) => { forget(r.id); return urls[r.id] = { id: r.id, src: URL.createObjectURL(r.blob), th: URL.createObjectURL(r.thumb || r.blob), w: r.w, h: r.h, added: r.added }; };
  window.Images = {
    get: (id) => urls[id] || null,
    all: () => run('readonly', (s) => s.getAll()),
    async start() { try { (await this.all()).forEach(know); } catch (e) { console.warn(e); } },
    async add(file) { const r = await compact({ id: 'img-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7), name: file.name, blob: file }); await run('readwrite', (s) => { s.put(r); }); return know(r); },
    // Pictures from another device, which already have their names.
    async put(list) { const ready = []; for (const r of list) ready.push(await compact(r)); await run('readwrite', (s) => { ready.forEach((r) => s.put(r)); }); ready.forEach(know); },
    // Everything is made ready before the old pictures go, so a failed restore leaves them untouched.
    async replace(list, tell) { const ready = []; for (const r of list) { ready.push(await compact(r)); if (tell) tell(ready.length, list.length); } await run('readwrite', (s) => { s.clear(); ready.forEach((r) => s.put(r)); }); Object.keys(urls).forEach(forget); ready.forEach(know); },
    // Pictures that no piece uses any more are let go after a week.
    async tidy(used) { const old = Date.now() - 7 * 864e5, gone = Object.values(urls).filter((u) => !used.has(u.id) && new Date(u.added) < old).map((u) => u.id); if (gone.length) { await run('readwrite', (s) => { gone.forEach((id) => s.delete(id)); }); gone.forEach(forget); } }
  };
})();
