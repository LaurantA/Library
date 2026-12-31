// The frame around the pages: which page is open (from the address, #/map), the first visit, and the notes at the foot of the screen.
(function () {
  const h = React.createElement, made = {}; let app = null;
  const PAGES = ['shelves', 'map', 'quotes', 'journal', 'cabinet', 'figures'], TITLES = { shelves: 'Shelves', map: 'Map', quotes: 'Quotes', journal: 'Journal', cabinet: 'Cabinet', figures: 'Figures' };
  // Each page is made afresh when it is opened, from the library as it then is.
  window.Pages = { define: (id, page) => { made[id] = page; } };
  const make = (id) => { const p = made[id], C = p.make(); C.template = p.template; C.view = p.view; C.keeps = p.keeps; C.save = p.save; C.of = p; return C; };
  // Saving happens here for every page: when something the page keeps has changed, it goes into the library.
  Page.prototype.componentDidUpdate = function (pp, ps) { const C = this.constructor; if (!C.of.view && C.view) C.of.view = C.view; if (C.keeps && C.keeps.some((k) => ps[k] !== this.state[k])) { if (C.save(this.state)) this.forceUpdate(); } };
  const route = () => { const m = /^#\/(\w+)/.exec(location.hash); return m && PAGES.includes(m[1]) ? m[1] : 'shelves'; };
  const num_ = (n, w) => n + ' ' + w + (n === 1 ? '' : 's'), when = (t) => (t ? new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
  const bar = { position: 'fixed', left: '50%', bottom: '22px', translate: '-50% 0', zIndex: 40, width: 'max-content', maxWidth: 'calc(100vw - 32px)', boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0 24px', padding: '6px 26px', borderRadius: '24px', background: '#e5e1d9', boxShadow: '0 12px 26px -6px rgba(78,66,52,.5),0 1px 2px rgba(78,66,52,.25)' };

  // Should a page ever stumble, this stands in its place, so that nobody is left with an empty screen.
  class Guard extends React.Component {
    constructor(p) { super(p); this.state = { bad: false }; }
    static getDerivedStateFromError() { return { bad: true }; }
    render() {
      if (!this.state.bad) return this.props.children;
      return h('div', { className: 'pg first' }, h('div', { className: 'sheet' }, h('h1', null, 'This page did not open.'), h('p', null, 'Your library is still here, in this browser. Open the page again, or keep a backup first.'),
        h('div', { className: 'rail' }, h('button', { type: 'button', className: 'key add', onClick: () => location.reload() }, 'Open it again'), h('button', { type: 'button', className: 'key', onClick: () => { location.hash = '#/shelves'; location.reload(); } }, 'Go to the shelves'), h('button', { type: 'button', className: 'key', onClick: () => Backup.save() }, 'Back up to Files'))));
    }
  }

  class Shell extends React.Component {
    constructor(p) { super(p); app = this; this.state = { page: route(), n: 0, note: '', ask: null, busy: '', sync: null, hold: false }; this.C = Lib.doc ? make(this.state.page) : null;
      this.go = () => { const page = route(); if (this.state.sync && !this.state.sync.ok) this.setState({ sync: null }); if (page === this.state.page) return; if (Lib.doc) Lib.lay(); this.C = Lib.doc ? make(page) : null; this.setState((s) => ({ page, n: s.n + 1 }), () => scrollTo(0, 0)); };
      this.other = (e) => { if (e.key === 'laurants-library' && e.newValue) this.again(); }; }
    componentDidMount() { addEventListener('hashchange', this.go); addEventListener('storage', this.other); document.title = 'Library'; }
    componentDidUpdate() { document.title = Lib.doc ? TITLES[this.state.page] + ', Library' : 'Library'; }
    // Another window changed the library, or a backup was opened: everything is read anew.
    again() { Lib.load(); this.C = make(this.state.page); this.setState((s) => ({ n: s.n + 1 })); }
    say(note) { clearTimeout(this.t); this.setState({ note }); this.t = setTimeout(() => this.setState({ note: '' }), 6000); }
    async open(file) { if (!file) return; this.setState({ busy: 'Opening the backup…', ask: null, note: '' }); try { const b = await Backup.read(file); this.setState({ busy: '' }); if (Lib.doc && Lib.doc.volumes.length) this.setState({ ask: b }); else await this.take(b); } catch (e) { this.setState({ busy: '' }); this.say(e.message || 'That did not work.'); } }
    async take(b) { this.setState({ ask: null, busy: b.count ? 'Placing the photographs…' : 'Placing the books…' }); try { await Backup.apply(b, (i, n) => this.setState({ busy: 'Placing the photographs, ' + i + ' of ' + n + '…' })); this.setState({ busy: '' }); this.again(); this.say(num_(Lib.doc.volumes.length, 'book') + ' and ' + num_(b.count, 'photograph') + ' are in place.'); } catch (e) { console.error(e); this.setState({ busy: '' }); this.say('Nothing was changed. ' + (e.message || '')); } }
    // Several devices: connecting them, and bringing them to the same state.
    devices(err) { this.setState({ sync: { v: Sync.on && !err ? 'home' : 'setup', err: err || '' } }, () => scrollTo(0, 0)); }
    async update() {
      if (!Sync.on) return this.devices(); if (Sync.busy) return; clearTimeout(this.t); this.setState({ busy: 'Looking on GitHub…', hold: true, note: '', sync: null });
      const ask = (v, data) => new Promise((ok) => this.setState({ busy: '', hold: false, sync: { v, data, ok: (a) => { this.setState({ sync: null, hold: true, busy: a ? 'Bringing them together…' : '' }); ok(a); } } }, () => scrollTo(0, 0)));
      try { const r = await Sync.update((busy) => this.setState({ busy }), ask); this.setState({ busy: '', hold: false }); if (r && r.came) this.again(); this.say(r ? Devices.said(r) : 'Nothing was changed.'); }
      catch (e) { if (!e.code) console.error(e); this.setState({ busy: '', hold: false }); if (e.code === 'key' || e.code === 'none' || e.code === 'public') this.devices(e.message); else this.say(e.message + (e.code === 'net' ? ' Nothing was changed.' : '')); }
    }
    first() {
      const old = Backup.earlier(), B_ = (t, f, main) => h('button', { type: 'button', className: 'key' + (main ? ' add' : ''), onClick: f }, t);
      return h('div', { className: 'pg first' }, h('div', { className: 'sheet' }, h('h1', null, 'The shelves are still empty.'), h('p', null, 'Open your last backup, and every book, quote and print takes its place. Everything stays in this browser and in the backups you keep. If another device of yours is connected with GitHub, fetch it from there.'),
        h('div', { className: 'rail' }, B_('Open a backup', async () => this.open(await Backup.choose()), true), old && B_('Bring over the ' + old.books.length + ' books already in this browser', async () => { this.setState({ busy: 'Bringing the library over…' }); try { const b = await Backup.fromEarlier(); await this.take(b); } catch (e) { this.setState({ busy: '' }); this.say(e.message); } }), B_('Fetch it from GitHub', () => this.devices()), B_('Begin with empty shelves', () => { Lib.empty(); this.again(); }))));
    }
    render() {
      const s = this.state, C = this.C, p = made[s.page], tx = (t, f) => h('button', { type: 'button', className: 'tx', onClick: f }, t);
      return h(React.Fragment, null, h('style', { key: 'css-' + s.page, dangerouslySetInnerHTML: { __html: C ? p.css : '' } }), s.sync ? Devices.view(s.sync, { close: () => this.setState({ sync: null }), connected: () => this.setState({ sync: null }, () => this.update()), update: () => this.update(), renew: () => this.setState({ sync: { v: 'setup' } }), forget: () => { Sync.forget(); this.setState({ sync: null }); this.say('This device is no longer connected. The library stays here.'); } }) : C ? h(Guard, { key: s.page + s.n }, h(C)) : this.first(), s.hold ? h('div', { style: { position: 'fixed', inset: 0, zIndex: 39, cursor: 'progress' } }) : null,
        s.ask ? h('div', { className: 'pg', role: 'alertdialog', style: bar }, h('span', { style: { maxWidth: '52ch', padding: '8px 0' } }, 'This backup' + (s.ask.when ? ' of ' + when(s.ask.when) : '') + ' holds ' + num_(s.ask.data.volumes.length, 'book') + ', ' + num_((s.ask.data.quotes || []).length, 'quote') + ' and ' + num_(s.ask.count, 'photograph') + '. It takes the place of everything here' + (Lib.meta.dirty ? ', and ' + num_(Lib.meta.dirty, 'change') + ' not yet backed up would be lost' : '') + '.'), tx('Replace the library', () => this.take(s.ask)), tx('Keep what is here', () => this.setState({ ask: null })))
          : s.busy || s.note ? h('div', { className: 'pg', role: 'status', style: { ...bar, minHeight: '50px' } }, s.busy || s.note) : null);
    }
  }
  window.App = { update: () => app.update(), devices: () => app.devices(), open: async () => app.open(await Backup.choose()), say: (t) => app.say(t), refresh: () => app.C && app.setState({}),
    async start() { Lib.load(); Lib.tell = (t) => app && app.say(t); await Images.start(); if (Lib.doc) Images.tidy(Lib.usedImages()).catch(() => {}); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); ReactDOM.createRoot(document.getElementById('app')).render(h(Shell)); if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {}); } };
})();
