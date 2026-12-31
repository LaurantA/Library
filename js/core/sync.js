// The same library on several devices, by way of a private GitHub repository that belongs to the owner.
//
// The repository holds what a backup holds: bibliotheca.json and media/. Every update fetches it, brings it together with the
// library of this device (merge.js), and sends back the result as one commit, so there is never half an update.
//
// The key is kept in this browser only (localStorage "laurants-library-sync"). It is in no backup, and it is sent to nobody but
// api.github.com. Nothing is ever sent to a repository that is not private.
(function () {
  const API = 'https://api.github.com', CONF = 'laurants-library-sync', BASE = 'laurants-library-base', FILE = 'bibliotheca.json';
  const wrong = (text, code) => Object.assign(new Error(text), { code }), wait = (ms) => new Promise((ok) => setTimeout(ok, ms)), copy = (x) => JSON.parse(JSON.stringify(x));
  let conf = null, busy = false; try { conf = JSON.parse(localStorage.getItem(CONF) || 'null'); } catch (e) {}
  const keep = () => { try { conf ? localStorage.setItem(CONF, JSON.stringify(conf)) : localStorage.removeItem(CONF); } catch (e) { throw wrong('The browser has no room to remember this.'); } };
  const base = () => { try { return JSON.parse(localStorage.getItem(BASE) || 'null'); } catch (e) { return null; } };

  const call = async (c, path, o = {}) => {
    for (let n = 0; ; n++) {
      let r; try { r = await fetch(API + path, { method: o.method || 'GET', cache: 'no-store', headers: { Authorization: 'Bearer ' + c.key, Accept: 'application/vnd.github.' + (o.raw ? 'raw+json' : '') + (o.raw ? '' : 'json'), ...(o.body ? { 'Content-Type': 'application/json' } : {}) }, body: o.body ? JSON.stringify(o.body) : undefined }); } catch (e) { throw wrong('GitHub cannot be reached just now.', 'net'); }
      if (r.ok) return o.raw ? r.blob() : r.json();
      if (r.status === 401) throw wrong('GitHub does not accept this key. It has run out, was cancelled, or was not copied in full.', 'key');
      const pause = +r.headers.get('Retry-After') || (r.status === 429 ? 30 : 0);
      if (pause && n < 3) { await wait(Math.min(pause, 60) * 1000); continue; } if (r.status >= 500 && n < 2) { await wait(1500); continue; }
      if (r.status === 403) throw r.headers.get('X-RateLimit-Remaining') === '0' || pause ? wrong('GitHub asks for a pause. Try again in an hour.', 'net') : wrong('This key may not write there. It needs the permission “Contents: Read and write”.', 'key');
      if (r.status === 404) throw wrong('That repository was not found, or the key does not open it.', 'none');
      throw wrong('GitHub answered with an error (' + r.status + ').', r.status === 409 ? 'empty' : r.status === 422 ? 'moved' : 'net');
    }
  };
  // Never to a public place, also if the repository was made public later.
  const look = async (c) => { const r = await call(c, '/repos/' + c.repo); if (!r.private) throw wrong('That repository is public, so nothing was sent. Make it private on GitHub first.', 'public'); return r; };
  const head = async (c) => {
    const at = '/repos/' + c.repo + '/git/'; let ref;
    try { ref = await call(c, at + 'ref/heads/' + c.branch); } catch (e) { if (e.code !== 'empty' && e.code !== 'none') throw e;
      // A repository without a single file has to be given one first.
      await call(c, '/repos/' + c.repo + '/contents/README.md', { method: 'PUT', body: { message: 'Begin', content: btoa('# Library\n\nThe books, quotes and photographs of the library app. It is kept by the app itself; please change nothing here by hand.\n') } }); ref = await call(c, at + 'ref/heads/' + c.branch); }
    const commit = await call(c, at + 'commits/' + ref.object.sha), tree = await call(c, at + 'trees/' + commit.tree.sha + '?recursive=1');
    return { commit: ref.object.sha, tree: commit.tree.sha, files: new Map(tree.tree.filter((x) => x.type === 'blob').map((x) => [x.path, x.sha])) };
  };
  const fetchFile = (c, sha) => call(c, '/repos/' + c.repo + '/git/blobs/' + sha, { raw: true });
  const theirs = async (c, h) => { if (!h.files.has(FILE)) return null; let d; try { d = JSON.parse(await (await fetchFile(c, h.files.get(FILE))).text()); } catch (e) { if (e.code) throw e; throw wrong('The library on GitHub could not be read.'); }
    if (d.format !== 'bibliotheca-export' || !Array.isArray(d.volumes)) throw wrong('What lies in that repository is not a library.'); if (d.version > 3) throw wrong('The library on GitHub was made by a newer version of this app. Close the app and open it again.'); const media = d.media || []; delete d.media; delete d.exportedAt; return { doc: d, media }; };
  const b64 = (blob) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = () => no(wrong('A photograph could not be read.')); r.readAsDataURL(blob); });
  const used = (d) => new Set((((d.modules || {}).cabinet || {}).objects || []).flatMap((o) => o.images || [])), path = (id) => 'media/' + id + '.jpg';

  // One update. ask(kind, …) is called when something has to be decided; it answers with the decision, or null to stop.
  const update = async (tell, ask) => {
    const c = conf, sent = new Map(), chosen = new Map(); await look(c);
    for (let n = 0; n < 4; n++) {
      const mine = Lib.doc && (Lib.doc.volumes.length || Lib.doc.quotes.length || used(Lib.doc).size || c.at) ? copy(Lib.doc) : null; tell('Looking on GitHub…');
      const h = await head(c), t = await theirs(c, h); let b = c.at ? base() : null, way = 'both'; if (!mine && !t) { if (!Lib.doc) throw wrong('There is no library on GitHub yet. Open a backup here first, then connect.', 'nothing'); }
      if (mine && t && !b && !Merge.same(mine, t.doc) && !(way = await ask('both', { mine, theirs: t.doc }))) return null;
      const here = mine || (t ? null : copy(Lib.doc)), r = !here || way === 'theirs' ? { doc: copy(t.doc), open: [] } : t ? Merge(b, here, t.doc) : { doc: here, open: [] }, name = (o) => [o.list, o.id, o.key, JSON.stringify(o.mine), JSON.stringify(o.theirs)].join('|');
      let open = r.open.filter((o) => !chosen.has(name(o))); if (open.length) { const a = await ask('open', { open, doc: r.doc }); if (!a) return null; open.forEach((o, i) => chosen.set(name(o), a[i])); }
      r.open.forEach((o) => { if (chosen.get(name(o)) === 'theirs' && o.put) o.put(copy(o.theirs === undefined ? '' : o.theirs)); });

      // Photographs: fetch the ones missing here, then send the ones missing there. Each has a lasting name and never changes.
      const need = used(r.doc), have = new Map((await Images.all()).map((x) => [x.id, x])), about = new Map(((t || {}).media || []).map((m) => [m.id, m])), down = [...need].filter((id) => !have.has(id) && h.files.has(path(id))), got = [];
      for (const id of down) { tell('Fetching the photographs, ' + (got.length + 1) + ' of ' + down.length + '…'); const m = about.get(id) || {}, blob = await fetchFile(c, h.files.get(path(id))); got.push({ id, name: m.name, added: m.added, blob: new Blob([blob], { type: 'image/jpeg' }) }); }
      if (got.length) { await Images.put(got); (await Images.all()).forEach((x) => have.set(x.id, x)); }
      const up = [...need].filter((id) => have.has(id) && !h.files.has(path(id))), gone = [...h.files.keys()].filter((p) => /^media\/.+\.jpg$/.test(p) && !need.has(p.slice(6, -4))); let commit = h.commit;
      if (!t || !Merge.same(t.doc, r.doc) || up.length || gone.length) {
        let k = 0; for (const id of up) { k++; if (sent.has(id)) continue; tell('Sending the photographs, ' + k + ' of ' + up.length + '…'); sent.set(id, (await call(c, '/repos/' + c.repo + '/git/blobs', { method: 'POST', body: { encoding: 'base64', content: await b64(have.get(id).blob) } })).sha); }
        tell('Sending the library…');
        const media = [...need].map((id) => { const x = have.get(id) || about.get(id); return x && { id, name: x.name, type: 'image/jpeg', w: x.w, h: x.h, bytes: x.bytes, added: x.added, file: path(id) }; }).filter(Boolean), one = (p, x) => ({ path: p, mode: '100644', type: 'blob', ...x });
        const tree = await call(c, '/repos/' + c.repo + '/git/trees', { method: 'POST', body: { base_tree: h.tree, tree: [one(FILE, { content: JSON.stringify({ ...r.doc, exportedAt: new Date().toISOString(), media }, null, 1) })].concat(up.map((id) => one(path(id), { sha: sent.get(id) })), gone.map((p) => one(p, { sha: null }))) } });
        const made = await call(c, '/repos/' + c.repo + '/git/commits', { method: 'POST', body: { message: 'Update of ' + new Date().toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }), tree: tree.sha, parents: [h.commit] } });
        // Another device may have been quicker. Then its update is fetched first and everything is brought together again.
        try { await call(c, '/repos/' + c.repo + '/git/refs/heads/' + c.branch, { method: 'PATCH', body: { sha: made.sha, force: false } }); } catch (e) { if (e.code === 'moved' && n < 3) continue; throw e; } commit = made.sha;
      }
      // What was written here while the update was under way is kept as well.
      const now = Lib.doc ? copy(Lib.doc) : null, next = mine && now && !Merge.same(mine, now) ? Merge(mine, now, r.doc).doc : r.doc, came = !now || !Merge.same(now, next); if (came) Lib.adopt(next);
      try { localStorage.setItem(BASE, JSON.stringify(r.doc)); } catch (e) { throw wrong('The browser has no room to remember this update.'); }
      conf = { ...c, at: new Date().toISOString(), commit }; keep();
      return { came: came || got.length > 0, fetched: Merge.count(mine || { volumes: [] }, r.doc), photosIn: got.length, given: Merge.count(t ? t.doc : { volumes: [] }, r.doc), photosOut: up.length, missing: [...need].filter((id) => !have.has(id)).length };
    }
    throw wrong('Another device is updating at the same time. Try again in a moment.');
  };
  window.Sync = {
    get on() { return !!conf; }, get busy() { return busy; }, get repo() { return conf ? conf.repo : ''; }, get at() { return conf ? conf.at || '' : ''; },
    // Whether this device holds anything that was not sent yet.
    waiting() { const t = Lib.doc && localStorage.getItem(BASE); if (!conf || !conf.at || !t) return !!conf; if (this.seen !== Lib.stamp()) { this.seen = Lib.stamp(); this.not = !Merge.same(JSON.parse(t), Lib.doc); } return this.not; },
    async connect(repo, key) { const r = repo.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$|\/+$/g, ''), c = { repo: r, key: key.trim(), branch: 'main' }; if (!/^[\w.-]+\/[\w.-]+$/.test(r)) throw wrong('Write the repository as owner/name.'); if (!c.key) throw wrong('Paste the key as well.');
      const x = await look(c); c.repo = x.full_name; c.branch = x.default_branch || 'main'; const again = conf && conf.repo === c.repo; if (!again) localStorage.removeItem(BASE); conf = again ? { ...conf, ...c } : c; keep(); this.seen = null; },
    forget() { conf = null; keep(); localStorage.removeItem(BASE); this.seen = null; },
    async update(tell, ask) { if (busy) return null; busy = true; try { return await update(tell, ask); } finally { busy = false; this.seen = null; } }
  };
})();
