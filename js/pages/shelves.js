// Shelves: every book in its place, the ways to arrange them, and all editing of books, shelves, ages and threads.
(function () {

const css = String.raw`
.pg button,.pg input,.pg select{font:inherit;color:inherit}
.pg a{color:inherit;text-decoration:none}.pg a:hover{text-decoration:underline;text-underline-offset:5px}
.pg :focus-visible{outline:2px solid #6c4a3e;outline-offset:3px}
.pg ::placeholder{color:#5f5a52;opacity:1}
.tx{border:0;background:transparent;padding:0;min-height:44px;cursor:pointer;text-align:left;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
.v{flex:none;border:0;padding:0;cursor:pointer;position:relative;transition:translate .55s cubic-bezier(.16,1,.3,1),margin .55s cubic-bezier(.16,1,.3,1),filter .5s ease,opacity .5s ease,box-shadow .55s ease}
.v:hover{translate:0 -6px}
.gap{overflow:hidden;transition:height .78s cubic-bezier(.2,.9,.22,1)}
.in{transition:opacity .3s ease,visibility .8s}
@keyframes ra{from{opacity:0;transform:translateY(18px)}}
@keyframes rb{from{opacity:0;transform:translateY(18px)}}
@keyframes wa{from{mask:linear-gradient(90deg,#000 36%,transparent 64%) 100% 0/300% 100%}to{mask:linear-gradient(90deg,#000 36%,transparent 64%) 0 0/300% 100%}}
@keyframes wb{from{mask:linear-gradient(90deg,#000 36%,transparent 64%) 100% 0/300% 100%}to{mask:linear-gradient(90deg,#000 36%,transparent 64%) 0 0/300% 100%}}
@keyframes fa{from{opacity:0}}
@keyframes fb{from{opacity:0}}
@keyframes press{from{box-shadow:inset 0 0 0 rgba(88,76,60,0),inset 0 0 0 rgba(255,255,255,0);background:#dcd8d0;color:transparent}}
@keyframes come{0%{opacity:0;transform:translateY(-90px)}55%{opacity:1}}
.w{flex:none;position:relative;border:0;padding:0;cursor:pointer;border-radius:4px 4px 2px 2px;background:#cfc9be;color:#4d473f;box-shadow:inset 5px 6px 9px rgba(88,76,60,.5),inset -3px -4px 7px rgba(255,255,255,.72),1px 1px 1px rgba(255,255,255,.8);transition:background .5s ease,box-shadow .5s ease,opacity .5s ease,color .5s ease}
.w:hover,.w[aria-expanded=true]{background:#c5beb2;color:#2a2420;box-shadow:inset 7px 9px 13px rgba(80,68,52,.6),inset -3px -4px 8px rgba(255,255,255,.75),1px 1px 1px rgba(255,255,255,.85)}
.wf{display:block;width:100%;box-sizing:border-box;height:46px;border:0;border-bottom:1px solid #2a2724;border-radius:0;background:transparent;padding:0}
.pg .wf{font-style:normal}
@media (prefers-reduced-motion:reduce){.w{transition:none}.w,.w *{animation:none!important}.v,.gap,.in{transition:none}.in *{animation:none!important}}

.grip{flex:none;display:grid;grid-template-columns:5px 5px;gap:4px;padding:12px 9px;margin:0 -8px 0 -6px;cursor:grab;touch-action:none}.grip:active{cursor:grabbing}
.grip i{width:5px;height:5px;border-radius:50%;background:#c3bbad;box-shadow:inset 1px 1px 1.5px rgba(78,66,52,.55),1px 1px 0 rgba(255,255,255,.85)}
.dye{border:0;padding:0;cursor:pointer;transition:translate .35s cubic-bezier(.16,1,.3,1)}.dye:hover{translate:0 -5px}
.sel{height:44px;border:0;border-radius:22px;background:#d5d1c8;box-shadow:inset 3px 3px 7px rgba(105,94,78,.34),inset -3px -3px 7px rgba(255,255,255,.75)}
.up[aria-expanded=true]{background:#d5d1c8;box-shadow:inset 3px 3px 7px rgba(105,94,78,.38),inset -3px -3px 7px rgba(255,255,255,.8)}
.up{transition:box-shadow .35s ease,background .35s ease;height:44px;border:0;border-radius:22px;padding:0 24px;background:#dfdbd3;cursor:pointer;box-shadow:5px 5px 12px rgba(105,94,78,.32),-5px -5px 12px rgba(255,255,255,.85)}
.fc{border:0;background:transparent;padding:0;min-height:34px;cursor:pointer;text-align:left;text-decoration:underline;text-decoration-color:#a39a8a;text-decoration-thickness:1px;text-underline-offset:4px}
.fc:hover,.fc[aria-pressed=true]{text-decoration-color:#2a2724}.pg .fc[aria-pressed=true]{font-style:italic}
.pk{min-height:38px;border:0;border-radius:19px;padding:0 16px;margin:0 8px 8px 0;background:#dfdbd3;cursor:pointer;box-shadow:3px 3px 7px rgba(105,94,78,.3),-3px -3px 7px rgba(255,255,255,.8);transition:box-shadow .3s ease,background .3s ease}
.pg .pk{font-size:18px}.pk[aria-pressed=true]{background:#cfc9be;box-shadow:inset 3px 3px 6px rgba(95,84,68,.45),inset -2px -2px 5px rgba(255,255,255,.7)}
.fm{display:flex;flex-wrap:wrap;gap:16px 30px;align-items:flex-end;font-style:italic}
.fm fieldset{flex:1 1 100%;border:0;margin:0;padding:0;font-style:normal}.fm legend{font-style:italic;padding:0 0 8px}
.pg textarea{font:inherit;color:inherit;font-style:normal;display:block;width:100%;box-sizing:border-box;border:0;border-bottom:1px solid #2a2724;background:transparent;padding:6px 0;resize:none;field-sizing:content;min-height:46px;border-radius:0}
.v.lent{box-shadow:inset 4px 5px 8px rgba(88,76,60,.5),inset -2px -3px 6px rgba(255,255,255,.65)!important}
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
<div class="pg" onKeyDown="{{ keys }}" style="min-height:100vh; box-sizing:border-box; background:#dcd8d0; color:#2a2724; font-family:'EB Garamond',serif; font-size:20px; line-height:1.4; padding:32px clamp(16px,6.4vw,88px) 60px; font-variant-numeric:oldstyle-nums">
  <header class="rail">
    <nav aria-label="Pages"><a class="tab" href="#/shelves" aria-current="page">Shelves</a><a class="tab" href="#/map">Map</a><a class="tab" href="#/quotes">Quotes</a><a class="tab" href="#/journal">Journal</a><a class="tab" href="#/cabinet">Cabinet</a><a class="tab" href="#/figures">Figures</a></nav>
    <div class="tools">
      <label class="find"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#5f5a52" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="7.6" cy="7.6" r="5.6"></circle><path d="M11.8 11.8 16.4 16.4"></path></svg><input value="{{ q }}" onChange="{{ onQ }}" aria-label="Find a book" placeholder="Find a book"></label>
      <button type="button" class="key" onClick="{{ say.flip }}" aria-expanded="{{ say.on }}">Arrange</button>
      <button type="button" class="key" onClick="{{ org.flip }}" aria-expanded="{{ org.on }}">Edit shelves</button>
      <button type="button" class="key add" onClick="{{ addOpen }}" aria-expanded="{{ adding }}">Add a book</button>
    </div>
  </header>
  <datalist id="places"><sc-for list="{{ places }}" as="o"><option value="{{ o }}"></option></sc-for></datalist>

  <div class="gap" style="height:{{ say.h }}"><div ref="{{ say.ref }}" class="in" style="opacity:{{ say.o }}; visibility:{{ say.v }}"><div class="arr">
    <sc-for list="{{ say.rows }}" as="r"><div class="arow"><span class="al">{{ r.l }}</span><div style="min-width:0">
      <sc-if value="{{ r.hasTabs }}"><div class="ops tabs"><sc-for list="{{ r.tabs }}" as="t"><button type="button" class="op" onClick="{{ t.go }}" aria-pressed="{{ t.on }}">{{ t.t }}</button></sc-for></div></sc-if>
      <div class="ops"><sc-for list="{{ r.list }}" as="o"><button type="button" class="op" onClick="{{ o.go }}" aria-pressed="{{ o.on }}">{{ o.t }}<span class="n">{{ o.n }}</span></button></sc-for></div>
    </div></div></sc-for>
  </div></div></div>
  <div class="gap" style="height:{{ folH }}"><div ref="{{ folRef }}" class="in" style="opacity:{{ folO }}; visibility:{{ folV }}; display:flex; flex-wrap:wrap; align-items:baseline; gap:0 22px; padding:14px 4px 0">
    <span>{{ fol.say }}</span><sc-for list="{{ fol.list }}" as="f"><button type="button" class="tx" onClick="{{ f.drop }}" aria-label="{{ f.label }}" style="font-style:italic">{{ f.name }} ×</button></sc-for><sc-if value="{{ fol.some }}"><button type="button" class="tx" onClick="{{ fol.gather }}">{{ fol.word }}</button></sc-if><button type="button" class="tx" onClick="{{ fol.clear }}">{{ fol.end }}</button>
  </div></div>

  <div class="gap" style="height:{{ org.h }}"><div ref="{{ org.ref }}" class="in" style="opacity:{{ org.o }}; visibility:{{ org.v }}; padding:16px 4px 20px">
    <div role="tablist" style="display:flex; flex-wrap:wrap; gap:0 26px"><sc-for list="{{ org.tabs }}" as="t"><button type="button" role="tab" class="fc" onClick="{{ t.go }}" aria-selected="{{ t.on }}" aria-pressed="{{ t.on }}" style="font-size:26px; min-height:46px">{{ t.name }}</button></sc-for></div>
    <form onSubmit="{{ org.add }}" style="display:flex; flex-wrap:wrap; align-items:flex-end; gap:0 24px; margin:10px 0 18px"><label style="flex:0 1 320px; font-style:italic">{{ org.newWord }}<input class="wf" ref="{{ org.first }}" value="{{ org.nw }}" onChange="{{ org.onNw }}"></label><sc-if value="{{ org.isAge }}"><label style="flex:0 1 330px; font-style:italic">It comes after<select class="wf" value="{{ org.after }}" onChange="{{ org.onAfter }}"><sc-for list="{{ org.afters }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label></sc-if><button type="submit" class="tx">Add</button><button type="button" class="tx" onClick="{{ org.flip }}">Done</button></form>
    <div ref="{{ org.listRef }}" style="position:relative; max-width:{{ org.wide }}; columns:{{ org.cols }}; column-gap:64px"><sc-for list="{{ org.list }}" as="x">
      <div data-r="{{ x.id }}" style="{{ x.s }}"><sc-if value="{{ x.grab }}"><span class="grip" onPointerDown="{{ x.grab }}" title="Drag to move" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></sc-if><sc-if value="{{ x.dye }}"><button type="button" onClick="{{ x.dye }}" aria-expanded="{{ x.dyeing }}" aria-label="{{ x.dyeL }}" style="{{ x.sw }}"></button></sc-if><input value="{{ x.name }}" onChange="{{ x.rename }}" aria-label="{{ x.label }}" style="flex:{{ x.nw }}; min-width:0; height:46px; border:0; background:transparent; padding:0"><span style="font-style:italic; font-size:18px">{{ x.n }}</span><sc-if value="{{ x.up }}"><button type="button" class="tx" onClick="{{ x.up }}" style="font-size:18px">Up</button></sc-if><sc-if value="{{ x.choose }}"><button type="button" class="tx" onClick="{{ x.choose }}" style="font-size:18px">Choose books</button></sc-if><sc-if value="{{ x.drop }}"><button type="button" class="tx" onClick="{{ x.drop }}" style="font-size:18px">Remove</button></sc-if><sc-if value="{{ x.dyeing }}"><div role="group" aria-label="{{ x.dyeL }}" style="flex:1 1 100%; display:flex; flex-wrap:wrap; align-items:flex-end; gap:0 2px; margin:4px 0 16px; padding:16px 20px 12px; border-radius:14px; background:#d3cec5; box-shadow:inset 6px 7px 14px rgba(98,86,70,.36), inset -5px -6px 12px rgba(255,255,255,.72)"><sc-for list="{{ x.dyes }}" as="c"><button type="button" class="dye" onClick="{{ c.go }}" aria-pressed="{{ c.on }}" aria-label="{{ c.label }}" style="{{ c.s }}"></button></sc-for></div></sc-if></div>
    </sc-for></div>
  </div></div>

  <div class="gap" style="height:{{ addH }}"><div ref="{{ addRef }}" class="in" style="padding:26px 4px 14px; opacity:{{ addO }}; visibility:{{ addV }}"><sc-if value="{{ adding }}"><form onSubmit="{{ F.save }}" class="fm">
  <label style="flex:3 1 280px">Title<input class="wf" value="{{ F.title }}" onChange="{{ F.on.title }}" style="font-size:28px"></label>
  <label style="flex:2 1 220px">Author<input class="wf" value="{{ F.author }}" onChange="{{ F.on.author }}" style="font-size:22px"></label>
  <label style="flex:1 1 160px">Shelf<select class="wf" value="{{ F.shelf }}" onChange="{{ F.on.shelf }}"><sc-for list="{{ F.shelves }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label>
  <sc-if value="{{ F.isNew }}"><label style="flex:1 1 180px">Name of the new shelf<input class="wf" value="{{ F.name }}" onChange="{{ F.on.name }}"></label></sc-if>
  <label style="flex:2 1 220px">Age<select class="wf" value="{{ F.age }}" onChange="{{ F.on.age }}"><sc-for list="{{ F.ages }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label>
  <sc-if value="{{ F.isAge }}"><label style="flex:1 1 200px">Name of the new age<input class="wf" value="{{ F.ageN }}" onChange="{{ F.on.ageN }}"></label><label style="flex:1 1 220px">It comes after<select class="wf" value="{{ F.ageA }}" onChange="{{ F.on.ageA }}"><sc-for list="{{ F.afters }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label></sc-if>
  <label style="flex:1 1 170px">Language<select class="wf" value="{{ F.lang }}" onChange="{{ F.on.lang }}"><sc-for list="{{ F.langs }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label>
  <sc-if value="{{ F.otherL }}"><label style="flex:1 1 140px">Which language<input class="wf" value="{{ F.lang2 }}" onChange="{{ F.on.lang2 }}"></label></sc-if>
  <label style="flex:1 1 170px">Translator<input class="wf" value="{{ F.tr }}" onChange="{{ F.on.tr }}"></label>
  <label style="flex:1 1 200px">Series or edition<input class="wf" value="{{ F.series }}" onChange="{{ F.on.series }}"></label>
  <label style="flex:1 1 140px">Place<input class="wf" list="places" value="{{ F.place }}" onChange="{{ F.on.place }}"></label>
  <label style="flex:0 1 90px">Volumes<input class="wf" inputmode="numeric" value="{{ F.vols }}" onChange="{{ F.on.vols }}"></label>
  <label style="flex:1 1 140px">Binding<select class="wf" value="{{ F.bind }}" onChange="{{ F.on.bind }}"><sc-for list="{{ F.binds }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label>
  <label style="flex:1 1 100%">Note<textarea value="{{ F.note }}" onChange="{{ F.on.note }}"></textarea></label>
  <fieldset><legend>Threads</legend><sc-for list="{{ F.threads }}" as="t"><button type="button" class="pk" onClick="{{ t.flip }}" aria-pressed="{{ t.on }}">{{ t.name }}</button></sc-for><input class="wf" value="{{ F.thN }}" onChange="{{ F.on.thN }}" aria-label="A new thread" placeholder="A new thread" style="max-width:300px"></fieldset>
  <fieldset><legend>Kind</legend><sc-for list="{{ F.kinds }}" as="t"><button type="button" class="pk" onClick="{{ t.flip }}" aria-pressed="{{ t.on }}">{{ t.name }}</button></sc-for></fieldset>
  <p role="status" style="flex:1 1 100%; margin:0">{{ F.err }}</p>
  <div style="flex:1 1 100%; display:flex; flex-wrap:wrap; gap:0 26px; font-style:normal"><button type="submit" class="tx">{{ F.word }}</button><button type="button" class="tx" onClick="{{ F.cancel }}">Cancel</button><sc-if value="{{ F.editing }}"><button type="button" class="tx" onClick="{{ F.del }}">{{ F.delWord }}</button></sc-if></div>
</form>
</sc-if></div></div>

  <main id="s" ref="{{ wall }}" style="margin-top:22px">
    <sc-for list="{{ rows }}" as="row">
      <div>
        <div ref="{{ row.ref }}" style="display:flex; gap:30px; padding-top:{{ row.top }}">
          <sc-for list="{{ row.bays }}" as="bay">
            <section aria-label="{{ bay.name }}" style="width:{{ bay.w }}; flex:none; min-width:0">
              <sc-if value="{{ row.heads }}">
                <h2 style="margin:0 0 14px 4px; font-weight:400; font-size:40px; line-height:1.1; letter-spacing:-.01em; white-space:{{ bay.wrap }}">{{ bay.name }} <span style="font-size:22px; font-style:italic; letter-spacing:0">{{ bay.blurb }}</span></h2>
              </sc-if>
              <div style="border-radius:{{ row.rad }}; transition:border-radius .78s cubic-bezier(.16,1,.3,1); background:#d3cec5; box-shadow:inset 10px 12px 22px rgba(98,86,70,.38), inset -8px -9px 18px rgba(255,255,255,.72); height:{{ row.h }}; box-sizing:border-box; padding:0 14px 22px; display:flex; align-items:flex-end; justify-content:center">
                <sc-for list="{{ bay.books }}" as="b">
                  <button type="button" class="{{ b.c }}" data-u="{{ b.u }}" onClick="{{ b.pick }}" aria-label="{{ b.label }}" aria-expanded="{{ b.on }}" title="{{ b.label }}" style="{{ b.style }}"><span style="{{ b.text }}">{{ b.t }}</span><span style="{{ b.no }}">{{ b.n }}</span></button>
                </sc-for>
              </div>
            </section>
          </sc-for>
        </div>
        <div class="gap" style="height:{{ row.gap }}">
          <div ref="{{ row.inner }}" class="in" style="opacity:{{ row.o }}; visibility:{{ row.v }}">
            <sc-if value="{{ row.form }}"><div style="padding:34px 4px 26px; animation:{{ row.a1 }}"><form onSubmit="{{ F.save }}" class="fm">
  <label style="flex:3 1 280px">Title<input class="wf" value="{{ F.title }}" onChange="{{ F.on.title }}" style="font-size:28px"></label>
  <label style="flex:2 1 220px">Author<input class="wf" value="{{ F.author }}" onChange="{{ F.on.author }}" style="font-size:22px"></label>
  <label style="flex:1 1 160px">Shelf<select class="wf" value="{{ F.shelf }}" onChange="{{ F.on.shelf }}"><sc-for list="{{ F.shelves }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label>
  <sc-if value="{{ F.isNew }}"><label style="flex:1 1 180px">Name of the new shelf<input class="wf" value="{{ F.name }}" onChange="{{ F.on.name }}"></label></sc-if>
  <label style="flex:2 1 220px">Age<select class="wf" value="{{ F.age }}" onChange="{{ F.on.age }}"><sc-for list="{{ F.ages }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label>
  <sc-if value="{{ F.isAge }}"><label style="flex:1 1 200px">Name of the new age<input class="wf" value="{{ F.ageN }}" onChange="{{ F.on.ageN }}"></label><label style="flex:1 1 220px">It comes after<select class="wf" value="{{ F.ageA }}" onChange="{{ F.on.ageA }}"><sc-for list="{{ F.afters }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label></sc-if>
  <label style="flex:1 1 170px">Language<select class="wf" value="{{ F.lang }}" onChange="{{ F.on.lang }}"><sc-for list="{{ F.langs }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label>
  <sc-if value="{{ F.otherL }}"><label style="flex:1 1 140px">Which language<input class="wf" value="{{ F.lang2 }}" onChange="{{ F.on.lang2 }}"></label></sc-if>
  <label style="flex:1 1 170px">Translator<input class="wf" value="{{ F.tr }}" onChange="{{ F.on.tr }}"></label>
  <label style="flex:1 1 200px">Series or edition<input class="wf" value="{{ F.series }}" onChange="{{ F.on.series }}"></label>
  <label style="flex:1 1 140px">Place<input class="wf" list="places" value="{{ F.place }}" onChange="{{ F.on.place }}"></label>
  <label style="flex:0 1 90px">Volumes<input class="wf" inputmode="numeric" value="{{ F.vols }}" onChange="{{ F.on.vols }}"></label>
  <label style="flex:1 1 140px">Binding<select class="wf" value="{{ F.bind }}" onChange="{{ F.on.bind }}"><sc-for list="{{ F.binds }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label>
  <label style="flex:1 1 100%">Note<textarea value="{{ F.note }}" onChange="{{ F.on.note }}"></textarea></label>
  <fieldset><legend>Threads</legend><sc-for list="{{ F.threads }}" as="t"><button type="button" class="pk" onClick="{{ t.flip }}" aria-pressed="{{ t.on }}">{{ t.name }}</button></sc-for><input class="wf" value="{{ F.thN }}" onChange="{{ F.on.thN }}" aria-label="A new thread" placeholder="A new thread" style="max-width:300px"></fieldset>
  <fieldset><legend>Kind</legend><sc-for list="{{ F.kinds }}" as="t"><button type="button" class="pk" onClick="{{ t.flip }}" aria-pressed="{{ t.on }}">{{ t.name }}</button></sc-for></fieldset>
  <p role="status" style="flex:1 1 100%; margin:0">{{ F.err }}</p>
  <div style="flex:1 1 100%; display:flex; flex-wrap:wrap; gap:0 26px; font-style:normal"><button type="submit" class="tx">{{ F.word }}</button><button type="button" class="tx" onClick="{{ F.cancel }}">Cancel</button><sc-if value="{{ F.editing }}"><button type="button" class="tx" onClick="{{ F.del }}">{{ F.delWord }}</button></sc-if></div>
</form>
</div></sc-if>
            <sc-if value="{{ row.has }}">
              <div style="padding:40px 4px 34px; display:flex; flex-wrap:wrap; gap:26px 84px; align-items:flex-start">
                <section style="flex:1 1 400px; min-width:0; animation:{{ row.a1 }}">
                  <h3 style="margin:0; font-weight:400; font-size:44px; line-height:1.08; letter-spacing:-.008em; text-wrap:balance">{{ row.s.title }}</h3>
                  <p style="margin:8px 0 0; font-size:25px; font-style:italic"><button type="button" class="fc" onClick="{{ row.s.au.pick }}" aria-pressed="{{ row.s.au.on }}" style="font-style:italic">{{ row.s.author }}</button></p>
                  <div style="display:flex; flex-wrap:wrap; align-items:baseline; gap:0 18px; margin-top:12px"><sc-for list="{{ row.s.facts }}" as="f"><button type="button" class="fc" onClick="{{ f.pick }}" aria-pressed="{{ f.on }}">{{ f.name }}</button></sc-for><span>{{ row.s.plain }}</span></div>
                  <p style="margin:6px 0 0; max-width:50ch; font-style:italic">{{ row.s.note }}</p>
                  <div style="display:flex; flex-wrap:wrap; gap:0 18px; margin-top:4px"><sc-for list="{{ row.s.threads }}" as="t"><button type="button" class="fc" onClick="{{ t.pick }}" aria-pressed="{{ t.on }}">{{ t.name }}</button></sc-for></div>
                  <p style="margin:12px 0 0">{{ row.s.lent }}</p>
                  <sc-for list="{{ row.s.pieces }}" as="c"><p style="margin:8px 0 0"><i>In the Cabinet</i> <a class="fc" href="#/cabinet" onClick="{{ c.go }}" style="text-decoration:underline; text-underline-offset:4px; text-decoration-thickness:1px">{{ c.t }}</a></p></sc-for>
                  <sc-if value="{{ row.s.lf }}"><form onSubmit="{{ row.s.lf.save }}" class="fm" style="margin-top:6px"><label style="flex:2 1 170px">Lent to<input class="wf" value="{{ row.s.lf.to }}" onChange="{{ row.s.lf.onTo }}"></label><label style="flex:1 1 140px">On<input class="wf" type="date" value="{{ row.s.lf.date }}" onChange="{{ row.s.lf.onDate }}"></label><div style="display:flex; gap:22px; font-style:normal"><button type="submit" class="tx">Lend it</button><button type="button" class="tx" onClick="{{ row.s.lf.cancel }}">Cancel</button></div></form></sc-if>
                </section>
                <section style="flex:1 1 430px; min-width:0; max-width:580px; animation:{{ row.a2 }}">
                  <sc-if value="{{ row.s.qf }}"><form onSubmit="{{ row.s.qf.save }}" class="fm"><label style="flex:1 1 100%"><span style="position:absolute; clip-path:inset(50%)">The passage</span><textarea value="{{ row.s.qf.t }}" onChange="{{ row.s.qf.onT }}" placeholder="The passage, word for word" style="font-size:25px; line-height:1.36; min-height:110px"></textarea></label><label style="flex:0 1 80px">Page<input class="wf" value="{{ row.s.qf.p }}" onChange="{{ row.s.qf.onP }}"></label><label style="flex:2 1 160px">Note<input class="wf" value="{{ row.s.qf.n }}" onChange="{{ row.s.qf.onN }}"></label><label style="flex:2 1 160px">Themes<input class="wf" value="{{ row.s.qf.th }}" onChange="{{ row.s.qf.onTh }}" placeholder="Touch or write"></label><div style="flex:1 1 100%"><sc-for list="{{ row.s.qf.all }}" as="t"><button type="button" class="pk" onClick="{{ t.flip }}" aria-pressed="{{ t.on }}">{{ t.name }}</button></sc-for></div><div style="flex:1 1 100%; display:flex; flex-wrap:wrap; gap:0 24px; font-style:normal"><button type="submit" class="tx">Keep this quote</button><button type="button" class="tx" onClick="{{ row.s.qf.cancel }}">Cancel</button><sc-if value="{{ row.s.qf.del }}"><button type="button" class="tx" onClick="{{ row.s.qf.del }}">Delete it</button></sc-if></div></form></sc-if>
                  <sc-if value="{{ row.s.hasQ }}">
                    <p style="margin:6px 0 0; font-size:{{ row.s.qs }}; line-height:1.38; text-wrap:pretty; opacity:{{ row.s.qo }}; transition:opacity .2s ease"><sc-for list="{{ row.s.words }}" as="w"><span style="{{ w.s }}">{{ w.t }}</span></sc-for></p>
                    <p style="margin:12px 0 0; font-style:italic; opacity:{{ row.s.qo }}; transition:opacity .2s ease"><span style="animation:{{ row.s.pa }}">{{ row.s.page }}</span></p>
                  </sc-if>
                  <sc-if value="{{ row.s.noQ }}">
                    <p style="margin:8px 0 6px; font-style:italic; font-size:22px">{{ row.s.nearHead }}</p>
                    <sc-for list="{{ row.s.near }}" as="n"><button type="button" onClick="{{ n.pick }}" style="display:block; border:0; background:transparent; padding:7px 0; min-height:44px; text-align:left; cursor:pointer; font-size:23px; line-height:1.3">{{ n.t }}, <span style="font-style:italic">{{ n.a }}</span></button></sc-for>
                  </sc-if>
                  <div style="display:flex; flex-wrap:wrap; gap:0 24px; margin-top:10px"><sc-for list="{{ row.s.acts }}" as="x"><button type="button" class="tx" onClick="{{ x.go }}">{{ x.t }}</button></sc-for></div>
                </section>
              </div>
            </sc-if>
          </div>
        </div>
      </div>
    </sc-for>
    <sc-if value="{{ nothing }}"><p style="margin:60px 4px; font-size:26px; font-style:italic">No book carries all of these at once.</p></sc-if>
    <sc-if value="{{ more.word }}"><button type="button" class="tx" onClick="{{ more.go }}" style="margin:22px 4px 0">{{ more.word }}</button></sc-if>
    <section aria-label="Awaited" style="padding-top:58px">
      <div ref="{{ wish.ref }}">
        <div style="display:flex; flex-wrap:wrap; align-items:baseline; gap:0 30px; padding:0 4px 10px"><h2 style="margin:0; font-weight:400; font-size:40px; line-height:1.1; letter-spacing:-.01em">Awaited <span style="font-size:22px; font-style:italic; letter-spacing:0">{{ wish.small }}</span></h2><button type="button" class="tx" onClick="{{ wish.addOpen }}" aria-expanded="{{ wish.adding }}" style="margin-left:auto">Add a wish</button></div>
        <div class="gap" style="height:{{ wish.addH }}">
          <div ref="{{ wish.addRef }}" class="in" style="opacity:{{ wish.addO }}; visibility:{{ wish.addV }}">
            <form onSubmit="{{ wish.press }}" style="display:flex; flex-wrap:wrap; gap:16px 30px; align-items:flex-end; padding:6px 4px 22px">
              <label style="flex:3 1 260px; font-style:italic">Title, if you know it<input class="wf" value="{{ wish.t }}" onChange="{{ wish.onT }}" style="font-size:28px"></label>
              <label style="flex:2 1 190px; font-style:italic">Author<input class="wf" value="{{ wish.a }}" onChange="{{ wish.onA }}" style="font-size:22px"></label>
              <label style="flex:2 1 190px; font-style:italic">Note<input class="wf" value="{{ wish.n }}" onChange="{{ wish.onN }}"></label>
              <div style="display:flex; gap:26px"><button type="submit" class="tx">Press it into the wall</button><button type="button" class="tx" onClick="{{ wish.addOpen }}">Cancel</button></div>
            </form>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:center; gap:22px {{ wish.space }}; padding:14px 0 8px">
          <sc-for list="{{ wish.list }}" as="x"><button type="button" class="w" onClick="{{ x.pick }}" aria-label="{{ x.label }}" aria-expanded="{{ x.on }}" title="{{ x.label }}" style="{{ x.style }}"><span style="{{ x.text }}">{{ x.t }}</span><span style="{{ x.no }}">{{ x.n }}</span><sc-if value="{{ x.here }}"><span aria-hidden="true" style="{{ x.book }}"><span style="{{ x.text }}">{{ x.name }}</span></span></sc-if></button></sc-for>
          <sc-if value="{{ wish.none }}"><p style="margin:20px 0; font-style:italic">Nothing awaited at the moment.</p></sc-if>
        </div>
      </div>
      <div class="gap" style="height:{{ wish.gap }}">
        <div ref="{{ wish.inner }}" class="in" style="opacity:{{ wish.o }}; visibility:{{ wish.v }}">
          <sc-if value="{{ wish.has }}">
            <div style="padding:34px 4px 24px; display:flex; flex-wrap:wrap; gap:26px 84px; align-items:flex-start">
              <section style="flex:1 1 400px; animation:{{ wish.a1 }}">
                <h3 style="margin:0; font-weight:400; font-size:44px; line-height:1.08; letter-spacing:-.008em; text-wrap:balance">{{ wish.s.head }}</h3>
                <p style="margin:8px 0 0; font-size:25px; font-style:italic">{{ wish.s.a }}</p>
                <p style="margin:18px 0 0; max-width:50ch">{{ wish.s.note }}</p>
              </section>
              <form onSubmit="{{ wish.s.arrive }}" style="flex:1 1 430px; max-width:580px; display:flex; flex-wrap:wrap; gap:14px 30px; animation:{{ wish.a2 }}">
                <label style="flex:1 1 100%; font-style:italic">Title<input class="wf" value="{{ wish.s.t }}" onChange="{{ wish.s.onT }}" placeholder="{{ wish.s.ph }}" style="font-size:22px"></label>
                <label style="flex:1 1 180px; font-style:italic">Its shelf<select class="wf" value="{{ wish.s.shelf }}" onChange="{{ wish.s.onShelf }}"><sc-for list="{{ wish.shelves }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label>
                <label style="flex:1 1 220px; font-style:italic">Age<select class="wf" value="{{ wish.s.period }}" onChange="{{ wish.s.onPeriod }}"><sc-for list="{{ periodOptions }}" as="o"><option value="{{ o.id }}">{{ o.name }}</option></sc-for></select></label>
                <p role="status" style="flex:1 1 100%; margin:0; font-style:italic">{{ wish.s.err }}</p>
                <div style="flex:1 1 100%; display:flex; flex-wrap:wrap; gap:0 26px"><button type="submit" class="tx">It has arrived</button><button type="button" class="tx" onClick="{{ wish.s.drop }}">{{ wish.s.dropWord }}</button><button type="button" class="tx" onClick="{{ close }}">Close</button></div>
              </form>
            </div>
          </sc-if>
        </div>
      </div>
    </section>

  </main>

  <footer style="display:flex; flex-wrap:wrap; align-items:baseline; gap:0 26px; padding:64px 4px 0"><p style="margin:0 auto 0 0">{{ keep.say }}</p><button type="button" class="tx" onClick="{{ keep.go }}">Back up to Files</button><button type="button" class="tx" onClick="{{ keep.restore }}">Restore from a backup</button><button type="button" class="tx" onClick="{{ keep.text }}">Save the catalogue as text</button></footer>
  <sc-if value="{{ keep.due }}"><div role="status" style="position:sticky; bottom:18px; z-index:20; width:fit-content; max-width:100%; box-sizing:border-box; margin:26px auto 0; display:flex; flex-wrap:wrap; align-items:center; gap:0 22px; padding:4px 26px; border-radius:26px; background:#e5e1d9; box-shadow:0 1px 1px rgba(98,86,70,.2),8px 12px 26px rgba(88,76,60,.4),-5px -6px 14px rgba(255,255,255,.7)"><span>{{ keep.due }}</span><button type="button" class="tx" onClick="{{ keep.go }}">Back up now</button><button type="button" class="tx" onClick="{{ keep.later }}">Later</button></div></sc-if>
  <sc-if value="{{ pickBar }}"><div role="status" style="position:sticky; bottom:18px; z-index:21; width:fit-content; max-width:100%; box-sizing:border-box; margin:26px auto 0; display:flex; flex-wrap:wrap; align-items:center; gap:0 22px; padding:4px 26px; border-radius:26px; background:#e5e1d9; box-shadow:0 1px 1px rgba(98,86,70,.2),8px 12px 26px rgba(88,76,60,.4),-5px -6px 14px rgba(255,255,255,.7)"><span>{{ pickBar.say }}</span><button type="button" class="tx" onClick="{{ pickBar.done }}">Done</button><button type="button" class="tx" onClick="{{ pickBar.cancel }}">Cancel</button></div></sc-if>
</div>
`;

// Everything below is made afresh each time the page is opened.
const make = () => {
const kin=(a)=>{const k=a.trim().split(/\s+/).pop().toLowerCase();return k.length>2&&B.find((b)=>b[1].toLowerCase().split(/[\s,]+/).includes(k));};
// A wish is suggested the shelf and age where its author already stands.
const wish=(w,id)=>{const k=kin(w[1]),home=SHELVES.some((x)=>x[0]===w[4])?w[4]:'';return {id,t:w[0],a:w[1],note:w[2]||'',l:w[3]||'',shelf:home||(k?k[0]:(SHELVES.find((x)=>x[0]==='camelot')||SHELVES[0])[0]),period:String(w[5]&&P.indexOf(w[5])>0?P.indexOf(w[5]):k?k[3]:0),err:'',sure:false};};
const START=null,HERE=Lib.shelfData();
const ONES=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const word=(n)=>n<20?ONES[n]:n<100?TENS[Math.floor(n/10)]+(n%10?'-'+ONES[n%10]:''):String(n),num=(n,w)=>word(n)+' '+w+(n===1?'':'s'),Cap=(t)=>t?t[0].toUpperCase()+t.slice(1):t;
const iso=(d)=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),day=(d)=>new Date(d+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
const surname=(a)=>{const x=a.replace(/\s*\(.*?\)/g,'').split(/,|&| and /)[0].replace(/[[\]]/g,'').trim().split(' ');return x[x.length-1]||a;};
const langName=(l)=>LANG[l]||(l?'In '+l:'');
// Every fact of a book can be followed like a thread, and the library can stand by most of them.
const FACTS={thread:['Threads',(b)=>b[4]],age:['Ages',(b)=>b[3]?[b[3]]:[]],lang:['Languages',(b)=>b[6]?[b[6]]:[]],place:['Places',(b)=>b[10]?[b[10]]:[]],series:['Series and editions',(b)=>b[9]?[b[9]]:[]],kind:['Kinds',(b)=>b[12]||[]],bind:['Bindings',(b)=>b[11]?[b[11]]:[]],author:['Authors',(b)=>[b[1]]],tr:['Translators',(b)=>b[7]?[b[7]]:[]]};
const NONEOF={thread:'Without a thread',age:'Across the ages',lang:'Language not noted',place:'Without a place',series:'Without a series',kind:'Kind not noted',bind:'Binding not noted'};
const BYS=[['own','my shelves'],['age','age'],['thread','thread'],['lang','language'],['author','author'],['place','place'],['series','series'],['kind','kind'],['bind','binding']],ORDERS=[['own','its own order'],['author','order of author'],['title','order of title'],['age','order of age'],['colour','order of colour']];
const rankOf=(o)=>(a)=>{const i=o.indexOf(a);return i<0?999:i;};
// Quiet colours for the ages, and the one that suits a new age best: close to what lies between its
// neighbours in time, yet clearly apart from both and from the ages already there.
const lch=(L,C,h)=>{const a=C*Math.cos(h*Math.PI/180),b=C*Math.sin(h*Math.PI/180),l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
  return '#'+[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map((x)=>Math.round(255*Math.min(1,Math.max(0,x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055))).toString(16).padStart(2,'0')).join('');};
const lab=(c)=>{const [r,g,b]=[1,3,5].map((k)=>{const v=parseInt(c.slice(k,k+2),16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);return [.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s];};
const apart=(x,y)=>100*Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2]);
const DYES=[15,42,68,92,118,150,185,215,245,275,310,345].flatMap((h)=>[lch(.665,.034,h),lch(.765,.032,h)]);
const suits=(o,i)=>{const near=[o[i-1],o[i+1]].filter(Boolean).map((a)=>lab(ageTone(a))),all=o.filter((a,j)=>j!==i).map((a)=>lab(ageTone(a))),mid=[0,1,2].map((k)=>near.reduce((a,x)=>a+x[k],0)/(near.length||1));
  return DYES.map((c)=>{const x=lab(c);return [c,apart(x,mid)+near.reduce((a,y)=>a+Math.max(0,5.5-apart(x,y))*3,0)+all.reduce((a,y)=>a+Math.max(0,2.2-apart(x,y))*3,0)];}).sort((a,b)=>a[1]-b[1])[0][0];};
const BLANK=(shelf)=>({id:null,title:'',author:'',shelf:shelf||'rome',name:'',ageN:'',ageA:'',thN:'',age:'0',lang:'EN',lang2:'',tr:'',series:'',place:'',vols:'1',bind:'0',note:'',threads:[],kinds:[],err:'',sure:false});
// The choices of a page lie printed beneath the rail; the page parts to show them.
const choices=(c,rows)=>{const s=c.state;return {rows:s.say||s.sayL?rows:[],on:!!s.say,ref:c.sayRef,h:s.say?(s.H.say||0)+'px':'0px',o:s.say?1:0,v:s.say?'visible':'hidden',flip:()=>c.setState((o)=>({say:!o.say,sayL:true,...(o.say?{}:c.sayClears||{})}))};};
const row=(l,list,tabs)=>({l,list,tabs:tabs||[],hasTabs:!!tabs});
// "Legacy (3)" as a name and a number
const counted=(x)=>{const m=/^(.*) \((\d+)\)$/.exec(x);return m?{t:m[1],n:m[2]}:{t:x,n:''};};
class Component extends Page {
  constructor(p){super(p);
    this.state={W:1184,books:B.map((b,i)=>({b,t:SHORT[i]})),shelves:SHELVES,P:P.slice(),AO:AO0.slice(),drag:null,dye:null,after:null,T:T.slice(),TO:TO0.slice(),quotes:HERE.quotes,loans:HERE.loans,by:'own',order:'own',follow:[],gather:false,open:START,at:null,last:{},turn:0,qi:0,pen:0,out:false,q:'',H:{},
      wishes:HERE.wishes.map((w)=>wish([w.title||'',w.author||'',w.note,w.lang,w.shelf,w.period],w.id)),wishing:false,wd:{t:'',a:'',n:''},come:null,pressed:null,adding:false,ed:null,qf:null,lf:null,org:false,tab:'shelf',nw:'',say:null,sayL:null,sayTab:'thread',choose:null,dirty:0,later:false};
    this.rowEl={};this.innerEl={};this.refs_={};
    this.ro=new ResizeObserver((es)=>{const H={};let W=0;es.forEach((e)=>{const k=e.target.__k;if(k==='wall')W=Math.floor(e.target.clientWidth);else H[k]=e.target.offsetHeight;});this.setState((s)=>({H:{...s.H,...H},W:W||s.W}));});
    if(document.fonts)Promise.all(["400 40px 'EB Garamond'","italic 400 22px 'EB Garamond'"].map((f)=>document.fonts.load(f))).then(()=>{widths={};this.setState({});}).catch(()=>{});
    this.watch=(k,map)=>{const id=(map?'r:':'i:')+k;return this.refs_[id]||(this.refs_[id]=(el)=>{const m=map?this.rowEl:this.innerEl;if(m[k]&&m[k]!==el&&!map)this.ro.unobserve(m[k]);m[k]=el;if(el&&!map){el.__k=k;this.ro.observe(el);}});};
    this.wall=(el)=>{if(el&&el!==this.wallEl){this.wallEl=el;el.__k='wall';this.ro.observe(el);}};
    this.sayRef=this.watch('say');this.sayClears={org:false,adding:false,ed:null,dye:null};
    this.keys=(e)=>{if(e.key!=='Escape')return;const s=this.state;if(s.say)return this.setState({say:null});if(s.ed||s.qf||s.lf)this.setState({ed:null,qf:null,lf:null,adding:false});else this.setState({open:null,adding:false,wishing:false,org:false,choose:null});};
    // Another page may have sent us to a book, or to a fact worth following.
    let go='';try{go=sessionStorage.getItem('library-go')||'';sessionStorage.removeItem('library-go');}catch(e){}
    const L=(go||location.hash||'').replace(/^#/,'').split('&').map((x)=>/^(book|age|lang|thread|author|place|series|kind|bind)=(.*)$/.exec(x)).filter(Boolean),m=L[0];
    if(m){const v=decodeURIComponent(m[2]);this.state.open=null;if(m[1]==='book')this.gt=setTimeout(()=>this.show(/^a/.test(v)?v:Number(v)),650);else{this.state.follow=L.map((x)=>{const y=decodeURIComponent(x[2]);return {k:x[1],v:/^(age|thread|kind|bind)$/.test(x[1])&&y!==''?Number(y):y};});this.gt=setTimeout(()=>this.fly({gather:true}),900);}}}
  componentWillUnmount(){clearTimeout(this.wt);clearTimeout(this.pt);clearTimeout(this.gt);this.ro.disconnect();cancelAnimationFrame(this.raf);}
  // Every lasting change goes through here, so the reminder knows what is not yet backed up.
  keep(f,cb){this.setState((o)=>({...f(o),dirty:o.dirty+1,later:false}),cb);}
  name(k,v){const s=this.state;if(v==='')return NONEOF[k]||'';return k==='age'?s.P[v]:k==='thread'?s.T[v]:k==='lang'?langName(v):k==='kind'?KINDS[v]:k==='bind'?BIND[v]:k==='tr'?'Translated by '+v:k==='loan'?'Out on loan':k==='place'?'Set in '+v:v;}
  has(f,id){if(f.k==='loan')return !!this.state.loans[id];if(typeof id==='string'){return f.k==='author'&&A[+id.slice(1)][0]===f.v;}const l=FACTS[f.k][1](this.state.books[id].b);return f.v===''?!l.length:l.includes(f.v);}
  hit(id){const s=this.state,q=s.q.trim().toLowerCase();if(!s.follow.every((f)=>this.has(f,id)))return false;if(!q)return true;const b=typeof id==='string'?A[+id.slice(1)]:s.books[id].b;return (typeof id==='string'?b[0]+' '+b[1]:[b[1],b[2],b[7],b[8],b[9],b[10]].join(' ')).toLowerCase().includes(q);}
  follow(k,v){this.setState((o)=>{const on=o.follow.some((f)=>f.k===k&&f.v===v),follow=on?o.follow.filter((f)=>!(f.k===k&&f.v===v)):o.follow.concat({k,v});return {follow,q:'',gather:follow.length?o.gather:false};});}
  // The books travel from where they stood to where they will stand.
  fly(change){
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches,from=new Map();if(!still&&this.wallEl)this.wallEl.querySelectorAll('.v').forEach((e)=>{const r=e.getBoundingClientRect();if(!from.has(e.dataset.u))from.set(e.dataset.u,[r.left,r.top]);});
    this.setState(typeof change==='function'?change:{open:null,at:null,last:{},ed:null,qf:null,lf:null,...change},()=>{if(still)return;requestAnimationFrame(()=>{const H=innerHeight,lim=H*.9;let n=0;if(!this.wallEl)return;
      this.wallEl.querySelectorAll('.v').forEach((e)=>{const r=e.getBoundingClientRect(),o=from.get(e.dataset.u);if(r.bottom<-H*.4||r.top>H*1.4)return;let dx=0,dy=lim*.3,far=true;if(o){dx=o[0]-r.left;dy=o[1]-r.top;far=Math.abs(dy)>lim;dy=Math.max(-lim,Math.min(lim,dy));}if(Math.abs(dx)<1&&Math.abs(dy)<1)return;
        const op=getComputedStyle(e).opacity;e.animate([{transform:'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)',opacity:far?0:op},{opacity:op,offset:.55},{transform:'none',opacity:op}],{duration:950,delay:Math.min(n++*3,330),easing:'cubic-bezier(.3,.05,.12,1)',fill:'backwards'});});});});
  }
  find(id){if(typeof id==='string'&&id[0]==='w')return 'wish';for(const r of this.lay())if(r.bays.some((b)=>b.books.some((x)=>x.id===id)))return r.key;return null;}
  // Open a book: the shelf it stands on holds still under the eye while the others glide apart.
  show(id,key){
    const s=this.state;if(s.choose){this.setState((o)=>{const set=new Set(o.choose.set);if(typeof id==='number')set.has(id)?set.delete(id):set.add(id);return {choose:{...o.choose,set}};});return;}
    if(id===s.open&&(!key||!s.at||key===s.at)){this.setState({open:null,ed:null,qf:null,lf:null});return;}
    key=key||this.find(id);const el=this.rowEl[key],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const y0=el?el.getBoundingClientRect().top:0;
    this.setState((o)=>({open:id,at:key,last:{...o.last,[key]:id},turn:o.turn+1,qi:0,pen:0,out:false,adding:false,ed:null,qf:null,lf:null}));
    if(!el)return;cancelAnimationFrame(this.raf);const far=y0<-80||y0>innerHeight-160,T=still?1:far?1050:780,t0=performance.now();
    const step=(now)=>{const t=Math.min(1,(now-t0)/T),k=1-Math.pow(1-t,4),inner=this.innerEl[key],need=el.offsetHeight+(inner?inner.offsetHeight:0)+24,goal=Math.max(14,Math.min(y0,innerHeight-need)),want=y0+(goal-y0)*k;
      window.scrollBy(0,el.getBoundingClientRect().top-want);if(t<1)this.raf=requestAnimationFrame(step);};
    this.raf=requestAnimationFrame(step);
  }
  // The old quote fades, then the next is written: each word is drawn from left to right, one after
  // another at a steady hand, with a short breath at commas and a longer one at full stops.
  nextQuote(){clearTimeout(this.pt);this.setState({out:true});this.pt=setTimeout(()=>this.setState((o)=>({qi:o.qi+1,pen:o.pen+1,out:false})),200);}
  write(text){
    const w=text.split(/\s+/),pen=this.state.pen;if(!pen)return {words:w.map((t)=>({t:t+' ',s:{}})),end:0};
    const per=Math.min(17,3400/text.length),nm=pen%2?'wa':'wb';let at=60;
    return {words:w.map((t)=>{const d=Math.max(50,(t.length+1)*per),s={animation:nm+' '+Math.round(d*1.35)+'ms linear '+Math.round(at)+'ms backwards'};at+=d+(/[.!?:;]["”»]?$/.test(t)?150:/,$/.test(t)?80:0);return {t:t+' ',s};}),end:at};
  }
  alex(){return A.map((a,i)=>({id:'a'+i,g:'a'+i,u:'a'+i,w:this.state.W<700?22:27.5,h:176,c:['#68635f','#6d6864','#64605d','#6a6561','#6f6a65'][hash(a[1])%5],dark:1,down:1,t:fit(a[1],22),label:a[1]+', '+a[0]}));}
  spines(l){
    const out=[];l.forEach((i)=>{const e=this.state.books[i],b=e.b,vn=VOL(b[2]),h=hash(b[2].replace(/,?\s+vol\.?\s*[IVX]+\s*$/i,'')+b[1]),many=b[5]>1,set=many||!!vn,c=tone(b,h),cw=set?6.5:7.1,pad=set?46:26,ht=Math.max(162+(h>>>6)%62,Math.min(224,Math.ceil(e.t.length*cw+pad)));
      for(let v=0;v<b[5];v++)out.push({id:i,g:vn?b[1]+h:i,u:i+'-'+v,w:set?25:25+h%12,h:ht,c,t:fit(vn?e.t.replace(/,?\s+vol\.?\s*[IVX]+\s*$/i,''):e.t,Math.floor((ht-pad+2)/cw)),n:many?ROMAN(v+1):vn,down:/^EN/.test(b[6]||'EN'),label:b[2]+(many?', volume '+(v+1):'')+', '+b[1]});});
    return out;
  }
  sorted(l){
    const s=this.state,o=s.order,B_=(i)=>s.books[i].b,own=(i)=>s.shelves.findIndex((x)=>x[0]===B_(i)[0]),base=(x,y)=>own(x)-own(y)||x-y,rk=rankOf(s.AO),age=(i)=>rk(B_(i)[3]),cmp=(x,y)=>x.localeCompare(y,'de',{sensitivity:'base'}),bare=(t)=>t.replace(/^(The|A|An|Der|Die|Das|Le|La|Les|L’|L')\s*/,'');
    const hue=(i)=>{const [r,g,b]=tone(B_(i),hash(B_(i)[2].replace(/,?\s+vol\.?\s*[IVX]+\s*$/i,'')+B_(i)[1])).match(/\d+/g).map(Number),mx=Math.max(r,g,b),d=mx-Math.min(r,g,b)||1,h=mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4;return d<14?9+mx/255:h;};
    return l.slice().sort((x,y)=>(o==='author'?cmp(surname(B_(x)[1]),surname(B_(y)[1])):o==='title'?cmp(bare(B_(x)[2]),bare(B_(y)[2])):o==='age'?age(x)-age(y):o==='colour'?hue(x)-hue(y):0)||base(x,y));
  }
  // Which shelves there are, and what stands on them, for the way the library is arranged now.
  plan(){
    const s=this.state,all=s.books.map((e,i)=>i).filter((i)=>s.books[i].b),alex={sh:['alexandria',(s.shelves.find((x)=>x[0]==='alexandria')||SHELVES[10])[1],'Penguin Little Black Classics'],books:this.alex()};
    if(s.gather&&(s.follow.length||s.q.trim())){const l=this.sorted(all.filter((i)=>this.hit(i))),a=alex.books.filter((x)=>this.hit(x.id)),n=l.length+a.length;return n?[{sh:['gather','Gathered',num(n,'title')],books:this.spines(l).concat(a)}]:[];}
    if(s.by==='own')return s.shelves.map((sh)=>sh[0]==='alexandria'?alex:{sh,books:this.spines(this.sorted(all.filter((i)=>s.books[i].b[0]===sh[0])))});
    const g=new Map(),put=(k,i)=>{if(!g.has(k))g.set(k,[]);g.get(k).push(i);},get=s.by==='author'?(b)=>[surname(b[1]).normalize('NFD')[0].toUpperCase()]:FACTS[s.by][1];
    all.forEach((i)=>{const l=get(s.books[i].b);if(l.length)l.forEach((v)=>put(v,i));else put('',i);});
    if(s.by==='age')s.AO.forEach((a)=>{if(s.P[a]&&!g.has(a))g.set(a,[]);});if(s.by==='thread')s.TO.forEach((t)=>{if(s.T[t]&&!g.has(t))g.set(t,[]);});let keys=[...g.keys()].filter((k)=>k!=='');
    if(s.by==='series'){const one=keys.filter((k)=>g.get(k).length<2);keys=keys.filter((k)=>!one.includes(k));if(one.length){g.set('~',one.flatMap((k)=>g.get(k)));}}
    keys.sort(s.by==='age'?(a,b)=>s.AO.indexOf(a)-s.AO.indexOf(b):s.by==='thread'?(a,b)=>s.TO.indexOf(a)-s.TO.indexOf(b):s.by==='author'?(a,b)=>a.localeCompare(b):(a,b)=>g.get(b).length-g.get(a).length||String(this.name(s.by,a)).localeCompare(String(this.name(s.by,b))));
    if(g.has('~'))keys.push('~');if(g.has(''))keys.push('');
    const nm=(k)=>k==='~'?'Single volumes of a series':s.by==='author'?k:s.by==='place'&&k!==''?k:this.name(s.by,k);
    return keys.map((k)=>({sh:[s.by+':'+k,nm(k),g.get(k).length?num(g.get(k).length,'title'):'no books yet'],books:this.spines(this.sorted(g.get(k)))})).concat(s.by==='own'?[]:[alex]);
  }
  lay(){
    const W=this.state.W,GAP=30,PAD=46,K=.9,rows=[],sum=(l)=>l.reduce((a,b)=>a+b.w,0);
    const narrow=W<700,strict=/^(age|author|thread)$/.test(this.state.by),mk=(sh,books,part)=>{const m=Math.min(W,wide(sh[1],part?'continued':this.state.by==='own'?'':sh[2])+8);return {sh,books,part,least:Math.max(m,sum(books)*K+PAD),full:Math.max(m,sum(books)+PAD)};};
    const todo=this.plan().map((x)=>mk(x.sh,x.books,0));
    while(todo.length){
      let it=todo.shift(),part=0;
      if(it.least>W){
        // On a narrow screen, and for Alexandria, the books are spread evenly over the boards, and the
        // shelf keeps its lines to itself. On a wide one the last few may share a line with a neighbour.
        const even=narrow||it.sh[0]==='alexandria'||it.sh[0]==='gather',parts=even?spread(it.books,W-PAD):split(it.books,W-PAD);
        const last=even?null:parts.pop();parts.forEach((p)=>rows.push([mk(it.sh,p,part++)]));
        if(even)continue;it=mk(it.sh,last,part);
      }
      const row=[it];let used=it.least;
      for(let i=0;i<todo.length&&!(strict&&i);){const x=todo[i];if(used+GAP+x.least<=W&&(i===0||x.sh[0]!=='alexandria')){row.push(x);used+=GAP+x.least;todo.splice(i,1);}else i++;}
      rows.push(row);
    }
    return rows.map((r)=>{
      const room=W-GAP*(r.length-1),full=r.reduce((a,b)=>a+b.full,0),least=r.reduce((a,b)=>a+b.least,0),t=full>room?(room-least)/Math.max(1,full-least):1,heads=r.some((b)=>!b.part);
      return {key:r[0].sh[0]+'/'+r[0].part,heads,low:r.every((b)=>b.sh[0]==='alexandria'),bays:r.map((b)=>{const w=Math.floor(full>room?b.least+(b.full-b.least)*t:b.full+(room-full)*b.full/full);
        return {name:b.sh[1],blurb:b.part?'continued':b.sh[2]&&wide(b.sh[1],b.sh[2])+8<=w?b.sh[2]:'',wrap:wide(b.sh[1],'')+8>w?'normal':'nowrap',w,k:Math.min(1,(w-PAD)/Math.max(1,sum(b.books))),books:b.books};})};
    });
  }
  quoted(q){
    if(!q)return {words:[]};const {words,end}=this.write('“'+q[0].trim().replace(/^[„“"]|[”"]$/g,'')+'”'),pen=this.state.pen;
    return {words,qo:this.state.out?0:1,pa:pen?(pen%2?'fa':'fb')+' .5s ease '+Math.round(end+80)+'ms backwards':'none'};
  }
  startEdit(id){const b=this.state.books[id].b,known=!b[6]||LANG[b[6]];this.setState({ed:{id,title:b[2],author:b[1],shelf:b[0],name:'',ageN:'',ageA:'',thN:'',age:String(b[3]),lang:known?b[6]:'+',lang2:known?'':b[6],tr:b[7],series:b[9],place:b[10],vols:String(b[5]),bind:String(b[11]||0),note:b[8],threads:b[4].slice(),kinds:(b[12]||[]).slice(),err:'',sure:false},qf:null,lf:null});}
  saveBook(){
    const s=this.state,d=s.ed,t=d.title.trim();if(!t)return this.setState({ed:{...d,err:'Give the book its title first.'}});
    let sh=d.shelf,shelves=s.shelves;if(sh==='+'){sh='s'+Date.now();shelves=shelves.slice();const i=shelves.findIndex((x)=>x[0]==='alexandria');shelves.splice(i<0?shelves.length:i,0,[sh,d.name.trim()||'New shelf','']);}
    let {P,AO,T,TO}=s,age=Number(d.age),th=d.threads.slice();const aN=d.ageN.trim(),tN=d.thN.trim();
    if(d.age==='+'){if(!aN)return this.setState({ed:{...d,err:'Give the new age its name.'}});age=P.length;P=P.concat(aN);AO=AO.slice();const last=AO[AO.length-1],i=AO.indexOf(Number(d.ageA)||last)+1;AO.splice(d.ageA==='0'?0:i,0,age);AGEC[age]=suits(AO,AO.indexOf(age));}
    if(tN){let i=T.findIndex((x)=>x.toLowerCase()===tN.toLowerCase());if(i<0){i=T.length;T=T.concat(tN);TO=[i].concat(TO);}if(!th.includes(i))th.push(i);}
    const more={shelves,P,AO,T,TO};
    const b=[sh,d.author.trim()||'Unknown author',t,age,th.sort((x,y)=>x-y),Math.max(1,Math.min(60,parseInt(d.vols)||1)),d.lang==='+'?d.lang2.trim():d.lang,d.tr.trim(),d.note.trim(),d.series.trim(),d.place.trim(),Number(d.bind),d.kinds.slice()];
    if(d.id===null){const id=s.books.length;this.keep((o)=>({...more,books:o.books.concat({b,t:cut(t)[0].trim()}),adding:false,ed:null,open:null,follow:[],gather:false,q:''}),()=>setTimeout(()=>this.show(id),420));}
    else{const id=d.id;this.keep((o)=>({...more,books:o.books.map((e,i)=>i===id?{b,t:e.b[2]===t?e.t:cut(t)[0].trim()}:e),ed:null,open:null}),()=>setTimeout(()=>this.show(id),260));}
  }
  about(id){
    const s=this.state,alex=typeof id==='string',raw=alex?null:s.books[id].b;if(!alex&&!raw)return {facts:[],threads:[],acts:[],words:[],near:[],au:{}};
    const fact=(k,v)=>({name:this.name(k,v),on:s.follow.some((f)=>f.k===k&&f.v===v),pick:()=>this.follow(k,v)}),qs=s.quotes[id]||[],qi=s.qi%Math.max(1,qs.length),q=qs[qi],ln=s.loans[id];
    const split=(t)=>t.split(',').map((x)=>x.trim()).filter(Boolean),qf=s.qf&&s.qf.id===id&&{...s.qf,all:[...new Set(THEMES.concat(Object.values(s.quotes).flat().flatMap((x)=>split(x[3]||''))))].sort((a,b)=>a.localeCompare(b)).map((name)=>{const l=split(s.qf.th),on=l.includes(name);return {name,on,flip:()=>this.setState((o)=>({qf:{...o.qf,th:(on?l.filter((x)=>x!==name):l.concat(name)).join(', ')}}))};}),save:(e)=>{e.preventDefault();const f=s.qf;if(!f.t.trim())return;const x=[f.t.trim(),f.p.trim(),f.n.trim(),f.th];this.keep((o)=>{const l=(o.quotes[id]||[]).slice();if(f.i===null)l.push(x);else l[f.i]=[...x,l[f.i][4]];return {quotes:{...o.quotes,[id]:l},qf:null,qi:f.i===null?l.length-1:f.i,pen:o.pen+1};});},cancel:()=>this.setState({qf:null}),del:s.qf.i===null?null:()=>this.keep((o)=>({quotes:{...o.quotes,[id]:o.quotes[id].filter((x,j)=>j!==s.qf.i)},qf:null,qi:0})),
      ...Object.fromEntries([['onT','t'],['onP','p'],['onN','n'],['onTh','th']].map(([a,k])=>[a,(e)=>{const v=e.target.value;this.setState((o)=>({qf:{...o.qf,[k]:v}}));}]))};
    const lf=s.lf&&s.lf.id===id&&{...s.lf,onTo:(e)=>{const v=e.target.value;this.setState((o)=>({lf:{...o.lf,to:v}}));},onDate:(e)=>{const v=e.target.value;this.setState((o)=>({lf:{...o.lf,date:v}}));},cancel:()=>this.setState({lf:null}),save:(e)=>{e.preventDefault();const f=s.lf;this.keep((o)=>({loans:{...o.loans,[id]:{to:f.to.trim()||'someone',date:f.date}},lf:null}));}};
    const acts=[qs.length>1&&!qf&&{t:'Next quote',go:()=>this.nextQuote()},!qf&&{t:'Add a quote',go:()=>this.setState({qf:{id,i:null,t:'',p:'',n:'',th:''},lf:null})},q&&!qf&&{t:'Edit this quote',go:()=>this.setState({qf:{id,i:qi,t:q[0],p:q[1],n:q[2]||'',th:q[3]||''},lf:null})},!alex&&{t:'Edit the book',go:()=>this.startEdit(id)},ln?{t:'It is back',go:()=>this.keep((o)=>{const l={...o.loans};delete l[id];return {loans:l};})}:!lf&&{t:'Lend it',go:()=>this.setState({lf:{id,to:'',date:iso(new Date())},qf:null})},{t:'Close',go:()=>this.show(id)}].filter(Boolean);
    const base={pieces:(HERE.pieces[id]||[]).map((c)=>({t:c.t,go:()=>{try{sessionStorage.setItem('cabinet-go',c.id);}catch(e){}}})),qf:qf||null,lf:lf||null,lent:ln?'Lent to '+ln.to+(ln.date?' since '+day(ln.date):'')+'.':'',acts,hasQ:qs.length>0&&!qf,noQ:!qs.length&&!qf,...this.quoted(q),page:q?(q[1]?'Page '+q[1]:'')+(q[2]?(q[1]?', ':'')+q[2]:''):'',qs:q&&q[0].length>330?'22px':'27px'};
    if(alex){const i=+id.slice(1),a=A[i];return {...base,title:a[1],author:a[0],au:fact('author',a[0]),facts:[],plain:'Number '+(i+1)+' in Alexandria. Held apart from the classified shelves.',note:'',threads:[],nearHead:'No quote from this book yet',near:[]};}
    const b=raw,near=qs.length||!b[4].length?[]:s.books.map((e,i)=>{const o=e.b;if(!o)return {s:0};const sh=o[4].filter((t)=>b[4].includes(t)).length;return {i,e,s:i===id||!sh?0:sh/new Set([...o[4],...b[4]]).size+(o[3]===b[3]?.3:0)+(o[0]!==b[0]?.12:0)};}).filter((x)=>x.s).sort((x,y)=>y.s-x.s).slice(0,3);
    return {...base,title:b[2],author:b[1],au:fact('author',b[1]),note:b[8],facts:[b[3]&&fact('age',b[3]),b[6]&&fact('lang',b[6]),b[7]&&fact('tr',b[7]),b[9]&&fact('series',b[9]),b[10]&&fact('place',b[10]),b[11]&&fact('bind',b[11]),...(b[12]||[]).map((k)=>fact('kind',k))].filter(Boolean),plain:b[5]>1?Cap(word(b[5]))+' volumes':'',
      threads:b[4].map((t)=>fact('thread',t)),nearHead:near.length?'Closest on the same threads':'No quote from this book yet',near:near.map(({i,e})=>({t:cut(e.b[2])[0].trim(),a:e.b[1],pick:()=>this.show(i)}))};
  }
  // A book arrives: it drops into its hollow, rests there a moment, then goes to its shelf and opens.
  arrive(w){
    const t=w.t.trim(),put=(k)=>this.setState((o)=>({wishes:o.wishes.map((x)=>x.id===w.id?{...x,...k}:x)}));if(!t)return put({err:'Give it its title first.'});if(this.state.come)return;
    this.setState({come:w.id,open:null});clearTimeout(this.wt);
    this.wt=setTimeout(()=>{const id=this.state.books.length;this.keep((o)=>({books:o.books.concat({b:[w.shelf,w.a.trim()||'Unknown author',t,Number(w.period),[],1,w.l,'','','','',0,[]],t:cut(t)[0].trim()}),wishes:o.wishes.filter((x)=>x.id!==w.id),come:null,last:{...o.last,wish:null},follow:[],gather:false,q:''}),()=>setTimeout(()=>this.show(id),60));},matchMedia('(prefers-reduced-motion: reduce)').matches?300:1500);
  }
  awaited(q,act,nm){
    const s=this.state,l=s.wishes,on=typeof s.open==='string'&&s.open[0]==='w',cur=l.find((x)=>x.id===(on?s.open:s.last.wish)),same=(x)=>l.filter((y)=>!y.t.trim()&&y.a===x.a),NAMES=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
    const put=(x,k)=>(e)=>{const v=e.target.value;this.setState((o)=>({wishes:o.wishes.map((y)=>y.id===x.id?{...y,[k]:v,err:'',sure:false}:y)}));},set=(k)=>(e)=>{const v=e.target.value;this.setState((o)=>({wd:{...o.wd,[k]:v}}));};
    return {ref:this.watch('wish',true),inner:this.watch('wish'),addRef:this.watch('wadd'),small:l.length?(NAMES[l.length]||l.length)+(l.length===1?' book':' books'):'',none:!l.length,space:s.W<700?'13px':'20px',
      adding:s.wishing,addOpen:()=>this.setState((o)=>({wishing:!o.wishing,open:null,wd:{t:'',a:'',n:''}})),addH:s.wishing?(s.H.wadd||0)+'px':'0px',addO:s.wishing?1:0,addV:s.wishing?'visible':'hidden',t:s.wd.t,a:s.wd.a,n:s.wd.n,onT:set('t'),onA:set('a'),onN:set('n'),
      press:(e)=>{e.preventDefault();const d=s.wd;if(!d.t.trim()&&!d.a.trim())return;const id=Lib.uid('wish');this.keep((o)=>({wishes:o.wishes.concat(wish([d.t.trim(),d.a.trim(),d.n.trim()],id)),wishing:false,pressed:id}));},
      list:l.map((x)=>{const un=same(x),k=x.t.trim()?-1:un.indexOf(x),num=k>=0&&un.length>1?ROMAN(k+1):'',nameT=cut(x.t.trim()||x.a)[0].trim(),h=hash(nameT+x.a+num),pad=num?48:28,ht=Math.max(176+(h>>>6)%26,Math.min(226,Math.ceil(nameT.length*7.3+pad))),W=s.W<700?36:40,c=tone([0,0,0,Number(x.period)],h);
        return {on:s.open===x.id,label:(x.t.trim()?x.t+', '+x.a:x.a+(num?', awaited work '+num:''))+', awaited',t:fit(nameT,Math.floor((ht-pad)/7.2)),n:num,here:s.come===x.id,name:fit(nameT,Math.floor((ht-pad)/7.2)),pick:()=>this.show(x.id,'wish'),
          style:{width:W+h%5+'px',height:ht+'px',opacity:!act||(q&&(x.t+' '+x.a).toLowerCase().includes(q))?1:.34,animation:s.pressed===x.id?'press .9s ease .35s backwards':undefined},
          text:{...TEXT,color:'inherit',inset:num?'33px 0 12px':'12px 0',transform:'rotate(180deg)',textShadow:s.come===x.id?'none':'-1px -1px 0 rgba(255,255,255,.55)'},
          no:num?{position:'absolute',top:'12px',left:0,right:0,textAlign:'center',fontSize:'15px',lineHeight:1}:NONE,
          book:{position:'absolute',inset:'2px 2px 1px',borderRadius:'3px 3px 1px 1px',background:solid(c),color:'#2a2420',boxShadow:'6px 0 9px -4px rgba(78,66,52,.4),0 7px 8px -3px rgba(78,66,52,.36)',animation:'come .85s cubic-bezier(.3,1.05,.4,1) .3s backwards'}};}),
      gap:on?(s.H.wish||0)+'px':'0px',o:on?1:0,v:on?'visible':'hidden',has:!!cur,a1:nm+' .7s cubic-bezier(.16,1,.3,1) .08s backwards',a2:nm+' .7s cubic-bezier(.16,1,.3,1) .17s backwards',
      shelves:s.shelves.filter((x)=>x[0]!=='alexandria').map((x)=>({id:x[0],name:x[1]})),
      s:cur?{head:cur.t.trim()||'Title still unknown',a:cur.a,note:cur.note,t:cur.t,ph:'Write it here once you know it',shelf:cur.shelf,period:cur.period,err:cur.err,onT:put(cur,'t'),onShelf:put(cur,'shelf'),onPeriod:put(cur,'period'),arrive:(e)=>{e.preventDefault();this.arrive(cur);},dropWord:cur.sure?'Remove it for good':'Remove this wish',drop:()=>cur.sure?this.keep((o)=>({wishes:o.wishes.filter((x)=>x.id!==cur.id),open:null,last:{...o.last,wish:null}})):this.setState((o)=>({wishes:o.wishes.map((y)=>y.id===cur.id?{...y,sure:true}:y)}))}:{}};
  }
  line(k){const s=this.state;return k==='shelf'?s.shelves.map((x)=>x[0]):k==='age'?s.AO:s.TO.filter((t)=>s.T[t]);}
  // The rows of the list glide to their new places.
  glide(change){const at=(f)=>this.listEl&&this.listEl.querySelectorAll('[data-r]').forEach(f),was={};at((e)=>{was[e.dataset.r]=[e.offsetLeft,e.offsetTop];});
    this.setState(change,()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;at((e)=>{const o=was[e.dataset.r],dx=o?o[0]-e.offsetLeft:0,dy=o?o[1]-e.offsetTop:-18;if(dx||dy)e.animate([{transform:'translate('+dx+'px,'+dy+'px)',opacity:o?1:0},{transform:'none',opacity:1}],{duration:o?360:600,easing:'cubic-bezier(.2,.9,.22,1)'});});});}
  // A new order is settled: the books travel to where their shelf now stands.
  settle(k,l){const s=this.state,by=new Map(s.shelves.map((x)=>[x[0],x]));this.fly({drag:null,dirty:s.dirty+1,later:false,...(k==='shelf'?{shelves:l.map((v)=>by.get(v))}:k==='age'?{AO:l}:{TO:l})});}
  up(k,v){const l=this.line(k).slice(),i=l.indexOf(v);if(i<1)return;[l[i-1],l[i]]=[l[i],l[i-1]];const rows=()=>this.glide({drag:{k,v:null,l}});rows();setTimeout(()=>this.settle(k,l),380);}
  grab(e,k,v){
    if(e.button)return;e.preventDefault();const l0=this.line(k),mine=()=>[...this.listEl.querySelectorAll('[data-r]')].find((q)=>q.dataset.r===String(v)).getBoundingClientRect().top,y0=mine();
    // An open row of colours closes; the row under the finger stays under the finger.
    this.setState({drag:{k,v,l:l0.slice()},dye:null},()=>scrollBy(0,mine()-y0));
    const move=(ev)=>{const d=this.state.drag;if(!d||!this.listEl)return;if(ev.clientY<70)scrollBy(0,-14);else if(ev.clientY>innerHeight-70)scrollBy(0,14);
      const r=this.listEl.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top,rows=[...this.listEl.querySelectorAll('[data-r]')],cols=new Set(rows.map((q)=>q.offsetLeft)).size;
      const over=rows.findIndex((q)=>y>=q.offsetTop&&y<q.offsetTop+q.offsetHeight&&(cols<2||(x>=q.offsetLeft-30&&x<q.offsetLeft+q.offsetWidth+30))),to=over<0?(y<0?0:cols<2&&y>r.height?rows.length-1:-1):over,i=d.l.indexOf(v);
      if(to<0||to===i)return;const l=d.l.slice();l.splice(i,1);l.splice(to,0,v);this.glide({drag:{...d,l}});};
    const end=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',end);removeEventListener('pointercancel',end);const d=this.state.drag;if(!d)return;if(d.l.join()===l0.join())this.setState({drag:null});else this.settle(k,d.l);};
    addEventListener('pointermove',move);addEventListener('pointerup',end);addEventListener('pointercancel',end);
  }
  // Shelves, ages and threads can be renamed, added, emptied and filled; shelves and ages can be moved.
  tools(){
    const s=this.state,k=s.tab,cnt=(v)=>s.books.filter((e)=>e.b&&(k==='shelf'?e.b[0]===v:k==='age'?e.b[3]===v:e.b[4].includes(v))).length,phone=s.W<820,dg=s.drag&&s.drag.k===k?s.drag:null,line=dg?dg.l:this.line(k);
    const choose=(v,n)=>()=>{this.setState({choose:{k,v,name:n,set:new Set(k==='thread'?s.books.map((e,i)=>i).filter((i)=>s.books[i].b&&s.books[i].b[4].includes(v)):[])},org:false,open:null,follow:[],gather:false,q:''});};
    const sh=(v)=>s.shelves.find((x)=>x[0]===v),moves=(v,i)=>({grab:(e)=>this.grab(e,k,v),up:i?()=>this.up(k,v):null}),swap=(l,i,t)=>l.map((y,j)=>j===i?t:y);
    const list=k==='shelf'?line.map((v,i)=>({v,name:sh(v)[1],n:v==='alexandria'?A.length:cnt(v),alex:v==='alexandria',...moves(v,i),rename:(t)=>({shelves:s.shelves.map((y)=>y[0]===v?[y[0],t,y[2]]:y)}),drop:()=>({shelves:s.shelves.filter((y)=>y[0]!==v)})})):
      k==='age'?line.map((v,i)=>({v,name:s.P[v],n:cnt(v),age:true,...moves(v,i),rename:(t)=>({P:swap(s.P,v,t)}),drop:()=>({P:swap(s.P,v,''),AO:s.AO.filter((a)=>a!==v),after:null})})):
      line.map((v,i)=>({v,name:s.T[v],n:cnt(v),...moves(v,i),rename:(t)=>({T:swap(s.T,v,t)}),drop:()=>({T:swap(s.T,v,''),TO:s.TO.filter((a)=>a!==v)})}));
    const slab=(c,h,w,on)=>({flex:'none',width:w+'px',height:h+'px',border:0,padding:0,cursor:'pointer',borderRadius:'2px 2px 1px 1px',background:solid(c),boxShadow:on?'0 0 0 2px #dcd8d0,0 0 0 3.5px #6c4a3e':'3px 3px 5px -1px rgba(78,66,52,.42)'}),last=s.AO[s.AO.length-1],after=s.after===null||!(s.after===0||s.AO.includes(s.after))?last:s.after;
    return {on:s.org,flip:()=>this.setState((o)=>({org:!o.org,say:null,open:null,adding:false,ed:null,dye:null,...(!o.org&&/^(age|thread)$/.test(o.by)?{tab:o.by}:{})})),ref:this.watch('org'),listRef:this.listRef||(this.listRef=(el)=>{this.listEl=el;}),h:s.org?(s.H.org||0)+'px':'0px',o:s.org?1:0,v:s.org?'visible':'hidden',cols:phone||k==='age'?1:2,wide:k==='age'?'820px':'none',
      tabs:[['shelf','Shelves'],['age','Ages'],['thread','Threads']].map(([id,name])=>({name,on:k===id,go:()=>this.setState({tab:id,nw:'',dye:null})})),
      list:list.map((x)=>{const held=dg&&dg.v===x.v,d=x.age&&s.dye===x.v;return {id:String(x.v),nw:phone?(k==='age'?'1 1 calc(100% - 100px)':'1 1 calc(100% - 60px)'):'1 1 150px',name:x.name,label:'Name of '+x.name,n:x.n?num(x.n,'title'):'empty',up:x.up,grab:x.grab,rename:(e)=>{const t=e.target.value;this.setState({...x.rename(t),dirty:s.dirty+1,later:false});},choose:x.alex?null:choose(x.v,x.name),drop:x.n||x.alex?null:()=>this.keep(()=>x.drop()),
        s:{breakInside:'avoid',display:'flex',flexWrap:'wrap',alignItems:'center',gap:'0 16px',borderBottom:'1px solid '+(held?'transparent':'#c4bdb0'),position:'relative',zIndex:held?2:0,background:held?'#e5e1d9':'transparent',borderRadius:held?'8px':'0px',boxShadow:held?'0 10px 20px -6px rgba(78,66,52,.45),-4px -4px 10px rgba(255,255,255,.6)':'none',userSelect:dg?'none':undefined,transition:'background .25s ease,box-shadow .25s ease'},
        dye:x.age?()=>this.setState({dye:d?null:x.v}):null,dyeing:!!d,dyeL:'Colour of '+x.name,sw:x.age?slab(ageTone(x.v),30,20,d):{},
        dyes:d?[...new Set((x.v<TONE.length?[TONE[x.v]]:[]).concat(DYES))].map((c,i)=>({on:c===ageTone(x.v),label:'Colour '+(i+1),s:slab(c,44+(i*7)%5*3,phone?21:24,c===ageTone(x.v)),go:()=>{AGEC[x.v]=c;this.keep(()=>({}));}})):[]};}),
      first:this.firstRef||(this.firstRef=(el)=>{this.orgEl=el;}),newWord:k==='shelf'?'A new shelf':k==='age'?'A new age':'A new thread',nw:s.nw,onNw:(e)=>this.setState({nw:e.target.value}),isAge:k==='age',after:String(after),onAfter:(e)=>this.setState({after:Number(e.target.value)}),afters:[{id:'0',name:'Nothing, it is the first'}].concat(s.AO.map((a)=>({id:String(a),name:s.P[a]}))),
      add:(e)=>{e.preventDefault();const t=s.nw.trim();if(!t)return;const more={nw:'',dirty:s.dirty+1,later:false};
        if(k==='thread')return this.glide({T:s.T.concat(t),TO:[s.T.length].concat(s.TO),...more});
        if(k==='age'){const v=s.P.length,o=s.AO.slice(),i=after?o.indexOf(after)+1:0;o.splice(i,0,v);AGEC[v]=suits(o,i);return this.glide({P:s.P.concat(t),AO:o,after:v,...more});}
        const l=s.shelves.slice(),i=l.findIndex((x)=>x[0]==='alexandria');l.splice(i<0?l.length:i,0,['s'+Date.now(),t,'']);this.glide({shelves:l,...more});}};
  }
  chosen(){
    const c=this.state.choose,l=[...c.set],n=l.length;this.fly((o)=>({choose:null,open:null,at:null,last:{},dirty:o.dirty+1,later:false,by:c.k==='shelf'?'own':o.by,books:o.books.map((e,i)=>{if(!e.b)return e;const b=e.b.slice();if(c.k==='thread'){const has=b[4].includes(c.v);if(has===c.set.has(i))return e;b[4]=has?b[4].filter((t)=>t!==c.v):b[4].concat(c.v).sort((x,y)=>x-y);}else{if(!c.set.has(i))return e;b[c.k==='shelf'?0:3]=c.v;}return {...e,b};})}));
  }
  renderVals(){
    const s=this.state,q=s.q.trim().toLowerCase(),act=s.follow.length>0||!!q,rows=this.lay(),nm=s.turn%2?'ra':'rb',C=s.choose;
    const contains=(r)=>!!r&&r.bays.some((b)=>b.books.some((x)=>x.id===s.open)),eff=s.open===null?null:(rows.find((r)=>r.key===s.at&&contains(r))||rows.find(contains)||{}).key;
    const live=s.books.map((e,i)=>i).filter((i)=>s.books[i].b),hits=act?live.filter((i)=>this.hit(i)).length+(s.follow.every((f)=>f.k==='author'||f.k==='loan')?A.filter((a,i)=>this.hit('a'+i)).length:0):0;
    const D=s.ed,setD=(k)=>(e)=>{const v=e.target.value;this.setState((o)=>({ed:{...o.ed,[k]:v,err:'',sure:false}}));},flip=(k,v)=>()=>this.setState((o)=>({ed:{...o.ed,[k]:o.ed[k].includes(v)?o.ed[k].filter((x)=>x!==v):o.ed[k].concat(v)}}));
    const langs=[...new Set(live.map((i)=>s.books[i].b[6]).concat(Object.keys(LANG)))].filter(Boolean),opts=(k)=>{const c=new Map();live.forEach((i)=>FACTS[k][1](s.books[i].b).forEach((v)=>c.set(v,(c.get(v)||0)+1)));return [...c.entries()].filter(([v,n])=>n>1||/^(lang|age|thread)$/.test(k)).sort((a,b)=>k==='age'?s.AO.indexOf(a[0])-s.AO.indexOf(b[0]):k==='thread'?s.TO.indexOf(a[0])-s.TO.indexOf(b[0]):b[1]-a[1]).map(([v,n])=>({id:k+'='+v,name:(k==='place'?v:this.name(k,v))+' ('+n+')'}));};
    const F=D?{...D,on:Object.fromEntries(['title','author','shelf','name','age','lang','lang2','tr','series','place','vols','bind','note','ageN','ageA','thN'].map((k)=>[k,setD(k)])),isNew:D.shelf==='+',otherL:D.lang==='+',shelves:s.shelves.filter((x)=>x[0]!=='alexandria').map((x)=>({id:x[0],name:x[1]})).concat({id:'+',name:'A new shelf'}),ages:[0].concat(s.AO).map((i)=>({id:String(i),name:i?s.P[i]:'Across the ages'})).concat({id:'+',name:'A new age'}),isAge:D.age==='+',ageA:D.ageA||String(s.AO[s.AO.length-1]),afters:[{id:'0',name:'Nothing, it is the first'}].concat(s.AO.map((a)=>({id:String(a),name:s.P[a]}))),langs:[{id:'',name:'Not noted'}].concat(langs.map((l)=>({id:l,name:langName(l).replace(/^In /,'')})),{id:'+',name:'Another'}),binds:BIND.map((x,i)=>({id:String(i),name:x||'Not noted'})),
      threads:s.TO.filter((i)=>s.T[i]).map((i)=>({name:s.T[i],on:D.threads.includes(i),flip:flip('threads',i)})),kinds:KINDS.map((name,i)=>({name,on:D.kinds.includes(i),flip:flip('kinds',i)})),word:D.id===null?'Put it on the shelf':'Save',editing:D.id!==null,delWord:D.sure?((s.quotes[D.id]||[]).length?'Delete it and its '+((s.quotes[D.id]||[]).length>1?'quotes':'quote'):'Delete it for good'):'Delete the book',
      save:(e)=>{e.preventDefault();this.saveBook();},cancel:()=>this.setState({ed:null,adding:false}),del:()=>{if(!D.sure)return this.setState({ed:{...D,sure:true}});const id=D.id;this.keep((o)=>({books:o.books.map((e,i)=>i===id?{b:null,t:''}:e),ed:null,open:null,last:{}}));}}:{on:{}};
    const M=Lib.meta,savedOn=M.saved?iso(new Date(M.saved)):'',since=M.saved?Math.round((new Date(iso(new Date())+'T12:00:00')-new Date(savedOn+'T12:00:00'))/864e5):-1,set=[s.by!=='own'&&{name:'By '+BYS.find((x)=>x[0]===s.by)[1],drop:()=>this.fly({by:'own'})},s.order!=='own'&&{name:'In '+ORDERS.find((x)=>x[0]===s.order)[1],drop:()=>this.fly({order:'own'})}].filter(Boolean).map((x)=>({...x,label:'Undo: '+x.name})),fol=(act||set.length>0&&!s.say)&&!C;
    return {wish:this.awaited(q,act||!!C,nm),keys:this.keys,wall:this.wall,q:s.q,onQ:(e)=>this.setState({q:e.target.value,...(e.target.value?{}:{gather:s.follow.length?s.gather:false})}),
      say:choices(this,(()=>{const G=[...Object.keys(FACTS).filter((k)=>k!=='tr').map((k)=>({id:k,name:FACTS[k][0],list:opts(k)})).filter((g)=>g.list.length),{id:'loan',name:'Loans',list:[{id:'loan=1',name:'Out on loan ('+Object.keys(s.loans).length+')'}]}],bare=(t)=>t.replace(/^In (?=[A-Z])/,''),F=s.follow,g=G.find((x)=>x.id===s.sayTab)||G[0];
        return [row('Shelves by',BYS.map(([id,t])=>({t:Cap(t),on:s.by===id,go:()=>{if(s.by!==id)this.fly({by:id,gather:false});}}))),row('Books by',ORDERS.map(([id,t])=>({t:Cap(t.replace('order of ','').replace('its own order','their own order')),on:s.order===id,go:()=>{if(s.order!==id)this.fly({order:id});}}))),
          row('Follow',g.list.map((o)=>{const [,k,x]=/^(\w+)=(.*)$/.exec(o.id),v=/^(age|thread|kind|bind|loan)$/.test(k)?Number(x):x,c=counted(o.name);return {t:bare(c.t),n:c.n,on:F.some((y)=>y.k===k&&y.v===v),go:()=>this.follow(k,v)};}),G.map((x)=>({t:x.name,on:x===g,go:()=>this.setState({sayTab:x.id})})))];})()),
      places:[...new Set(live.map((i)=>s.books[i].b[10]).filter(Boolean))].sort(),
      
      folRef:this.watch('fol'),folH:fol?(s.H.fol||0)+'px':'0px',folO:fol?1:0,folV:fol?'visible':'hidden',
      fol:{say:!act?'Arranged':Cap(num(hits,'title'))+(s.follow.length?' on ':' found.'),some:act&&hits>0,end:act?'Let go':'Back to my shelves',list:!act?set:s.follow.map((f)=>({name:this.name(f.k,f.v),label:'Stop following '+this.name(f.k,f.v),drop:()=>s.gather?this.fly((o)=>{const l=o.follow.filter((x)=>x!==f);return {follow:l,gather:l.length?o.gather:false,open:null,last:{}};}):this.follow(f.k,f.v)})),word:s.gather?'Send them back to their shelves':'Gather them on one shelf',gather:()=>this.fly({gather:!s.gather}),clear:()=>this.fly(act?{follow:[],q:'',gather:false}:{by:'own',order:'own'})},
      org:this.tools(),more:{word:s.gather||C||s.org?'':s.by==='own'?'Add a shelf':s.by==='age'?'Add an age':s.by==='thread'?'Add a thread':'',go:()=>{this.setState({org:true,tab:s.by==='own'?'shelf':s.by,open:null,adding:false,ed:null,dye:null,nw:''});const still=matchMedia('(prefers-reduced-motion: reduce)').matches;setTimeout(()=>{scrollTo({top:0,behavior:still?'auto':'smooth'});setTimeout(()=>{const e=this.orgEl;if(e)e.focus({preventScroll:true});},still?0:900);},60);}},adding:s.adding,addRef:this.watch('add'),addH:s.adding?(s.H.add||0)+'px':'0px',addO:s.adding?1:0,addV:s.adding?'visible':'hidden',addOpen:()=>this.setState((o)=>({adding:!o.adding,say:null,ed:o.adding?null:BLANK(),open:null,org:false})),F,close:()=>this.setState({open:null}),
      periodOptions:[0].concat(s.AO).map((i)=>({id:String(i),name:i?s.P[i]:'Across the ages'})),none:B.length?'':'x',nothing:act&&!hits&&!C&&s.follow.length>0,
      keep:{say:(since<0?(M.dirty||B.length?'Not backed up yet.':''):since>0?'Last backed up on '+day(savedOn)+', '+num(since,'day')+' ago.':'Backed up today.')+(M.dirty&&since>=0?' '+Cap(num(M.dirty,'change'))+' since.':''),go:async()=>{try{if(await Backup.save())this.setState({later:false});}catch(e){console.error(e);App.say('The backup could not be made. '+(e.message||''));}},restore:()=>App.open(),text:()=>Backup.saveText(),later:()=>{Lib.meta.hush=M.dirty+10;Lib.noteMeta();this.setState({later:true});},
        // It speaks up after a week, or after ten changes, and then leaves you in peace for ten more.
        due:!C&&M.dirty>0&&M.dirty>=(M.hush||0)&&(M.dirty>=10||since>=7||since<0&&M.dirty>=5)&&!s.later&&s.open===null&&!s.adding&&!s.org&&!s.come&&!s.say?Cap(num(M.dirty,'change'))+' not yet backed up.':''},
      pickBar:C?{say:'Touch the books that belong '+(C.k==='shelf'?'on ':C.k==='age'?'to the age ':'to the thread ')+C.name+'. '+Cap(num(C.set.size,'title'))+' chosen.',done:()=>this.chosen(),cancel:()=>this.setState({choose:null})}:null,
      rows:rows.map((r,n)=>{
        const on=r.key===eff,id=on?s.open:s.last[r.key],has=id!==undefined&&id!==null&&(typeof id==='string'||!!(s.books[id]&&s.books[id].b)),form=on&&!!D&&D.id===id&&D.id!==null;
        // Boards of one shelf sit close together with small inner corners, and round off where they part.
        const up=r.heads||(rows[n-1]&&rows[n-1].key===eff)?'16px':'4px',dn=!rows[n+1]||rows[n+1].heads||on?'16px':'4px';
        return {ref:this.watch(r.key,true),inner:this.watch(r.key),top:n?(r.heads?'40px':'7px'):'16px',rad:up+' '+up+' '+dn+' '+dn,heads:r.heads,h:r.low?'218px':'264px',gap:on?(s.H[r.key]||0)+'px':'0px',o:on?1:0,v:on?'visible':'hidden',form,has:has&&!form,s:has?this.about(id):{facts:[],threads:[],acts:[],words:[],near:[],au:{}},
          a1:nm+' .7s cubic-bezier(.16,1,.3,1) .08s backwards',a2:nm+' .7s cubic-bezier(.16,1,.3,1) .17s backwards',
          bays:r.bays.map((b)=>({...b,w:b.w+'px',books:b.books.map((x,i)=>{
            const sel=C?C.set.has(x.id):on&&x.id===s.open,hit=C?sel:!act||this.hit(x.id),first=b.books[i-1]?.id!==x.id,end=b.books[i+1]?.id!==x.id,ln=s.loans[x.id];
            return {on:sel,u:x.u,c:ln?'v lent':'v',label:x.label+(ln?', lent to '+ln.to:''),t:x.t||'',n:x.n||'',pick:()=>this.show(x.id,r.key),
              style:{width:(x.w*b.k).toFixed(2)+'px',height:x.h+'px',borderRadius:'3px 3px 1px 1px',background:ln?'#cbc5b9':solid(x.c),zIndex:sel?2:1,translate:sel?'0 -15px':undefined,marginLeft:sel&&first&&!C?'7px':0,marginRight:sel&&end&&!C?'7px':0,opacity:hit?1:.34,filter:hit?undefined:'grayscale(1) brightness(1.16)',
                boxShadow:sel?'0 20px 13px -8px rgba(78,66,52,.42),7px 4px 14px -3px rgba(78,66,52,.4)':x.w<14?'2px 0 4px -2px rgba(78,66,52,.4),0 6px 7px -3px rgba(78,66,52,.34)':'6px 0 9px -4px rgba(78,66,52,.4),0 7px 8px -3px rgba(78,66,52,.36)'},
              text:x.t?{...TEXT,...(x.n?{fontSize:'15.2px'}:{}),...(x.dark&&!ln?{color:'#f3efe7',fontSize:'15.2px'}:{}),inset:x.n?'31px 0 11px':'11px 0',transform:x.down?undefined:'rotate(180deg)'}:NONE,no:x.n?{position:'absolute',top:'10px',left:0,right:0,textAlign:'center',fontSize:x.n.length>3?'11.5px':x.n.length>2?'13px':'14.5px',whiteSpace:'nowrap',lineHeight:1,color:'#2a2420'}:NONE};})}))};})};
  }
}
return Component;
};

Pages.define('shelves', { css, template, make, keeps: ["books", "shelves", "P", "T", "AO", "TO", "quotes", "loans", "wishes", "dirty"], save: (s) => Lib.fromShelves(s) });
})();
