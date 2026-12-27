// Journal: what is being read, what was read, and what was noted on the way.
(function () {

const css = String.raw`
.pg button,.pg input,.pg select,.pg textarea{font:inherit;color:inherit}
.pg a{color:inherit;text-decoration:none}.pg a:hover{text-decoration:underline;text-underline-offset:5px}
.pg :focus-visible{outline:2px solid #6c4a3e;outline-offset:3px}
.pg ::placeholder{color:#5f5a52;opacity:1;font-style:italic}
.tx{border:0;background:transparent;padding:0;min-height:44px;cursor:pointer;text-align:left;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
.up{height:44px;border:0;border-radius:22px;padding:0 24px;background:#dfdbd3;cursor:pointer;box-shadow:5px 5px 12px rgba(105,94,78,.32),-5px -5px 12px rgba(255,255,255,.85)}
.ln{display:block;width:100%;box-sizing:border-box;height:44px;border:0;border-bottom:1px solid #2a2724;border-radius:0;background:transparent;padding:0}
.pg .ln{font-style:normal}
.b{flex:none;position:relative;border:0;padding:0;cursor:pointer;transition:translate .55s cubic-bezier(.16,1,.3,1),box-shadow .55s ease,opacity .5s ease,filter .5s ease}
.b.st:hover{translate:0 -6px}.b.fl:hover{translate:8px 0}
.gap{overflow:hidden;margin:0 -16px;padding:0 16px;transition:height .78s cubic-bezier(.2,.9,.22,1)}
.in{transition:opacity .3s ease,visibility .8s}
.book p{margin:0;text-align:justify;hyphens:auto;text-wrap:pretty}
.book p+p{text-indent:1.4em}
textarea{display:block;width:100%;box-sizing:border-box;border:0;background:transparent;padding:0;resize:none;field-sizing:content;outline-offset:8px}
@keyframes ra{from{opacity:0;transform:translateY(18px)}}
@keyframes rb{from{opacity:0;transform:translateY(18px)}}
@keyframes land{0%{opacity:0;transform:translateY(-70px)}70%{opacity:1}}
@media (max-width:760px){.book p{text-align:left;hyphens:manual}}
@media (prefers-reduced-motion:reduce){.b,.gap,.in{transition:none}.pg *{animation:none!important}}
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
    <nav aria-label="Pages"><a class="tab" href="#/shelves">Shelves</a><a class="tab" href="#/map">Map</a><a class="tab" href="#/quotes">Quotes</a><a class="tab" href="#/journal" aria-current="page">Journal</a><a class="tab" href="#/cabinet">Cabinet</a><a class="tab" href="#/figures">Figures</a></nav>
    <div class="tools">
      <label class="find"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#5f5a52" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="7.6" cy="7.6" r="5.6"></circle><path d="M11.8 11.8 16.4 16.4"></path></svg><input value="{{ q }}" onChange="{{ onQ }}" aria-label="Find an entry" placeholder="Find an entry"></label>
      <button type="button" class="key" onClick="{{ startOpen }}" aria-expanded="{{ starting }}">Start a book</button>
      <button type="button" class="key add" onClick="{{ writeOpen }}">Write an entry</button>
    </div>
  </header>
  <datalist id="books"><sc-for list="{{ all }}" as="o"><option value="{{ o }}"></option></sc-for></datalist>

  <div class="gap" style="height:{{ startH }}">
    <div ref="{{ startRef }}" class="in" style="padding:30px 4px 10px; opacity:{{ startO }}; visibility:{{ startV }}">
      <form onSubmit="{{ startSave }}" style="display:flex; flex-wrap:wrap; gap:18px 34px; align-items:flex-end">
        <label style="flex:3 1 280px; font-style:italic">Which book<input class="ln" list="books" value="{{ sb }}" onChange="{{ onSb }}" placeholder="Title or author" style="font-size:28px"></label>
        <label style="flex:1 1 150px; font-style:italic">Begun on<input class="ln" type="date" value="{{ sd }}" onChange="{{ onSd }}"></label>
        <div style="display:flex; gap:24px"><button type="submit" class="tx">Lay it on the pile</button><button type="button" class="tx" onClick="{{ startOpen }}">Cancel</button></div>
        <p role="status" style="flex:1 1 100%; margin:0; font-style:italic">{{ sErr }}</p>
      </form>
    </div>
  </div>

  <main id="s" ref="{{ wall }}">
    <sc-for list="{{ rows }}" as="row">
      <div>
        <div ref="{{ row.ref }}" style="padding-top:{{ row.top }}; display:flex; gap:28px">
          <sc-for list="{{ row.bays }}" as="bay">
            <section aria-label="{{ bay.name }}" style="flex:{{ bay.flex }}; min-width:0; display:flex; flex-direction:column">
              <h2 style="margin:0; padding:0 4px 10px; font-weight:400; font-size:40px; line-height:1.1; letter-spacing:-.01em">{{ bay.name }} <span style="font-size:22px; font-style:italic; letter-spacing:0">{{ bay.small }}</span></h2>
              <sc-for list="{{ bay.boards }}" as="bd">
                <div style="{{ bd.style }}">
                  <sc-for list="{{ bd.books }}" as="b"><button type="button" class="{{ b.c }}" onClick="{{ b.pick }}" aria-label="{{ b.label }}" aria-expanded="{{ b.on }}" title="{{ b.label }}" style="{{ b.style }}"><span style="{{ b.text }}">{{ b.t }}</span><span style="{{ b.side }}">{{ b.n }}</span><span aria-hidden="true" style="{{ b.ribbon }}"></span></button></sc-for>
                  <sc-if value="{{ bd.empty }}"><p style="margin:auto; font-style:italic; text-align:center; padding:0 20px">{{ bd.empty }}</p></sc-if>
                </div>
              </sc-for>
            </section>
          </sc-for>
        </div>
        <div class="gap" style="height:{{ row.gap }}">
          <div ref="{{ row.inner }}" class="in" style="opacity:{{ row.o }}; visibility:{{ row.v }}">
            <sc-if value="{{ row.has }}">
              <div style="display:flex; flex-wrap:wrap; gap:22px 64px; padding:32px 4px 14px">
                <div style="flex:1 1 340px; min-width:0; animation:{{ row.a1 }}">
                  <h3 style="margin:0; font-weight:400; font-size:42px; line-height:1.1; letter-spacing:-.008em; text-wrap:balance">{{ row.s.t }}</h3>
                  <p style="margin:8px 0 0; font-size:24px; font-style:italic">{{ row.s.a }}</p>
                  <p style="margin:14px 0 0; text-wrap:pretty">{{ row.s.story }}</p>
                  <div style="display:flex; flex-wrap:wrap; gap:0 26px; margin-top:8px"><sc-for list="{{ row.s.acts }}" as="x"><button type="button" class="tx" onClick="{{ x.go }}">{{ x.t }}</button></sc-for><a class="tx" href="{{ row.s.link.href }}" onClick="{{ row.s.link.go }}" style="display:inline-flex; align-items:center; text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:5px">Open it on its shelf</a></div>
                </div>
                <div style="flex:1 1 340px; min-width:0; animation:{{ row.a2 }}">
                  <sc-for list="{{ row.s.reads }}" as="r">
                    <div style="display:flex; flex-wrap:wrap; gap:10px 28px; padding-bottom:14px">
                      <label style="flex:0 1 160px; font-style:italic">Begun<input class="ln" type="date" value="{{ r.from }}" onChange="{{ r.onFrom }}"></label>
                      <sc-if value="{{ r.done }}"><label style="flex:0 1 160px; font-style:italic">{{ r.word }}<input class="ln" type="date" value="{{ r.to }}" onChange="{{ r.onTo }}"></label></sc-if>
                    </div>
                  </sc-for>
                </div>
              </div>
            </sc-if>
          </div>
        </div>
      </div>
    </sc-for>

    <section ref="{{ page }}" aria-label="Entries" style="margin-top:44px; background:#e5e1d9; border-radius:3px; box-shadow:-9px -10px 24px rgba(255,255,255,.75),14px 18px 38px -4px rgba(98,86,70,.34),0 1px 1px rgba(98,86,70,.16); padding:{{ sheetPad }}">
      <div class="gap" style="height:{{ formH }}">
        <div ref="{{ formRef }}" class="in" style="opacity:{{ formO }}; visibility:{{ formV }}">
          <form onSubmit="{{ save }}" style="display:flex; flex-wrap:wrap; gap:18px 0; padding-bottom:40px; margin-bottom:36px; border-bottom:1px solid #bdb6aa">
            <div style="flex:none; width:{{ margin }}"><label style="font-style:italic">Date<input class="ln" type="date" value="{{ f.date }}" onChange="{{ f.onDate }}" style="width:148px"></label></div>
            <div style="flex:1 1 300px; min-width:0; max-width:720px">
              <div style="display:flex; flex-wrap:wrap; gap:14px 28px">
                <label style="flex:3 1 240px; font-style:italic">Book<input class="ln" list="books" value="{{ f.book }}" onChange="{{ f.onBook }}" placeholder="Title or author" style="font-size:24px"></label>
                <label style="flex:1 1 110px; font-style:italic">Pages<input class="ln" value="{{ f.pages }}" onChange="{{ f.onPages }}" placeholder="34–78" style="font-size:24px"></label>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:0 24px"><sc-for list="{{ f.open }}" as="o"><button type="button" class="tx" onClick="{{ o.pick }}">{{ o.t }}</button></sc-for></div>
              <textarea value="{{ f.text }}" onChange="{{ f.onText }}" aria-label="Notes" placeholder="What you read, what struck you, what it connects to." style="margin-top:20px; min-height:150px; font-size:21px; line-height:1.46"></textarea>
              <sc-for list="{{ f.quotes }}" as="x">
                <div style="margin-top:20px; padding-top:20px; border-top:1px solid #bdb6aa">
                  <textarea value="{{ x.quote }}" onChange="{{ x.onQuote }}" aria-label="Quote" placeholder="The passage, word for word" style="min-height:76px; font-size:27px; line-height:1.38"></textarea>
                  <div style="display:flex; flex-wrap:wrap; gap:12px 28px; margin-top:12px">
                    <label style="flex:0 1 90px; font-style:italic">Page<input class="ln" value="{{ x.page }}" onChange="{{ x.onPage }}"></label>
                    <label style="flex:2 1 180px; font-style:italic">Note<input class="ln" value="{{ x.note }}" onChange="{{ x.onNote }}"></label>
                    <label style="flex:2 1 180px; font-style:italic">Themes<input class="ln" value="{{ x.themes }}" onChange="{{ x.onThemes }}" placeholder="Legacy, Culture"></label>
                    <button type="button" class="tx" onClick="{{ x.drop }}" style="align-self:flex-end">Remove</button>
                  </div>
                </div>
              </sc-for>
              <label style="display:block; margin-top:18px; font-style:italic">Tags<input class="ln" value="{{ f.tags }}" onChange="{{ f.onTags }}"></label>
              <p role="status" style="margin:10px 0 0; font-style:italic">{{ f.err }}</p>
              <div style="display:flex; flex-wrap:wrap; gap:0 26px"><button type="submit" class="tx">Keep this entry</button><button type="button" class="tx" onClick="{{ f.addQuote }}">Add a quote</button><button type="button" class="tx" onClick="{{ f.cancel }}">Cancel</button><sc-if value="{{ f.editing }}"><button type="button" class="tx" onClick="{{ f.del }}">{{ f.delWord }}</button></sc-if></div>
            </div>
          </form>
        </div>
      </div>

      <sc-if value="{{ note }}"><div style="display:flex; flex-wrap:wrap; align-items:baseline; gap:0 24px; margin:-8px 0 26px"><p style="margin:0; font-style:italic">{{ note }}</p><button type="button" class="tx" onClick="{{ noteGo }}">{{ noteWord }}</button></div></sc-if>

      <sc-for list="{{ months }}" as="m">
        <section style="padding-top:{{ m.top }}">
          <h2 style="margin:0 0 26px; font-weight:400; font-size:40px; line-height:1.1; letter-spacing:-.01em">{{ m.name }}</h2>
          <sc-for list="{{ m.list }}" as="e">
            <article style="display:flex; flex-wrap:wrap; gap:6px 0; padding-bottom:42px; animation:{{ e.a }}">
              <div style="flex:none; width:{{ margin }}; display:{{ e.dd }}; align-items:baseline; gap:10px"><span style="font-size:58px; line-height:.8; letter-spacing:-.02em">{{ e.day }}</span><span style="font-style:italic; margin-left:{{ e.gap }}">{{ e.week }}</span></div>
              <div class="book" lang="en" style="flex:1 1 300px; min-width:0; max-width:720px; font-size:21px; line-height:1.46">
                <h3 style="margin:0 0 8px; font-weight:400; font-size:24px; line-height:1.25"><button type="button" onClick="{{ e.go }}" style="border:0; background:transparent; padding:0; cursor:pointer; font-style:italic; text-align:left">{{ e.t }}</button>{{ e.pp }}</h3>
                <sc-for list="{{ e.ps }}" as="p"><p>{{ p }}</p></sc-for>
                <sc-for list="{{ e.qs }}" as="x">
                  <blockquote style="margin:24px 0 6px"><div style="font-size:27px; line-height:1.38; text-wrap:pretty; text-indent:-.42em">{{ x.t }}</div><div style="margin-top:8px; font-size:19px; font-style:italic">{{ x.m }}</div></blockquote>
                </sc-for>
                <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0 24px; margin-top:4px; font-size:19px"><sc-for list="{{ e.tags }}" as="t"><button type="button" class="tx" onClick="{{ t.pick }}">{{ t.name }}</button></sc-for><button type="button" class="tx" onClick="{{ e.edit }}">Edit</button></div>
              </div>
            </article>
          </sc-for>
        </section>
      </sc-for>
      <sc-if value="{{ blank }}"><div style="min-height:260px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center"><p style="margin:0; font-size:30px; font-style:italic">{{ blank }}</p><button type="button" class="tx" onClick="{{ writeOpen }}">Write an entry</button></div></sc-if>
    </section>
  </main>
</div>
`;

// Everything below is made afresh each time the page is opened.
const make = () => {
const iso=(d)=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),today=()=>iso(new Date());
const say=(d,o)=>new Date(d+'T12:00:00').toLocaleDateString('en-GB',o),LONG={day:'numeric',month:'long',year:'numeric'};
const days=(a,b)=>Math.max(0,Math.round((new Date((b||today())+'T12:00:00')-new Date(a+'T12:00:00'))/864e5));
const NUM=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'],num=(n,w,ws)=>(NUM[n]||n)+' '+(n===1?w:ws||w+'s');
const list=(s)=>String(s).split(',').map((x)=>x.trim()).filter(Boolean);
// Every book of the library can be read: the shelves by their number, Alexandria as "a" and its number.
const bookOf=(id)=>typeof id==='string'?{t:A[+id.slice(1)][1],a:A[+id.slice(1)][0],s:A[+id.slice(1)][1],c:ALEX,dark:1,h:hash(A[+id.slice(1)][1])}:(()=>{const b=B[id],h=hash(b[2].replace(/,?\s+vol\.?\s*[IVX]+\s*$/i,'')+b[1]);return {t:b[2],a:b[1],s:SHORT[id],c:tone(b,h),h};})();
const IDS=B.map((b,i)=>i).concat(A.map((a,i)=>'a'+i)),LINE=new Map(IDS.map((i)=>{const b=bookOf(i);return [b.t+', '+b.a,i];}));
const seek=(v)=>{v=v.trim();if(!v)return null;if(LINE.has(v))return LINE.get(v);const k=v.toLowerCase(),hit=[...LINE.keys()].filter((x)=>x.toLowerCase().includes(k));return hit.length===1||hit.length&&hit[0].toLowerCase().startsWith(k)?LINE.get(hit[0]):null;};
const line=(id)=>{const b=bookOf(id);return b.t+', '+b.a;};
const HERE=Lib.journalData();
const BLANK=()=>({id:null,date:today(),book:'',pages:'',text:'',tags:'',quotes:[],err:'',sure:false});
const toShelf=(i)=>({href:'#/shelves?book='+i,go:()=>{try{sessionStorage.setItem('library-go','book='+i);}catch(e){}}});
class Component extends Page {
  constructor(p){super(p);
    this.state={W:1184,R:HERE.R,E:HERE.E,sample:false,open:null,only:null,last:{},turn:0,q:'',H:{},starting:false,sb:'',sd:today(),sErr:'',writing:false,f:BLANK(),fresh:null,pageTurn:0};
    this.rowEl={};this.innerEl={};this.refs_={};
    this.ro=new ResizeObserver((es)=>{const H={};let W=0;es.forEach((e)=>{const k=e.target.__k;if(k==='wall')W=Math.floor(e.target.clientWidth);else H[k]=e.target.offsetHeight;});this.setState((s)=>({H:{...s.H,...H},W:W||s.W}));});
    if(document.fonts)Promise.all(["400 40px 'EB Garamond'","italic 400 22px 'EB Garamond'"].map((f)=>document.fonts.load(f))).then(()=>{widths={};this.setState({});}).catch(()=>{});
    this.watch=(k,map)=>{const id=(map?'r:':'i:')+k;return this.refs_[id]||(this.refs_[id]=(el)=>{const m=map?this.rowEl:this.innerEl;if(m[k]&&m[k]!==el&&!map)this.ro.unobserve(m[k]);m[k]=el;if(el&&!map){el.__k=k;this.ro.observe(el);}});};
    this.wall=(el)=>{if(el&&el!==this.wallEl){this.wallEl=el;el.__k='wall';this.ro.observe(el);}};
    this.page=(el)=>{this.pageEl=el;};
    this.keys=(e)=>{if(e.key==='Escape'&&!/INPUT|TEXTAREA/.test(e.target.tagName))this.setState({open:null,only:null,starting:false,writing:false});};}
  componentWillUnmount(){this.ro.disconnect();cancelAnimationFrame(this.raf);}
  glide(el,goal){if(!el)return;cancelAnimationFrame(this.raf);const T=matchMedia('(prefers-reduced-motion: reduce)').matches?1:780,y0=el.getBoundingClientRect().top,t0=performance.now();
    const step=(now)=>{const t=Math.min(1,(now-t0)/T),k=1-Math.pow(1-t,4),want=y0+(goal(y0)-y0)*k;window.scrollBy(0,el.getBoundingClientRect().top-want);if(t<1)this.raf=requestAnimationFrame(step);};this.raf=requestAnimationFrame(step);}
  // Open a book: the case parts beneath it, and the page below keeps only what was written about it.
  show(id,key){
    const s=this.state;if(id===s.open){this.setState((p)=>({open:null,only:null,pageTurn:p.pageTurn+1}));return;}
    const el=this.rowEl[key];this.setState((p)=>({open:id,only:id,last:{...p.last,[key]:id},turn:p.turn+1,pageTurn:p.pageTurn+1,starting:false,q:''}));
    if(el)this.glide(el,(y0)=>Math.max(14,Math.min(y0,innerHeight-el.offsetHeight-300)));
  }
  write(e){
    const f=e&&e.id?{id:e.id,date:e.date,book:line(e.b),pages:e.pages,text:e.text,tags:e.tags.join(', '),quotes:e.quotes.map((x)=>({...x,themes:x.themes.join(', ')})),err:'',sure:false}:{...BLANK(),book:e&&e.b!==undefined?line(e.b):''};
    this.setState({writing:true,f,starting:false});this.glide(this.pageEl,(y0)=>Math.max(24,Math.min(y0,innerHeight*.18)));
  }
  begin(R,b,from){return R.some((r)=>r.b===b&&r.st==='now')?R:R.concat({id:Lib.uid('reading'),b,from,to:'',st:'now'});}
  move(r,st){this.setState((s)=>({R:s.R.map((x)=>x.id===r.id?{...x,st,to:st==='now'?'':today()}:x),open:null,only:null,fresh:r.b,pageTurn:s.pageTurn+1}));}
  save(){
    const s=this.state,f=s.f,b=seek(f.book),qs=f.quotes.filter((x)=>x.quote.trim()),err=(m)=>this.setState({f:{...f,err:m}});
    if(b===null)return err('Choose a book from the library.');if(!f.text.trim()&&!qs.length)return err('Write a note or add a quote.');
    const e={id:f.id||Lib.uid('entry'),b,date:f.date||today(),pages:f.pages.trim(),text:f.text.trim(),tags:list(f.tags),quotes:qs.map((x)=>({id:x.id,quote:x.quote.trim(),page:x.page.trim(),note:x.note.trim(),themes:list(x.themes)}))};
    // Writing about a book that is not open lays it on the pile, unless it was being read on that day.
    const known=s.R.some((r)=>r.b===b&&(r.st==='now'||r.from<=e.date&&r.to>=e.date));
    this.setState((o)=>({E:f.id?o.E.map((x)=>x.id===f.id?e:x):o.E.concat(e),R:known?o.R:this.begin(o.R,b,e.date),fresh:known?null:b,writing:false,q:'',only:o.only===b?b:null,open:o.only===b?o.open:null,pageTurn:o.pageTurn+1}));
  }
  about(id){
    const s=this.state,b=bookOf(id),rs=s.R.filter((r)=>r.b===id).sort((x,y)=>y.from.localeCompare(x.from)),r=rs[0],es=s.E.filter((e)=>e.b===id).sort((x,y)=>y.date.localeCompare(x.date));
    if(!r)return {link:{},t:b.t,a:b.a,story:'',acts:[],reads:[]};
    const n=days(r.from,r.to),last=es[0]&&es[0].pages?' Last at pages '+es[0].pages+'.':'';
    const story=r.st==='now'?'Begun on '+say(r.from,LONG)+(n?', '+num(n,'day')+' ago.':'.')+last:r.st==='done'?'Read in '+num(Math.max(1,n),'day')+', finished on '+say(r.to,LONG)+'.':'Set aside on '+say(r.to,LONG)+', after '+num(Math.max(1,n),'day')+'.';
    const set=(x,k)=>(ev)=>{const v=ev.target.value;if(v)this.setState((o)=>({R:o.R.map((y)=>y.id===x.id?{...y,[k]:v}:y)}));};
    const acts=[{t:'Write an entry',go:()=>this.write({b:id})}].concat(r.st==='now'?[{t:'Finished today',go:()=>this.move(r,'done')},{t:'Set aside',go:()=>this.move(r,'aside')}]:r.st==='aside'?[{t:'Take it up again',go:()=>this.move(r,'now')}]:[{t:'Read it again',go:()=>this.setState((o)=>({R:this.begin(o.R,id,today()),open:null,only:null,fresh:id,pageTurn:o.pageTurn+1}))}],[{t:'Close',go:()=>this.show(id)}]);
    return {link:toShelf(id),t:b.t,a:b.a,story,acts,reads:rs.map((x)=>({from:x.from,to:x.to,done:x.st!=='now',word:x.st==='aside'?'Set aside':'Finished',onFrom:set(x,'from'),onTo:set(x,'to')}))};
  }
  renderVals(){
    const s=this.state,narrow=s.W<760,q=s.q.trim().toLowerCase(),nm=s.turn%2?'a':'b',pm=s.pageTurn%2?'a':'b',ease=' cubic-bezier(.16,1,.3,1) ',lit=(id)=>{const b=bookOf(id);return !q||(b.t+' '+b.a).toLowerCase().includes(q)||s.E.some((e)=>e.b===id&&match(e));};
    const match=(e)=>{const b=bookOf(e.b);return [b.t,b.a,e.text,e.tags.join(' '),e.quotes.map((x)=>x.quote+' '+x.note+' '+x.themes.join(' ')).join(' ')].join(' ').toLowerCase().includes(q);};
    const now=s.R.filter((r)=>r.st==='now').sort((a,b)=>b.from.localeCompare(a.from)),past=s.R.filter((r)=>r.st!=='now'),years=[...new Set(past.map((r)=>r.to.slice(0,4)))].sort().reverse();
    const well={background:'#d3cec5',boxShadow:'inset 10px 12px 22px rgba(98,86,70,.38), inset -8px -9px 18px rgba(255,255,255,.72)',boxSizing:'border-box',minHeight:'264px'};
    const land=(id)=>s.fresh===id?'land .8s cubic-bezier(.3,1.1,.4,1) .25s backwards':undefined;
    // Books being read lie on a pile, a ribbon in each.
    const nowW=narrow?s.W:Math.min(470,s.W*.42),pile=(key)=>now.map((r,i)=>{const b=bookOf(r.b),room=nowW-56,w=Math.min(room-14,Math.max(300,250+(b.h>>>6)%110,b.s.length*10.4+70)),t=40+b.h%11,sel=s.open===r.b,on=lit(r.b);
      return {c:'b fl',on:sel,label:line(r.b),t:fit(b.s,Math.floor((w-44)/9.4)),n:'',pick:()=>this.show(r.b,key),
        style:{width:w.toFixed(0)+'px',height:t+'px',marginLeft:((b.h>>>4)%5-2)*4+'px',borderRadius:'2px 4px 4px 2px',animation:land(r.b),translate:sel?'16px 0':undefined,opacity:on?1:.34,filter:on?undefined:'grayscale(1) brightness(1.16)',zIndex:now.length-i,
          background:'linear-gradient(90deg,rgba(255,255,255,.3),transparent 4%,transparent 97%,rgba(74,60,46,.12)),linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.05) 40%,rgba(74,60,46,.2)),'+b.c,boxShadow:sel?'14px 14px 18px -5px rgba(78,66,52,.45),0 3px 5px -2px rgba(78,66,52,.4)':'8px 9px 13px -5px rgba(78,66,52,.42),0 3px 4px -2px rgba(78,66,52,.36)'},
        text:{display:'block',textAlign:'center',paddingLeft:'26px',whiteSpace:'nowrap',overflow:'hidden',fontSize:'21px',lineHeight:t+'px',color:b.dark?'#f3efe7':'#2a2420'},side:NONE,
        ribbon:{position:'absolute',top:'100%',left:(9+(b.h>>>9)%8)+'px',width:'9px',height:(i===now.length-1?15:24+(b.h>>>5)%10)+'px',background:'linear-gradient(180deg,#6d3f3b,#8a5650 45%)',clipPath:'polygon(0 0,100% 0,100% 100%,50% calc(100% - 5px),0 100%)'}};});
    // Books read stand in the order they were finished; those set aside lean at the end of the row.
    const stand=(y,key)=>past.filter((r)=>r.to.slice(0,4)===y).sort((a,b)=>(a.st==='aside')-(b.st==='aside')||a.to.localeCompare(b.to)).map((r,i,l)=>{const b=bookOf(r.b),h=Math.max(162+(b.h>>>6)%62,Math.min(222,Math.ceil(b.s.length*7.1+26))),w=27+b.h%12,sel=s.open===r.b,on=lit(r.b),lean=r.st==='aside',push=lean&&(!l[i-1]||l[i-1].st!=='aside')?h*.156:0;
      return {g:r.id,w:w+(lean?push+8:0),o:{c:'b st',on:sel,label:line(r.b)+(lean?', set aside':''),t:fit(b.s,Math.floor((h-24)/7.1)),n:'',pick:()=>this.show(r.b,key),
        style:{width:w+'px',height:h+'px',marginLeft:push?push.toFixed(0)+'px':sel?'7px':0,marginRight:sel&&!lean?'7px':0,rotate:lean?'-9deg':undefined,transformOrigin:'0 100%',borderRadius:'3px 3px 1px 1px',background:solid(b.c),animation:land(r.b),translate:sel?'0 -15px':undefined,opacity:on?1:.34,filter:on?undefined:'grayscale(1) brightness(1.16)',zIndex:sel?2:1,
          boxShadow:sel?'0 20px 13px -8px rgba(78,66,52,.42),7px 4px 14px -3px rgba(78,66,52,.4)':'6px 0 9px -4px rgba(78,66,52,.4),0 7px 8px -3px rgba(78,66,52,.36)'},
        text:{...TEXT,color:b.dark?'#f3efe7':TEXT.color,transform:b.dark?undefined:'rotate(180deg)'},side:NONE,ribbon:NONE}};});
    const bayNow=(key)=>({name:'Now reading',small:now.length?num(now.length,'book'):'',flex:narrow?'1 1 100%':'0 0 '+nowW.toFixed(0)+'px',boards:[{books:pile(key),empty:now.length?'':'Nothing open. Start a book from your library.',style:{...well,flex:1,borderRadius:'16px',display:'flex',flexDirection:'column',justifyContent:'flex-end',alignItems:'center',padding:'34px 20px 20px'}}]});
    const bayYear=(y,key,w)=>{const l=stand(y,key),n=past.filter((r)=>r.st==='done'&&r.to.slice(0,4)===y).length,bs=(narrow?spread:split)(l,w-60);return {name:'Read in '+y,small:num(n,'book'),flex:'1 1 0',boards:(bs.length?bs:[[]]).map((x,i)=>({books:x.map((z)=>z.o),empty:'',style:{...well,flex:bs.length>1?'none':1,marginTop:i?'7px':0,borderRadius:(i?'4px 4px ':'16px 16px ')+(i===bs.length-1?'16px 16px':'4px 4px'),display:'flex',alignItems:'flex-end',justifyContent:narrow?'center':'flex-start',padding:'0 26px 18px'}}))};};
    const none={name:'Read in '+today().slice(0,4),small:'',flex:'1 1 0',boards:[{books:[],empty:'Finished books will stand here, in the order you read them.',style:{...well,flex:1,borderRadius:'16px',display:'flex'}}]};
    const plan=narrow?[['now',(k)=>[bayNow(k)]]].concat(years.length?years.map((y)=>[y,(k)=>[bayYear(y,k,s.W)]]):[['none',()=>[none]]]):[['now',(k)=>[bayNow(k),years.length?bayYear(years[0],k,s.W-nowW-28):none]]].concat(years.slice(1).map((y)=>[y,(k)=>[bayYear(y,k,s.W)]]));
    const holds=(key)=>{const r=s.R.filter((x)=>x.b===s.open).sort((a,b)=>b.from.localeCompare(a.from));return s.open!==null&&(s.last[key]===s.open)&&!!r.length;};
    const list_=s.E.filter((e)=>(s.only===null||e.b===s.only)&&(!q||match(e))).sort((a,b)=>b.date.localeCompare(a.date)||String(b.id).localeCompare(String(a.id))),months=[];let k=0;
    list_.forEach((e)=>{const m=say(e.date,{month:'long',year:'numeric'});if(!months.length||months[months.length-1].name!==m)months.push({name:m,top:months.length?'14px':'0px',list:[]});const b=bookOf(e.b);
      months[months.length-1].list.push({day:say(e.date,{day:'numeric'}),week:say(e.date,{weekday:'long'}),dd:narrow?'flex':'block',gap:narrow?0:'10px',a:s.pageTurn?'r'+pm+' .7s'+ease+Math.min(k++,5)*.07+'s backwards':'none',t:b.t,pp:e.pages?', pages\u00a0'+e.pages.replace(/([–-])/g,'\u2060$1\u2060'):'',ps:e.text.split(/\n\n+/).filter(Boolean),
        go:()=>{const key=narrow?(s.R.some((r)=>r.b===e.b&&r.st==='now')?'now':(s.R.find((r)=>r.b===e.b)||{to:''}).to.slice(0,4)):s.R.some((r)=>r.b===e.b&&(r.st==='now'||r.to.slice(0,4)===years[0]))?'now':(s.R.find((r)=>r.b===e.b)||{to:''}).to.slice(0,4);if(s.open!==e.b)this.show(e.b,key);},
        qs:e.quotes.map((x)=>({t:/^[“„]/.test(x.quote)?x.quote:'“'+x.quote+'”',m:[x.page?'Page '+x.page:'',x.note].filter(Boolean).join('. ')})),tags:[...new Set(e.tags.concat(...e.quotes.map((x)=>x.themes)))].map((t)=>({name:t,pick:()=>this.setState((o)=>({q:t,open:null,only:null,pageTurn:o.pageTurn+1}))})),edit:()=>this.write(e)});});
    const F=s.f,set=(key)=>(ev)=>{const v=ev.target.value;this.setState((o)=>({f:{...o.f,[key]:v,err:''}}));},setQ=(i,key)=>(ev)=>{const v=ev.target.value;this.setState((o)=>({f:{...o.f,err:'',quotes:o.f.quotes.map((x,j)=>j===i?{...x,[key]:v}:x)}}));};
    const only=s.only!==null?bookOf(s.only):null,filt=only||q;
    return {keys:this.keys,wall:this.wall,page:this.page,q:s.q,onQ:(e)=>this.setState({q:e.target.value,open:null,only:null}),all:s.starting||s.writing?[...LINE.keys()]:[],
      starting:s.starting,startOpen:()=>this.setState((o)=>({starting:!o.starting,sb:'',sErr:'',sd:today()})),startRef:this.watch('start'),startH:s.starting?(s.H.start||0)+'px':'0px',startO:s.starting?1:0,startV:s.starting?'visible':'hidden',
      sb:s.sb,sd:s.sd,sErr:s.sErr,onSb:(e)=>this.setState({sb:e.target.value,sErr:''}),onSd:(e)=>this.setState({sd:e.target.value}),
      startSave:(e)=>{e.preventDefault();const b=seek(s.sb);if(b===null)return this.setState({sErr:'Choose a book from the library.'});if(now.some((r)=>r.b===b))return this.setState({sErr:'That one is already on the pile.'});this.setState((o)=>({R:this.begin(o.R,b,o.sd||today()),starting:false,fresh:b,open:null,only:null}));},
      rows:plan.map(([key,make],n)=>{const on=holds(key),id=on?s.open:s.last[key],has=id!==undefined&&id!==null;return {ref:this.watch(key,true),inner:this.watch(key),top:n?'40px':'34px',bays:make(key),gap:on?(s.H[key]||0)+'px':'0px',o:on?1:0,v:on?'visible':'hidden',has,s:has?this.about(id):{link:{}},a1:'r'+nm+' .7s'+ease+'.08s backwards',a2:'r'+nm+' .7s'+ease+'.17s backwards'};}),
      sheetPad:narrow?'34px 22px 10px':'56px 72px 24px',margin:narrow?'100%':'190px',writeOpen:()=>this.write(s.only!==null?{b:s.only}:null),
      formRef:this.watch('form'),formH:s.writing?(s.H.form||0)+36+'px':'0px',formO:s.writing?1:0,formV:s.writing?'visible':'hidden',
      f:{...F,onDate:set('date'),onBook:set('book'),onPages:set('pages'),onText:set('text'),onTags:set('tags'),editing:!!F.id,delWord:F.sure?'Delete it for good':'Delete',
        open:F.book?[]:now.map((r)=>({t:bookOf(r.b).s,pick:()=>this.setState((o)=>({f:{...o.f,book:line(r.b),err:''}}))})),
        quotes:F.quotes.map((x,i)=>({...x,onQuote:setQ(i,'quote'),onPage:setQ(i,'page'),onNote:setQ(i,'note'),onThemes:setQ(i,'themes'),drop:()=>this.setState((o)=>({f:{...o.f,quotes:o.f.quotes.filter((y,j)=>j!==i)}}))})),
        addQuote:()=>this.setState((o)=>({f:{...o.f,quotes:o.f.quotes.concat({quote:'',page:'',note:'',themes:''})}})),cancel:()=>this.setState({writing:false}),del:()=>F.sure?this.setState((o)=>({E:o.E.filter((x)=>x.id!==F.id),writing:false,pageTurn:o.pageTurn+1})):this.setState({f:{...F,sure:true}})},
      save:(e)=>{e.preventDefault();this.save();},
      note:filt?(only?'Only what you wrote about '+only.s+'.':num(list_.length,'entry','entries').replace(/^./,(c)=>c.toUpperCase())+' with “'+s.q.trim()+'”.'):s.sample?'These are samples, except the quotes, which are yours.':'',
      noteWord:filt?'Show every entry':'Clear the samples',noteGo:filt?()=>this.setState((o)=>({q:'',only:null,open:null,pageTurn:o.pageTurn+1})):()=>this.setState((o)=>({R:o.R.filter((r)=>!/^r\d{1,2}$/.test(r.id)),E:o.E.filter((e)=>!/^e\d+$/.test(e.id)),sample:false,open:null,only:null,last:{},pageTurn:o.pageTurn+1})),
      months,blank:list_.length?'':filt?'Nothing written here yet.':'The first page is blank.'};
  }
}
return Component;
};

Pages.define('journal', { css, template, make, keeps: ["R", "E"], save: (s) => Lib.fromJournal(s) });
})();
