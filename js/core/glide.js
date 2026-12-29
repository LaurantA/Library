// The movement when something opens beneath a shelf, a board or the map.
//
// The page is first laid out as it will stand in the end, already scrolled to its place, before anything is painted. Then every
// part is shown where it stood a moment ago and slides home. Nothing is measured or scrolled on the way, so there is one single
// movement, whether or not there was room for it.
//
//   Glide(page, held, change, goal, ms)
//     page    the component whose state changes      held   the element that stays under the eye
//     change  what is given to setState              goal   from its place on the screen now, where it should stand in the end
(function () {
  const EASE = 'cubic-bezier(.3,.7,.1,1)';
  // The parts that move as one piece, and the gaps between them that open and close.
  function parts(root) {
    const whole = [], gaps = [];
    (function walk(n) { for (const e of n.children) { if (e.classList.contains('gap')) gaps.push(e); else if (!e.hasAttribute('data-whole') && e.querySelector('.gap')) walk(e); else whole.push(e); } })(root);
    return { whole, gaps };
  }
  // Where a gap begins on the screen and how much of it is showing, also in the middle of a movement.
  function look(g) {
    const inner = g.firstElementChild, top = (inner || g).getBoundingClientRect().top, m = /^inset\(\S+ \S+ (-?[\d.]+)px/.exec(getComputedStyle(g).clipPath);
    return { top, seen: g.getBoundingClientRect().bottom - top - (m ? Number(m[1]) : 0) };
  }
  window.Glide = function (page, held, change, goal, ms) {
    const root = held && held.closest('.pg'); if (!root) return page.setState(change);
    cancelAnimationFrame(page.raf);
    const was = new Map(), a = parts(root), y0 = held.getBoundingClientRect().top;
    a.whole.forEach((e) => was.set(e, e.getBoundingClientRect())); a.gaps.forEach((g) => was.set(g, look(g)));
    root.setAttribute('data-still', '');
    page.setState(change, () => {
      const H = {}; parts(root).gaps.forEach((g) => { const e = g.firstElementChild; if (e && e.__k) H[e.__k] = e.offsetHeight; });
      page.setState((o) => ({ H: { ...o.H, ...H } }), () => {
        (page.gliding || []).forEach((x) => x.cancel()); root.querySelectorAll('[data-away]').forEach((g) => g.removeAttribute('data-away'));
        window.scrollTo({ top: window.scrollY + held.getBoundingClientRect().top - goal(y0), behavior: 'instant' });
        const b = parts(root), now = new Map(); b.whole.forEach((e) => now.set(e, e.getBoundingClientRect())); b.gaps.forEach((g) => now.set(g, look(g)));
        root.removeAttribute('data-still'); page.gliding = [];
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const move = (e, from, to) => { const x = e.animate([from, to], { duration: ms || 780, easing: EASE, fill: 'backwards' }); page.gliding.push(x); return x; }, by = (y) => 'translateY(' + y.toFixed(2) + 'px)', h = innerHeight;
        b.whole.forEach((e) => { const o = was.get(e), n = now.get(e); if (!o || Math.abs(o.top - n.top) < .3 || (o.bottom < -60 && n.bottom < -60) || (o.top > h + 60 && n.top > h + 60)) return; move(e, { transform: by(o.top - n.top) }, { transform: by(0) }); });
        b.gaps.forEach((g) => { const o = was.get(g), n = now.get(g); if (!o || (o.seen < .5 && n.seen < .5)) return; const dy = o.top - n.top, more = n.seen - o.seen;
          // Opening: the frame slides down while what it holds stays put. Closing: what it holds is covered from below.
          if (more >= 0) { move(g, { transform: by(dy - more) }, { transform: by(0) }); if (g.firstElementChild) move(g.firstElementChild, { transform: by(more) }, { transform: by(0) }); }
          else { g.setAttribute('data-away', ''); const x = move(g, { transform: by(dy), clipPath: 'inset(0px 0px ' + more.toFixed(2) + 'px 0px)' }, { transform: by(0), clipPath: 'inset(0px 0px 0px 0px)' }); x.onfinish = () => g.removeAttribute('data-away'); } });
      });
    });
  };
})();
