// tarayıcıda çalışır: bütün oyunu hızlandırılmış zamanla rastgele oynar
window.errs=[];addEventListener('error',e=>errs.push(e.message+' '+e.lineno));
window.q=s=>document.querySelector(s);window.S=()=>JSON.parse(localStorage.getItem('tokustur-1'));
const real=performance.now.bind(performance);let sh=0;performance.now=()=>real()+sh;
let id=1e6;const T=new Map();window.setInterval=f=>(T.set(++id,[f,1]),id);window.setTimeout=(f,t)=>(T.set(++id,[f,0]),id);
window.clearInterval=window.clearTimeout=i=>T.delete(i);
const pump=()=>{for(const [i,[f,r]] of [...T]){if(!T.has(i))continue;if(!r)T.delete(i);f()}};
window.stat={k:{},m:{},shots:0,noshot:0,over:{},bad:[],undo:0};
window.play=N=>{const end=S().round+N;let g=0;while(S().round<end&&g++<200000&&!errs.length){sh+=2000;pump();const s=S(),c=s.cur,ov=s.ov.length;
 const t=q(ov?'#ov':'#main').innerText;if(/undefined|NaN|null|\{[a-z]\}|\[\d\]|Sabotaj|Su molası/.test(t))stat.bad.push(t.slice(0,250));
 if(!ov){const H=document.documentElement.scrollHeight;if(H>innerHeight+1)stat.over[(c?.k||'idle')+':'+(c?.z?.m||c?.x)]=H}
 const bs=[...document.querySelectorAll((ov?'#ov ':'#main ')+'button[data-act]:not(:disabled)')].filter(b=>!['unrule','timer','kback','wskip'].includes(b.dataset.act)&&!(b.dataset.act==='unvote'&&Math.random()<.8)&&!(b.dataset.act==='none'&&c?.k==='kim'&&Math.random()<.95)&&!(b.dataset.act==='kend'&&c.v.length<s.ppl.length));

 if(!bs.length)continue;const b=bs[Math.floor(Math.random()*bs.length)];
 if(b.dataset.act==='shot')b.dataset.v==='1'?stat.shots++:stat.noshot++;
 b.click();if(b.dataset.act==='draw'){const d=S().cur;stat.k[d.k]=(stat.k[d.k]||0)+1;if(d.z)stat.m[d.z.m]=(stat.m[d.z.m]||0)+1;if(Math.random()<.05){q('[data-act=undo]').click();stat.undo++}}}
 return {round:S().round,g,errs,stat,pts:S().teams.map(t=>t.pt),ppl:S().ppl.map(p=>p.c+'/'+(p.sh||0)+'/'+p.f)}};
window.texts=new Set();const ob=new MutationObserver(()=>{});
