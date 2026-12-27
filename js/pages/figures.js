// Figures: the library counted. Every figure leads back to its books.
(function () {

const css = String.raw`
.pg a{color:inherit;text-decoration:none}.pg nav a:hover{text-decoration:underline;text-underline-offset:5px}
.pg :focus-visible{outline:2px solid #6c4a3e;outline-offset:3px}
.pg h2{margin:0;font-weight:400;font-size:40px;line-height:1.1;letter-spacing:-.01em;text-wrap:balance}
.lede{margin:8px 0 0;font-style:italic;font-size:22px;line-height:1.35;max-width:60ch;text-wrap:pretty}
.row{display:flex;align-items:flex-end}.row .bk{transition:translate .5s cubic-bezier(.16,1,.3,1)}.row:hover .bk{translate:0 -3px}
.dot{display:flex;align-items:center;justify-content:center;transition:background .3s ease}.dot span{display:block;border-radius:50%;transition:scale .4s cubic-bezier(.16,1,.3,1)}.dot:hover span{scale:1.16}
.bar{display:block}.bar .lie{transition:translate .5s cubic-bezier(.16,1,.3,1)}.bar:hover .lie{translate:5px 0}
.case::-webkit-scrollbar{display:none}.case{scrollbar-width:none}
@keyframes grow{from{clip-path:inset(-10px 100% -14px -4px)}to{clip-path:inset(-10px -14px -14px -4px)}}
@media (prefers-reduced-motion:reduce){.pg *{animation:none!important;transition:none!important}}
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
<div class="pg" style="min-height:100vh; box-sizing:border-box; background:#dcd8d0; color:#2a2724; font-family:'EB Garamond',serif; font-size:20px; line-height:1.4; padding:32px clamp(16px,6.4vw,88px) 80px; font-variant-numeric:oldstyle-nums">
  <header class="rail">
    <nav aria-label="Pages"><a class="tab" href="#/shelves">Shelves</a><a class="tab" href="#/map">Map</a><a class="tab" href="#/quotes">Quotes</a><a class="tab" href="#/journal">Journal</a><a class="tab" href="#/cabinet">Cabinet</a><a class="tab" href="#/figures" aria-current="page">Figures</a></nav>
  </header>
  <main id="s" ref="{{ wall }}">
    <section aria-label="In short" style="margin-top:30px; background:#e5e1d9; border-radius:3px; box-shadow:-9px -10px 24px rgba(255,255,255,.75),14px 18px 38px -4px rgba(98,86,70,.34),0 1px 1px rgba(98,86,70,.16); padding:{{ pad }}">
      <p style="margin:0; font-size:{{ big }}; line-height:1.24; letter-spacing:-.008em; text-wrap:pretty">{{ lead }}</p>
      <p style="margin:18px 0 0; font-size:22px; line-height:1.45; max-width:66ch; text-wrap:pretty">{{ more }}</p>
    </section>

    <div style="display:{{ full }}">
    <section style="padding-top:60px">
      <div style="padding:0 4px 18px"><h2>The ages</h2><p class="lede">{{ ageSay }}</p></div>
      <div style="background:#d3cec5; border-radius:16px; box-shadow:inset 10px 12px 22px rgba(98,86,70,.38), inset -8px -9px 18px rgba(255,255,255,.72); padding:{{ casePad }}">
        <sc-for list="{{ ages }}" as="r"><a class="row" href="{{ r.href }}" onClick="{{ r.go }}" title="{{ r.title }}" style="{{ r.style }}"><span style="{{ r.nameS }}">{{ r.name }}</span><span style="{{ r.lineS }}"><sc-for list="{{ r.books }}" as="b"><span class="bk" style="{{ b }}"></span></sc-for><span style="font-size:18px; line-height:1; padding:0 0 3px 10px">{{ r.n }}</span></span></a></sc-for>
      </div>
    </section>

    <section style="padding-top:66px">
      <div style="padding:0 4px 18px"><h2>Where it is deep, and where it is hollow</h2><p class="lede">{{ gridSay }}</p></div>
      <div class="case" style="overflow-x:auto; margin:0 -16px; padding:0 16px 10px">
        <div role="table" aria-label="Titles by thread and age" style="display:grid; grid-template-columns:{{ cols }}; width:max-content">
          <span></span><sc-for list="{{ heads }}" as="h"><span title="{{ h.full }}" style="writing-mode:vertical-rl; transform:rotate(180deg); justify-self:center; font-size:17px; line-height:1.1; padding-top:12px; max-height:240px; white-space:nowrap">{{ h.t }}</span></sc-for>
          <sc-for list="{{ grid }}" as="c"><a class="{{ c.c }}" href="{{ c.href }}" onClick="{{ c.go }}" title="{{ c.title }}" aria-label="{{ c.title }}" style="{{ c.s }}"><span style="{{ c.d }}">{{ c.t }}</span></a></sc-for>
        </div>
      </div>
    </section>

    <section style="display:flex; flex-wrap:wrap; gap:56px 60px; padding-top:66px">
      <sc-for list="{{ lists }}" as="l">
        <div style="{{ l.s }}"><h2 style="padding:0 4px 16px">{{ l.name }}</h2>
          <sc-for list="{{ l.rows }}" as="r"><a class="bar" href="{{ r.href }}" onClick="{{ r.go }}" title="{{ r.title }}" style="padding:4px"><span style="display:flex; align-items:center; gap:12px"><span class="lie" style="{{ r.s }}">{{ r.inside }}</span><span>{{ r.out }}</span></span></a></sc-for>
        </div>
      </sc-for>
    </section>

    <section style="padding-top:66px">
      <div style="padding:0 4px 18px"><h2>Still to be noted</h2><p class="lede">What your entries leave open. Touch a line and those books gather on one shelf.</p></div>
      <sc-for list="{{ gaps }}" as="r"><a class="bar" href="{{ r.href }}" onClick="{{ r.go }}" title="{{ r.title }}" style="padding:7px 4px"><span style="display:flex; flex-wrap:wrap; align-items:center; gap:4px 24px"><span style="flex:0 0 130px">{{ r.name }}</span><span style="flex:1 1 220px; height:30px; border-radius:4px; background:#cfc9be; box-shadow:inset 4px 5px 8px rgba(88,76,60,.42),inset -3px -3px 6px rgba(255,255,255,.7); display:flex; align-items:center; padding:0 3px"><span class="lie" style="{{ r.s }}"></span></span><span style="flex:0 0 210px; font-style:italic">{{ r.say }}</span></span></a></sc-for>
    </section>
  </div>
  </main>
</div>
`;

// Everything below is made afresh each time the page is opened.
const make = () => {
const N_=Lib.counts(),Q=Lib.shelfData().quotes,ofKind={Print:'print',Drawing:'drawing',Map:'map',Photograph:'photograph',Manuscript:'manuscript',Book:'book'};
// "nineteen pieces, eighteen of them prints", or simply "eighteen prints"
const pieces=(n)=>{const l=N_.o,k=[...new Set(l.map((o)=>o.kind))],c=(x)=>l.filter((o)=>o.kind===x).length;if(!l.length)return '';if(k.length===1&&ofKind[k[0]])return n(l.length,ofKind[k[0]]);const parts=k.sort((a,b)=>c(b)-c(a)).map((x)=>n(c(x),ofKind[x]||'object'));return parts.length>3?n(l.length,'piece'):parts.slice(0,-1).join(', ')+' and '+parts[parts.length-1];};
const ONES=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const word=(n)=>n<20?ONES[n]:n<100?TENS[Math.floor(n/10)]+(n%10?'-'+ONES[n%10]:''):String(n),num=(n,w)=>word(n)+' '+w+(n===1?'':'s'),Cap=(t)=>t[0].toUpperCase()+t.slice(1);
const langName=(l)=>(LANG[l]||l).replace(/^In /,'');
// Every figure leads back to its books: the Shelves gather them.
const to=(...f)=>{const q=f.map(([k,v])=>k+'='+encodeURIComponent(v)).join('&');return {href:'#/shelves?'+q,go:()=>{try{sessionStorage.setItem('library-go',q);}catch(e){}}};};
const by=(get)=>{const m=new Map();B.forEach((b,i)=>get(b).forEach((v)=>{if(!m.has(v))m.set(v,[]);m.get(v).push(i);}));return m;};
const lie=(c,w,h)=>({display:'block',boxSizing:'border-box',width:w,height:h+'px',lineHeight:h+'px',borderRadius:'2px 4px 4px 2px',padding:'0 12px',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'clip',flex:'none',background:'linear-gradient(90deg,rgba(255,255,255,.3),transparent 14px,transparent calc(100% - 12px),rgba(74,60,46,.12)),linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.05) 40%,rgba(74,60,46,.18)),'+c,boxShadow:'6px 7px 10px -4px rgba(78,66,52,.4),0 2px 3px -1px rgba(78,66,52,.3)'});
class Component extends Page {
  constructor(p){super(p);this.state={W:1184};this.ro=new ResizeObserver((es)=>{const W=Math.floor(es[0].target.clientWidth);if(W)this.setState({W});});this.wall=(el)=>{if(el&&el!==this.el){this.el=el;this.ro.observe(el);}};}
  componentWillUnmount(){this.ro.disconnect();}
  renderVals(){
    const W=this.state.W,phone=W<700,vols=B.reduce((a,b)=>a+b[5],0),authors=new Set(B.map((b)=>b[1])).size,tongues=new Set(B.flatMap((b)=>(b[6]||'').split('/')).filter(Boolean)).size,quotes=Object.values(Q).reduce((a,l)=>a+l.length,0);
    const age=by((b)=>b[3]?[b[3]]:[]),thread=by((b)=>b[4]),lang=by((b)=>[b[6]]),kind=by((b)=>b[12]),auth=by((b)=>[b[1]]),bind=by((b)=>b[11]?[b[11]]:[]),n=(m,k)=>(m.get(k)||[]).length;
    const ages=AO0.filter((i)=>P[i]),top=ages.slice().sort((a,b)=>n(age,b)-n(age,a)),mx=n(age,top[0]),nameW=phone?0:352,room=W-(phone?52:84)-nameW-40,sw=Math.min(28,room/Math.max(1,mx)-1);
    // The crossings of thread and age.
    const threads=TO0.filter((t)=>T[t]),X=(t,a)=>(thread.get(t)||[]).filter((i)=>B[i][3]===a).length,all=threads.flatMap((t)=>ages.map((a)=>({t,a,n:X(t,a)}))),deep=all.slice().sort((x,y)=>y.n-x.n),hollow=all.filter((x)=>!x.n).length;
    const cell=phone?38:Math.min(52,Math.floor((W-250)/Math.max(1,ages.length))),lw=phone?150:250,grid=[];
    threads.forEach((t)=>{grid.push({c:'',...to(['thread',t]),title:T[t]+': '+num(n(thread,t),'title'),t:T[t],s:{position:'sticky',left:phone?'-16px':0,zIndex:1,display:'flex',alignItems:'center',background:'#dcd8d0',fontSize:phone?'16px':'19px',lineHeight:1.12,paddingRight:'12px',paddingLeft:phone?'16px':'4px'},d:{}});
      ages.forEach((a)=>{const k=X(t,a),d=k?Math.round(Math.min(cell-6,11+Math.sqrt(k)*(cell>44?8.6:6.2))):7,c=tone([0,0,0,a],3);grid.push({c:'dot',...to(['thread',t],['age',a]),title:T[t]+', '+P[a]+': '+(k?num(k,'title'):'none yet'),t:k>2&&d>21?String(k):'',s:{width:cell+'px',height:(cell-4)+'px'},
        d:k?{width:d+'px',height:d+'px',lineHeight:d+'px',textAlign:'center',fontSize:'16px',background:'radial-gradient(circle at 34% 28%,rgba(255,255,255,.42),rgba(255,255,255,0) 60%),'+c,boxShadow:'3px 4px 6px -1px rgba(78,66,52,.42),-2px -2px 4px rgba(255,255,255,.75)'}:{width:d+'px',height:d+'px',background:'#cfc9be',boxShadow:'inset 1.5px 2px 2.5px rgba(88,76,60,.5),1px 1px 1px rgba(255,255,255,.9)'}});});});
    const bars=(name,rows,c,k,lab)=>{const m=Math.max(1,...rows.map((r)=>r[1])),full=Math.min(phone?W-60:(W-120)/3-52,360);return {name,s:{flex:phone?'1 1 100%':'1 1 300px',minWidth:0},rows:rows.map(([v,x])=>{const w=Math.max(16,x/m*full),t=lab(v),fits=t.length*9.4+26<w,L=k?to([k,v]):to(['book',v]);return {...L,title:t+': '+num(x,k?'title':'quote'),inside:fits?t:'',out:fits?String(x):t+'\u2003'+x,s:lie(c,w.toFixed(0)+'px',34)};})};};
    const sorted=(m,cut)=>[...m.entries()].map(([v,l])=>[v,l.length]).sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(String(b[0]))).slice(0,cut);
    const miss=[['thread','Threads',(b)=>b[4].length],['age','Age',(b)=>b[3]],['place','Place',(b)=>b[10]],['kind','Kind',(b)=>b[12].length],['bind','Binding',(b)=>b[11]]],N=B.length;
    return {wall:this.wall,pad:phone?'32px 24px':'54px 72px 56px',big:phone?'30px':'44px',casePad:phone?'22px 26px 26px':'28px 42px 32px',
      lead:!N?'The shelves are still empty.':'This library holds '+num(N,'title')+' in '+num(vols,'volume')+', by '+num(authors,'author')+' and in '+num(tongues,'language')+'.',
      more:[A.length&&'Alexandria keeps '+word(A.length)+' more'+(N_.w?', and '+word(N_.w)+(N_.w===1?' is':' are')+' still awaited.':'.'),(n(kind,0)||n(kind,2))&&Cap(num(n(kind,0),'title'))+(n(kind,0)===1?' is a primary source':' are primary sources')+' and '+word(n(kind,2))+(n(kind,2)===1?' belongs':' belong')+' to world literature.',bind.size&&'Of the '+word([...bind.values()].reduce((a,l)=>a+l.length,0))+' books whose binding you noted, '+word(n(bind,2))+' are hardcovers and '+word(n(bind,1))+' paperbacks.',N_.o.length&&'The Cabinet holds '+pieces(num)+(N_.g?(N_.o.every((o)=>o.groupId)?' in ':', most of them in ')+num(N_.g,'ensemble'):'')+'.',quotes&&'You have kept '+num(quotes,'quote')+'.'].filter(Boolean).join(' '),full:B.length?'block':'none',
      ageSay:!mx||top.length<2?'':P[top[0]].replace(/^(The )?/,'The ')+' leads with '+num(mx,'title')+', followed by '+P[top[1]].replace(/^The /,'the ')+' with '+word(n(age,top[1]))+'. '+Cap(num(N-ages.reduce((a,i)=>a+n(age,i),0),'title'))+' stand across the ages.',
      ages:ages.map((a,i)=>({...to(['age',a]),name:P[a],n:n(age,a),title:P[a]+': '+num(n(age,a),'title'),style:{flexWrap:phone?'wrap':'nowrap',paddingTop:phone?'12px':'11px',borderBottom:'2px solid #c3bcaf',boxShadow:'0 1px 0 rgba(255,255,255,.7)'},lineS:{display:'flex',alignItems:'flex-end',flex:phone?'0 0 100%':'1 1 0',minWidth:0},nameS:{boxSizing:'border-box',flex:phone?'1 0 100%':'0 0 '+nameW+'px',fontSize:phone?'18px':'20px',lineHeight:1.15,paddingBottom:'4px'},
        books:(age.get(a)||[]).map((j)=>{const b=B[j],h=hash(b[2]+b[1]);return {display:'block',flex:'none',width:sw.toFixed(1)+'px',height:(phone?26:30)+(h>>>6)%9+'px',marginRight:'1px',borderRadius:'2px 2px 0 0',background:solid(tone(b,h)),boxShadow:'3px 0 4px -2px rgba(78,66,52,.4)'};})})),
      gridSay:!deep.length||!deep[0].n?'':'Each raised dot is a crossing of thread and age; the larger it is, the more books stand there. The deepest is '+T[deep[0].t]+' in the '+P[deep[0].a].replace(/^The /,'')+', with '+num(deep[0].n,'title')+'. '+Cap(word(hollow))+' of '+all.length+' crossings are still hollow.',
      cols:lw+'px repeat('+ages.length+','+cell+'px)',heads:ages.map((a)=>({t:fit(P[a],31).replace(/[ &-]+$/,''),full:P[a]})),grid,
      lists:[bars('Languages',sorted(lang,8),'#a3b0ad','lang',langName),bars('Most present',sorted(auth,8),'#c39d88','author',(v)=>v),bars('Most quoted',Object.keys(Q).map((i)=>[i,Q[i].length]).filter((x)=>x[1]).sort((a,b)=>b[1]-a[1]),'#c9b183','',(i)=>shortAt(/^a/.test(i)?i:+i))].filter((l)=>l.rows.length),
      gaps:miss.map(([k,name,f])=>{const has=B.filter((b)=>f(b)).length;return {...to([k,'']),name,title:(N-has)+' without',say:N-has?Cap(word(N-has))+' without':'Complete',s:{...lie('#b5ab98',(has/Math.max(1,N)*100).toFixed(1)+'%',22),padding:0,boxShadow:'3px 3px 5px -1px rgba(78,66,52,.4)'}};}).sort((a,b)=>parseInt(b.title)-parseInt(a.title))};
  }
}
return Component;
};

Pages.define('figures', { css, template, make, keeps: null, save: null });
})();
