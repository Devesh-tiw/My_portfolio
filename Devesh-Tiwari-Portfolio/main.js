const $=q=>document.querySelector(q), nav=$('nav'),menu=$('#menu'),stage=$('.stage');
function closeNav(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
document.addEventListener('click',e=>{if(!e.target.closest('header'))closeNav()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeNav();menu.focus()}});
const motion=matchMedia('(prefers-reduced-motion: no-preference) and (pointer:fine)');
let x=0,y=0,tx=0,ty=0,frame;
function draw(){x+=(tx-x)*.1;y+=(ty-y)*.1;stage.style.setProperty('--x',x+'px');stage.style.setProperty('--y',y+'px');frame=Math.abs(tx-x)+Math.abs(ty-y)>.05?requestAnimationFrame(draw):null}
function move(a,b){tx=a;ty=b;if(!frame)frame=requestAnimationFrame(draw)}
stage.onpointermove=e=>{if(motion.matches){const r=stage.getBoundingClientRect();move(((e.clientX-r.left)/r.width-.5)*26,((e.clientY-r.top)/r.height-.5)*19)}};
stage.onpointerleave=()=>move(0,0);
const cards=Array.from(document.querySelectorAll('[data-repo]'));
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
document.querySelectorAll('[data-filter]').forEach(a=>a.setAttribute('aria-pressed',a===b));
cards.forEach(c=>c.hidden=b.dataset.filter!=='All'&&c.dataset.cat!==b.dataset.filter)
});
async function request(url){const c=new AbortController(),timer=setTimeout(()=>c.abort(),7000);try{const r=await fetch(url,{signal:c.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw Error();return await r.json()}finally{clearTimeout(timer)}}
if($('#stat')){
request('https://api.github.com/users/Devesh-tiw/repos?per_page=100').then(repos=>{for(const card of cards){const repo=repos.find(r=>r.name===card.dataset.repo);if(Number.isInteger(repo?.stargazers_count))card.querySelector('.stars').textContent='★ '+repo.stargazers_count}}).catch(()=>{});
request('https://leetcode-api-faisalshohag.vercel.app/Devesht373').then(d=>{if(Number.isInteger(d.totalSolved)&&d.totalSolved>0)$('#stat').textContent=d.totalSolved.toLocaleString()+' problems solved · via LeetCode User Stats'}).catch(()=>{});
}
if($('#copy'))$('#copy').onclick=async()=>{const mail=$('.email h2 a').textContent;try{await navigator.clipboard.writeText(mail);$('#feedback').textContent='Email copied'}catch{$('#feedback').textContent='Select the address above to copy it manually.'}};
