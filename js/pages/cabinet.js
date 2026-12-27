// Cabinet: prints, books and other pieces at their true size to one another, with a loupe, essays and ensembles.
(function () {

const css = String.raw`
.pg button,.pg input,.pg select{font:inherit;color:inherit}
.pg a{color:inherit;text-decoration:none}.pg a:hover{text-decoration:underline;text-underline-offset:5px}
.pg :focus-visible{outline:2px solid #6c4a3e;outline-offset:3px}
.pg ::placeholder{color:#5f5a52;opacity:1}
.tx{border:0;background:transparent;padding:0;min-height:44px;cursor:pointer;text-align:left;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
.sh{flex:none;border:0;padding:0;background:transparent;cursor:pointer;text-align:left;transition:opacity .5s ease,filter .5s ease}
.sh>span:first-child{transition:translate .55s cubic-bezier(.16,1,.3,1),box-shadow .55s ease}
.sh:hover>span:first-child{translate:0 -6px}
.pk{min-height:38px;border:0;border-radius:19px;padding:0 16px;margin:0 8px 8px 0;background:#dfdbd3;cursor:pointer;box-shadow:3px 3px 7px rgba(105,94,78,.3),-3px -3px 7px rgba(255,255,255,.8);transition:box-shadow .3s ease,background .3s ease}
.wf{display:block;width:100%;box-sizing:border-box;height:46px;border:0;border-bottom:1px solid #2a2724;border-radius:0;background:transparent;padding:0}
.pg .wf{font-style:normal}
.fm{display:flex;flex-wrap:wrap;gap:16px 30px;align-items:flex-end;font-style:italic}
.fm fieldset{flex:1 1 100%;border:0;margin:0;padding:0;font-style:normal}.fm legend{font-style:italic;padding:0 0 8px}
.pg textarea{font:inherit;color:inherit;font-style:normal;display:block;width:100%;box-sizing:border-box;border:0;border-bottom:1px solid #2a2724;background:transparent;padding:6px 0;resize:none;field-sizing:content;min-height:46px;border-radius:0}
.gap{overflow:hidden;margin:0 -16px;padding:0 16px;transition:height .78s cubic-bezier(.2,.9,.22,1)}
.in{transition:opacity .3s ease,visibility .8s}
.book p{margin:0;text-align:justify;hyphens:auto;text-wrap:pretty}
.book p+p{text-indent:1.4em}
.book .cap{font-style:italic;text-indent:0;margin-top:.7em}
.ini::first-letter{float:left;font-size:5.35em;line-height:.76;padding:.035em .06em 0 0}
@keyframes ra{from{opacity:0;transform:translateY(18px)}}
@keyframes rb{from{opacity:0;transform:translateY(18px)}}
@keyframes da{from{opacity:0;transform:translateY(-46px) scale(.9)}}
@keyframes db{from{opacity:0;transform:translateY(-46px) scale(.9)}}
@media (max-width:760px){.book p{text-align:left;hyphens:manual}}
@media (prefers-reduced-motion:reduce){.sh,.sh>span:first-child,.gap,.in{transition:none}.in *{animation:none!important;transition:none!important}}
.rail{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px;border-radius:21px;background:#d3cec5;box-shadow:inset 6px 7px 14px rgba(98,86,70,.36),inset -5px -6px 13px rgba(255,255,255,.72)}
.rail nav{display:flex;flex:0 1 auto;gap:2px}
.pg .tab{display:block;height:46px;line-height:44px;padding:0 19px;border-radius:14px;text-align:center;white-space:nowrap;transition:background .3s ease}
.pg a.tab:hover{text-decoration:none;background:rgba(229,225,217,.5)}
.pg .tab[aria-current=page],.pg .rail .key{background:#e2ded6;box-shadow:4px 5px 10px -1px rgba(98,86,70,.4),-2px -2px 6px rgba(255,255,255,.8),0 1px 1px rgba(98,86,70,.18)}
.pg .tab[aria-current=page]{font-style:italic}
.tools{display:flex;flex:1 1 auto;justify-content:flex-end;gap:9px;min-width:0}
.find{position:relative;flex:0 1 178px;min-width:0;display:block}
.find svg{position:absolute;left:14px;top:14px;pointer-events:none}
.pg .find input{display:block;width:100%;height:46px;box-sizing:border-box;border:0;border-radius:14px;background:transparent;padding:0 8px 2px 42px;font-style:normal}
.pg .find ::placeholder{font-style:italic}
.pg .rail .key{flex:0 1 auto;min-width:0;max-width:230px;height:46px;border:0;border-radius:14px;padding:0 19px 2px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:box-shadow .35s ease,background .35s ease}
.pg .rail .add{flex:none;color:#6c4a3e}
.pg .rail .key[aria-expanded=true]{background:#cbc5ba;box-shadow:inset 3px 3px 7px rgba(95,84,68,.45),inset -3px -3px 6px rgba(255,255,255,.65)}
.arr{padding:20px 4px 4px}
.arow{display:flex;gap:0 30px;align-items:baseline;padding:5px 0}.arow+.arow{border-top:1px solid #c4bdb0}
.al{flex:0 0 128px;font-style:italic}
.ops{display:flex;flex-wrap:wrap;gap:0 27px;min-width:0}
.pg .op{border:0;background:transparent;padding:0;min-height:44px;cursor:pointer;text-align:left;text-decoration:underline transparent;text-decoration-thickness:1px;text-underline-offset:6px;transition:text-decoration-color .25s ease}
.pg .op:hover{text-decoration-color:#a39a8a}.pg .op[aria-pressed=true]{font-style:italic;text-decoration-color:#2a2724}
.op .n{display:inline-block;font-size:16px;font-style:normal;color:#5f5a52;padding-left:6px}
.tabs{border-bottom:1px solid rgba(196,189,176,.75);margin-bottom:2px}.sub{padding-left:158px}
.up{border-radius:14px}
@media (max-width:1180px){.find{flex:1 1 178px}}
@media (max-width:760px){.rail{border-radius:18px}.rail nav{display:grid;grid-template-columns:repeat(3,1fr);flex:1 1 100%}.pg .tab{padding:0 4px}.tools{flex:1 1 100%;flex-wrap:wrap;border-top:1px solid rgba(98,86,70,.16);padding-top:4px}.find{flex:1 1 100%}.pg .rail .key{flex:1 1 auto;padding:0 9px 2px;font-size:19px}.arow{display:block}.al{display:block;padding-top:7px}.sub{padding-left:0}.ops{gap:0 22px}}
`;

const template = String.raw`
<div class="pg" onKeyDown="{{ keys }}" style="min-height:100vh; box-sizing:border-box; background:#dcd8d0; color:#2a2724; font-family:'EB Garamond',serif; font-size:20px; line-height:1.4; padding:32px clamp(16px,6.4vw,88px) 90px; font-variant-numeric:oldstyle-nums">
  <header class="rail">
    <nav aria-label="Pages"><a class="tab" href="#/shelves">Shelves</a><a class="tab" href="#/map">Map</a><a class="tab" href="#/quotes">Quotes</a><a class="tab" href="#/journal">Journal</a><a class="tab" href="#/cabinet" aria-current="page">Cabinet</a><a class="tab" href="#/figures">Figures</a></nav>
    <div class="tools">
      <label class="find"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#5f5a52" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="7.6" cy="7.6" r="5.6"></circle><path d="M11.8 11.8 16.4 16.4"></path></svg><input value="{{ q }}" onChange="{{ onQ }}" aria-label="Find a piece" placeholder="Find a piece"></label>
      <button type="button" class="key" onClick="{{ say.flip }}" aria-expanded="{{ say.on }}" aria-label="{{ say.label }}" style="font-style:{{ say.fs }}">{{ say.word }}</button>
      <button type="button" class="key add" onClick="{{ addOpen }}" aria-expanded="{{ adding }}">Add a piece</button>
    </div>
  </header>
  <div class="gap" style="height:{{ say.h }}"><div ref="{{ say.ref }}" class="in" style="opacity:{{ say.o }}; visibility:{{ say.v }}"><div class="arr">
    <sc-for list="{{ say.rows }}" as="r"><div class="arow"><span class="al">{{ r.l }}</span><div style="min-width:0">
      <sc-if value="{{ r.hasTabs }}"><div class="ops tabs"><sc-for list="{{ r.tabs }}" as="t"><button type="button" class="op" onClick="{{ t.go }}" aria-pressed="{{ t.on }}">{{ t.t }}</button></sc-for></div></sc-if>
      <div class="ops"><sc-for list="{{ r.list }}" as="o"><button type="button" class="op" onClick="{{ o.go }}" aria-pressed="{{ o.on }}">{{ o.t }}<span class="n">{{ o.n }}</span></button></sc-for></div>
    </div></div></sc-for>
  </div></div></div>

  <div class="gap" style="height:{{ addH }}">
    <div ref="{{ addRef }}" class="in" style="padding:34px 4px 14px; opacity:{{ addO }}; visibility:{{ addV }}">
      <sc-if value="{{ adding }}">
<form onSubmit="{{ F.save }}" class="fm" style="align-items:flex-start; gap:24px 48px">
  <div style="flex:0 1 270px; font-style:normal">
    <label style="height:220px; border-radius:16px; background:#d3cec5; box-shadow:inset 10px 12px 22px rgba(98,86,70,.38), inset -8px -9px 18px rgba(255,255,255,.72); display:flex; align-items:center; justify-content:center; cursor:pointer; font-style:italic; position:relative">
      <sc-if value="{{ F.has }}"><img src="{{ F.src }}" alt="The first photo" style="max-width:220px; max-height:172px; display:block; box-shadow:7px 11px 18px -3px rgba(78,66,52,.45)"></sc-if>
      <sc-if value="{{ F.none }}"><span>Choose photos</span></sc-if>
      <input type="file" accept="image/*" multiple onChange="{{ F.onFile }}" aria-label="Choose photos" style="position:absolute; inset:0; opacity:0; cursor:pointer">
    </label>
    <sc-for list="{{ F.pics }}" as="p"><div style="display:flex; align-items:center; gap:0 16px; border-bottom:1px solid #c4bdb0; min-height:60px"><img src="{{ p.src }}" alt="{{ p.alt }}" style="width:52px; height:44px; object-fit:cover; display:block; box-shadow:3px 4px 7px -2px rgba(78,66,52,.45)"><sc-if value="{{ p.first }}"><button type="button" class="tx" onClick="{{ p.first }}">Put first</button></sc-if><button type="button" class="tx" onClick="{{ p.trim }}" aria-pressed="{{ p.on }}">Trim</button><button type="button" class="tx" onClick="{{ p.drop }}">Remove</button></div><sc-if value="{{ p.on }}"><div style="margin:16px 0 8px"><div ref="{{ F.trim.ref }}" onPointerDown="{{ F.trim.down }}" style="{{ F.trim.box }}"><img src="{{ F.trim.src }}" alt="" draggable="false" style="display:block; width:100%; height:100%"><div aria-hidden="true" style="{{ F.trim.frame }}"></div></div><p style="margin:8px 0 0; font-style:italic; font-size:18px">Draw the edges in until only the piece is left. The photo itself stays whole.</p><div style="display:flex; flex-wrap:wrap; gap:0 20px"><button type="button" class="tx" onClick="{{ F.trim.done }}">Done</button><button type="button" class="tx" onClick="{{ F.trim.all }}">Show it whole</button></div></div></sc-if></sc-for>

    <p style="margin:12px 0 0; font-style:italic; font-size:18px">{{ F.picSay }}</p>
  </div>
  <div class="fm" style="flex:1 1 300px; min-width:0">
    <label style="flex:1 1 100%">Title<input class="wf" value="{{ F.t }}" onChange="{{ F.onT }}" style="font-size:28px"></label>
    <label style="flex:1 1 150px">Kind<select class="wf" value="{{ F.kind }}" onChange="{{ F.onKind }}"><sc-for list="{{ F.kinds }}" as="o"><option value="{{ o }}">{{ o }}</option></sc-for></select></label>
    <label style="flex:2 1 220px">Ensemble<select class="wf" value="{{ F.g }}" onChange="{{ F.onG }}"><sc-for list="{{ F.groups }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label>
    <sc-if value="{{ F.isNew }}"><label style="flex:2 1 220px">Name of the new ensemble<input class="wf" value="{{ F.gn }}" onChange="{{ F.onGn }}"></label></sc-if>
    <sc-for list="{{ F.fields }}" as="f"><label style="flex:{{ f.w }}">{{ f.n }}<input class="wf" value="{{ f.v }}" onChange="{{ f.on }}" placeholder="{{ f.ph }}"></label></sc-for>
    <label style="flex:1 1 100%">Commentary, in your own words<textarea value="{{ F.e }}" onChange="{{ F.onE }}"></textarea></label>
    <label style="flex:1 1 100%">Catalogue text, word for word<textarea value="{{ F.c }}" onChange="{{ F.onC }}"></textarea></label>
    <label style="flex:1 1 180px">Language of the catalogue text<input class="wf" value="{{ F.l }}" onChange="{{ F.onL }}"></label>
    <label style="flex:3 1 280px">Threads, separated by commas<input class="wf" value="{{ F.tags }}" onChange="{{ F.onTags }}"></label>
    <fieldset><legend>Books on your shelves that belong to it</legend><sc-for list="{{ F.books }}" as="b"><button type="button" class="pk" onClick="{{ b.drop }}" aria-label="{{ b.label }}">{{ b.t }} ×</button></sc-for><input class="wf" list="titles" value="{{ F.bq }}" onChange="{{ F.onBq }}" aria-label="Find a book" placeholder="Find a book" style="max-width:420px"></fieldset>
    <p role="status" style="flex:1 1 100%; margin:0">{{ F.err }}</p>
    <div style="flex:1 1 100%; display:flex; flex-wrap:wrap; gap:0 26px; font-style:normal"><button type="submit" class="tx">{{ F.word }}</button><button type="button" class="tx" onClick="{{ F.cancel }}">Cancel</button><sc-if value="{{ F.del }}"><button type="button" class="tx" onClick="{{ F.del }}">{{ F.delWord }}</button></sc-if></div>
  </div>
</form>

      </sc-if>
    </div>
  </div>

  <main id="s" ref="{{ wall }}" style="margin-top:6px">
    <sc-for list="{{ groups }}" as="g">
      <section aria-label="{{ g.t }}" style="padding-top:{{ g.top }}">
        <div ref="{{ g.ref }}" style="display:flex; flex-wrap:wrap; align-items:baseline; gap:0 30px; padding:0 4px 8px">
          <h2 style="flex:1 1 300px; margin:0; font-weight:400; font-size:40px; line-height:1.1; letter-spacing:-.01em; text-wrap:balance">{{ g.t }} <span style="font-size:22px; font-style:italic; letter-spacing:0; line-height:1.3; display:{{ g.sd }}">{{ g.s }}</span></h2>
          <sc-if value="{{ g.hasE }}"><button type="button" class="tx" onClick="{{ g.read }}" aria-expanded="{{ g.on }}">{{ g.label }}</button></sc-if><sc-if value="{{ g.edit }}"><button type="button" class="tx" onClick="{{ g.edit }}" aria-label="{{ g.editL }}">Edit</button></sc-if>
        </div>
        <div class="gap" style="height:{{ g.gap }}">
          <div ref="{{ g.inner }}" class="in" style="opacity:{{ g.o }}; visibility:{{ g.v }}">
            <sc-if value="{{ g.form }}"><form onSubmit="{{ N.save }}" class="fm" style="padding:26px 4px 34px">
  <label style="flex:2 1 280px">Title<input class="wf" value="{{ N.t }}" onChange="{{ N.onT }}" style="font-size:28px"></label>
  <label style="flex:2 1 280px">Subtitle<input class="wf" value="{{ N.s }}" onChange="{{ N.onS }}"></label>
  <label style="flex:1 1 100%">Essay. A line that begins with ## opens a chapter<textarea value="{{ N.e }}" onChange="{{ N.onE }}"></textarea></label>
  <label style="flex:1 1 100%">Catalogue text for the whole, word for word<textarea value="{{ N.c }}" onChange="{{ N.onC }}"></textarea></label>
  <label style="flex:0 1 260px">Language of the catalogue text<input class="wf" value="{{ N.l }}" onChange="{{ N.onL }}"></label>
  <sc-if value="{{ N.some }}"><fieldset><legend>Order of the pieces</legend><div style="columns:2 340px; column-gap:44px"><sc-for list="{{ N.order }}" as="x"><div style="break-inside:avoid; display:flex; align-items:center; gap:0 16px; border-bottom:1px solid #c4bdb0; min-height:52px"><img src="{{ x.src }}" alt="" style="width:48px; height:36px; object-fit:cover; display:block; flex:none"><span style="flex:1; min-width:0; line-height:1.2; padding:6px 0">{{ x.t }}</span><sc-if value="{{ x.up }}"><button type="button" class="tx" onClick="{{ x.up }}" aria-label="{{ x.label }}">Up</button></sc-if></div></sc-for></div><button type="button" class="tx" onClick="{{ N.byPlate }}" style="margin-top:8px">Sort by plate number</button></fieldset></sc-if>
  <p role="status" style="flex:1 1 100%; margin:0">{{ N.err }}</p>
  <div style="flex:1 1 100%; display:flex; flex-wrap:wrap; gap:0 26px; font-style:normal"><button type="submit" class="tx">{{ N.word }}</button><button type="button" class="tx" onClick="{{ N.cancel }}">Cancel</button><sc-if value="{{ N.del }}"><button type="button" class="tx" onClick="{{ N.del }}">{{ N.delWord }}</button></sc-if></div>
</form>
</sc-if><sc-if value="{{ g.has }}">
              <div class="book" lang="en" style="padding:30px 4px 44px; font-size:21px; line-height:1.46">
                <sc-for list="{{ g.parts }}" as="p">
                  <div style="display:flex; flex-wrap:wrap; gap:8px 56px; padding-top:{{ p.top }}">
                    <h3 style="flex:1 1 230px; margin:0; font-weight:400; font-style:italic; font-size:27px; line-height:1.2; text-wrap:balance">{{ p.h }}</h3>
                    <div style="flex:3 1 300px; max-width:720px"><sc-for list="{{ p.ps }}" as="x"><p class="{{ x.c }}">{{ x.t }}</p></sc-for></div>
                  </div>
                </sc-for>
                <sc-if value="{{ g.cat }}"><div lang="de" style="margin-top:30px; max-width:720px; font-size:18px; line-height:1.42; white-space:pre-line"><p style="margin:0 0 6px; font-style:italic; text-align:left">{{ g.catHead }}</p>{{ g.c }}</div></sc-if>
                <div style="display:flex; flex-wrap:wrap; gap:0 26px; margin-top:14px"><sc-if value="{{ g.flip }}"><button type="button" class="tx" onClick="{{ g.flip }}" aria-expanded="{{ g.cat }}">{{ g.catLabel }}</button></sc-if><button type="button" class="tx" onClick="{{ close }}">Close the essay</button></div>
              </div>
            </sc-if>
          </div>
        </div>

        <sc-if value="{{ g.empty }}"><p style="margin:0; border-radius:16px; background:#d3cec5; box-shadow:inset 10px 12px 22px rgba(98,86,70,.38), inset -8px -9px 18px rgba(255,255,255,.72); padding:54px 36px; font-style:italic">No pieces yet. Choose this ensemble when you add or edit a piece.</p></sc-if>
        <sc-for list="{{ g.rows }}" as="row">
          <div>
            <div ref="{{ row.ref }}" style="padding-top:{{ row.top }}">
              <div style="border-radius:{{ row.rad }}; transition:border-radius .78s cubic-bezier(.16,1,.3,1); background:#d3cec5; box-shadow:inset 10px 12px 22px rgba(98,86,70,.38), inset -8px -9px 18px rgba(255,255,255,.72); padding:{{ row.pad }}; display:flex; align-items:flex-start; justify-content:center; gap:{{ row.space }}">
                <sc-for list="{{ row.items }}" as="b">
                  <button type="button" class="sh" onClick="{{ b.pick }}" aria-label="{{ b.label }}" aria-expanded="{{ b.on }}" style="{{ b.style }}"><span style="{{ b.sheet }}"><img src="{{ b.src }}" alt="" draggable="false" style="{{ b.img }}"></span><span style="{{ b.name }}">{{ b.short }}</span></button>
                </sc-for>
              </div>
            </div>
            <div class="gap" style="height:{{ row.gap }}">
              <div ref="{{ row.inner }}" class="in" style="opacity:{{ row.o }}; visibility:{{ row.v }}">
                <sc-if value="{{ row.form }}"><div style="padding:38px 4px 40px"><form onSubmit="{{ F.save }}" class="fm" style="align-items:flex-start; gap:24px 48px">
  <div style="flex:0 1 270px; font-style:normal">
    <label style="height:220px; border-radius:16px; background:#d3cec5; box-shadow:inset 10px 12px 22px rgba(98,86,70,.38), inset -8px -9px 18px rgba(255,255,255,.72); display:flex; align-items:center; justify-content:center; cursor:pointer; font-style:italic; position:relative">
      <sc-if value="{{ F.has }}"><img src="{{ F.src }}" alt="The first photo" style="max-width:220px; max-height:172px; display:block; box-shadow:7px 11px 18px -3px rgba(78,66,52,.45)"></sc-if>
      <sc-if value="{{ F.none }}"><span>Choose photos</span></sc-if>
      <input type="file" accept="image/*" multiple onChange="{{ F.onFile }}" aria-label="Choose photos" style="position:absolute; inset:0; opacity:0; cursor:pointer">
    </label>
    <sc-for list="{{ F.pics }}" as="p"><div style="display:flex; align-items:center; gap:0 16px; border-bottom:1px solid #c4bdb0; min-height:60px"><img src="{{ p.src }}" alt="{{ p.alt }}" style="width:52px; height:44px; object-fit:cover; display:block; box-shadow:3px 4px 7px -2px rgba(78,66,52,.45)"><sc-if value="{{ p.first }}"><button type="button" class="tx" onClick="{{ p.first }}">Put first</button></sc-if><button type="button" class="tx" onClick="{{ p.trim }}" aria-pressed="{{ p.on }}">Trim</button><button type="button" class="tx" onClick="{{ p.drop }}">Remove</button></div><sc-if value="{{ p.on }}"><div style="margin:16px 0 8px"><div ref="{{ F.trim.ref }}" onPointerDown="{{ F.trim.down }}" style="{{ F.trim.box }}"><img src="{{ F.trim.src }}" alt="" draggable="false" style="display:block; width:100%; height:100%"><div aria-hidden="true" style="{{ F.trim.frame }}"></div></div><p style="margin:8px 0 0; font-style:italic; font-size:18px">Draw the edges in until only the piece is left. The photo itself stays whole.</p><div style="display:flex; flex-wrap:wrap; gap:0 20px"><button type="button" class="tx" onClick="{{ F.trim.done }}">Done</button><button type="button" class="tx" onClick="{{ F.trim.all }}">Show it whole</button></div></div></sc-if></sc-for>

    <p style="margin:12px 0 0; font-style:italic; font-size:18px">{{ F.picSay }}</p>
  </div>
  <div class="fm" style="flex:1 1 300px; min-width:0">
    <label style="flex:1 1 100%">Title<input class="wf" value="{{ F.t }}" onChange="{{ F.onT }}" style="font-size:28px"></label>
    <label style="flex:1 1 150px">Kind<select class="wf" value="{{ F.kind }}" onChange="{{ F.onKind }}"><sc-for list="{{ F.kinds }}" as="o"><option value="{{ o }}">{{ o }}</option></sc-for></select></label>
    <label style="flex:2 1 220px">Ensemble<select class="wf" value="{{ F.g }}" onChange="{{ F.onG }}"><sc-for list="{{ F.groups }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label>
    <sc-if value="{{ F.isNew }}"><label style="flex:2 1 220px">Name of the new ensemble<input class="wf" value="{{ F.gn }}" onChange="{{ F.onGn }}"></label></sc-if>
    <sc-for list="{{ F.fields }}" as="f"><label style="flex:{{ f.w }}">{{ f.n }}<input class="wf" value="{{ f.v }}" onChange="{{ f.on }}" placeholder="{{ f.ph }}"></label></sc-for>
    <label style="flex:1 1 100%">Commentary, in your own words<textarea value="{{ F.e }}" onChange="{{ F.onE }}"></textarea></label>
    <label style="flex:1 1 100%">Catalogue text, word for word<textarea value="{{ F.c }}" onChange="{{ F.onC }}"></textarea></label>
    <label style="flex:1 1 180px">Language of the catalogue text<input class="wf" value="{{ F.l }}" onChange="{{ F.onL }}"></label>
    <label style="flex:3 1 280px">Threads, separated by commas<input class="wf" value="{{ F.tags }}" onChange="{{ F.onTags }}"></label>
    <fieldset><legend>Books on your shelves that belong to it</legend><sc-for list="{{ F.books }}" as="b"><button type="button" class="pk" onClick="{{ b.drop }}" aria-label="{{ b.label }}">{{ b.t }} ×</button></sc-for><input class="wf" list="titles" value="{{ F.bq }}" onChange="{{ F.onBq }}" aria-label="Find a book" placeholder="Find a book" style="max-width:420px"></fieldset>
    <p role="status" style="flex:1 1 100%; margin:0">{{ F.err }}</p>
    <div style="flex:1 1 100%; display:flex; flex-wrap:wrap; gap:0 26px; font-style:normal"><button type="submit" class="tx">{{ F.word }}</button><button type="button" class="tx" onClick="{{ F.cancel }}">Cancel</button><sc-if value="{{ F.del }}"><button type="button" class="tx" onClick="{{ F.del }}">{{ F.delWord }}</button></sc-if></div>
  </div>
</form>
</div></sc-if>
                <sc-if value="{{ row.has }}">
                  <div style="padding:38px 4px 40px">
                    <div style="display:flex; flex-wrap:wrap; gap:34px 60px; align-items:flex-start">
                      <div style="flex:none; animation:{{ row.a0 }}; transform-origin:50% 0">
                        <div onPointerDown="{{ row.s.down }}" onPointerMove="{{ row.s.move }}" onPointerLeave="{{ row.s.leave }}" onPointerCancel="{{ row.s.leave }}" style="{{ row.s.frame }}">
                          <div style="{{ row.s.sheet }}"><img src="{{ row.s.src }}" alt="{{ row.s.t }}" draggable="false" style="{{ row.s.img }}"></div>
                          <div aria-hidden="true" style="{{ row.s.lens }}"><img src="{{ row.s.src }}" alt="" draggable="false" style="{{ row.s.seen }}"></div>
                        </div>
                        <div style="display:flex; flex-wrap:wrap; gap:14px; padding-top:{{ row.s.pt }}"><sc-for list="{{ row.s.pics }}" as="p"><button type="button" onClick="{{ p.pick }}" aria-label="{{ p.label }}" aria-pressed="{{ p.on }}" style="{{ p.s }}"><img src="{{ p.src }}" alt="" style="width:76px; height:60px; object-fit:cover; display:block"></button></sc-for></div>
                      </div>
                      <div style="flex:1 1 270px; min-width:0; animation:{{ row.a1 }}">
                        <h3 style="margin:0; font-weight:400; font-size:{{ row.s.ts }}; line-height:1.1; letter-spacing:-.008em; text-wrap:balance">{{ row.s.t }}</h3>
                        <p style="margin:10px 0 0; font-size:24px; line-height:1.3; font-style:italic">{{ row.s.m }}</p>
                        <p style="margin:6px 0 0">{{ row.s.k }}</p>
                        <dl style="margin:20px 0 0; font-size:18px; line-height:1.36"><sc-for list="{{ row.s.f }}" as="f"><div style="display:flex; gap:18px; padding:3px 0"><dt style="flex:0 0 104px; font-style:italic">{{ f.k }}</dt><dd style="margin:0; flex:1; min-width:0">{{ f.v }}</dd></div></sc-for></dl>
                        <div style="display:flex; flex-wrap:wrap; gap:0 24px; margin-top:10px"><sc-for list="{{ row.s.tags }}" as="t"><button type="button" class="tx" onClick="{{ t.pick }}" aria-pressed="{{ t.on }}" style="font-style:{{ t.fs }}">{{ t.name }}</button></sc-for></div>
                        <sc-if value="{{ row.s.linked }}"><p style="margin:16px 0 0; font-style:italic">On the shelves</p><sc-for list="{{ row.s.links }}" as="b"><a href="{{ b.href }}" onClick="{{ b.go }}" style="display:block; padding:9px 0; text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:5px">{{ b.t }}, <i>{{ b.a }}</i></a></sc-for></sc-if>
                      </div>
                    </div>
                    <div class="book" lang="en" style="columns:{{ row.s.cols }}; column-gap:60px; margin-top:46px; font-size:21px; line-height:1.46; animation:{{ row.a2 }}"><sc-for list="{{ row.s.ps }}" as="x"><p class="{{ x.c }}">{{ x.t }}</p></sc-for></div>
                    <sc-if value="{{ row.s.cat }}"><div lang="de" style="margin-top:26px; max-width:720px; font-size:18px; line-height:1.42; white-space:pre-line"><p style="margin:0 0 6px; font-style:italic">{{ row.s.catHead }}</p>{{ row.s.c }}</div></sc-if>
                    <div style="display:flex; flex-wrap:wrap; gap:0 26px; margin-top:16px"><sc-if value="{{ row.s.prev }}"><button type="button" class="tx" onClick="{{ row.s.prev }}">Previous</button></sc-if><sc-if value="{{ row.s.next }}"><button type="button" class="tx" onClick="{{ row.s.next }}">Next</button></sc-if><sc-if value="{{ row.s.hasC }}"><button type="button" class="tx" onClick="{{ row.s.flip }}" aria-expanded="{{ row.s.cat }}">{{ row.s.catLabel }}</button></sc-if><button type="button" class="tx" onClick="{{ row.s.edit }}">Edit</button><button type="button" class="tx" onClick="{{ close }}">Close</button></div>
                  </div>
                </sc-if>
              </div>
            </div>
          </div>
        </sc-for>
      </section>
    </sc-for>
    <div style="padding:44px 4px 0">
      <button type="button" class="tx" onClick="{{ newEns }}" aria-expanded="{{ ensOn }}">Add an ensemble</button>
      <div class="gap" style="height:{{ ensH }}"><div ref="{{ ensRef }}" class="in" style="opacity:{{ ensO }}; visibility:{{ ensV }}"><sc-if value="{{ ensOn }}"><form onSubmit="{{ N.save }}" class="fm" style="padding:26px 4px 34px">
  <label style="flex:2 1 280px">Title<input class="wf" value="{{ N.t }}" onChange="{{ N.onT }}" style="font-size:28px"></label>
  <label style="flex:2 1 280px">Subtitle<input class="wf" value="{{ N.s }}" onChange="{{ N.onS }}"></label>
  <label style="flex:1 1 100%">Essay. A line that begins with ## opens a chapter<textarea value="{{ N.e }}" onChange="{{ N.onE }}"></textarea></label>
  <label style="flex:1 1 100%">Catalogue text for the whole, word for word<textarea value="{{ N.c }}" onChange="{{ N.onC }}"></textarea></label>
  <label style="flex:0 1 260px">Language of the catalogue text<input class="wf" value="{{ N.l }}" onChange="{{ N.onL }}"></label>
  <sc-if value="{{ N.some }}"><fieldset><legend>Order of the pieces</legend><div style="columns:2 340px; column-gap:44px"><sc-for list="{{ N.order }}" as="x"><div style="break-inside:avoid; display:flex; align-items:center; gap:0 16px; border-bottom:1px solid #c4bdb0; min-height:52px"><img src="{{ x.src }}" alt="" style="width:48px; height:36px; object-fit:cover; display:block; flex:none"><span style="flex:1; min-width:0; line-height:1.2; padding:6px 0">{{ x.t }}</span><sc-if value="{{ x.up }}"><button type="button" class="tx" onClick="{{ x.up }}" aria-label="{{ x.label }}">Up</button></sc-if></div></sc-for></div><button type="button" class="tx" onClick="{{ N.byPlate }}" style="margin-top:8px">Sort by plate number</button></fieldset></sc-if>
  <p role="status" style="flex:1 1 100%; margin:0">{{ N.err }}</p>
  <div style="flex:1 1 100%; display:flex; flex-wrap:wrap; gap:0 26px; font-style:normal"><button type="submit" class="tx">{{ N.word }}</button><button type="button" class="tx" onClick="{{ N.cancel }}">Cancel</button><sc-if value="{{ N.del }}"><button type="button" class="tx" onClick="{{ N.del }}">{{ N.delWord }}</button></sc-if></div>
</form>
</sc-if></div></div>
    </div>
    <datalist id="titles"><sc-for list="{{ titles }}" as="o"><option value="{{ o }}"></option></sc-for></datalist>
  </main>
  <sc-if value="{{ said }}"><div role="status" style="position:fixed; left:50%; bottom:22px; translate:-50% 0; z-index:9; max-width:calc(100vw - 32px); box-sizing:border-box; display:flex; flex-wrap:wrap; align-items:center; gap:0 24px; padding:4px 26px; border-radius:26px; background:#e5e1d9; box-shadow:0 12px 26px -6px rgba(78,66,52,.5),0 1px 2px rgba(78,66,52,.25)"><span>{{ said }}</span><sc-if value="{{ undo }}"><button type="button" class="tx" onClick="{{ undo }}">Undo</button></sc-if></div></sc-if>
</div>
`;

// Everything below is made afresh each time the page is opened.
const make = () => {
const HERE=Lib.cabinetData(),G=HERE.G,O=HERE.O,TITLES=B.map((b)=>[b[2],b[1]]);
const KINDS=['Print','Drawing','Map','Photograph','Manuscript','Book','Coin / Medal','Object'],NONE='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
// The fields of a piece, with the room each takes in the form.
const FIELDS=[['maker','Maker','2 1 220px'],['after','After','2 1 200px'],['publisher','Publisher','2 1 220px'],['series','Series or work','3 1 280px'],['number','Plate or number','1 1 130px'],['date','Date','1 1 170px'],['technique','Technique','1 1 190px'],['dim','Dimensions','2 1 220px'],['cm','Width in cm, for its true size','1 1 200px'],['paper','Paper, watermark, marks','2 1 260px'],['cond','Condition','2 1 260px'],['prov','Provenance','1 1 100%'],['ad','Acquired on','1 1 170px'],['as','Acquired from','2 1 220px'],['an','Private note on the purchase','1 1 100%']];
// What the page prints is drawn from the fields.
const dress=(o)=>{const r=o.r,d=r.date;return {...o,m:[r.maker,r.after&&'after '+r.after].filter(Boolean).join(', '),k:[r.technique,r.technique?d.charAt(0).toLowerCase()+d.slice(1):d].filter(Boolean).join(', '),
  f:[['Series',r.series],[r.kind==='Print'?'Plate':'Number',r.number],['Publisher',r.publisher],['Size',r.dim],['Paper and marks',r.paper],['Condition',r.cond],['Provenance',r.prov],['Acquired',[r.ad,r.as&&'from '+r.as].filter(Boolean).join(', ')]].filter((f)=>f[1])};};
const RN={I:1,V:5,X:10,L:50,C:100,D:500,M:1000},plate=(n)=>{const t=String(n).trim().toUpperCase();if(/^[IVXLCDM]+$/.test(t))return [...t].reduce((a,c,i)=>a+(RN[c]<(RN[t[i+1]]||0)?-RN[c]:RN[c]),0);const x=parseInt(t,10);return isNaN(x)?1e6:x;};
const toShelf=(i)=>({href:'#/shelves?book='+i,go:()=>{try{sessionStorage.setItem('library-go','book='+i);}catch(e){}}});
const START=(()=>{try{const g=sessionStorage.getItem('cabinet-go');sessionStorage.removeItem('cabinet-go');return O.some((o)=>o.id===g)?g:null;}catch(e){return null;}})(),LOOSE={id:'',t:'On their own',s:'',e:'',c:''};
// A short name for the label: the title up to its first comma or bracket.
const short=(t,l)=>{const c=t.split(/,| \(/)[0];return c.length<12||l.some((o)=>o.t!==t&&o.t.startsWith(c))?t:c;};
// Text into paragraphs; the translated caption of a plate is set apart in italics.
const paras=(t,ini)=>t.split(/\n\n+/).filter(Boolean).map((x,i)=>({t:x,c:/^Caption:/.test(x)?'cap':ini&&!i?'ini':''}));
const chapters=(t)=>{const out=[];t.split(/\n\n+/).forEach((x)=>{if(x.startsWith('## '))out.push({h:x.slice(3),l:[]});else{if(!out.length)out.push({h:'',l:[]});out[out.length-1].l.push(x);}});
  return out.map((p,i)=>({h:p.h,top:i?'30px':'0px',ps:paras(p.l.join('\n\n'),!i)}));};
// The photograph is shown cropped to the sheet of paper; the file itself stays whole.
const ratio=(o)=>(1-o.x[0]-o.x[2])*o.w/((1-o.x[1]-o.x[3])*o.h);
const inside=(o,w,l=0,t=0)=>{const full=w/(1-o.x[0]-o.x[2]);return {position:'absolute',maxWidth:'none',width:full.toFixed(1)+'px',height:(full*o.h/o.w).toFixed(1)+'px',left:(l-o.x[0]*full).toFixed(1)+'px',top:(t-o.x[1]*full*o.h/o.w).toFixed(1)+'px',display:'block',userSelect:'none'};};
// The choices of a page lie printed beneath the rail; the page parts to show them.
const choices=(c,rows)=>{const s=c.state;return {rows:s.say||s.sayL?rows:[],on:!!s.say,ref:c.sayRef,h:s.say?(s.H.say||0)+'px':'0px',o:s.say?1:0,v:s.say?'visible':'hidden',flip:()=>c.setState((o)=>({say:!o.say,sayL:true,...(o.say?{}:c.sayClears||{})}))};};
const row=(l,list,tabs)=>({l,list,tabs:tabs||[],hasTabs:!!tabs});
// "Legacy (3)" as a name and a number
const counted=(x)=>{const m=/^(.*) \((\d+)\)$/.exec(x);return m?{t:m[1],n:m[2]}:{t:x,n:''};};
class Component extends Page {
  constructor(p){super(p);
    this.state={W:1184,O:O.map(dress),G,open:null,last:{},turn:0,cat:false,lens:null,pic:0,thread:'',q:'',H:{},ed:null,d:null,en:null,n:null,sure:false,err:'',said:'',back:null,say:null,sayL:null};
    this.quiet={ed:null,d:null,en:null,n:null,sure:false,err:''};this.rowEl={};this.innerEl={};this.refs_={};
    this.ro=new ResizeObserver((es)=>{const H={};let W=0;es.forEach((e)=>{const k=e.target.__k;if(k==='wall')W=Math.floor(e.target.clientWidth);else H[k]=e.target.offsetHeight;});this.setState((s)=>({H:{...s.H,...H},W:W||s.W}));});
    this.watch=(k,map)=>{const id=(map?'r:':'i:')+k;return this.refs_[id]||(this.refs_[id]=(el)=>{const m=map?this.rowEl:this.innerEl;if(m[k]&&m[k]!==el&&!map)this.ro.unobserve(m[k]);m[k]=el;if(el&&!map){el.__k=k;this.ro.observe(el);}});};
    this.wall=(el)=>{if(el&&el!==this.wallEl){this.wallEl=el;el.__k='wall';this.ro.observe(el);}};
    this.sayRef=this.watch('say');if(START)this.gt=setTimeout(()=>this.show(START),500);
    this.keys=(e)=>{if(e.key==='Escape')this.setState((s)=>s.say?{say:null}:s.ed||s.en?this.quiet:{open:null});
      if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n&&this.near(this.state.open,n)){e.preventDefault();this.show(this.near(this.state.open,n).id);}};}
  componentWillUnmount(){clearTimeout(this.gt);this.ro.disconnect();cancelAnimationFrame(this.raf);clearTimeout(this.t);}
  near(id,n){const o=this.state.O.find((x)=>x.id===id);if(!o)return null;const l=this.state.O.filter((x)=>x.g===o.g);return l[l.indexOf(o)+n]||null;}
  // Sheets of an ensemble keep their true size to one another. The scale is the largest at which
  // they fill the fewest boards on which they are still a pleasure to look at.
  lay(l){
    if(!l.length)return {k:1,GAP:0,rows:[]};
    const W=this.state.W,narrow=W<700,room=W-(narrow?36:64),GAP=narrow?14:32,least=narrow?112:200,cap=narrow?210:300;
    const split=(k,room=W-(narrow?36:64))=>{const out=[[]];let s=0;l.forEach((o)=>{const w=o.cm*k;if(out[out.length-1].length&&s+GAP+w>room){out.push([]);s=0;}s+=(out[out.length-1].length?GAP:0)+w;out[out.length-1].push(o);});return out;};
    const wide=Math.max(...l.map((o)=>o.cm)),tall=Math.max(...l.map((o)=>o.cm/ratio(o))),mean=l.reduce((a,o)=>a+o.cm,0)/l.length;let k=1;
    for(let n=1;n<=l.length;n++){let a=.2,b=Math.min(room/wide,cap/tall);if(split(b).length<=n)a=b;else for(let i=0;i<24;i++){const m=(a+b)/2;if(split(m).length<=n)a=m;else b=m;}k=a;if(k*mean>=least)break;}
    // Then the boards are evened out, so that none is left half empty.
    const n=split(k).length;let c=room;while(c>wide*k+8&&split(k,c-8).length===n)c-=8;return {k,GAP,rows:split(k,c)};
  }
  big(o){const W=this.state.W,r=ratio(o),w=Math.floor(W<760?Math.min(W-8,520*r):Math.min(W*.57,600*r,o.w*1.05));return {w,h:Math.round(w/r)};}
  find(id){for(const g of this.sets()){const L=this.lay(g.l),n=L.rows.findIndex((r)=>r.some((o)=>o.id===id));if(n>=0)return g.id+'/'+n;}return null;}
  sets(){const {O,G}=this.state;return G.concat(LOOSE).map((g)=>({...g,l:O.filter((o)=>o.g===g.id)})).filter((g)=>g.id||g.l.length);}
  // Open a piece: its board holds still under the eye while the case parts, and rises only as far
  // as it must for the whole sheet to be seen.
  show(id,key){
    const s=this.state;if(id===s.open){this.setState({open:null});return;}
    key=key||this.find(id);const el=this.rowEl[key],still=matchMedia('(prefers-reduced-motion: reduce)').matches,o=s.O.find((x)=>x.id===id);
    const y0=el?el.getBoundingClientRect().top:0,need=el?el.offsetHeight+(o?this.big(o).h+70:420):0;
    this.setState((p)=>({open:id,last:{...p.last,[key]:id},turn:p.turn+1,cat:false,lens:null,pic:0,...this.quiet}));
    if(!el)return;cancelAnimationFrame(this.raf);const far=y0<-80||y0>innerHeight-160,T=still?1:far?1050:780,t0=performance.now(),low=Math.max(70-el.offsetHeight,Math.min(14,innerHeight-need));
    const step=(now)=>{const t=Math.min(1,(now-t0)/T),k=1-Math.pow(1-t,4),goal=Math.max(low,Math.min(y0,innerHeight-need)),want=y0+(goal-y0)*k;
      window.scrollBy(0,el.getBoundingClientRect().top-want);if(t<1)this.raf=requestAnimationFrame(step);};
    this.raf=requestAnimationFrame(step);
  }
  say(said,back){clearTimeout(this.t);this.setState({said,back:back||null});this.t=setTimeout(()=>this.setState({said:'',back:null}),back?9000:4200);}
  // The form holds a copy of the piece; nothing changes until it is saved.
  write(o){const r=o?o.r:{};this.setState((s)=>({...this.quiet,open:o?o.id:null,ed:o?o.id:'new',d:{...Object.fromEntries(FIELDS.map(([k])=>[k,r[k]||''])),kind:r.kind||'Print',t:o?o.t:'',cm:o?String(o.cw):'',g:o?o.g:s.G.length?s.G[0].id:'',gn:'',e:o?o.e:'',c:o?o.c:'',l:o?o.l:'',tags:o?o.tags.join(', '):'',books:o?o.books:[],bq:'',trim:-1,pics:o?[{i:o.i,src:o.src,th:o.th,w:o.w,h:o.h,x:o.x}].concat(o.more).filter((p)=>p.i):[]}}));}
  keep(e){
    e.preventDefault();const s=this.state,d=s.d,t=d.t.trim();if(!t){this.setState({err:'A piece needs a title.'});return;}if(d.g==='+'&&!d.gn.trim()){this.setState({err:'The new ensemble needs a name.'});return;}
    let G=s.G,g=d.g;if(g==='+'){g=Lib.uid('ens');G=G.concat({id:g,t:d.gn.trim(),s:'',e:'',c:'',cl:''});}
    const old=s.O.find((o)=>o.id===s.ed),r={kind:d.kind};FIELDS.forEach(([k])=>{if(k!=='cm')r[k]=d[k].trim();});
    const [p,...more]=d.pics.length?d.pics:[{i:'',src:NONE,th:NONE,w:900,h:640,x:[0,0,0,0]}],cw=parseFloat(String(d.cm).replace(',','.'))||0,cm=cw?Math.min(200,Math.max(1,cw)):Lib.widthFor(d.kind),id=old?old.id:Lib.uid('obj');
    const o=dress({id,g,t,r,e:d.e.trim(),c:d.c.trim(),l:d.l.trim(),tags:[...new Set(d.tags.split(',').map((x)=>x.trim()).filter(Boolean))],books:d.books,i:p.i,src:p.src,th:p.th,w:p.w,h:p.h,x:p.x,more,cm,cw:cw||''});
    const moved=old&&old.g!==g,O=old&&!moved?s.O.map((x)=>x.id===id?o:x):s.O.filter((x)=>x.id!==id).concat(o);
    this.setState({...this.quiet,O,G,thread:'',q:'',pic:0,open:old&&!moved?id:null},()=>{if(!old||moved)setTimeout(()=>this.show(id),420);});
  }
  // An ensemble: its words and the order in which its pieces hang.
  writeE(g){const n=g?{t:g.t,s:g.s,e:g.e,c:g.c,l:g.cl||'',order:this.state.O.filter((o)=>o.g===g.id).map((o)=>o.id)}:{t:'',s:'',e:'',c:'',l:'',order:[]};
    if(g){if(this.state.open!=='e:'+g.id)this.show('e:'+g.id,'e:'+g.id);this.setState({...this.quiet,en:g.id,n});}else this.setState((s)=>s.en==='new'?this.quiet:{...this.quiet,open:null,en:'new',n});}
  keepE(e){e.preventDefault();const s=this.state,n=s.n,t=n.t.trim();if(!t){this.setState({err:'An ensemble needs a title.'});return;}
    const id=s.en==='new'?Lib.uid('ens'):s.en,g={id,t,s:n.s.trim(),e:n.e.trim(),c:n.c.trim(),cl:n.l.trim()},by=(i)=>s.O.find((o)=>o.id===i);
    this.setState({...this.quiet,open:null,G:s.en==='new'?s.G.concat(g):s.G.map((x)=>x.id===id?g:x),O:s.O.filter((o)=>o.g!==id).concat(n.order.map(by))});}
  drop(what,said){const s=this.state,back={O:s.O,G:s.G};this.setState({...this.quiet,open:null,...what});this.say(said,back);}
  about(o0){
    const s=this.state,all=[o0].concat(o0.more),pi=s.open===o0.id?Math.min(s.pic,all.length-1):0,o=pi?{...o0,...all[pi]}:o0,{w,h}=this.big(o),phone=s.W<760,on=s.open===o.id&&s.lens,D=phone?150:220,z=Math.min(2.6,Math.max(1.7,o.w*(1-o.x[0]-o.x[2])/w*1.35));
    // At rest the loupe lies on the lower right corner; under the pointer it follows. For a finger it stands above it.
    const cx=on?on.x*w:w-D*(phone?.52:.36),cy=on?on.y*h:h-D*.4,lift=on&&on.touch?D*.62:0;
    const at=(e)=>{const r=e.currentTarget.getBoundingClientRect(),c=(v)=>Math.min(1,Math.max(0,v));this.setState({lens:{x:c((e.clientX-r.left)/r.width),y:c((e.clientY-r.top)/r.height),touch:e.pointerType==='touch'}});};
    const go=(n)=>{const x=this.near(o.id,n);return x?()=>this.show(x.id):null;};
    return {...o,f:o.f.map(([k,v])=>({k,v})),ps:paras(o.e),cols:phone||o.e.length<500?1:2,ts:o.t.length>60?'34px':'42px',
      frame:{position:'relative',width:w+'px',height:h+'px',touchAction:'pan-y',cursor:'none'},
      sheet:{position:'absolute',inset:0,overflow:'hidden',background:'#e9e4d8',borderRadius:'1px',boxShadow:'-3px -4px 10px rgba(255,255,255,.55),0 1px 2px rgba(78,66,52,.3),'+(phone?'5px 12px 14px -5px':'14px 22px 34px -8px')+' rgba(78,66,52,.42)'},img:inside(o,w),
      lens:{position:'absolute',width:D+'px',height:D+'px',left:Math.max(-14,phone?Math.min(w-D+14,cx-D/2):cx-D/2).toFixed(1)+'px',top:Math.max(-32,cy-D/2-lift).toFixed(1)+'px',borderRadius:'50%',overflow:'hidden',boxSizing:'border-box',border:(phone?8:11)+'px solid #dfdbd3',background:'#e9e4d8',pointerEvents:'none',
        filter:'drop-shadow(-1px -1px 1px rgba(255,255,255,.8)) drop-shadow(9px 13px 13px rgba(70,58,44,.45))',transition:on?'none':'left .6s cubic-bezier(.16,1,.3,1),top .6s cubic-bezier(.16,1,.3,1)'},
      seen:{...inside(o,w*z,D/2-(phone?8:11)-cx*z,D/2-(phone?8:11)-cy*z),transition:on?'none':'left .6s cubic-bezier(.16,1,.3,1),top .6s cubic-bezier(.16,1,.3,1)'},
      down:at,move:at,leave:(e)=>{if(e.pointerType!=='touch')this.setState({lens:null});},
      tags:o.tags.map((t)=>({name:t,on:s.thread===t,fs:s.thread===t?'italic':'normal',pick:()=>this.setState({thread:s.thread===t?'':t,q:''})})),
      hasC:!!o.c,cat:s.cat&&s.open===o.id,catLabel:s.cat?'Hide the catalogue text':'Catalogue text',catHead:'From the catalogue'+(o.l?', in '+o.l:''),flip:()=>this.setState({cat:!s.cat}),edit:()=>this.write(o0),pt:all.length>1?'22px':'0px',
      pics:all.length>1?all.map((p,i)=>({src:p.th,on:i===pi,label:'Photo '+(i+1),pick:()=>this.setState({pic:i,lens:null}),s:{border:0,padding:0,background:'transparent',cursor:'pointer',translate:i===pi?'0 -4px':undefined,transition:'translate .4s ease',boxShadow:i===pi?'0 10px 10px -5px rgba(78,66,52,.5)':'2px 4px 7px -2px rgba(78,66,52,.42)'}})):[],
      linked:o.books.length>0,links:o.books.map((i)=>({...toShelf(i),t:TITLES[i][0],a:TITLES[i][1]})),prev:go(-1),next:go(1)};
  }
  renderVals(){
    const s=this.state,q=s.q.trim().toLowerCase(),act=!!s.thread||!!q,nm=s.turn%2?'a':'b',narrow=s.W<700,count={};
    s.O.forEach((o)=>o.tags.forEach((t)=>{count[t]=(count[t]||0)+1;}));
    const d=s.d,put=(x)=>this.setState((o)=>({d:{...o.d,...x},err:'',sure:false})),set=(k)=>(e)=>put({[k]:e.target.value}),n=s.n,putN=(x)=>this.setState((o)=>({n:{...o.n,...x},err:'',sure:false})),setN=(k)=>(e)=>putN({[k]:e.target.value}),quit=()=>this.setState(this.quiet);
    const add=async(files)=>{for(const f of [...files]){try{const m=await Images.add(f);this.setState((o)=>o.d?{d:{...o.d,pics:o.d.pics.concat({i:m.id,src:m.src,th:m.th,w:m.w,h:m.h,x:[0,0,0,0]})}}:null);}catch(e){this.setState({err:e.message||'That photo could not be added.'});}}};
    // Trimming: a corner or an edge is taken where the finger or the pointer goes down.
    const ti=d?d.trim:-1,tp=d&&d.pics[ti],setX=(x)=>this.setState((o)=>o.d&&o.d.pics[ti]?{d:{...o.d,pics:o.d.pics.map((q,n)=>n===ti?{...q,x}:q)}}:null);
    const trim=tp?{src:tp.src,ref:this.trimRef||(this.trimRef=(el)=>{this.trimEl=el;}),done:()=>put({trim:-1}),all:()=>setX([0,0,0,0]),box:{position:'relative',overflow:'hidden',width:'100%',maxWidth:'270px',aspectRatio:tp.w+' / '+tp.h,touchAction:'none',cursor:'crosshair',borderRadius:'3px',userSelect:'none'},
      frame:{position:'absolute',left:tp.x[0]*100+'%',top:tp.x[1]*100+'%',right:tp.x[2]*100+'%',bottom:tp.x[3]*100+'%',boxShadow:'0 0 0 2000px rgba(220,216,208,.78),0 0 0 1.5px #6c4a3e',pointerEvents:'none'},
      down:(e)=>{e.preventDefault();const b=this.trimEl.getBoundingClientRect(),at=(v)=>[(v.clientX-b.left)/b.width,(v.clientY-b.top)/b.height],[x,y]=at(e),c=tp.x.slice(),L=Math.abs(x-c[0]),R=Math.abs(1-x-c[2]),U=Math.abs(y-c[1]),D=Math.abs(1-y-c[3]),h=Math.min(L,R),v=Math.min(U,D),sideX=h<=v*1.6?(L<R?0:2):-1,sideY=v<=h*1.6?(U<D?1:3):-1,lim=(n,o)=>+Math.max(0,Math.min(.92-o,n)).toFixed(4);
        const move=(m)=>{const [mx,my]=at(m);if(sideX===0)c[0]=lim(mx,c[2]);if(sideX===2)c[2]=lim(1-mx,c[0]);if(sideY===1)c[1]=lim(my,c[3]);if(sideY===3)c[3]=lim(1-my,c[1]);setX(c.slice());},up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);};move(e);addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);}}:null;
    const F=d?{...d,trim,save:(e)=>this.keep(e),cancel:quit,err:s.err,kinds:KINDS,has:d.pics.length>0,none:!d.pics.length,src:d.pics.length?d.pics[0].th:'',onFile:(e)=>{add(e.target.files||[]);e.target.value='';},picSay:d.pics.length?'Touch the case to add another photo. The first one lies in the Cabinet.':'The first one lies in the Cabinet.',
      pics:d.pics.map((p,i)=>({src:p.th,on:i===ti,trim:()=>put({trim:i===ti?-1:i}),alt:'Photo '+(i+1),first:i?()=>put({trim:-1,pics:[p].concat(d.pics.filter((x)=>x!==p))}):null,drop:()=>put({trim:-1,pics:d.pics.filter((x)=>x!==p)})})),
      groups:s.G.map((g)=>({id:g.id,name:g.t})).concat({id:'',name:'On its own'},{id:'+',name:'A new ensemble'}),isNew:d.g==='+',fields:FIELDS.map(([k,name,w])=>({n:name,w,v:d[k],on:set(k),ph:''})),
      onT:set('t'),onKind:set('kind'),onG:set('g'),onGn:set('gn'),onE:set('e'),onC:set('c'),onL:set('l'),onTags:set('tags'),
      onBq:(e)=>{const v=e.target.value,i=TITLES.findIndex((x)=>x[0]+', '+x[1]===v);put(i<0?{bq:v}:{bq:'',books:[...new Set(d.books.concat(i))]});},books:d.books.map((i)=>({t:TITLES[i][0],label:'Let go of '+TITLES[i][0],drop:()=>put({books:d.books.filter((x)=>x!==i)})})),
      word:s.ed==='new'?'Place it in the Cabinet':'Save the piece',delWord:s.sure?'Yes, delete it':'Delete the piece',del:s.ed==='new'?null:()=>s.sure?this.drop({O:s.O.filter((o)=>o.id!==s.ed)},d.t+' is deleted.'):this.setState({sure:true})}:{};
    const N=n?{...n,save:(e)=>this.keepE(e),cancel:()=>this.setState({...this.quiet,open:null}),err:s.err,onT:setN('t'),onS:setN('s'),onE:setN('e'),onC:setN('c'),onL:setN('l'),some:n.order.length>1,
      order:n.order.map((id,i)=>{const o=s.O.find((x)=>x.id===id);return {src:o.th,t:o.t+(o.r.number?', '+o.r.number:''),label:'Move '+o.t+' up',up:i?()=>{const l=n.order.slice();l[i]=l[i-1];l[i-1]=id;putN({order:l});}:null};}),
      byPlate:()=>{const p=(id)=>plate(s.O.find((x)=>x.id===id).r.number);putN({order:n.order.slice().sort((a,b)=>p(a)-p(b))});},
      word:s.en==='new'?'Create the ensemble':'Save the ensemble',delWord:s.sure?'Yes, delete it; its pieces stay':'Delete the ensemble',del:s.en==='new'?null:()=>s.sure?this.drop({G:s.G.filter((g)=>g.id!==s.en),O:s.O.map((o)=>o.g===s.en?{...o,g:''}:o)},n.t+' is dissolved; its pieces stay.'):this.setState({sure:true})}:{};
    const adding=s.ed==='new',ensOn=s.en==='new',ease=' cubic-bezier(.16,1,.3,1) ';
    const shared=Object.keys(count).filter((t)=>count[t]>1||t===s.thread).sort((a,b)=>count[b]-count[a]||a.localeCompare(b));
    return {keys:this.keys,wall:this.wall,q:s.q,onQ:(e)=>this.setState({q:e.target.value,thread:''}),say:{...choices(this,[row('Follow',[{t:'Every piece',on:!s.thread,go:()=>this.setState({thread:''})}].concat(shared.map((t)=>({t,n:String(count[t]),on:s.thread===t,go:()=>this.setState({thread:t,q:''})}))))]),word:s.thread||'Threads',fs:s.thread?'italic':'normal',label:'Follow a thread'+(s.thread?': '+s.thread:'')},close:()=>this.setState({open:null}),
      F,N,titles:TITLES.map((x)=>x[0]+', '+x[1]),said:s.said,undo:s.back?()=>{this.setState({...s.back,said:'',back:null});}:null,newEns:()=>this.writeE(null),ensOn,ensRef:this.watch('ens'),ensH:ensOn?(s.H.ens||0)+'px':'0px',ensO:ensOn?1:0,ensV:ensOn?'visible':'hidden',
      adding,addRef:this.watch('add'),addH:adding?(s.H.add||0)+'px':'0px',addO:adding?1:0,addV:adding?'visible':'hidden',addOpen:()=>adding?quit():this.write(null),
      groups:this.sets().map((g,gi)=>{
        const L=this.lay(g.l),ek='e:'+g.id,eo=s.open===ek,ing=s.en===g.id&&!!g.id,holds=(r)=>!!r&&r.some((o)=>o.id===s.open);
        return {t:g.t,s:g.s,sd:g.s.length>40?'block':'inline',top:gi?'58px':'20px',ref:this.watch(ek,true),inner:this.watch(ek),hasE:!!(g.e||g.c),on:eo,read:()=>this.show(ek,ek),label:eo?'Close the essay':'Read the essay',gap:eo?(s.H[ek]||0)+'px':'0px',o:eo?1:0,v:eo?'visible':'hidden',cat:s.cat&&eo,c:g.c,catHead:'From the catalogue'+(g.cl?', in '+g.cl:''),flip:g.c?()=>this.setState({cat:!s.cat}):null,catLabel:s.cat&&eo?'Hide the catalogue text':'Catalogue text',empty:!g.l.length,form:ing,edit:g.id?()=>this.writeE(g):null,editL:'Edit '+g.t,has:!ing&&(eo||!!s.last[ek]),parts:!ing&&(eo||s.last[ek])?chapters(g.e):[],
          rows:L.rows.map((r,n)=>{
            const key=g.id+'/'+n,on=holds(r),o=on?r.find((x)=>x.id===s.open):s.O.find((x)=>x.id===s.last[key]),up=!n||holds(L.rows[n-1])?'16px':'4px',dn=on||n===L.rows.length-1?'16px':'4px',base=Math.max(...r.map((x)=>x.cm*L.k/ratio(x)));
            return {ref:this.watch(key,true),inner:this.watch(key),top:n?'7px':'0px',rad:up+' '+up+' '+dn+' '+dn,pad:narrow?'22px 14px 20px':'36px 20px 18px',space:L.GAP+'px',gap:on?(s.H[key]||0)+'px':'0px',o:on?1:0,v:on?'visible':'hidden',form:on&&s.ed===s.open,has:!!o&&!(on&&s.ed===s.open),s:o?this.about(o):{},
              a0:'d'+nm+' .85s'+ease+'.02s backwards',a1:'r'+nm+' .7s'+ease+'.14s backwards',a2:'r'+nm+' .7s'+ease+'.24s backwards',
              items:r.map((x)=>{const w=x.cm*L.k,h=w/ratio(x),sel=x.id===s.open,hit=!act||(s.thread?x.tags.includes(s.thread):[x.t,x.m,x.k,x.e,x.c,x.tags.join(' '),x.f.map((y)=>y[1]).join(' ')].join(' ').toLowerCase().includes(q));
                return {on:sel,label:[x.t,x.m].filter(Boolean).join(', '),src:x.th,short:narrow?'':short(x.t,g.l),pick:()=>this.show(x.id,key),
                  style:{width:w.toFixed(1)+'px',paddingTop:(base-h).toFixed(1)+'px',opacity:hit?1:.26,filter:hit?undefined:'grayscale(1)'},
                  sheet:{display:'block',position:'relative',overflow:'hidden',width:w.toFixed(1)+'px',height:h.toFixed(1)+'px',background:'#e9e4d8',borderRadius:'1px',translate:sel?'0 -12px':undefined,boxShadow:sel?'0 22px 16px -10px rgba(78,66,52,.42),10px 9px 18px -5px rgba(78,66,52,.4)':'0 1px 1px rgba(78,66,52,.3),7px 9px 13px -4px rgba(78,66,52,.42)'},
                  img:inside(x,w),name:narrow?{display:'none'}:{display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden',marginTop:'12px',minHeight:'44px',fontSize:'17px',lineHeight:'22px',fontStyle:'italic',textWrap:'balance'}};})};})};})};
  }
}
return Component;
};

Pages.define('cabinet', { css, template, make, keeps: ["O", "G"], save: (s) => Lib.fromCabinet(s) });
})();
