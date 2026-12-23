const ids=['dir','jc','ai','wrap','gap','count'];
function render(){const v={};ids.forEach(id=>v[id]=document.getElementById(id).value);
document.getElementById('gapv').textContent=v.gap;document.getElementById('countv').textContent=v.count;
const p=document.getElementById('prev');p.style.flexDirection=v.dir;p.style.justifyContent=v.jc;p.style.alignItems=v.ai;p.style.flexWrap=v.wrap;p.style.gap=v.gap+'px';
p.innerHTML=Array.from({length:+v.count},(_,i)=>'<div class="fbox">'+(i+1)+'</div>').join('');
document.getElementById('code').textContent='.container {\n  display: flex;\n  flex-direction: '+v.dir+';\n  justify-content: '+v.jc+';\n  align-items: '+v.ai+';\n  flex-wrap: '+v.wrap+';\n  gap: '+v.gap+'px;\n}'}
ids.forEach(id=>document.getElementById(id).oninput=render);
document.getElementById('copy').onclick=async()=>{await navigator.clipboard.writeText(document.getElementById('code').textContent);document.getElementById('msg').textContent='CSS copied.'};
document.getElementById('random').onclick=()=>{['dir','jc','ai','wrap'].forEach(id=>{const s=document.getElementById(id);s.selectedIndex=Math.floor(Math.random()*s.options.length)});
document.getElementById('gap').value=Math.floor(Math.random()*40);render()};render();
