// The screens around keeping several devices alike: connecting, the state of the connection, and what to do when two devices
// changed the same thing. The frame (shell.js) shows them in place of a page; sync.js does the work.
(function () {
  const h = React.createElement, key = (t, f, main) => h('button', { type: 'button', className: 'key' + (main ? ' add' : ''), onClick: f }, t), link = (t, href) => h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, t);
  const N = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], many = (n, w) => (n ? (N[n] || n) + ' ' + (n === 1 ? w : w === 'journal entry' ? 'journal entries' : w === 'wish' ? 'wishes' : w + 's') : 'a few details'), row = (l) => (l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0]);
  const when = (t) => { const d = new Date(t), now = new Date(), day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()), n = Math.round((day(now) - day(d)) / 864e5), clock = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); return (n === 0 ? 'today' : n === 1 ? 'yesterday' : 'on ' + d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })) + ' at ' + clock; };
  const holds = (d) => { const o = ((d.modules || {}).cabinet || {}).objects || []; return row([many(d.volumes.length, 'book'), many((d.quotes || []).length, 'quote'), many(o.length, 'piece')].filter((x) => x !== 'a few details')) || 'nothing yet'; };
  // The address the app is opened from names the owner, so only the end of the repository's name is left to think of.
  const owner = () => (/^([\w-]+)\.github\.io$/.exec(location.hostname) || [])[1];

  class Setup extends React.Component {
    constructor(p) { super(p); this.state = { repo: Sync.repo || (owner() ? owner() + '/library-data' : ''), key: '', err: p.err || '', busy: false }; }
    async go(e) { e.preventDefault(); if (this.state.busy) return; this.setState({ busy: true, err: '' }); try { await Sync.connect(this.state.repo, this.state.key); this.props.done(); } catch (x) { this.setState({ busy: false, err: x.message }); } }
    render() {
      const s = this.state, name = (s.repo.split('/')[1] || 'library-data').trim(), field = (l, k, o) => h('label', { className: 'lf' }, l, h('input', { value: s[k], autoCapitalize: 'none', autoCorrect: 'off', spellCheck: false, autoComplete: 'off', ...o, onChange: (e) => this.setState({ [k]: e.target.value, err: '' }) }));
      return h('form', { className: 'sheet', onSubmit: (e) => this.go(e) }, h('h1', null, 'One library on every device.'), h('p', null, 'The library is kept in a private place on GitHub that belongs to you. Each device fetches what is new there and sends what you changed. Backups to Files stay as they are.'),
        h('ol', null, h('li', null, link('Make the private place', 'https://github.com/new?name=' + encodeURIComponent(name) + '&visibility=private&description=' + encodeURIComponent('The library app keeps its books and photographs here')), '. Check that it says Private, then create it. This is needed only once, not on every device.'),
          h('li', null, link('Make a key', 'https://github.com/settings/personal-access-tokens/new?name=Library&description=' + encodeURIComponent('For the library app') + '&contents=write&expires_in=365'), '. Under “Repository access” choose “Only select repositories” and pick that one. The rest is filled in. Generate it and copy it.'), h('li', null, 'Enter both here.')),
        field('Repository', 'repo', { placeholder: 'owner/name' }), field('Key', 'key', { type: 'password', placeholder: 'github_pat_…' }), h('p', { className: 'small', role: 'status' }, s.err || 'The key stays in this browser. It is in no backup, and it goes only to GitHub.'),
        h('div', { className: 'rail' }, h('button', { type: 'submit', className: 'key add' }, s.busy ? 'Connecting…' : 'Connect'), key('Not now', this.props.close)));
    }
  }

  const FIELD = { city: 'Shelf', lang: 'Language', period: 'Age', bookCount: 'Volumes', place: 'Place', placeName: 'Place', to: 'Lent to', quote: 'Passage', bookId: 'Book', text: 'Text', essay: 'Text', catalogueText: 'Catalogue text', acqDate: 'Acquired on', acqSource: 'Acquired from', acqNote: 'Acquired, note', dimensions: 'Dimensions', width: 'Width in cm', groupId: 'Ensemble', blurb: 'What stands there', started: 'Begun on', finished: 'Finished on' };
  const what = (o, doc) => { const x = (o.item && o.item.mine) || {}; if (o.list === 'tones') return ['Colour of ' + o.key, '']; if (!o.item) return ['The library', '']; if (o.list === 'quotes') return ['“' + String(x.quote || '').slice(0, 60).trim() + '…”', '']; if (o.list === 'entries' || o.list === 'readings') { const b = doc.volumes.find((v) => v.id === x.bookId); return ['Journal' + (b ? ', ' + b.title : ''), x.date || '']; } return [x.title || x.name || 'Untitled', x.author || x.maker || '']; };
  const told = (o, v, doc) => { if (Merge.same(v, '')) return 'Nothing'; if (o.key === 'city') return (doc.shelves.find((s) => s.id === v) || {}).name || String(v); if (o.key === 'place') { const p = Lib.doc && Lib.spots().find((s) => s.id === v); return p ? p.name : String(v); } if (o.key === 'bookId') return (doc.volumes.find((b) => b.id === v) || {}).title || String(v); if (o.key === 'groupId') return ((((doc.modules || {}).cabinet || {}).groups || []).find((g) => g.id === v) || {}).title || String(v); if (o.list === 'tones') return h('i', { className: 'tone', style: { background: v } }); if (Array.isArray(v) && typeof v[0] === 'number') return 'Trimmed as it is there'; if (typeof v === 'object') return 'As it is there'; const t = String(v); return t.length > 260 ? t.slice(0, 260).trim() + '…' : t; };

  class Choose extends React.Component {
    constructor(p) { super(p); this.state = { a: p.open.map(() => null) }; }
    render() {
      const { open, doc, ok } = this.props, a = this.state.a, left = a.filter((x) => !x).length, all = (x) => this.setState({ a: a.map(() => x) });
      return h('div', { className: 'sheet wide' }, h('h1', null, 'Changed on two devices.'), h('p', null, 'Everything else has been brought together. Here both devices changed the same detail. Which should stay?'),
        open.length > 2 ? h('div', { className: 'both' }, h('button', { type: 'button', className: 'tx', onClick: () => all('mine') }, 'Always this device'), h('button', { type: 'button', className: 'tx', onClick: () => all('theirs') }, 'Always GitHub')) : null,
        open.map((o, i) => { const [t, by] = what(o, doc), f = FIELD[o.key] || (o.list === 'tones' ? '' : o.item && /^img-/.test(o.key) ? 'Photograph' : o.key.charAt(0).toUpperCase() + o.key.slice(1)), one = (v, l) => h('button', { type: 'button', role: 'radio', 'aria-checked': a[i] === v, className: 'pick', onClick: () => this.setState({ a: a.map((x, k) => (k === i ? v : x)) }) }, h('em', null, l), h('span', null, told(o, o[v], doc)));
          return h('section', { key: i, role: 'radiogroup', 'aria-label': t + ', ' + f }, h('h2', null, t), h('p', { className: 'small' }, [by, f].filter(Boolean).join('. ')), h('div', { className: 'pair' }, one('mine', 'This device'), one('theirs', 'GitHub'))); }),
        h('div', { className: 'rail' }, key(left ? (left === open.length ? 'Choose above' : many(left, 'choice') + ' left') : 'Finish the update', () => { if (!left) ok(a); }, !left), key('Stop', () => ok(null))), h('p', { className: 'small' }, 'If you stop, nothing changes on either side.'));
    }
  }

  window.Devices = {
    when,
    said(r) { const l = (c, p) => row(c.map(([n, w]) => many(n, w)).concat(p ? [many(p, 'photograph')] : [])), a = l(r.fetched, r.photosIn), b = l(r.given, r.photosOut); return (a || b ? [a && 'Fetched ' + a + '.', b && 'Sent ' + b + '.'].filter(Boolean).join(' ') : 'Everything is up to date.') + (r.missing ? ' ' + many(r.missing, 'photograph').replace(/^./, (x) => x.toUpperCase()) + ' could not be found on either side.' : ''); },
    view(s, x) {
      const box = (k, e) => h('div', { className: 'pg first', key: k }, e), sheet = (...e) => h('div', { className: 'sheet' }, ...e);
      if (s.v === 'setup') return box('setup', h(Setup, { err: s.err, done: x.connected, close: x.close }));
      if (s.v === 'both') return box('both', sheet(h('h1', null, 'Both hold a library.'), h('p', null, 'This device holds ' + holds(s.data.mine) + '. GitHub holds ' + holds(s.data.theirs) + '. Brought together, every book and quote of both is kept; what is the same is kept once. A book you deleted on only one of them comes back.'), h('div', { className: 'rail' }, key('Bring them together', () => s.ok('both'), true), key('Take the one on GitHub', () => s.ok('theirs')), key('Stop', () => s.ok(null))), h('p', { className: 'small' }, 'If you take the one on GitHub, what is only on this device is lost.')));
      if (s.v === 'open') return box('open', h(Choose, { open: s.data.open, doc: s.data.doc, ok: s.ok }));
      return box('home', sheet(h('h1', null, 'One library on every device.'), h('p', null, 'This device is connected with ' + Sync.repo + '. ' + (Sync.at ? 'Last updated ' + when(Sync.at) + '. ' + (Sync.waiting() ? 'Changes made here since then are not sent yet.' : 'Everything here is sent.') : 'It has not been updated yet.')), h('div', { className: 'rail' }, key('Update', x.update, true), key('Enter a new key', x.renew), key('Disconnect this device', x.forget), key('Back', x.close)), h('p', { className: 'small' }, 'Disconnecting takes the key off this device. The library stays here and on GitHub.')));
    }
  };
})();
