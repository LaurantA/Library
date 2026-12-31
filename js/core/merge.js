// Bringing two versions of the library together.
//
// `base` is the library as both sides last knew it. What only one side changed since then is taken over; what both changed in the
// same way is kept once. Only where both changed the same detail differently is there something to decide: it goes on a list, and
// this device's version stands until someone has chosen. A book taken away on one side and changed on the other stays.
(function () {
  const isItem = (x) => x && typeof x === 'object' && !Array.isArray(x) && x.id !== undefined, isMap = (x) => x && typeof x === 'object' && !Array.isArray(x), copy = (x) => (x === undefined ? x : JSON.parse(JSON.stringify(x)));
  // Two values are the same when they say the same: empty is empty, "5" is 5, and a stray space does not count.
  const plain = (x) => { if (x === null || x === undefined || x === false) return ''; if (typeof x !== 'object') return String(x).trim(); if (Array.isArray(x)) { const l = x.map(plain); return l.length ? l : ''; } const o = {}; Object.keys(x).sort().forEach((k) => { const v = plain(x[k]); if (v !== '') o[k] = v; }); return Object.keys(o).length ? o : ''; };
  const say = (x) => JSON.stringify(plain(x)), eq = (a, b) => a === b || say(a) === say(b);
  // Details the app works out by itself, or that carry no meaning of their own: nobody needs to be asked about them.
  const QUIET = new Set(['num', 'text', 'updated', 'created', 'version', 'format', 'meta', 'customCities', 'hiddenCities', 'hiddenPlaces', 'customLangs', 'studia', 'exportedAt']);

  // The order of a list: that of the side which rearranged it, with the other side's new entries beside their old neighbours.
  const order = (b, m, t, keep) => {
    const both = new Set(m.filter((x) => t.includes(x))), old = b.filter((x) => both.has(x)).join('\n'), mine = m.filter((x) => both.has(x) && b.includes(x)).join('\n'), [first, second] = old === mine && b.length ? [t, m] : [m, t], out = first.filter((x) => keep.has(x)), have = new Set(out);
    second.forEach((x, i) => { if (have.has(x) || !keep.has(x)) return; let j = i - 1; while (j >= 0 && !have.has(second[j])) j--; out.splice(j < 0 ? 0 : out.indexOf(second[j]) + 1, 0, x); have.add(x); });
    return out;
  };
  const words = (b, m, t) => { const keep = new Set([...m, ...t].filter((x) => (m.includes(x) && t.includes(x)) || !b.includes(x))); return order(b, m, t, keep); };

  window.Merge = function (base, mine, theirs) {
    const open = [];
    const items = (b, m, t, at) => {
      const map = (l) => new Map(l.map((x) => [String(x.id), x])), B_ = map(b), M = map(m), T_ = map(t), done = new Map();
      new Set([...M.keys(), ...T_.keys()]).forEach((id) => { const x = B_.get(id), y = M.get(id), z = T_.get(id);
        if (y && z) done.set(id, value(x, y, z, { ...at, item: at.item || { list: at.key, id, mine: y, theirs: z } })); else if (!x || !eq(x, y || z)) done.set(id, copy(y || z)); });
      return order([...B_.keys()], [...M.keys()], [...T_.keys()], new Set(done.keys())).map((id) => done.get(id));
    };
    const value = (b, m, t, at) => {
      if (eq(m, t)) return copy(m === undefined ? t : m); if (b !== undefined && eq(b, m)) return copy(t); if (b !== undefined && eq(b, t)) return copy(m);
      if (Array.isArray(m) && Array.isArray(t)) { const l = [...m, ...t], o = Array.isArray(b) ? b : []; if (l.every(isItem)) return items(o.filter(isItem), m, t, at); if (l.every((x) => typeof x === 'string')) return words(o, m, t); }
      if (isMap(m) && isMap(t)) { const o = {}, p = isMap(b) ? b : {}; new Set([...Object.keys(m), ...Object.keys(t)]).forEach((k) => {
        const next = { key: k, from: at.key, item: at.item, quiet: at.quiet || QUIET.has(k), put: (v) => { if (v === undefined) delete o[k]; else o[k] = v; } };
        // A detail that one side has and the other has not: with no memory of before, having it counts.
        const known = isMap(b) && k in p ? p[k] : b === undefined ? undefined : '', v = eq(m[k], '') && b === undefined ? copy(t[k]) : eq(t[k], '') && b === undefined ? copy(m[k]) : value(known, m[k], t[k], next); if (v !== undefined) o[k] = v; }); return o; }
      if (!at.quiet) open.push({ list: at.item ? at.item.list : at.from || at.key, id: at.item ? at.item.id : at.key, key: at.key, item: at.item, mine: copy(m), theirs: copy(t), put: at.put });
      return copy(m === undefined ? t : m);
    };
    const doc = value(base || undefined, mine, theirs, { key: '' }), had = [mine, theirs, base].filter(Boolean), find = (list, id) => { for (const d of had) { const x = (d[list] || []).find((y) => String(y.id) === String(id)); if (x) return copy(x); } return null; };
    // Nothing may point into the void: a book that was taken away here but newly quoted or read there comes back, and so does its shelf.
    const j = (doc.modules || {}).journal || {}, books = new Set(doc.volumes.map((v) => v.id)), before = new Map([...(((base || {}).quotes) || []), ...((((base || {}).modules || {}).journal || {}).entries || [])].map((x) => [x.id, x]));
    [...(doc.quotes || []), ...(j.entries || []), ...(j.readings || [])].forEach((x) => { if (!x.bookId || String(x.bookId).startsWith('alex:') || books.has(x.bookId) || (before.has(x.id) && eq(before.get(x.id), x))) return; const v = find('volumes', x.bookId); if (v) { doc.volumes.push(v); books.add(v.id); } });
    if (Array.isArray(doc.shelves)) doc.volumes.forEach((v) => { if (v.city && !doc.shelves.some((s) => s.id === v.city)) { const s = find('shelves', v.city); if (s) { const i = doc.shelves.findIndex((x) => x.id === 'alexandria'); doc.shelves.splice(i < 0 ? doc.shelves.length : i, 0, s); } } });
    [['periods', doc.volumes.map((v) => v.period)], ['customThreads', doc.volumes.flatMap((v) => v.threads || [])], ['themes', (doc.quotes || []).flatMap((q) => q.themes || [])]].forEach(([k, l]) => { if (Array.isArray(doc[k])) l.forEach((x) => { if (x && !doc[k].includes(x)) doc[k].push(x); }); });
    return { doc, open };
  };
  window.Merge.same = eq;
  // What differs between two versions, in the words of the library: [[2, 'book'], [1, 'quote']].
  const LISTS = [['book', (d) => d.volumes], ['quote', (d) => d.quotes], ['piece', (d) => ((d.modules || {}).cabinet || {}).objects], ['journal entry', (d) => ((d.modules || {}).journal || {}).entries], ['wish', (d) => d.wishlist], ['place', (d) => d.customPlaces]];
  window.Merge.count = (a, b) => { const out = LISTS.map(([w, f]) => { const x = new Map((f(a || {}) || []).map((i) => [i.id, i])), y = new Map((f(b || {}) || []).map((i) => [i.id, i])); let n = 0; new Set([...x.keys(), ...y.keys()]).forEach((id) => { if (!x.has(id) || !y.has(id) || !eq(x.get(id), y.get(id))) n++; }); return [n, w]; }).filter((x) => x[0]); return out.length || eq(a || {}, b || {}) ? out : [[0, 'details']]; };
})();
