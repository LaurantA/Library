// Finding a book. Wherever a page asks which book, it uses this one field: <book-field>.
//
//   value     the chosen book (its number, or "a" and a number for Alexandria), or null
//   onPick    called with the book that was touched, or with null when another one is wanted
//   label     what is asked for                    first      books to offer before anything is written
//   firstSay  what those books are                 many       the page keeps the chosen books itself; the field empties after each
//   fresh     changes when the form opens or closes, so that it starts empty
//   without   books that are not offered           shelves    only books on the shelves, without Alexandria
(function () {
  const h = React.createElement, FEW = 7;
  // Müller is found as müller, muller and mueller.
  const bare = (t) => t.toLowerCase().replace(/ß/g, 'ss').replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/[’‘]/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const full = (t) => bare(t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue'));
  const both = (t) => { const a = bare(t), b = full(t); return a === b ? a : a + ' ' + b; };
  const shelfName = (b) => (b[0] === 'alexandria' ? 'Alexandria' : (SHELVES.find((s) => s[0] === b[0]) || ['', ''])[1]);
  let from = null, index = [];
  const books = () => { if (from !== B) { from = B; index = B.map((b, i) => i).concat(A.map((a, i) => 'a' + i)).map((id) => { const b = bookAt(id), more = [b[9], b[7], b[8], shelfName(b)].join(' '); return { id, t: both(b[2]), a: both(b[1]), all: both([b[2], b[1], more].join(' ')) }; }); } return index; };
  const starts = (s, w) => s.startsWith(w) || s.includes(' ' + w);
  // Every word has to be there, in any order. Titles and names that begin with the words come first.
  function find(q, p) {
    const ws = bare(q).split(/[\s,]+/).filter(Boolean); if (!ws.length) return [];
    const out = [];
    books().forEach((x, n) => { if ((p.shelves && typeof x.id === 'string') || (p.without || []).includes(x.id) || !ws.every((w) => x.all.includes(w))) return;
      const r = ws.reduce((s, w) => s + (starts(x.t, w) || starts(x.a, w) ? 0 : x.t.includes(w) || x.a.includes(w) ? 1 : 3), x.t.startsWith(ws.join(' ')) ? -1 : 0); out.push([r, n, x.id]); });
    return out.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]);
  }
  const colour = (b) => (b[0] === 'alexandria' ? ALEX : tone(b, hash(b[2].replace(/,?\s+vol\.?\s*[IVX]+\s*$/i, '') + b[1])));
  // Two copies of one title are told apart by what was noted about them.
  const apart_ = (id, b) => (typeof id !== 'string' && B.some((o, i) => i !== id && o[1] === b[1] && o[2] === b[2]) ? b[8] || b[9] || BIND[b[11]] || '' : '');
  const W = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'], num = (n) => (W[n] || n) + (n === 1 ? ' book' : ' books');
  let count = 0;

  window.BookField = class extends React.Component {
    constructor(p) { super(p); this.state = { q: '', at: 0, all: false }; this.n = 'bf' + ++count; }
    componentDidUpdate(o) { if ((o.value !== this.props.value || o.fresh !== this.props.fresh) && this.state.q) this.setState({ q: '', at: 0, all: false }); }
    pick(id) { const many = this.props.many; this.setState({ q: '', at: 0, all: false }); this.props.onPick(id); setTimeout(() => { const el = many ? this.input : this.again; if (el && this.byKey) el.focus(); this.byKey = false; }, 0); }
    row(id, i, on) {
      const b = bookAt(id), c = apart_(id, b);
      return h('button', { key: id, type: 'button', id: this.n + '-' + i, role: 'option', 'aria-selected': on, className: 'bf-row', onClick: () => this.pick(id) },
        h('i', { className: 'bf-vol', style: { background: solid(colour(b)) } }), h('span', { className: 'bf-t' }, b[2]), h('span', { className: 'bf-a' }, b[1] + (c ? '. ' + c : '')), h('span', { className: 'bf-s' }, shelfName(b)));
    }
    render() {
      const p = this.props, s = this.state, b = p.value !== null && p.value !== undefined && p.value !== '' && !p.many ? bookAt(p.value) : null, id = this.n;
      if (b) { const c = apart_(p.value, b); return h('div', { className: 'bf', role: 'group', 'aria-label': p.label }, h('span', { className: 'bf-l' }, p.label),
        h('div', { className: 'bf-on' }, h('i', { className: 'bf-vol', style: { background: solid(colour(b)) } }), h('span', { className: 'bf-t' }, b[2]), h('span', { className: 'bf-a' }, b[1] + (c ? '. ' + c : '')),
          h('button', { type: 'button', className: 'tx', ref: (el) => { this.again = el; }, onClick: () => { p.onPick(null); setTimeout(() => this.input && this.input.focus(), 0); } }, 'Change'))); }
      const q = s.q.trim(), l = q ? find(q, p) : (p.first || []).slice(0, FEW), seen = s.all || l.length <= FEW + 3 ? l : l.slice(0, FEW), at = Math.min(s.at, seen.length - 1);
      const key = (e) => { const go = (n) => { e.preventDefault(); this.setState({ at: n }); const el = document.getElementById(id + '-' + n); if (el) el.scrollIntoView({ block: 'nearest' }); };
        if (e.key === 'ArrowDown' && seen.length) go(Math.min(at + 1, seen.length - 1)); if (e.key === 'ArrowUp' && seen.length) go(Math.max(at - 1, 0));
        if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); if (q && seen[at] !== undefined) { this.byKey = true; this.pick(seen[at]); } } if (e.key === 'Escape' && q) { e.stopPropagation(); this.setState({ q: '', at: 0, all: false }); } };
      return h('div', { className: 'bf' }, h('label', { className: 'bf-l', htmlFor: id }, p.label),
        h('input', { id, ref: (el) => { this.input = el; }, type: 'text', role: 'combobox', 'aria-expanded': !!seen.length, 'aria-controls': id + '-list', 'aria-autocomplete': 'list', 'aria-activedescendant': q && seen.length ? id + '-' + at : undefined, autoComplete: 'off', autoCorrect: 'off', spellCheck: false, enterKeyHint: 'search',
          placeholder: 'Search by title or author', value: s.q, onKeyDown: key, onChange: (e) => this.setState({ q: e.target.value, at: 0, all: false }) }),
        h('span', { className: 'bf-n', role: 'status' }, q ? (l.length ? num(l.length) : 'No book in your library fits that.') : l.length ? p.firstSay : ''),
        seen.length ? h('div', { className: 'bf-list', id: id + '-list', role: 'listbox', 'aria-label': p.label }, seen.map((x, i) => this.row(x, i, !!q && i === at))) : null,
        seen.length < l.length ? h('button', { type: 'button', className: 'tx', onClick: () => this.setState({ all: true }) }, 'Show all ' + num(l.length).toLowerCase()) : null);
    }
  };
})();
