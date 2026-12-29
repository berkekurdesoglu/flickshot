// index.html içindeki kartlardan kartlar.html üretir
process.chdir(require("path").join(__dirname,".."));
const fs=require("fs"),h=fs.readFileSync("index.html","utf8");
const i=h.indexOf("const CARDS={"),j=h.indexOf("const WORDS=");
const{CARDS,LUCK,RULES}=new Function(h.slice(i,j)+";return{CARDS,LUCK,RULES}")();
const WORDS=h.match(/const WORDS=`([\s\S]*?)`/)[1].split("\n");
const N={hic:["Ben hiç","BH"],kim:["Kim daha çok?","KD"],itiraf:["İtiraf","İT"],cift:["Çift testi","ÇT"],duello:["Bire bir","BB"],ikili:["İkiye iki","İİ"],takim:["Takım yarışı","TY"],temsil:["Temsilciler","TE"],meydan:["Meydan okuma","MO"],cumle:["Cümle kurmaca","CK"],bakd:["Bire bir O Tarafa Bak","OB"],bakt:["Takım yarışı O Tarafa Bak","OT"],zar:["Zar","ZA"],zar5:["Joker: 5 zar","JK"],yazi:["Yazı tura","YT"],talih:["Talih kuşu","TK"],tuzak:["Tuzak","TZ"],kural:["Kural önerileri","KU"],kelime:["Sırtını dön kelimeleri","KE"]};
const S={...CARDS,talih:LUCK.map(l=>l.x),kural:RULES,kelime:WORDS};
const say=t=>t.replaceAll("{r}","Her takımdan bir kişi").replace("{p}, ","").replaceAll("{p}","(kuralı koyan)").replaceAll("{t}","(sonuncu takım)").replaceAll("{a}","(1. oyuncu)").replaceAll("{b}","(2. oyuncu)").replaceAll("{f}","(eşi)").replaceAll("{g}","(eşi)").replace(/\[(\d)\]/g,"$1 yudum");
const up=s=>s.charAt(0).toLocaleUpperCase("tr")+s.slice(1);
const data=Object.entries(N).map(([k,[name,code]])=>{
 let l=S[k].some(x=>/^#\d$/.test(x))?1:0;const rows=[],at=new Map();
 for(const x of S[k]){if(/^#\d$/.test(x)){l=+x[1];continue}
  if(at.has(x)){at.get(x).n++;continue}
  const[t,s]=x.split("|"),r={l,n:1,t:k==="kelime"?t:up(say(t)),s:/^\d+$/.test(s||"")?(k==="kural"?s+" el":s+" sn"):s==="kr"?"kronometre":""};at.set(x,r);rows.push(r)}
 rows.forEach((r,i)=>r.c=code+(i+1));return{k,name,rows,total:rows.reduce((a,r)=>a+r.n,0)}});
const total=data.filter(d=>!["kural","kelime"].includes(d.k)).reduce((a,d)=>a+d.total,0);
const page=`<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><title>Flick Shot Kartları</title><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@500;700&family=Paytone+One&display=swap">
<style>
:root{color-scheme:light;--red:#a9142e;--deep:#7d0b20;--ink:#2b0a12;--gold:#ffd23f}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:#fff;color:var(--ink);font:500 17px/1.45 Figtree,system-ui,sans-serif;padding-bottom:110px}
h1,h2{font-family:"Paytone One","Arial Black",sans-serif;font-weight:400;line-height:1.1;margin:0}
button,textarea,input{font:inherit;color:inherit}
button{cursor:pointer;border:0;border-radius:10px;min-height:44px;padding:6px 14px;font-weight:700}
:focus-visible{outline:3px solid var(--deep);outline-offset:2px}
header{background:var(--red);color:#fff;padding:32px max(16px,calc(50vw - 480px))}
h1{font-size:clamp(32px,6vw,54px)}header p{max-width:62ch;margin:10px 0 0}
nav{position:sticky;top:env(safe-area-inset-top,0px);z-index:2;background:var(--deep);display:flex;gap:6px;flex-wrap:wrap;padding:8px max(16px,calc(50vw - 480px))}
nav button{background:transparent;color:#fff;white-space:nowrap;flex:none;min-height:40px;padding:4px 10px}nav button[aria-pressed=true]{background:var(--gold);color:var(--ink)}
main{max-width:992px;margin:auto;padding:24px 16px}
h2{font-size:30px}h3{margin:26px 0 4px;font-size:18px;color:var(--red)}
.row{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:4px 12px;align-items:center;border-bottom:1px solid #ead7db;padding:8px 0}
.row code{font:700 14px Figtree,sans-serif;color:#80505a}.row small{color:#80505a;white-space:nowrap}
.row .b{display:flex;gap:6px}.row button{background:#f6e6e9}
.row button[aria-pressed=true]{background:var(--ink);color:#fff}
.row.x>span{text-decoration:line-through;opacity:.6}.row input{grid-column:2/-1;min-height:44px;border:2px solid #d9bcc3;border-radius:10px;padding:6px 12px;width:100%}
.words{display:flex;flex-wrap:wrap;gap:6px}.words button{background:#f6e6e9;font-weight:500}.words button[aria-pressed=true]{background:var(--ink);color:#fff;text-decoration:line-through}
footer{position:fixed;inset:auto 0 0;background:var(--gold);padding:12px max(16px,calc(50vw - 480px)) calc(12px + env(safe-area-inset-bottom,0px));display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}
footer b{margin-right:auto}footer button{background:var(--ink);color:#fff}footer .g{background:transparent;color:var(--ink);text-decoration:underline}
#out{width:100%;height:120px;border:2px solid var(--ink);border-radius:10px;padding:8px}
@media(max-width:600px){nav{flex-wrap:nowrap;overflow-x:auto}.row{grid-template-columns:44px minmax(0,1fr)}.row .b,.row input{grid-column:2}}
</style></head><body>
<header><h1>Flick Shot kartları</h1><p>Toplam ${total} kart, ${RULES.length} kural önerisi ve ${data.at(-1).total} kelime. Beğenmediğinize "Kaldır", değişmesini istediğinize "Değiştir" deyin. Bitince alttaki düğmeyle notları kopyalayıp sohbete yapıştırın.</p></header>
<nav aria-label="Kart türleri"></nav><main></main>
<footer><b id="n" aria-live="polite"></b><button class="g" id="clr">İşaretleri sil</button><button id="cp">Notları kopyala</button><textarea id="out" hidden readonly aria-label="Notlar"></textarea></footer>
<script>
{const D=${JSON.stringify(data).replace(/</g,"\\u003c")};
const $=s=>document.querySelector(s),KEY="flick-kart-notlari",LV=[];
const esc=s=>s.replace(/[&<>"]/g,c=>"&#"+c.charCodeAt(0)+";");
let M={},cur="hic";try{M=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
// işaret, kart metnine bağlı: liste değişse de doğru kartta kalır
const id=(d,r)=>d.k+"|"+r.t,save=()=>{try{localStorage.setItem(KEY,JSON.stringify(M))}catch{}count()};
const marked=()=>D.flatMap(d=>d.rows.filter(r=>M[id(d,r)]).map(r=>[d,r,M[id(d,r)]]));
function count(){const m=marked(),x=m.filter(a=>a[2].x).length;$("#n").textContent=m.length?x+" kaldır, "+(m.length-x)+" değiştir":"Henüz işaret yok";$("#cp").disabled=$("#clr").disabled=!m.length;$("#out").hidden=true;$("#cp").textContent="Notları kopyala"}
function show(){
 $("nav").innerHTML=D.map(d=>'<button data-k="'+d.k+'" aria-pressed="'+(d.k===cur)+'">'+d.name+" "+d.total+"</button>").join("");
 const d=D.find(d=>d.k===cur);let l=-1,h="<h2>"+d.name+"</h2>",open=false;
 d.rows.forEach((r,i)=>{const m=M[id(d,r)];
  if(r.l!==l){l=r.l;if(open)h+="</div>";if(l)h+="<h3>"+LV[l]+"</h3>";h+='<div class="'+(d.k==="kelime"?"words":"")+'">';open=true}
  if(d.k==="kelime")h+='<button data-i="'+i+'" data-a="x" aria-pressed="'+!!m?.x+'">'+esc(r.t)+"</button>";
  else{const s=[r.s,r.n>1?"destede "+r.n+" tane":""].filter(Boolean).join(", ");h+='<div class="row'+(m?.x?" x":"")+'"><code>'+r.c+"</code><span>"+esc(r.t)+(s?" <small>("+s+")</small>":"")+'</span><div class="b"><button data-i="'+i+'" data-a="x" aria-pressed="'+!!m?.x+'">Kaldır</button><button data-i="'+i+'" data-a="e" aria-pressed="'+(m?.e!=null)+'">Değiştir</button></div>'+(m?.e!=null?'<input data-n="'+i+'" aria-label="'+r.c+' için not" placeholder="Nasıl olsun?" value="'+esc(m.e)+'">':"")+"</div>"}});
 $("main").innerHTML=h+"</div>";count();
}
addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.k){cur=b.dataset.k;show();scrollTo(0,$("header").offsetHeight);$('nav [aria-pressed=true]').scrollIntoView({inline:"center",block:"nearest"});return}
 const d=D.find(d=>d.k===cur);
 if(b.dataset.a){const i=b.dataset.i,a=b.dataset.a,k=id(d,d.rows[i]),m=M[k];
  if(a==="x")m?.x?delete M[k]:M[k]={x:1};else m?.e!=null?delete M[k]:M[k]={e:""};
  save();show();(a==="e"&&$('[data-n="'+i+'"]')||$('[data-i="'+i+'"][data-a="'+a+'"]')).focus({preventScroll:true});return}
 if(b.id==="clr"){if(b.dataset.ok){M={};save();show();delete b.dataset.ok;b.textContent="İşaretleri sil"}else{b.dataset.ok=1;b.textContent="Emin misiniz? Hepsini sil"}return}
 if(b.id==="cp"){const m=marked(),t=(f,h)=>{const a=m.filter(f);return a.length?h+"\\n"+a.map(([d,r,v])=>"- "+r.c+" ("+d.name+"): "+r.t+(v.e?" => "+v.e:"")).join("\\n")+"\\n\\n":""};
  const o=$("#out");o.value=(t(a=>a[2].x,"KALDIR")+t(a=>!a[2].x,"DEĞİŞTİR")).trim();
  try{await navigator.clipboard.writeText(o.value);b.textContent="Kopyalandı"}catch{o.hidden=false;o.select();b.textContent="Metni kopyalayın"}}
});
addEventListener("input",e=>{if(e.target.dataset.n){const d=D.find(d=>d.k===cur);M[id(d,d.rows[e.target.dataset.n])]={e:e.target.value};save()}});
show()}
</script></body></html>`;
fs.writeFileSync("kartlar.html",page);new Function(page.match(/<script>([\s\S]*)<\/script>/)[1].replace("async e","async e"));
console.log(total,data.map(d=>d.name+" "+d.total).join(", "));console.log(data.flatMap(d=>d.rows).filter(r=>/[{}\[\]|]/.test(r.t)).map(r=>r.t));
