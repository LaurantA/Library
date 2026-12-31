// The library as one document, kept in this browser (localStorage "laurants-library"), and its translation to and from
// what the pages work with. The document has the same form as a backup, so a backup is simply this document and the pictures.
//
//   volumes      the books            alexandria, wishlist, quotes, themes
//   shelves      [{ id, name, blurb }] in their order
//   periods      the ages in their order, tones { age: colour }
//   customThreads  the threads in their order       customPlaces  places added by hand
//   modules      { journal: { readings, entries }, cabinet: { objects, groups }, … }
//
// Fields this app does not know are left exactly as they are, so backups made by the earlier app keep everything they held,
// and the earlier app can still read the backups made here.
(function () {
  const KEY = 'laurants-library', META = 'laurants-library-meta', BASE = [['rome', 'Rome', 'antiquity'], ['constantinople', 'Constantinople', 'Byzantium and the medieval world'], ['paris', 'Paris', 'early modern Europe and the age of revolutions'], ['berlin', 'Berlin', 'modern times'], ['empyrean', 'Empyrean', 'rare and fine'], ['camelot', 'Camelot', 'literature, the realm out of time']];
  const AGES = ['Hellenistic & Greek World', 'Roman Republic', 'Roman Empire', 'Late Antiquity & Patristics', 'Byzantium', 'Medieval West', 'Crusades & Holy War', 'Fall of Byzantium & the Ottoman Advance', 'Renaissance & Italian States', 'Reformation & Confessional Europe', 'Absolutism & the Old Regime', 'Revolutionary & Napoleonic', 'The Long 19th Century', 'The World Wars & Totalitarianism', 'Post-War'];
  const BINDS = ['', 'paperback', 'hardcover', 'personal'], ONCE = { own: 'personal', 'rebound-a': 'hardcover', 'rebound-b': 'hardcover', 'rebound-c': 'hardcover' };
  const NOTHING = [0, 0, 0, 0], WIDTH = { Print: 33, Drawing: 30, Map: 45, Photograph: 18, Manuscript: 24, Book: 17, 'Coin / Medal': 3, Object: 20 };
  const uid = (p) => p + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7), list = (x) => (Array.isArray(x) ? x : []), same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
  // The map is drawn in Lambert's azimuthal equal-area projection around 52° N, 10° E.
  const D = Math.PI / 180, P1 = 52 * D, R = 637.1;
  const project = (lat, lon) => { const p = lat * D, l = (lon - 10) * D, c = Math.sin(P1) * Math.sin(p) + Math.cos(P1) * Math.cos(p) * Math.cos(l), k = Math.sqrt(2 / (1 + c)); return [+(194.93 + R * k * Math.cos(p) * Math.sin(l)).toFixed(2), +(230 - R * k * (Math.cos(P1) * Math.sin(p) - Math.sin(P1) * Math.cos(p) * Math.cos(l))).toFixed(2)]; };
  const unproject = (x, y) => { const u = (x - 194.93) / R, v = (230 - y) / R, r = Math.hypot(u, v); if (!r) return [52, 10]; const c = 2 * Math.asin(r / 2); return [+(Math.asin(Math.cos(c) * Math.sin(P1) + v * Math.sin(c) * Math.cos(P1) / r) / D).toFixed(4), +(10 + Math.atan2(u * Math.sin(c), r * Math.cos(P1) * Math.cos(c) - v * Math.sin(P1) * Math.sin(c)) / D).toFixed(4)]; };

  let doc = null, text = '', last = 0;
  const Lib = {
    meta: { saved: '', dirty: 0 }, IDS: [], RAW: [], tell: null, project, unproject, uid,
    get doc() { return doc; },

    // ---------- keeping ----------
    load() { try { const t = localStorage.getItem(KEY); doc = t ? JSON.parse(t) : null; text = t || ''; this.meta = { saved: '', dirty: 0, ...JSON.parse(localStorage.getItem(META) || '{}') }; } catch (e) { console.error(e); doc = null; } if (doc) this.lay(); return !!doc; },
    noteMeta() { try { localStorage.setItem(META, JSON.stringify(this.meta)); } catch (e) {} },
    // Every change is written at once. Several quick ones, such as typing a name, count as one.
    write(quiet) { const t = JSON.stringify(doc); if (t === text) return false;
      try { localStorage.setItem(KEY, t); } catch (e) { if (this.tell) this.tell('This change could not be saved: the browser has no room left. Make a backup now.'); return false; }
      text = t; if (!quiet) { const now = Date.now(); if (now - last > 5000 || !this.meta.dirty) this.meta.dirty++; last = now; this.noteMeta(); } return true; },
    replace(next, saved) { const old = doc; doc = this.upgrade(JSON.parse(JSON.stringify(next))); try { this.lay(); } catch (e) { doc = old; if (doc) this.lay(); throw e; } if (!this.write(true) && JSON.stringify(doc) !== text) { doc = old; if (doc) this.lay(); throw new Error('The browser has no room for this library.'); } this.meta = { saved: saved || '', dirty: 0 }; this.noteMeta(); },
    // The library brought together with that of another device: the reckoning of what is in the last backup goes on.
    adopt(next) { const m = { ...this.meta }; this.replace(next, m.saved); this.meta = { ...m, dirty: m.dirty + 1 }; this.noteMeta(); },
    stamp: () => text,
    empty() { this.replace({ format: 'bibliotheca-export', version: 1, volumes: [] }, ''); },
    backedUp() { this.meta = { saved: new Date().toISOString(), dirty: 0 }; this.noteMeta(); },

    // ---------- backups of the earlier app become backups of this one ----------
    upgrade(d) {
      const seen = new Set(); d.format = 'bibliotheca-export';
      d.volumes = list(d.volumes).map((v) => { const id = v.id && !seen.has(v.id) ? v.id : uid('book'); seen.add(id); return { ...v, id, binding: ONCE[v.binding] || v.binding || '', threads: list(v.threads), mode: list(v.mode) }; });
      ['alexandria', 'wishlist', 'quotes', 'themes', 'customThreads', 'customPlaces', 'hiddenPlaces', 'periods', 'customCities', 'hiddenCities', 'customLangs'].forEach((k) => { d[k] = list(d[k]); });
      d.modules = d.modules || {}; d.quotes = d.quotes.map((q) => ({ ...q, themes: list(q.themes || q.threads) }));
      if (!d.periods.length) d.periods = AGES.slice(); d.volumes.forEach((v) => { if (v.period && !d.periods.includes(v.period)) d.periods.push(v.period); });
      if (!list(d.shelves).length) {
        const says = (t) => (t || '').replace(/^Location — /, '').replace(/^a new shelf\.$/i, '').replace(/\s*\(.*\)/, '').replace(/\.$/, '');
        d.shelves = BASE.filter((c) => !d.hiddenCities.includes(c[0])).concat(d.customCities.map((c) => [c.id, c.name, says(c.blurb)])).map(([id, name, blurb]) => ({ id, name, blurb }));
      }
      if (!d.shelves.some((s) => s.id === 'alexandria')) d.shelves.push({ id: 'alexandria', name: 'Alexandria', blurb: 'the reference shelf' });
      d.volumes.forEach((v) => { if (!d.shelves.some((s) => s.id === v.city)) d.shelves.splice(-1, 0, { id: v.city, name: v.city || 'Unshelved', blurb: '' }); });
      d.volumes.forEach((v) => v.threads.forEach((t) => { if (!d.customThreads.includes(t)) d.customThreads.push(t); }));
      if (!(d.version >= 3)) { const n = {}; d.volumes.forEach((v) => v.threads.forEach((t) => { n[t] = (n[t] || 0) + 1; })); d.customThreads.sort((a, b) => (n[b] || 0) - (n[a] || 0) || a.localeCompare(b)); }
      d.quotes.forEach((q) => q.themes.forEach((t) => { if (!d.themes.includes(t)) d.themes.push(t); }));
      // Wishes used to be one line, "Author — Title (note)".
      d.wishlist = d.wishlist.map((w) => { if (w.title !== undefined || w.author !== undefined) return w; const m = /^(.*?) — (.*?)(?:\s*\((.*)\))?$/.exec(w.text || ''); return { ...w, title: m ? m[2] : w.text || '', author: m ? m[1] : '', note: m && m[3] ? m[3] : '' }; });
      d.tones = d.tones || {}; AGEC = {}; const o = d.periods.map((p, i) => i + 1); d.periods.forEach((p, i) => { AGEC[i + 1] = d.tones[p] || TONES[p]; });
      d.periods.forEach((p, i) => { if (!AGEC[i + 1]) AGEC[i + 1] = suits(o, i); d.tones[p] = AGEC[i + 1]; });
      d.version = 3; return d;
    },

    // ---------- the document laid out for the pages ----------
    lay() {
      const d = doc, spots = this.spots(), named = (id) => (spots.find((p) => p.id === id) || {}).name || '';
      SHELVES = d.shelves.map((s) => [s.id, s.name, s.blurb || '']); P = [''].concat(d.periods); AO0 = d.periods.map((p, i) => i + 1); T = d.customThreads.slice(); TO0 = T.map((t, i) => i); THEMES = d.themes.slice();
      AGEC = {}; AO0.forEach((i) => { AGEC[i] = d.tones[P[i]] || TONES[P[i]] || '#cdc4b4'; }); A = d.alexandria.map((a) => [a.author || '', a.title || '']);
      const vs = d.volumes; this.RAW = vs.slice(); this.IDS = vs.map((v) => v.id);
      B = vs.map((v) => [v.city, (v.author || '').trim(), (v.title || '').trim(), Math.max(0, P.indexOf(v.period || '')), v.threads.map((t) => T.indexOf(t)).filter((t) => t >= 0), Math.max(1, parseInt(v.bookCount) || 1), v.lang || '', v.translator || '', v.note || '', v.series || '', v.place ? named(v.place) : v.placeName || '', Math.max(0, BINDS.indexOf(v.binding || '')), v.mode.map((m) => KINDS.indexOf(m)).filter((m) => m >= 0)]);
      shorten(); widths = {};
    },
    // Books by their number on a page, and by their lasting name.
    idOf(i) { return typeof i === 'string' ? 'alex:' + doc.alexandria[+i.slice(1)].num : this.IDS[i]; },
    at(id) { if (String(id).startsWith('alex:')) { const i = doc.alexandria.findIndex((a) => String(a.num) === String(id).slice(5)); return i < 0 ? null : 'a' + i; } const i = this.IDS.indexOf(id); return i < 0 ? null : i; },

    // ---------- shelves ----------
    shelfData() {
      const quotes = {}, loans = {};
      doc.quotes.forEach((q) => { const i = this.at(q.bookId); if (i !== null) (quotes[i] = quotes[i] || []).push([(q.quote || '').trim(), q.page || '', q.note || '', q.themes.join(', '), q.id]); });
      doc.volumes.forEach((v, i) => { if (v.loan) loans[i] = v.loan; }); doc.alexandria.forEach((a, i) => { if (a.loan) loans['a' + i] = a.loan; });
      const pieces = {}; list((doc.modules.cabinet || {}).objects).forEach((o) => list(o.books).forEach((id) => { const i = this.at(id); if (i !== null) (pieces[i] = pieces[i] || []).push({ id: o.id, t: o.title }); }));
      return { quotes, loans, pieces, wishes: doc.wishlist.filter((w) => !w.done) };
    },
    fromShelves(s) {
      const d = doc, spots = this.spots();
      d.periods = s.AO.map((a) => s.P[a]); d.tones = {}; s.AO.forEach((a) => { d.tones[s.P[a]] = ageTone(a); }); d.customThreads = s.TO.map((t) => s.T[t]).filter(Boolean);
      const old = new Map(list(d.shelves).map((x) => [x.id, x])); d.shelves = s.shelves.map(([id, name, blurb]) => ({ ...old.get(id), id, name, blurb }));
      const base = new Set(BASE.map((c) => c[0])), have = new Set(s.shelves.map((x) => x[0])); d.customCities = d.shelves.filter((x) => !base.has(x.id) && x.id !== 'alexandria').map((x) => ({ id: x.id, name: x.name, blurb: x.blurb || '' })); d.hiddenCities = [...base].filter((x) => !have.has(x));
      s.books.forEach((e, i) => { if (!e.b) { this.RAW[i] = null; return; } const b = e.b, raw = this.RAW[i] || {}, spot = b[10] ? spots.find((p) => same(p.name, b[10])) : null; if (!this.IDS[i]) this.IDS[i] = uid('book');
        const v = { ...raw, id: this.IDS[i], city: b[0], num: raw.num && raw.city === b[0] ? raw.num : 1 + Math.max(0, ...this.RAW.filter((x, j) => x && j !== i && x.city === b[0]).map((x) => +x.num || 0)), author: b[1], title: b[2], series: b[9], translator: b[7], lang: b[6], period: s.P[b[3]] || '', threads: b[4].map((t) => s.T[t]).filter(Boolean), mode: b[12].map((k) => KINDS[k]), note: b[8], binding: BINDS[b[11]] || '', place: spot ? spot.id : '' };
        if (b[10] && !spot) v.placeName = b[10]; else delete v.placeName; if (b[5] > 1 || raw.bookCount) v.bookCount = b[5]; if (s.loans[i]) v.loan = s.loans[i]; else delete v.loan; this.RAW[i] = v; });
      d.volumes = this.RAW.filter(Boolean); d.customLangs = [...new Set(d.customLangs.concat(d.volumes.map((v) => v.lang)).filter((l) => l && !/^(EN|DE|FR|SQ|EN\/GR|EN\/LA|DE\/LA)$/.test(l)))];
      d.alexandria = d.alexandria.map((a, i) => { const x = { ...a }; if (s.loans['a' + i]) x.loan = s.loans['a' + i]; else delete x.loan; return x; });
      const now = new Map(), add = []; Object.entries(s.quotes).forEach(([k, l]) => { const i = /^a/.test(k) ? k : +k; if (typeof i === 'number' && !(s.books[i] || {}).b) return; l.forEach((q) => { const x = { bookId: this.idOf(i), quote: q[0], page: q[1] || '', note: q[2] || '', themes: String(q[3] || '').split(',').map((t) => t.trim()).filter(Boolean) }; if (!q[4]) { q[4] = uid('quote'); add.push({ id: q[4], ...x }); } else now.set(q[4], x); }); });
      const known = new Set(this.IDS.filter(Boolean)); d.quotes = d.quotes.filter((q) => now.has(q.id) || (this.at(q.bookId) === null && !known.has(q.bookId))).map((q) => (now.has(q.id) ? { ...q, ...now.get(q.id) } : q)).concat(add); this.themesFrom();
      const w = new Map(d.wishlist.map((x) => [x.id, x])); d.wishlist = d.wishlist.filter((x) => x.done).concat(s.wishes.map((x) => ({ ...w.get(x.id), id: x.id, done: false, title: x.t, author: x.a, note: x.note, lang: x.l, shelf: x.shelf, period: s.P[+x.period] || '', text: [x.a, x.t].filter(Boolean).join(' — ') + (x.note ? ' (' + x.note + ')' : '') })));
      return this.write();
    },
    themesFrom(extra) { const d = doc, used = new Set(d.quotes.flatMap((q) => q.themes)); d.themes = [...new Set((extra ? extra : d.themes).concat([...used]))]; },

    // ---------- map ----------
    spots() { const own = doc.customPlaces, gone = new Set(doc.hiddenPlaces), ids = new Set(own.map((p) => p.id)); return window.GAZETTEER.filter((p) => !gone.has(p[0]) && !ids.has(p[0])).map(([id, name, lat, lon]) => ({ id, name, lat, lon })).concat(own.filter((p) => !gone.has(p.id)).map((p) => ({ ...p, own: true }))); },
    mapData() { const l = this.spots(); this.PIDS = l.map((p) => p.id); const ix = new Map(this.PIDS.map((id, i) => [id, i])); return { places: l.map((p) => [p.name, ...project(+p.lat, +p.lon), 0, p.own ? 1 : 0]), at: doc.volumes.map((v) => (v.place && ix.has(v.place) ? ix.get(v.place) : -1)) }; },
    fromMap(s) {
      const d = doc, slug = (n) => { const b = n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'place'; let k = b, i = 2; while (this.PIDS.includes(k) || d.hiddenPlaces.includes(k)) k = b + '-' + i++; return k; };
      s.PL.forEach((p, i) => { if (!this.PIDS[i]) { const id = slug(p[0]), [lat, lon] = unproject(p[1], p[2]); this.PIDS[i] = id; d.customPlaces = d.customPlaces.concat({ id, name: p[0], lat, lon }); } else if (p[4]) { const c = d.customPlaces.find((x) => x.id === this.PIDS[i]); if (c && p[5]) d.customPlaces = d.customPlaces.filter((x) => x !== c); else if (c && c.name !== p[0]) d.customPlaces = d.customPlaces.map((x) => (x === c ? { ...x, name: p[0] } : x)); } });
      d.volumes = d.volumes.map((v, i) => { const id = s.at[i] >= 0 ? this.PIDS[s.at[i]] : ''; if ((v.place || '') === id) return v; const x = { ...v, place: id }; if (id) delete x.placeName; return x; }); this.RAW = d.volumes.slice(); return this.write();
    },

    // ---------- quotes ----------
    quoteData() { return doc.quotes.map((q) => ({ id: q.id, b: this.at(q.bookId), t: (q.quote || '').trim(), p: q.page || '', n: q.note || '', th: q.themes.slice() })).filter((q) => q.b !== null); },
    fromQuotes(s) { const d = doc, old = new Map(d.quotes.map((q) => [q.id, q])), now = new Set(s.Q.map((q) => q.id)), lost = d.quotes.filter((q) => !now.has(q.id) && this.at(q.bookId) === null); d.quotes = s.Q.map((q) => ({ ...old.get(q.id), id: q.id, bookId: this.idOf(q.b), quote: q.t, page: q.p, note: q.n, themes: q.th })).concat(lost); d.themes = [...new Set(s.ex.concat(d.quotes.flatMap((q) => q.themes)))]; return this.write(); },

    // ---------- journal ----------
    journalData() { const j = doc.modules.journal || {}, q = new Map(doc.quotes.map((x) => [x.id, x])), S = { reading: 'now', finished: 'done', 'set-aside': 'aside' };
      return { R: list(j.readings).map((r) => ({ id: r.id, b: this.at(r.bookId), from: r.started || '', to: r.finished || (r.status === 'reading' ? '' : r.started || ''), st: S[r.status] || 'now' })).filter((r) => r.b !== null), E: list(j.entries).map((e) => ({ id: e.id, b: this.at(e.bookId), date: e.date, pages: e.pages || '', text: e.text || '', tags: list(e.tags), quotes: list(e.quoteIds).map((id) => q.get(id)).filter(Boolean).map((x) => ({ id: x.id, quote: (x.quote || '').trim(), page: x.page || '', note: x.note || '', themes: x.themes.slice() })) })).filter((e) => e.b !== null) }; },
    fromJournal(s) {
      const d = doc, j = d.modules.journal || {}, S = { now: 'reading', done: 'finished', aside: 'set-aside' }, R = list(j.readings), E = list(j.entries), or = new Map(R.map((r) => [r.id, r])), oe = new Map(E.map((e) => [e.id, e])), lost = (x) => this.at(x.bookId) === null, stamp = new Date().toISOString(), now = new Map(), add = [];
      s.E.forEach((e) => e.quotes.forEach((q) => { const x = { bookId: this.idOf(e.b), quote: q.quote, page: q.page, note: q.note, themes: q.themes }; if (!q.id) { q.id = uid('quote'); add.push({ id: q.id, ...x, entryId: e.id, date: e.date }); } else now.set(q.id, x); }));
      d.quotes = d.quotes.map((q) => (now.has(q.id) ? { ...q, ...now.get(q.id) } : q)).concat(add); this.themesFrom();
      const entry = (e) => { const o = oe.get(e.id), x = { ...o, id: e.id, date: e.date, bookId: this.idOf(e.b), pages: e.pages, text: e.text, tags: e.tags, quoteIds: e.quotes.map((q) => q.id) }; return o && JSON.stringify(o) === JSON.stringify(x) ? o : { ...x, created: (o && o.created) || stamp, updated: stamp }; };
      d.modules = { ...d.modules, journal: { ...j, readings: s.R.map((r) => ({ ...or.get(r.id), id: r.id, bookId: this.idOf(r.b), started: r.from, finished: r.st === 'now' ? '' : r.to, status: S[r.st] })).concat(R.filter(lost)), entries: s.E.map(entry).concat(E.filter(lost)) } }; return this.write();
    },

    // ---------- cabinet ----------
    cabinetData() {
      const c = doc.modules.cabinet || {}, G = list(c.groups), O = list(c.objects), place = new Map(); G.forEach((g, n) => list(g.order).forEach((id, i) => place.set(id, n * 1e4 + i)));
      const pic = (o, id) => { const m = window.Images.get(id); return m && { i: id, src: m.src, th: m.th, w: m.w, h: m.h, x: ((o.crops || {})[id] || NOTHING).slice() }; };
      return { G: G.map((g) => ({ id: g.id, t: g.title || '', s: g.subtitle || '', e: g.essay || '', c: g.catalogueText || '', cl: g.catalogueLang || '' })), O: O.map((o, i) => [o, i]).sort((a, b) => (place.has(a[0].id) ? place.get(a[0].id) : 1e8 + a[1]) - (place.has(b[0].id) ? place.get(b[0].id) : 1e8 + b[1])).map(([o]) => { const ps = list(o.images).map((id) => pic(o, id)).filter(Boolean), m = ps[0] || { i: '', src: '', th: '', w: 900, h: 640, x: NOTHING.slice() }, kind = o.kind || 'Object';
        return { ...m, id: o.id, g: G.some((g) => g.id === o.groupId) ? o.groupId : '', t: o.title || 'Untitled', r: { kind, maker: (o.maker || '').trim(), after: (o.after || '').trim(), publisher: o.publisher || '', series: (o.series || '').trim(), number: o.number || '', date: o.date || '', technique: o.technique || '', dim: o.dimensions || '', paper: o.paper || '', cond: o.condition || '', prov: o.provenance || '', ad: o.acqDate || '', as: o.acqSource || '', an: o.acqNote || '' }, e: o.essay || '', c: o.catalogueText || '', l: o.catalogueLang || '', tags: list(o.tags).slice(), books: list(o.books).map((id) => this.at(id)).filter((i) => i !== null), more: ps.slice(1), cw: o.width || '', cm: +o.width || WIDTH[kind] || 30 }; }) };
    },
    widthFor: (kind) => WIDTH[kind] || 30,
    fromCabinet(s) {
      const d = doc, c = d.modules.cabinet || {}, old = new Map(list(c.objects).map((o) => [o.id, o])), og = new Map(list(c.groups).map((g) => [g.id, g])), stamp = new Date().toISOString();
      const objects = s.O.map((o) => { const w = old.get(o.id), r = o.r, ps = [o].concat(o.more).filter((p) => p.i), crops = {}; ps.forEach((p) => { if (p.x.some(Boolean)) crops[p.i] = p.x; });
        // Pictures that could not be shown here are not forgotten.
        const lost = w ? list(w.images).filter((id) => !window.Images.get(id)) : [], gone = w ? list(w.books).filter((id) => this.at(id) === null) : [];
        const x = { ...w, id: o.id, kind: r.kind, title: o.t, maker: r.maker, after: r.after, publisher: r.publisher, series: r.series, number: r.number, date: r.date, technique: r.technique, dimensions: r.dim, paper: r.paper, condition: r.cond, provenance: r.prov, acqDate: r.ad, acqSource: r.as, acqNote: r.an, catalogueText: o.c, catalogueLang: o.l, essay: o.e, groupId: o.g, books: o.books.map((i) => this.idOf(i)).concat(gone), tags: o.tags, images: ps.map((p) => p.i).concat(lost), crops, width: o.cw ? +o.cw : '' };
        const flat = (y) => JSON.stringify({ ...y, updated: 0, created: 0 }); return w && flat({ crops: {}, width: '', ...w }) === flat({ crops: {}, width: '', ...x }) ? w : { ...x, created: (w && w.created) || stamp, updated: stamp }; });
      d.modules = { ...d.modules, cabinet: { ...c, objects, groups: s.G.map((g) => ({ ...og.get(g.id), id: g.id, title: g.t, subtitle: g.s, essay: g.e, order: s.O.filter((o) => o.g === g.id).map((o) => o.id), catalogueText: g.c, catalogueLang: g.cl || '' })) } }; return this.write();
    },
    usedImages() { return new Set(list((doc.modules.cabinet || {}).objects).flatMap((o) => list(o.images))); },
    counts() { const c = doc.modules.cabinet || {}; return { o: list(c.objects), g: list(c.groups).length, w: doc.wishlist.filter((w) => !w.done).length }; }
  };
  window.Lib = Lib;
})();
