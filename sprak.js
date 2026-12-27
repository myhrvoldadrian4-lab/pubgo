// Språk: norsk er originalen. Denne fila oversetter teksten på siden til svensk eller engelsk mens den tegnes.
{
const D=window.SPRD,EN=SPRK==="en",norm=t=>t.replace(/\s+/g," ").trim(),harbokstav=/[A-Za-zÆØÅæøåÄÖäö]/;
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
const PM=D.p.map(([a,b])=>{const n=[];return[new RegExp("^"+esc(a).replace(/\\\{(#?\d+)\\\}/g,(m,x)=>{n.push(x.replace("#",""));return x[0]==="#"?"(\\d[\\d\\u00a0 .,–:]*)":"(.+?)"})+"$"),b.replace(/#/g,""),n]});
let navn=null;
// Navn på barer, adresser og arrangementer skal stå som de er.
const faste=()=>{if(navn)return navn;if(!window.BARS)return new Set(D.i);navn=new Set(D.i);const l=x=>typeof x==="string"&&navn.add(norm(x));
BARS.forEach(b=>{l(b[1]);l(b[3])});(window.EVENTS||[]).forEach(e=>l(e[3]));[].concat(window.DEALS||[],window.BILLIG||[]).forEach(e=>Array.isArray(e)&&l(e[1]));hukom.clear();return navn};
const hukom=new Map();
const byn=()=>window.BYNAVN||"";
const ett=t=>{const r=D.d[t];if(r!==undefined)return r;const c=byn();
if(c&&c!=="Oslo"&&t.includes(c)){const q=t.split(c).join("Oslo"),x=D.d[q];if(x!==undefined)return x.split("Oslo").join(EN&&c==="Göteborg"?"Gothenburg":c)}};
const tall=t=>EN?t.replace(/^(\d+),(\d)/,"$1.$2").replace(/\b(\d\d)\.(\d\d)\b/g,"$1:$2"):t;
const kl=t=>EN?t.replace(/\b(\d\d)\.(\d\d)\b/g,"$1:$2"):t;
const UD=["mandag","tirsdag","onsdag","torsdag","fredag","lørdag","søndag"],MD=["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],NU=EN?["monday","tuesday","wednesday","thursday","friday","saturday","sunday"]:["måndag","tisdag","onsdag","torsdag","fredag","lördag","söndag"],NM=EN?["January","February","March","April","May","June","July","August","September","October","November","December"]:["januari","februari","mars","april","maj","juni","juli","augusti","september","oktober","november","december"];
const dato=t=>{const m=/^(?:([A-Za-zØø]+dag) )?(\d{1,2})\.(?: ([a-z]+))?(?: (\d{4}))?$/.exec(t);if(!m||!m[1]&&!m[3])return;const u=m[1]?UD.indexOf(m[1].toLowerCase()):0,k=m[3]?MD.indexOf(m[3]):0;if(u<0||k<0)return;let d=m[1]?NU[u]:"";if(d&&(EN||m[1][0]!==m[1][0].toLowerCase()))d=d[0].toUpperCase()+d.slice(1);return[d,m[2],m[3]?NM[k]:"",m[4]].filter(Boolean).join(" ")};
// Gir oversatt tekst, eller null når noe av teksten ikke er kjent.
const finn=(t,n=0)=>{if(!harbokstav.test(t))return/^\d\d([.–]\d\d)*([.–]\d\d)*$/.test(t)?kl(t):t;const f=faste();if(f.has(t))return t;let r=ett(t);if(r!==undefined)return r;if(n>5)return null;r=dato(t);if(r)return r;
for(const[re,b,k]of PM){const m=re.exec(t);if(!m)continue;const v={};let ok=true;k.forEach((x,i)=>{const g=m[i+1];v[x]=finn(norm(g),n+1);if(v[x]===null){v[x]=g;}else v[x]=tall(v[x])});return b.replace(/\{(\d+)\}/g,(m,x)=>v[x]??"")}
const c=byn();
for(const[sk,lim]of[[/(?<!kl\.)(?<=[.!?…]["”»]?) (?=[A-ZÆØÅÄÖ0-9«“”])/,1],[/(?<=:) /,1],[/ (?=\()/,0],[/, /,0],[/ og /,0],[/ eller /,0],[/ · /,0]]){const p=t.split(sk);if(p.length<2)continue;const q=p.map(x=>finn(x,n+1));
if(q.every(x=>x!==null)||lim&&q.some(x=>x!==null))return q.map((x,i)=>x===null?p[i]:x).join(sk.source===", "?", ":sk.source===" og "?EN?" and ":" och ":sk.source===" eller "?EN?" or ":" eller ":sk.source===" · "?" · ":" ")}
const y=/^\((.+)\)([.:]?)$/.exec(t)||/^(.+?)([.:!?])$/.exec(t);if(y){const x=finn(y[1],n+1);if(x!==null)return t[0]==="("?"("+x+")"+y[2]:x+y[2]}
if(t[0]!==t[0].toLowerCase()&&n<1){const x=ett(t[0].toLowerCase()+t.slice(1));if(x!==undefined)return x[0].toUpperCase()+x.slice(1)}
if(t[0]===t[0].toLowerCase()&&/^\S+$/.test(t)){const x=ett(t[0].toUpperCase()+t.slice(1));if(x!==undefined)return x[0].toLowerCase()+x.slice(1)}
return null};
window.TRM=null;
const tr=s=>{const t=norm(s);if(!t)return s;let r=hukom.get(t);if(r===undefined){r=finn(t);if(r===null&&TRM)TRM.add(t);hukom.set(t,r)}if(r===null||r===t)return s;return s.match(/^\s*/)[0]+r+s.match(/\s*$/)[0]};
window.TR=s=>s.split("\n").map(tr).join("\n");
const ut=new WeakMap(),AT=["aria-label","placeholder","title","alt"];
const tekst=n=>{const v=n.nodeValue;if(ut.get(n)===v)return;const p=n.parentElement;if(!p||p.closest('script,style,textarea,[translate="no"]'))return;if(p.tagName==="OPTION"&&!p.hasAttribute("value"))p.value=norm(v);const r=tr(v);ut.set(n,r);if(r!==v)n.nodeValue=r};
const attr=(e,a)=>{const v=e.getAttribute(a);if(!v)return;let m=ut.get(e);if(!m)ut.set(e,m={});if(m[a]===v||e.closest('[translate="no"]'))return;const r=tr(v);m[a]=r;if(r!==v)e.setAttribute(a,r)};
const tre=n=>{if(n.nodeType===3)return tekst(n);if(n.nodeType!==1||n.tagName==="SCRIPT"||n.tagName==="STYLE")return;AT.forEach(a=>n.hasAttribute(a)&&attr(n,a));
const w=document.createTreeWalker(n,5);let x;const l=[];while(x=w.nextNode())l.push(x);l.forEach(x=>x.nodeType===3?tekst(x):AT.forEach(a=>x.hasAttribute(a)&&attr(x,a)))};
window.OVERSETT=()=>{hukom.clear();tre(document.body)};
new MutationObserver(l=>l.forEach(m=>m.type==="characterData"?tekst(m.target):m.type==="attributes"?attr(m.target,m.attributeName):m.addedNodes.forEach(tre))).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:AT});
}
