// A small template engine for the pages.
//
// Every page is a template (plain HTML) and a class. The class computes its values in renderVals(), and the template
// shows them:
//   {{ name.part }}                     a value, in text or in an attribute
//   <sc-if value="{{ x }}">…</sc-if>    shown only when x is set
//   <sc-for list="{{ xs }}" as="x">…    once for every x
// <book-field …> is the search for a book, from books.js.
// Events are written as in React: onClick="{{ save }}".
(function () {
  const VOID = /^(img|input|br|hr|meta|link)$/, NAMES = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', inputmode: 'inputMode', readonly: 'readOnly', autocomplete: 'autoComplete' };
  const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: '\u00a0', apos: "'" }, plain = (t) => t.replace(/&(\w+);/g, (m, k) => ENT[k] || m);
  const look = (path) => { const p = path.trim().split('.'); return (v) => { let x = v; for (const k of p) { if (x === undefined || x === null) return undefined; x = x[k]; } return x; }; };
  // "text {{ a }} text" becomes a list of strings and functions.
  const parts = (t) => { const out = []; t.split(/(\{\{[^}]*\}\})/).forEach((s) => { if (s.startsWith('{{')) out.push(look(s.slice(2, -2))); else if (s) out.push(plain(s)); }); return out; };
  const text = (ps) => (v) => ps.map((p) => { if (typeof p === 'string') return p; const x = p(v); return x === undefined || x === null || x === false ? '' : x; }).join('');
  const camel = (k) => (k.startsWith('--') ? k : k.replace(/-([a-z])/g, (m, c) => c.toUpperCase()));
  const css = (t) => { const o = {}; let d = 0, cur = ''; const put = () => { const i = cur.indexOf(':'); if (i > 0) { const w = cur.slice(i + 1).trim(); if (w) o[camel(cur.slice(0, i).trim())] = w; } cur = ''; };
    for (const c of t) { if (c === '(') d++; if (c === ')') d--; if (c === ';' && !d) put(); else cur += c; } put(); return o; };

  function parse(src) {
    const root = { kids: [] }, stack = [root]; let i = 0;
    const top = () => stack[stack.length - 1];
    while (i < src.length) {
      if (src.startsWith('<!--', i)) { i = src.indexOf('-->', i) + 3; continue; }
      if (src[i] !== '<') { let j = src.indexOf('<', i); if (j < 0) j = src.length; top().kids.push({ t: src.slice(i, j) }); i = j; continue; }
      if (src[i + 1] === '/') { const j = src.indexOf('>', i), name = src.slice(i + 2, j).trim(), n = stack.pop(); if (n.tag !== name) throw new Error('Template: <' + n.tag + '> closed by </' + name + '>'); i = j + 1; continue; }
      const m = /^<([\w-]+)/.exec(src.slice(i, i + 40)), n = { tag: m[1], at: {}, kids: [] }; i += m[0].length;
      for (;;) {
        while (/\s/.test(src[i])) i++;
        if (src[i] === '>') { i++; break; } if (src.startsWith('/>', i)) { i += 2; n.self = true; break; }
        let j = i; while (!/[\s=>]/.test(src[j])) j++; const k = src.slice(i, j); i = j;
        if (src[i] === '=') { const q = src[i + 1], e = src.indexOf(q, i + 2); n.at[k] = src.slice(i + 2, e); i = e + 1; } else n.at[k] = true;
      }
      top().kids.push(n); if (!n.self && !VOID.test(n.tag)) stack.push(n);
    }
    if (stack.length !== 1) throw new Error('Template: <' + top().tag + '> is never closed'); return root.kids;
  }

  const h = React.createElement;
  const value = (raw) => { if (raw === true) return () => true; const ps = parts(raw); return ps.length === 1 && typeof ps[0] === 'function' ? ps[0] : ps.every((p) => typeof p === 'string') ? ((s) => () => s)(ps.join('')) : text(ps); };
  function node(n) {
    if (n.t !== undefined) { const s = n.t.replace(/\s+/g, ' '); if (!s) return null; const ps = parts(s); return (v) => ps.map((p) => (typeof p === 'string' ? p : ((x) => (x === true || x === undefined ? null : x))(p(v)))); }
    const kids = n.kids.map(node).filter(Boolean), all = (v) => kids.map((k) => k(v));
    if (n.tag === 'sc-if') { const c = value(n.at.value); return (v) => (c(v) ? h(React.Fragment, null, ...all(v)) : null); }
    if (n.tag === 'sc-for') { const l = value(n.at.list), as = n.at.as; return (v) => (l(v) || []).map((x, i) => h(React.Fragment, { key: i }, ...all({ ...v, [as]: x }))); }
    const at = [], pure = {};
    Object.entries(n.at).forEach(([k, raw]) => {
      const name = NAMES[k] || (k.startsWith('stroke-') ? camel(k) : k);
      if (k === 'style' && raw !== true) { const one = /^\{\{[^}]*\}\}$/.test(raw.trim()); if (one) at.push(['style', value(raw.trim()), true]); else if (!raw.includes('{{')) pure.style = css(plain(raw)); else at.push(['style', text(parts(raw)), true]); return; }
      const f = value(raw); if (raw === true || !String(raw).includes('{{')) pure[name] = f(); else at.push([name, f]);
    });
    return (v) => { const p = { ...pure }; at.forEach(([k, f, st]) => { const x = f(v); if (st) p.style = typeof x === 'string' ? css(x) : x; else if (x !== undefined && x !== null) p[k] = x; }); return h(n.tag === 'book-field' ? window.BookField : n.tag, p, ...(kids.length ? kids.map((k) => k(v)).map((x) => (Array.isArray(x) ? h(React.Fragment, null, ...x) : x)) : [])); };
  }
  // The base of every page.
  window.Page = class extends React.Component {
    render() { const C = this.constructor; if (!C.view) { const ns = parse(C.template.trim()).map(node).filter(Boolean); C.view = (v) => h(React.Fragment, null, ...ns.map((n) => n(v))); } return C.view(this.renderVals()); }
  };
})();
