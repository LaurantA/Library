// What all pages share: the look of a book, its short title and its width, and the library itself, laid out as lists.
// These names are global on purpose, so that every page can use them.
//
//   B       the books, each as [shelf, author, title, age, threads, volumes, language, translator, note, series, place, binding, kinds]
//   SHORT   their short titles, as on the spine      A  Alexandria, as [author, title]
//   P, T    the names of the ages and the threads    AO0, TO0  their order
//   AGEC    the colour of each age                   SHELVES  the shelves, as [id, name, what stands there]
var KINDS = ['Primary Source', 'Rare & Fine', 'World Literature'], BIND = ['', 'Paperback', 'Hardcover', 'Own binding'];
var B = [], SHORT = [], A = [], P = [''], T = [], AO0 = [], TO0 = [], AGEC = {}, SHELVES = [], THEMES = [];
var ageTone = (a) => AGEC[a] || '#cdc4b4';
// The colours the ages were given when the library was designed.
var TONES = {
  "Hellenistic & Greek World": "#c4a775",
  "Roman Republic": "#bb8f78",
  "Roman Empire": "#b08278",
  "Late Antiquity & Patristics": "#d2bf9b",
  "Byzantium": "#94a5a0",
  "Medieval West": "#9fa98f",
  "Crusades & Holy War": "#adaa85",
  "Fall of Byzantium & the Ottoman Advance": "#8b9c96",
  "Renaissance & Italian States": "#aebbc1",
  "Reformation & Confessional Europe": "#97a7b2",
  "Absolutism & the Old Regime": "#8f9cb0",
  "Revolutionary & Napoleonic": "#ae8e97",
  "The Long 19th Century": "#b8a1a7",
  "The World Wars & Totalitarianism": "#98948f",
  "Post-War": "#aaa8a3",
  "Erudition": "#c0b5a0",
  "The Making of States 1300 - 1500 AD": "#acb39e",
  "Architecture": "#dcd5c9"
};
var LANG={EN:'In English',DE:'In German',FR:'In French',SQ:'In Albanian',LA:'In Latin','EN/LA':'In English and Latin','EN/GR':'In English and Greek','DE/LA':'In German and Latin'};
var hash=(s)=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}h^=h>>>13;h=Math.imul(h,1540483477);return (h^(h>>>15))>>>0;};
// Each age keeps its colour, but every volume sits a little warmer, cooler, lighter or darker, as in a still life.
var tone=(b,h)=>{const c=[1,3,5].map((k)=>parseInt(ageTone(b[3]).slice(k,k+2),16)),l=((h>>>3)%9-4)*3.4,w=((h>>>8)%7-3)*2.5,g=((h>>>12)%5-2)*1.6;return 'rgb('+[c[0]+l+w,c[1]+l+g,c[2]+l-w].map((v)=>Math.round(Math.min(230,Math.max(124,v)))).join(',')+')';};
var solid=(c)=>'linear-gradient(180deg,rgba(255,255,255,.3),transparent 5%),linear-gradient(90deg,rgba(255,255,255,.26),rgba(255,255,255,.05) 38%,rgba(74,60,46,.17)),'+c;
var cut=(t)=>t.split(/:| \(|·| - /);
// Volumes catalogued one by one ("…, vol. II") still get their numeral.
var VOL=(t)=>(/,?\s+vol\.?\s*([IVX]+)\s*$/i.exec(t)||[])[1]||'';
var LOOSE=/^(and|of|the|in|on|a|for|to|und|der|die|das|des|von|zur|im|aus|dem|durch|e|i|të|në|dhe|për|me|vol\.?|Pars|at|are|how|your|&)$/i;
var fit=(t,m)=>{if(t.length<=m)return t;const w=t.split(' ');while(w.length>1&&(w.join(' ').length>m||LOOSE.test(w[w.length-1])))w.pop();return w.join(' ').replace(/[,;.]$/,'');};
var TEXT={position:'absolute',inset:'11px 0',writingMode:'vertical-rl',display:'flex',alignItems:'center',whiteSpace:'nowrap',fontSize:'16.5px',lineHeight:1,color:'#2a2420',overflow:'hidden'},NONE={display:'none'};
var ROMAN=(n)=>{let o='';[[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']].forEach(([v,t])=>{while(n>=v){o+=t;n-=v;}});return o;};
// Real width of a shelf's heading, so that two on one line can never touch.
var pen2,widths={};
var wide=(name,small)=>{const k=name+'|'+small;if(widths[k])return widths[k];pen2=pen2||document.createElement('canvas').getContext('2d');
  pen2.font="400 40px 'EB Garamond',Georgia,serif";let w=pen2.measureText(name).width;if(small){pen2.font="italic 400 22px 'EB Garamond',Georgia,serif";w+=11+pen2.measureText(small).width;}return widths[k]=Math.ceil(w);};
// Lines of books no wider than cap; a set of volumes is kept together where it fits on one line.
var split=(books,cap)=>{const out=[];let l=books;while(l.length){let n=0,s=0;while(n<l.length&&s+l[n].w<=cap){s+=l[n].w;n++;}
  while(n>1&&n<l.length&&l[n-1].g===l[n].g&&l[0].g!==l[n].g)n--;n=Math.max(1,n);out.push(l.slice(0,n));l=l.slice(n);}return out;};
var spread=(books,cap)=>{const n=split(books,cap).length;let c=cap;while(c>60&&split(books,c-6).length===n)c-=6;return split(books,c);};
var shorten = () => {
  SHORT = B.map((b) => { const p = cut(b[2]); return (p[1] && B.some((o) => o !== b && o[1] === b[1] && cut(o[2])[0].trim() === p[0].trim()) ? p[1] : p[0]).trim().replace(/,?\s\d{3,4}\s?[–-]\s?\d{3,4}$/, ''); });
  // Different authors under one title (Gesammelte Werke): the spine leads with the name.
  SHORT.map((t, i) => B.some((o, j) => j !== i && SHORT[j] === t && o[1] !== B[i][1])).forEach((y, i) => { if (y) SHORT[i] = B[i][1].replace(/\s*\(.*\)/, '').split(' ').pop() + ', ' + SHORT[i]; });
};
// Any book by its number, or a volume of Alexandria by "a" and its number.
var ALEX = '#6a6561';
var bookAt = (i) => (typeof i === 'string' ? (A[+i.slice(1)] ? ['alexandria', A[+i.slice(1)][0], A[+i.slice(1)][1], 0, [], 1, 'EN', '', '', '', '', 0, []] : null) : B[i]);
var shortAt = (i) => (typeof i === 'string' ? cut(A[+i.slice(1)][1])[0].trim() : SHORT[i]);
// Quiet colours for the ages, and the one that suits a new age best: close to what lies between its
// neighbours in time, yet clearly apart from both and from the ages already there.
var lch=(L,C,h)=>{const a=C*Math.cos(h*Math.PI/180),b=C*Math.sin(h*Math.PI/180),l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
  return '#'+[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map((x)=>Math.round(255*Math.min(1,Math.max(0,x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055))).toString(16).padStart(2,'0')).join('');};
var lab=(c)=>{const [r,g,b]=[1,3,5].map((k)=>{const v=parseInt(c.slice(k,k+2),16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);return [.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s];};
var apart=(x,y)=>100*Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2]);
var DYES=[15,42,68,92,118,150,185,215,245,275,310,345].flatMap((h)=>[lch(.665,.034,h),lch(.765,.032,h)]);
var suits=(o,i)=>{const near=[o[i-1],o[i+1]].filter(Boolean).map((a)=>lab(ageTone(a))),all=o.filter((a,j)=>j!==i).map((a)=>lab(ageTone(a))),mid=[0,1,2].map((k)=>near.reduce((a,x)=>a+x[k],0)/(near.length||1));
  return DYES.map((c)=>{const x=lab(c);return [c,apart(x,mid)+near.reduce((a,y)=>a+Math.max(0,5.5-apart(x,y))*3,0)+all.reduce((a,y)=>a+Math.max(0,2.2-apart(x,y))*3,0)];}).sort((a,b)=>a[1]-b[1])[0][0];};
