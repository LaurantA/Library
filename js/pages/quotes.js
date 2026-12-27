// Quotes: one lies open, a different one every day, and the others beneath it.
(function () {

const css = String.raw`
.pg button,.pg input,.pg select,.pg textarea{font:inherit;color:inherit}
.pg a{color:inherit;text-decoration:none}.pg a:hover{text-decoration:underline;text-underline-offset:5px}
.pg :focus-visible{outline:2px solid #6c4a3e;outline-offset:3px}
.pg ::placeholder{color:#5f5a52;opacity:1;font-style:italic}
.tx{border:0;background:transparent;padding:0;min-height:44px;cursor:pointer;text-align:left;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
.pk{min-height:38px;border:0;border-radius:19px;padding:0 16px;margin:0 8px 8px 0;background:#dfdbd3;cursor:pointer;box-shadow:3px 3px 7px rgba(105,94,78,.3),-3px -3px 7px rgba(255,255,255,.8);transition:box-shadow .3s ease,background .3s ease}
.pg .pk{font-size:18px}.pk[aria-pressed=true]{background:#cfc9be;box-shadow:inset 3px 3px 6px rgba(95,84,68,.45),inset -2px -2px 5px rgba(255,255,255,.7)}
.up[aria-expanded=true]{background:#d5d1c8;box-shadow:inset 3px 3px 7px rgba(105,94,78,.38),inset -3px -3px 7px rgba(255,255,255,.8)}
.up{transition:box-shadow .35s ease,background .35s ease;height:44px;border:0;border-radius:22px;padding:0 24px;background:#dfdbd3;cursor:pointer;box-shadow:5px 5px 12px rgba(105,94,78,.32),-5px -5px 12px rgba(255,255,255,.85)}
.sel{height:44px;border:0;border-radius:22px;padding:0 16px;background:#d5d1c8;box-shadow:inset 3px 3px 7px rgba(105,94,78,.34),inset -3px -3px 7px rgba(255,255,255,.75)}
.ln{display:block;width:100%;box-sizing:border-box;height:44px;border:0;border-bottom:1px solid #2a2724;border-radius:0;background:transparent;padding:0}
.pg .ln{font-style:normal}
.gap{overflow:hidden;margin:0 -16px;padding:0 16px;transition:height .78s cubic-bezier(.2,.9,.22,1)}
.in{transition:opacity .3s ease,visibility .8s}
.out{transition:opacity .2s ease}
.slip{display:block;width:100%;box-sizing:border-box;break-inside:avoid;border:0;border-radius:3px;padding:24px 28px 20px;margin:0 0 26px;text-align:left;cursor:pointer;background:#e5e1d9;box-shadow:-5px -6px 14px rgba(255,255,255,.75),7px 9px 18px -3px rgba(98,86,70,.36),0 1px 1px rgba(98,86,70,.14);transition:box-shadow .6s ease,background .6s ease,translate .5s cubic-bezier(.16,1,.3,1)}
.slip:hover{translate:0 -3px}
.slip[aria-current=true]{background:#d3cec5;border-radius:6px;box-shadow:inset 6px 7px 14px rgba(98,86,70,.36),inset -5px -6px 12px rgba(255,255,255,.7);translate:none}
textarea{display:block;width:100%;box-sizing:border-box;border:0;background:transparent;padding:0;resize:none;field-sizing:content;outline-offset:8px}
@keyframes wa{from{mask:linear-gradient(90deg,#000 36%,transparent 64%) 100% 0/300% 100%}to{mask:linear-gradient(90deg,#000 36%,transparent 64%) 0 0/300% 100%}}
@keyframes wb{from{mask:linear-gradient(90deg,#000 36%,transparent 64%) 100% 0/300% 100%}to{mask:linear-gradient(90deg,#000 36%,transparent 64%) 0 0/300% 100%}}
@keyframes fa{from{opacity:0}}
@keyframes fb{from{opacity:0}}
@keyframes la{0%{opacity:0;transform:translateY(-34px)}70%{opacity:1}}
@keyframes lb{0%{opacity:0;transform:translateY(-34px)}70%{opacity:1}}
@media (prefers-reduced-motion:reduce){.gap,.in,.out,.slip{transition:none}.pg *{animation:none!important}}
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
<div class="pg" onKeyDown="{{ keys }}" style="min-height:100vh; box-sizing:border-box; background:#dcd8d0; color:#2a2724; font-family:'EB Garamond',serif; font-size:20px; line-height:1.4; padding:32px clamp(16px,6.4vw,88px) 80px; font-variant-numeric:oldstyle-nums">
  <header class="rail">
    <nav aria-label="Pages"><a class="tab" href="#/shelves">Shelves</a><a class="tab" href="#/map">Map</a><a class="tab" href="#/quotes" aria-current="page">Quotes</a><a class="tab" href="#/journal">Journal</a><a class="tab" href="#/cabinet">Cabinet</a><a class="tab" href="#/figures">Figures</a></nav>
    <div class="tools">
      <label class="find"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#5f5a52" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="7.6" cy="7.6" r="5.6"></circle><path d="M11.8 11.8 16.4 16.4"></path></svg><input value="{{ q }}" onChange="{{ onQ }}" aria-label="Find a quote" placeholder="Find a quote"></label>
      <button type="button" class="key" onClick="{{ say.flip }}" aria-expanded="{{ say.on }}" aria-label="{{ say.label }}" style="font-style:{{ say.fs }}">{{ say.word }}</button>
      <button type="button" class="key add" onClick="{{ add }}">Add a quote</button>
    </div>
  </header>
  <div class="gap" style="height:{{ say.h }}"><div ref="{{ say.ref }}" class="in" style="opacity:{{ say.o }}; visibility:{{ say.v }}"><div class="arr">
    <sc-for list="{{ say.rows }}" as="r"><div class="arow"><span class="al">{{ r.l }}</span><div style="min-width:0">
      <sc-if value="{{ r.hasTabs }}"><div class="ops tabs"><sc-for list="{{ r.tabs }}" as="t"><button type="button" class="op" onClick="{{ t.go }}" aria-pressed="{{ t.on }}">{{ t.t }}</button></sc-for></div></sc-if>
      <div class="ops"><sc-for list="{{ r.list }}" as="o"><button type="button" class="op" onClick="{{ o.go }}" aria-pressed="{{ o.on }}">{{ o.t }}<span class="n">{{ o.n }}</span></button></sc-for></div>
    </div></div></sc-for>
    <div class="sub"><button type="button" class="tx" onClick="{{ tp.flip }}">Edit themes</button></div>
  </div></div></div>
  <datalist id="books"><sc-for list="{{ all }}" as="o"><option value="{{ o }}"></option></sc-for></datalist>

  <div class="gap" style="height:{{ tp.h }}"><div ref="{{ tp.ref }}" class="in" style="opacity:{{ tp.o }}; visibility:{{ tp.v }}; padding:24px 4px 6px">
    <form onSubmit="{{ tp.add }}" style="display:flex; flex-wrap:wrap; align-items:flex-end; gap:0 24px; margin-bottom:18px"><label style="flex:0 1 320px; font-style:italic">A new theme<input class="ln" value="{{ tp.nw }}" onChange="{{ tp.onNw }}"></label><button type="submit" class="tx">Add</button><button type="button" class="tx" onClick="{{ tp.flip }}">Done</button></form>
    <div style="columns:{{ cols }}; column-gap:64px"><sc-for list="{{ tp.list }}" as="x"><form onSubmit="{{ x.save }}" style="break-inside:avoid; display:flex; flex-wrap:wrap; align-items:center; gap:0 16px; border-bottom:1px solid #c4bdb0"><input value="{{ x.t }}" onChange="{{ x.on }}" aria-label="{{ x.label }}" style="flex:{{ x.w }}; min-width:0; height:46px; border:0; background:transparent; padding:0"><span style="font-style:italic; font-size:18px">{{ x.n }}</span><sc-if value="{{ x.word }}"><button type="submit" class="tx" style="font-size:18px">{{ x.word }}</button></sc-if><button type="button" class="tx" onClick="{{ x.choose }}" style="font-size:18px">Choose quotes</button><button type="button" class="tx" onClick="{{ x.drop }}" style="font-size:18px">{{ x.dropWord }}</button></form></sc-for></div>
  </div></div>

  <main id="s" ref="{{ wall }}">
    <section ref="{{ sheet }}" aria-label="The open quote" style="display:{{ sheetOn }}; margin-top:36px; background:#e5e1d9; border-radius:3px; box-shadow:-9px -10px 24px rgba(255,255,255,.75),14px 18px 38px -4px rgba(98,86,70,.34),0 1px 1px rgba(98,86,70,.16); padding:{{ pad }}">
      <div class="gap" style="height:{{ formH }}">
        <div ref="{{ formRef }}" class="in" style="opacity:{{ formO }}; visibility:{{ formV }}">
          <form onSubmit="{{ save }}" style="padding-bottom:20px">
            <textarea value="{{ f.t }}" onChange="{{ f.onT }}" aria-label="The passage" placeholder="The passage, word for word" style="min-height:130px; font-size:34px; line-height:1.32"></textarea>
            <div style="display:flex; flex-wrap:wrap; gap:16px 34px; margin-top:22px">
              <label style="flex:3 1 260px; font-style:italic">Book<input class="ln" list="books" value="{{ f.b }}" onChange="{{ f.onB }}" placeholder="Title or author"></label>
              <label style="flex:1 1 80px; font-style:italic">Page<input class="ln" value="{{ f.p }}" onChange="{{ f.onP }}"></label>
              <label style="flex:2 1 190px; font-style:italic">Note<input class="ln" value="{{ f.n }}" onChange="{{ f.onN }}"></label>
              <label style="flex:2 1 190px; font-style:italic">Themes<input class="ln" value="{{ f.th }}" onChange="{{ f.onTh }}" placeholder="Touch or write"></label>
              <div style="flex:1 1 100%"><sc-for list="{{ f.all }}" as="t"><button type="button" class="pk" onClick="{{ t.flip }}" aria-pressed="{{ t.on }}">{{ t.name }}</button></sc-for></div>
            </div>
            <p role="status" style="margin:10px 0 0; font-style:italic">{{ f.err }}</p>
            <div style="display:flex; flex-wrap:wrap; gap:0 26px"><button type="submit" class="tx">Keep this quote</button><button type="button" class="tx" onClick="{{ f.cancel }}">Cancel</button><sc-if value="{{ f.editing }}"><button type="button" class="tx" onClick="{{ f.del }}">{{ f.delWord }}</button></sc-if></div>
          </form>
        </div>
      </div>
      <div class="gap" style="height:{{ pageH }}">
        <div ref="{{ pageRef }}" class="in" style="opacity:{{ pageO }}; visibility:{{ pageV }}">
          <sc-if value="{{ any }}">
            <blockquote lang="{{ c.lang }}" class="out" style="margin:0; padding-left:.42em; max-width:960px; font-size:{{ c.fs }}; line-height:1.3; letter-spacing:-.004em; text-wrap:pretty; text-indent:-.42em; opacity:{{ c.o }}"><sc-for list="{{ c.words }}" as="w"><span style="{{ w.s }}">{{ w.t }}</span></sc-for></blockquote>
            <div style="display:flex; flex-wrap:wrap; align-items:flex-end; gap:22px 60px; margin-top:38px">
              <div class="out" style="flex:1 1 320px; min-width:0; opacity:{{ c.o }}"><div style="animation:{{ c.fade }}">
                <p style="margin:0; font-size:26px; line-height:1.25">{{ c.a }}</p>
                <p style="margin:4px 0 0; font-style:italic">{{ c.m }}</p>
                <div style="display:flex; flex-wrap:wrap; gap:0 24px; margin-top:4px"><sc-for list="{{ c.th }}" as="t"><button type="button" class="tx" onClick="{{ t.pick }}">{{ t.name }}</button></sc-for></div>
              </div></div>
              <a class="out" href="{{ c.link.href }}" onClick="{{ c.link.go }}" title="Open it on its shelf" style="flex:0 1 auto; max-width:100%; text-decoration:none; opacity:{{ c.o }}"><span style="{{ c.book }}">{{ c.t }}</span></a>
            </div>
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:14px 26px; margin-top:34px; padding:0 0 14px 6px"><button type="button" class="up" onClick="{{ next }}" style="background:#e8e4dc">Next quote</button><button type="button" class="tx" onClick="{{ edit }}">Edit</button></div>
          </sc-if>
        </div>
      </div>
    </section>

    <div style="display:flex; flex-wrap:wrap; align-items:baseline; gap:0 26px; padding:52px 4px 18px">
      <h2 style="margin:0; font-weight:400; font-size:40px; line-height:1.15; letter-spacing:-.01em">{{ head }} <span style="font-size:22px; font-style:italic; letter-spacing:0">{{ small }}</span></h2>
      <sc-if value="{{ filt }}"><button type="button" class="tx" onClick="{{ clear }}">Show every quote</button></sc-if>
    </div>
    <div style="columns:{{ cols }}; column-gap:30px; margin:0 -12px; padding:8px 12px 20px">
      <sc-for list="{{ slips }}" as="x"><button type="button" class="slip" lang="{{ x.lang }}" onClick="{{ x.pick }}" aria-current="{{ x.on }}" aria-pressed="{{ x.pr }}"><span style="display:block; font-size:23px; line-height:1.36; text-wrap:pretty; opacity:{{ x.o }}; transition:opacity .6s ease">{{ x.t }}</span><span style="display:block; margin-top:12px; font-size:19px; font-style:italic">{{ x.m }}</span></button></sc-for>
    </div>
    <sc-if value="{{ none }}"><p style="margin:0 4px; font-style:italic">{{ none }}</p></sc-if>
    <sc-if value="{{ pickSay }}"><div role="status" style="position:fixed; left:50%; bottom:22px; translate:-50% 0; z-index:9; width:max-content; max-width:calc(100vw - 32px); box-sizing:border-box; display:flex; flex-wrap:wrap; align-items:center; gap:0 24px; padding:4px 26px; border-radius:26px; background:#e5e1d9; box-shadow:0 12px 26px -6px rgba(78,66,52,.5),0 1px 2px rgba(78,66,52,.25)"><span>{{ pickSay }}</span><button type="button" class="tx" onClick="{{ pickDone }}">Done</button><button type="button" class="tx" onClick="{{ pickStop }}">Cancel</button></div></sc-if>
  </main>
</div>
`;

// Everything below is made afresh each time the page is opened.
const make = () => {
const QS=Lib.quoteData(),TODAY=Math.floor(Date.now()/864e5);
const NUM=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'],num=(n,w)=>(NUM[n]||n)+' '+w+(n===1?'':'s');
const list=(s)=>String(s).split(',').map((x)=>x.trim()).filter(Boolean),line=(i)=>{const b=bookAt(i);return b[2]+', '+b[1];},IDS=B.map((b,i)=>i).concat(A.map((a,i)=>'a'+i)),LINES=IDS.map(line);
const seek=(v)=>{v=v.trim();if(!v)return -1;const e=LINES.indexOf(v);if(e>=0)return IDS[e];const h=LINES.map((l,i)=>i).filter((i)=>LINES[i].toLowerCase().includes(v.toLowerCase()));return h.length===1||h.length&&LINES[h[0]].toLowerCase().startsWith(v.toLowerCase())?IDS[h[0]]:-1;};
const LG={DE:'de',FR:'fr',SQ:'sq',LA:'la'};
// Quotation marks follow the language of the book.
const marked=(q)=>{const l=bookAt(q.b)[6],t=q.t.replace(/^[“„«"]+(?=[^“„«"]*$)|["]+$/g,'');return /^[“„«]/.test(t)?t:l==='DE'||l==='SQ'?'„'+t+'“':l==='FR'?'« '+t+' »':'“'+t+'”';};
const BLANK=()=>({id:null,t:'',b:'',p:'',n:'',th:'',err:'',sure:false});
const toShelf=(i)=>({href:'#/shelves?book='+i,go:()=>{try{sessionStorage.setItem('library-go','book='+i);}catch(e){}}});
// The choices of a page lie printed beneath the rail; the page parts to show them.
const choices=(c,rows)=>{const s=c.state;return {rows:s.say||s.sayL?rows:[],on:!!s.say,ref:c.sayRef,h:s.say?(s.H.say||0)+'px':'0px',o:s.say?1:0,v:s.say?'visible':'hidden',flip:()=>c.setState((o)=>({say:!o.say,sayL:true,...(o.say?{}:c.sayClears||{})}))};};
const row=(l,list,tabs)=>({l,list,tabs:tabs||[],hasTabs:!!tabs});
// "Legacy (3)" as a name and a number
const counted=(x)=>{const m=/^(.*) \((\d+)\)$/.exec(x);return m?{t:m[1],n:m[2]}:{t:x,n:''};};
class Component extends Page {
  constructor(p){super(p);
    this.state={W:1184,Q:QS,cur:QS.length?QS[TODAY%QS.length].id:'',pen:0,out:false,q:'',theme:'',form:false,ex:THEMES.slice(),say:null,sayL:null,tp:false,nw:'',dr:{},sure:'',ch:null,f:BLANK(),H:{}};
    this.ro=new ResizeObserver((es)=>{const H={};let W=0;es.forEach((e)=>{const k=e.target.__k;if(k==='wall')W=Math.floor(e.target.clientWidth);else H[k]=e.target.offsetHeight;});this.setState((s)=>({H:{...s.H,...H},W:W||s.W}));});
    const watch=(k)=>{let c;return (el)=>{if(c&&c!==el)this.ro.unobserve(c);c=el;if(el){el.__k=k;this.ro.observe(el);}};};
    this.wall=watch('wall');this.formRef=watch('form');this.tpRef=watch('tp');this.sayRef=watch('say');this.sayClears={tp:false};this.pageRef=watch('page');this.sheet=(el)=>{this.sheetEl=el;};
    this.keys=(e)=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='Escape')this.setState((s)=>s.say?{say:null}:{form:false,tp:false,ch:null});if(e.key==='ArrowRight'&&!this.state.form){e.preventDefault();this.turn(1);}if(e.key==='ArrowLeft'&&!this.state.form){e.preventDefault();this.turn(-1);}};}
  componentWillUnmount(){this.ro.disconnect();clearTimeout(this.pt);cancelAnimationFrame(this.raf);}
  seen(s=this.state){const q=s.q.trim().toLowerCase();return s.Q.filter((x)=>(!s.theme||x.th.includes(s.theme))&&(!q||(x.t+' '+x.n+' '+x.th.join(' ')+' '+line(x.b)).toLowerCase().includes(q)));}
  // The old quote fades, then the chosen one is written, word after word, as if by hand.
  open(id){if(id===this.state.cur&&!this.state.form)return;clearTimeout(this.pt);this.setState({out:true,form:false});this.pt=setTimeout(()=>this.setState((o)=>({cur:id,pen:o.pen+1,out:false})),200);}
  turn(n){const l=this.seen(),i=l.findIndex((x)=>x.id===this.state.cur);if(l.length)this.open(l[(i+n+l.length)%l.length].id);}
  rise(){const el=this.sheetEl;if(!el)return;cancelAnimationFrame(this.raf);const y0=el.getBoundingClientRect().top;if(y0>=0&&y0<innerHeight*.4)return;const T=matchMedia('(prefers-reduced-motion: reduce)').matches?1:800,t0=performance.now();
    const step=(now)=>{const t=Math.min(1,(now-t0)/T),k=1-Math.pow(1-t,4);window.scrollBy(0,el.getBoundingClientRect().top-(y0+(28-y0)*k));if(t<1)this.raf=requestAnimationFrame(step);};this.raf=requestAnimationFrame(step);}
  write(text){
    const w=text.split(/\s+/),pen=this.state.pen;if(!pen)return {words:w.map((t)=>({t:t+' ',s:{}})),end:0};
    const per=Math.min(17,3400/text.length),nm=pen%2?'wa':'wb';let at=60;
    return {words:w.map((t)=>{const d=Math.max(50,(t.length+1)*per),s={animation:nm+' '+Math.round(d*1.35)+'ms linear '+Math.round(at)+'ms backwards'};at+=d+(/[.!?:;]["”»“’]?$/.test(t)?150:/,$/.test(t)?80:0);return {t:t+' ',s};}),end:at};
  }
  save(){
    const s=this.state,f=s.f,b=seek(f.b),err=(m)=>this.setState({f:{...f,err:m}});if(!f.t.trim())return err('Write the passage first.');if(b===-1)return err('Choose a book from the library.');
    const x={id:f.id||Lib.uid('quote'),b,t:f.t.trim(),p:f.p.trim(),n:f.n.trim(),th:list(f.th)};this.setState((o)=>({Q:f.id?o.Q.map((y)=>y.id===f.id?x:y):[x].concat(o.Q),q:'',theme:''}));this.open(x.id);
  }
  renderVals(){
    const s=this.state,narrow=s.W<760,l=this.seen(),x=s.Q.find((y)=>y.id===s.cur)||l[0]||s.Q[0],count={},set=(k)=>(e)=>{const v=e.target.value;this.setState((o)=>({f:{...o.f,[k]:v,err:''}}));};
    s.Q.forEach((y)=>y.th.forEach((t)=>{count[t]=(count[t]||0)+1;}));
    const meta=(y)=>[y.p&&'Page '+y.p,y.n].filter(Boolean).join('. '),pickT=(t)=>()=>this.setState({theme:t,q:''}),filt=!!s.theme||!!s.q.trim();let c={words:[],th:[],link:{}};
    if(x){const b=bookAt(x.b),text=marked(x),{words,end}=this.write(text),n=text.length,h=hash(b[2]+b[1]),fs=narrow?(n<160?30:n<330?26:23):(n<130?48:n<260?42:n<400?35:30),v=s.pen%2,dark=b[0]==='alexandria',col=dark?ALEX:tone(b,h),t=fit(shortAt(x.b),30),w=Math.max(260,Math.min(400,t.length*11+90));
      c={words,link:toShelf(x.b),o:s.out?0:1,fs:fs+'px',lang:LG[b[6]]||'en',a:b[1],m:meta(x),t,th:x.th.map((k)=>({name:k,pick:pickT(k)})),fade:s.pen?(v?'fa':'fb')+' .6s ease '+Math.round(end+80)+'ms backwards':'none',
        book:{display:'block',position:'relative',width:w+'px',maxWidth:'100%',boxSizing:'border-box',height:(44+h%10)+'px',lineHeight:(44+h%10)+'px',textAlign:'center',padding:'0 18px',overflow:'hidden',whiteSpace:'nowrap',fontSize:'22px',borderRadius:'2px 4px 4px 2px',color:dark?'#f3efe7':'#2a2420',animation:s.pen?(v?'la':'lb')+' .7s cubic-bezier(.3,1.1,.4,1) .12s backwards':'none',
          background:'linear-gradient(90deg,rgba(255,255,255,.3),transparent 4%,transparent 97%,rgba(74,60,46,.12)),linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.05) 40%,rgba(74,60,46,.2)),'+col,boxShadow:'9px 11px 15px -5px rgba(78,66,52,.45),0 3px 4px -2px rgba(78,66,52,.36)'}};}
    const show=!s.form&&!!x,F=s.f,all=[...new Set(Object.keys(count).concat(s.ex))].sort((a,b)=>a.localeCompare(b)),ch=s.ch;
    // Themes can be added, renamed, joined, given to quotes and taken away.
    const swap=(from,to)=>this.setState((o)=>({Q:o.Q.map((y)=>({...y,th:[...new Set(y.th.flatMap((t)=>t===from?(to?[to]:[]):[t]))]})),ex:[...new Set(o.ex.flatMap((t)=>t===from?(to?[to]:[]):[t]))],dr:{},sure:'',theme:o.theme===from?to:o.theme}));
    const tp={on:s.tp,ref:this.tpRef,h:s.tp?(s.H.tp||0)+'px':'0px',o:s.tp?1:0,v:s.tp?'visible':'hidden',flip:()=>this.setState((o)=>({tp:!o.tp,say:null,form:false,dr:{},sure:''})),nw:s.nw,onNw:(e)=>this.setState({nw:e.target.value}),
      add:(e)=>{e.preventDefault();const t=s.nw.trim();if(t)this.setState((o)=>({ex:all.includes(t)?o.ex:o.ex.concat(t),nw:''}));},
      list:all.map((t)=>{const d=t in s.dr?s.dr[t]:t,to=d.trim(),n=count[t]||0,has=to&&to!==t;return {t:d,label:'Name of '+t,w:narrow?'1 1 calc(100% - 110px)':'1 1 120px',n:n?num(n,'quote'):'no quotes yet',on:(e)=>{const v=e.target.value;this.setState((o)=>({dr:{...o.dr,[t]:v},sure:''}));},word:!has?'':all.includes(to)?'Join with '+to:'Rename',save:(e)=>{e.preventDefault();if(has)swap(t,to);},
        choose:()=>this.setState({ch:{t,set:s.Q.filter((y)=>y.th.includes(t)).map((y)=>y.id)},tp:false,form:false,theme:'',q:'',dr:{},sure:''}),dropWord:s.sure===t?'Yes, remove':'Remove',drop:()=>n&&s.sure!==t?this.setState({sure:t}):swap(t,'')};})};
    return {keys:this.keys,wall:this.wall,sheet:this.sheet,formRef:this.formRef,pageRef:this.pageRef,q:s.q,onQ:(e)=>this.setState({q:e.target.value,theme:''}),theme:s.theme,
      tp,pickSay:ch?'Touch the quotes that belong to '+ch.t+'. '+(ch.set.length?num(ch.set.length,'quote').replace(/^./,(c)=>c.toUpperCase()):'None')+' chosen.':'',pickStop:()=>this.setState({ch:null}),pickDone:()=>this.setState((o)=>({Q:o.Q.map((y)=>{const has=y.th.includes(ch.t),want=ch.set.includes(y.id);return has===want?y:{...y,th:want?y.th.concat(ch.t):y.th.filter((t)=>t!==ch.t)};}),ex:o.ex.includes(ch.t)?o.ex:o.ex.concat(ch.t),ch:null,theme:ch.set.length?ch.t:''})),
      say:{...choices(this,[row('Follow',[{t:'Every theme',on:!s.theme,go:()=>this.setState({theme:'',q:''})}].concat(Object.keys(count).sort((a,b)=>count[b]-count[a]||a.localeCompare(b)).map((t)=>({t,n:String(count[t]),on:s.theme===t,go:pickT(t)}))))]),word:s.theme||'Themes',fs:s.theme?'italic':'normal',label:'Follow a theme'+(s.theme?': '+s.theme:''),on:!!s.say||s.tp,...(s.tp?{flip:tp.flip}:{})},all:s.form?LINES:[],
      add:()=>{this.setState({form:true,tp:false,ch:null,f:BLANK()});this.rise();},edit:()=>this.setState({form:true,f:{id:x.id,t:x.t,b:line(x.b),p:x.p,n:x.n,th:x.th.join(', '),err:'',sure:false}}),
      pad:narrow?'34px 24px 20px':'64px 84px 40px',formH:s.form?(s.H.form||0)+'px':'0px',formO:s.form?1:0,formV:s.form?'visible':'hidden',pageH:show?(s.H.page?s.H.page+'px':'auto'):'0px',pageO:show?1:0,pageV:show?'visible':'hidden',any:!!x,c,next:()=>this.turn(1),
      f:{...F,all:all.map((name)=>{const l=list(F.th),on=l.includes(name);return {name,on,flip:()=>this.setState((o)=>({f:{...o.f,th:(on?l.filter((t)=>t!==name):l.concat(name)).join(', ')}}))};}),onT:set('t'),onB:set('b'),onP:set('p'),onN:set('n'),onTh:set('th'),editing:!!F.id,cancel:()=>this.setState({form:false}),delWord:F.sure?'Delete it for good':'Delete',del:()=>F.sure?this.setState((o)=>{const Q=o.Q.filter((y)=>y.id!==F.id);return {Q,cur:Q[0]?Q[0].id:'',form:false};}):this.setState({f:{...F,sure:true}})},
      save:(e)=>{e.preventDefault();this.save();},head:s.theme||(s.q.trim()?'“'+s.q.trim()+'”':'Every quote'),small:num(l.length,'quote'),filt,clear:()=>this.setState({q:'',theme:''}),
      cols:narrow?1:2,slips:l.map((y)=>{const on=ch?!ch.set.includes(y.id):!!x&&y.id===x.id;return {on:on&&!ch?'true':'false',pr:ch?!on:undefined,lang:LG[bookAt(y.b)[6]]||'en',o:on?.42:1,t:marked(y),m:shortAt(y.b)+(y.p?', page '+y.p:''),pick:()=>{if(ch)return this.setState((o)=>({ch:{...o.ch,set:o.ch.set.includes(y.id)?o.ch.set.filter((i)=>i!==y.id):o.ch.set.concat(y.id)}}));this.open(y.id);this.rise();}};}),none:l.length?'':s.Q.length?'Nothing found.':'No quotes yet.',sheetOn:s.Q.length||s.form?'block':'none'};
  }
}
return Component;
};

Pages.define('quotes', { css, template, make, keeps: ["Q", "ex"], save: (s) => Lib.fromQuotes(s) });
})();
