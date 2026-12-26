"use strict";
const keep=document.querySelector('#keep');
const key='sunday27-saved';
const id=Number(document.querySelector('main').dataset.trip);
let saved=new Set();
function display(){
 document.querySelector('.saveList b').textContent=saved.size;
 keep.setAttribute('aria-pressed',saved.has(id));
 keep.querySelector('span').textContent=saved.has(id)?'Saved':'Save trip';
}
function reload(){
 try{saved=new Set(JSON.parse(localStorage.getItem(key))||[])}catch{}
 display();
}
keep.onclick=()=>{
 if(saved.has(id))saved.delete(id);else saved.add(id);
 try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{}
 display();
};
window.addEventListener('pageshow',reload);
window.addEventListener('storage',reload);
reload();
document.querySelector('#print').onclick=()=>window.print();
function fallback(im){
 const msg=document.createElement('span');
 msg.className='fallback';
 msg.textContent=im.alt+' · Photo unavailable';
 im.replaceWith(msg);
}
document.querySelectorAll('img').forEach(im=>{
 if(im.complete&&!im.naturalWidth)fallback(im);else im.onerror=()=>fallback(im);
});
