"use strict";
const $=s=>document.querySelector(s);
document.querySelectorAll('[data-i]').forEach(n=>n.outerHTML=icon(n.dataset.i));
$('#credits ul').innerHTML=Object.keys(photos).map(n=>'<li>'+credit(n)+'</li>').join('');
$('#timeline').innerHTML=timeline.map(([time,title,body])=>'<li><b>'+time+'</b><h3>'+title+'</h3><p>'+body+'</p></li>').join('');
$('#ticketLinks').innerHTML=link('MAP visitor guide',visit)+link('Google Maps',map(trips[0].maps.MAP));
const storage={
 get(key,fallback){try{return JSON.parse(localStorage.getItem('sunday27-'+key))||fallback}catch{return fallback}},
 put(key,val){try{localStorage.setItem('sunday27-'+key,JSON.stringify(val))}catch{}}
};
const packing=['Call ahead about entry and special hours','Check fuel, parking, road traffic and weather alerts','Pack water, snacks, hats and a light layer','Bring ID for concessions and a charged phone'];
const checked=storage.get('check',{});
$('#checklist').innerHTML=packing.map((x,i)=>'<label><input type="checkbox" data-task="'+i+'" '+(checked[i]?'checked':'')+'><span>'+x+'</span></label>').join('');
$('#checklist').onchange=e=>{checked[e.target.dataset.task]=e.target.checked;storage.put('check',checked)};
let filter='All',onlySaved=location.hash==='#saved';
const saved=new Set(storage.get('saved',[]));
const filters=document.querySelectorAll('[data-type]');
const heart=i=>'<button class="heart" data-heart="'+i+'" aria-label="Save '+trips[i].title+'" aria-pressed="'+saved.has(i)+'">'+icon('heart')+'</button>';

function render(){
 $('.saveList b').textContent=saved.size;
 $('.saveList').setAttribute('aria-pressed',onlySaved);
 $('#heading').textContent=onlySaved?'Saved trips':'Pick your adventure';
 filters.forEach(b=>b.setAttribute('aria-pressed',b.dataset.type===filter));
 let count=0;
 $('#cards').innerHTML=order.map(i=>{const t=trips[i];
 if((onlySaved&&!saved.has(i))||(filter!=='All'&&t.type!==filter))return '';
 count++;
 return '<article class="trip"><div class="cover">'+picture(t.img)+(i===0?'<span class="best">'+icon('star')+'Sunday’s pick</span>':'')+heart(i)+'</div><div class="copy"><div class="meta"><span>'+t.tag+'</span><span>'+icon('car')+t.drive+'</span></div><h3><a href="'+urls[i]+'">'+t.title+'</a></h3><p>'+t.summary+'</p><div class="more"><span class="flag '+(i===0?'yes':'')+'">'+t.status+'</span><span>Full plan '+icon('arrow')+'</span></div></div></article>'
 }).join('')||'<div class="empty"><h3>No trips saved here yet</h3><p>Use the heart on a trip to keep it on this device.</p><button class="cta" id="reset">Browse all trips</button></div>';
 $('#live').textContent=count+' trips shown, '+saved.size+' saved.';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;

 if(b.hasAttribute('data-heart')){
 const i=+b.dataset.heart;
 if(saved.has(i))saved.delete(i);else saved.add(i);
 storage.put('saved',[...saved]);render();
 (document.querySelector('[data-heart="'+i+'"]')||$('.saveList')).focus({preventScroll:true});
 }
 if(b.dataset.type){filter=b.dataset.type;render()}
 if(b.matches('.saveList,#reset')){
 onlySaved=b.id==='reset'?false:!onlySaved;filter='All';render();history.replaceState(null,'',onlySaved?'#saved':'#trips');$('#trips').scrollIntoView();
 }
});
function externalLinks(root) {
 root.querySelectorAll('a[href^="https://"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
}
externalLinks(document);
function fallback(im){
 const box=document.createElement('span');box.className='fallback';box.textContent=im.alt+' · Photo unavailable';im.replaceWith(box)
}
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')fallback(e.target)},true);
document.querySelectorAll('img').forEach(im=>{if(im.complete&&!im.naturalWidth)fallback(im)});
function nav(){
 const current=['check','plan','trips'].find(id=>$('#'+id).getBoundingClientRect().top<innerHeight*.42)||'trips';
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+current))
}
window.addEventListener('scroll',nav,{passive:true});
render();nav();
if(onlySaved)requestAnimationFrame(()=>$('#trips').scrollIntoView({behavior:'instant'}));
window.addEventListener('pageshow',()=>{saved.clear();storage.get('saved',[]).forEach(i=>saved.add(i));render()});
document.querySelector('nav a').onclick=()=>{onlySaved=false;filter='All';render()};
