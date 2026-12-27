// Backups, restoring, and the catalogue as text.
//
// A backup is one .zip with bibliotheca.json (the whole library) and media/ (every photograph with its small copy), or only
// a .json when there are no photographs. Backups of the earlier app are read as well.
(function () {
  const day = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10), EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };
  const hand = async (blob, name) => {
    // On a phone the share sheet opens, where "Save to Files" is; elsewhere the file is downloaded.
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare) { try { const f = new File([blob], name, { type: blob.type }); if (navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: name }); return true; } } catch (e) { if (e && e.name === 'AbortError') return false; } }
    const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); return true;
  };
  const build = async () => {
    const used = Lib.usedImages(), all = (await Images.all().catch(() => [])).filter((r) => used.has(r.id));
    if (all.length < used.size) { const n = used.size - all.length; if (!confirm(n + (n === 1 ? ' photograph is' : ' photographs are') + ' missing in this browser and cannot be put into the backup. Make it anyway?')) return null; }
    const media = all.map((r) => ({ id: r.id, name: r.name, type: r.type, w: r.w, h: r.h, bytes: r.bytes, added: r.added, file: 'media/' + r.id + '.' + (EXT[r.type] || 'jpg'), thumb: 'media/' + r.id + '.thumb.jpg' })), json = JSON.stringify({ ...Lib.doc, exportedAt: new Date().toISOString(), media }, null, 1);
    if (!all.length) return { blob: new Blob([json], { type: 'application/json' }), name: 'bibliotheca-' + day() + '.json' };
    const files = { 'bibliotheca.json': [fflate.strToU8(json), { level: 6 }] };
    for (let i = 0; i < all.length; i++) { files[media[i].file] = [new Uint8Array(await all[i].blob.arrayBuffer()), { level: 0 }]; files[media[i].thumb] = [new Uint8Array(await (all[i].thumb || all[i].blob).arrayBuffer()), { level: 0 }]; }
    return { blob: new Blob([fflate.zipSync(files)], { type: 'application/zip' }), name: 'bibliotheca-' + day() + '.zip' };
  };
  const read = async (file) => {
    const bytes = new Uint8Array(await file.arrayBuffer()), zip = bytes[0] === 0x50 && bytes[1] === 0x4b; let data, media = null;
    if (zip) { let f; try { f = fflate.unzipSync(bytes); } catch (e) { throw new Error('That file could not be opened.'); } const k = Object.keys(f).find((n) => /(^|\/)bibliotheca\.json$/.test(n)); if (!k) throw new Error('There is no library in that file.'); const root = k.slice(0, -16); data = JSON.parse(fflate.strFromU8(f[k])); media = (data.media || []).filter((m) => f[root + m.file]).map((m) => ({ id: m.id, name: m.name, added: m.added, blob: new Blob([f[root + m.file]], { type: m.type }) })); }
    else { try { data = JSON.parse(new TextDecoder().decode(bytes)); } catch (e) { throw new Error('That file is not a library backup.'); } }
    if (data.format !== 'bibliotheca-export' || !Array.isArray(data.volumes)) throw new Error('That file is not a library backup.');
    if (!zip && (data.media || []).length) throw new Error('This backup names photographs but does not hold them. Choose the .zip instead.');
    delete data.media; return { data, media, count: (media || []).length, when: data.exportedAt || '' };
  };
  const apply = async (b, tell) => { if (b.media) await Images.replace(b.media, tell); const when = b.when; delete b.data.exportedAt; Lib.replace(b.data, when); };

  // The earlier app keeps its library in the same browser when both are opened from the same address.
  const OLD = 'library-catalogue-v1';
  const earlier = () => { try { const d = JSON.parse(localStorage.getItem(OLD) || 'null'); return d && (d.books || []).length ? d : null; } catch (e) { return null; } };
  const fromEarlier = async () => {
    const d = earlier(), data = { ...d, format: 'bibliotheca-export', version: 2, volumes: d.books, modules: {} }; delete data.books; let media = [];
    await new Promise((ok) => { const r = indexedDB.open('bibliotheca'); r.onupgradeneeded = () => { r.transaction.abort(); }; r.onerror = (e) => { e.preventDefault && e.preventDefault(); ok(); };
      r.onsuccess = async () => { const db = r.result, all = (n, keys) => new Promise((y) => { const q = db.transaction(n).objectStore(n)[keys ? 'getAllKeys' : 'getAll'](); q.onsuccess = () => y(q.result); q.onerror = () => y([]); }); try { const [k, v] = [await all('docs', true), await all('docs')]; k.forEach((x, i) => { data.modules[x] = v[i]; }); media = (await all('media')).map((m) => ({ id: m.id, name: m.name, added: m.added, blob: m.blob })); } catch (e) { console.warn(e); } db.close(); ok(); }; });
    return { data: JSON.parse(JSON.stringify(data)), media, count: media.length, when: localStorage.getItem('library-catalogue-last-backup') || '' };
  };

  // The catalogue as one Markdown document, in the form the earlier app wrote it.
  const asText = () => {
    const d = Lib.doc, BINDING_LABEL = { personal: 'Personal', paperback: 'Paperback', hardcover: 'Hardcover' }, MODES = KINDS, CITY_LIST = d.shelves.filter((c) => c.id !== 'alexandria').map((c) => ({ ...c, blurb: c.blurb || '' }));
    const s = { ...d, books: d.volumes, hiddenCities: [], customCities: [], meta: d.meta && d.meta.version ? { ...d.meta, date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) } : { version: '1.0', date: '' } };
    const resolve = (id) => { const i = Lib.at(id); if (i === null) return null; const b = bookAt(i); return { author: b[1], title: b[2], isAlexandria: typeof i === 'string' }; };
    const ALL_CITIES = CITY_LIST.filter(c => s.hiddenCities.indexOf(c.id) === -1).concat(s.customCities);
    const ALL_THREADS = s.customThreads;
    const bindingPrefix = (code) => code && code !== "personal" ? "**" + BINDING_LABEL[code] + "** " : "";
    const row = (b, i) => "| " + (i + 1) + " | " + b.author + " | " + b.title + " | " + (b.series || "") + " | " + (b.translator || "") + " | " + (b.lang || "") + " | " + (b.period || "—") + " | " + b.threads.join(" · ") + " | " + b.mode.join(" · ") + " | " + (bindingPrefix(b.binding) + (b.note || "")).trim() + " |";
    let out = "# Personal Library — Catalogue\n\n";
    out += "**Version " + s.meta.version + " — " + s.meta.date + ".** *When editing, increment this (1.1, 1.2, …) and update the date. Always replace the project-knowledge copy **entire** with the newest version so two versions never coexist.*\n\n";
    out += "*A lean catalogue, built to be thought with. Fields are captured only when a spine offers them freely; an empty field is a deliberate silence, not a gap to be filled. **Edit this file as one whole document and re-upload it entire — never patch it blindly**, so duplication and drift cannot creep in.*\n\n";
    out += "## How this catalogue is organised\n\n";
    out += "Two things are kept deliberately separate: **where a book physically sits**, and **what a book means**.\n\n";
    out += "**Location (cities).** Books are grouped by physical shelf, each shelf named for a *city* — a private geography in which each city is the capital of an age or a spirit. A location carries no intellectual claim; it is only where the volume happens to rest, partly a record of available space. New cities may be founded as the collection grows.\n\n";
    ALL_CITIES.forEach(c => out += "- **" + c.name + "** — " + c.blurb.replace("Location — ", "") + "\n");
    out += "\n**Meaning (three classification axes), independent of location:**\n\n";
    out += "- **Period** — *exactly one* per book. The age it belongs to; the primary identity and sort.\n";
    out += "- **Threads** — *zero or more, unranked (flat)*. Thematic throughlines that deliberately cross periods and cities; this is what gathers what the shelves scatter.\n";
    out += "- **Mode** — *zero or more*. What *kind* of object or utterance the book is, regardless of its subject.\n\n";
    out += "Because meaning is detached from location, reshelving a book (more space, a new city) changes only its location, never its classification.\n\n";
    out += "## Controlled vocabulary\n\n";
    out += "**Period** *(choose one):* " + s.periods.join(" · ") + "\n\n";
    out += "**Threads** *(zero or more):* " + ALL_THREADS.join(" · ") + "\n\n";
    out += "**Mode** *(zero or more):* " + MODES.join(" · ") + "\n\n";
    out += "**Binding** *(noted inline):* `own` = as acquired · `rebound` by Laurant — (a) cloth with printed wraparound cover [earliest] · (b) cloth, spine not yet decorated · (c) cloth, gold-stamped spine [latest].\n\n---\n\n";
    ALL_CITIES.forEach(c => {
      const books = s.books.filter(b => b.city === c.id);
      out += "## " + c.name + "\n*" + c.blurb.replace("Location — ", "") + "*\n\n";
      out += "| # | Author | Title | Series / Ref | Translator | Lang | Period | Threads | Mode | Note |\n|---|---|---|---|---|---|---|---|---|---|\n";
      books.forEach((b, i) => out += row(b, i) + "\n");
      out += "\n*Total: " + books.length + " entries.*\n\n---\n\n";
    });
    out += "## Alexandria\n*The gathered universal shelf — reference annex, unclassified.*\n\n| # | Author | Title |\n|---|---|---|\n";
    s.alexandria.forEach(a => out += "| " + a.num + " | " + a.author + " | " + a.title + " |\n");
    out += "\n*Total: " + s.alexandria.length + " entries (reference annex).*\n\n---\n\n";
    if (s.quotes.length) {
      out += "### Quotes & citations\n\n";
      s.quotes.forEach(q => {
        const book = resolve(q.bookId);
        const label = book ? (book.author + " — *" + book.title + "*" + (book.isAlexandria ? " (Alexandria)" : "")) : "Unlinked";
        out += "> " + q.quote + "\n>\n> — " + label + (q.page ? ", p. " + q.page : "") + (q.themes && q.themes.length ? "  \n> **Themes:** " + q.themes.join(" · ") : "") + (q.note ? "  \n> *" + q.note + "*" : "") + "\n\n";
      });
      out += "---\n\n";
    }
    out += "### Wishlist / standing intentions\n";
    s.wishlist.forEach(w => out += "- " + (w.done ? "~~" + w.text + "~~" : w.text) + "\n");
    const total = s.books.length;
    const cityBreakdown = ALL_CITIES.map(c => c.name + " — " + s.books.filter(b => b.city === c.id).length).join(" · ");
    out += "\n### Summary\n- Authored library: " + cityBreakdown + " → **" + total + " entries**, " + ALL_CITIES.length + " cities.\n";
    out += "- Reference annex: Alexandria — " + s.alexandria.length + " (gathered, not authored; held apart).\n";
    if (s.quotes.length) out += "- Quotes & citations recorded: " + s.quotes.length + ".\n";
    const c = d.modules.cabinet || {}; if ((c.objects || []).length) { out += '\n### Cabinet\n'; c.objects.forEach((o) => { out += '- ' + [o.maker, '*' + o.title + '*', o.date, o.number && 'no. ' + o.number].filter(Boolean).join(', ') + '\n'; }); }
    return out;
  };
  window.Backup = { build, read, apply, earlier, fromEarlier, asText,
    async save() { const b = await build(); if (!b) return false; const ok = await hand(b.blob, b.name); if (ok) Lib.backedUp(); return ok; },
    saveText: () => hand(new Blob([asText()], { type: 'text/markdown' }), 'Library Catalogue.md'),
    choose: () => new Promise((ok) => { const i = document.createElement('input'); i.type = 'file'; i.accept = '.zip,.json,application/zip,application/json'; i.onchange = () => ok(i.files[0] || null); i.oncancel = () => ok(null); i.click(); }) };
})();
