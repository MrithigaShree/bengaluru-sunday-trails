"use strict";
const $=s=>document.querySelector(s);
const icons={
 heart:'<path d="M20.8 5.7a5.3 5.3 0 0 0-7.5 0L12 7l-1.3-1.3a5.3 5.3 0 1 0-7.5 7.5L12 21l8.8-7.8a5.3 5.3 0 0 0 0-7.5Z"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',
 out:'<path d="M5 19 19 5M6 5h13v13"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15h2m4 0h2"/>',
 waves:'<path d="M2 6q2 2 5 0t5 0 5 0 5 0M2 12q2 2 5 0t5 0 5 0 5 0M2 18q2 2 5 0t5 0 5 0 5 0"/>',
 leaf:'<path d="M6 18C-3 3 14 7 21 2c0 9 0 22-15 16zm-3 4 12-12"/>',
 palette:'<path d="M12 22A10 10 0 1 1 22 12c0 7-8-1-7 6q1 4-3 4Z"/><g fill="currentColor" stroke="none"><circle cx="7" cy="14" r="1.5"/><circle cx="8" cy="9" r="1.5"/><circle cx="13" cy="7" r="1.5"/><circle cx="17" cy="10" r="1.5"/></g>',
 star:'<path fill="currentColor" d="m12 2 3 6.5 7 1-5 5 .9 7L12 18l-6 3.5 1-7-5-5 7-1z"/>',
 bag:'<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M9 7V3h6v4m-7 0v14m8-14v14"/>',
 sun:'<circle cx="12" cy="12" r="5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
 car:'<path d="m4 11 2-6h12l2 6M3 17v3m18-3v3M6 14h2m8 0h2"/><rect x="2" y="10" width="20" height="8" rx="2"/>',
 pin:'<path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
 x:'<path d="m5 5 14 14M5 19 19 5"/>'
};
const icon=k=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+icons[k]+'</svg>';
document.querySelectorAll('[data-i]').forEach(n=>n.outerHTML=icon(n.dataset.i));
const link=(label,url)=>'<a href="'+url+'">'+label+icon('out')+'</a>';
const map=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const urban='https://bengaluruurban.nic.in/en/tourist-place/',south='https://bengalurusouth.nic.in/en/',ta='https://www.tripadvisor.in/Attraction_Review-';
const eventURL='https://map-india.org/map-events/make-at-map-23/',visit='https://map-india.org/visit-us/',faq='https://map-india.org/about/faqs/';
const call=(num)=>'<a href="tel:+91'+num.replace(/ /g,'').replace(/^0/,'')+'">'+num+'</a>';
const trips=[
{title:'Museum of Art & Photography',type:'Culture',tag:'Art & photography',img:24,drive:'35–75 min',summary:'Make a New Year card at MAP’s free Sunday drop-in, then hunt for your favourite photograph.',
 status:'27 Dec · Event listed',access:'MAP lists Make at MAP for 11:30 am–3:30 pm on 27 December. It’s free, at the lower-ground HDFC Learning Centre. Call '+call('080 6933 4100')+' for changes, age guidance and capacity. A listing doesn’t reserve a place.',
 hours:'Sundays 10 am–7:30 pm, last entry 7 pm. Some galleries are free. Optional Access Pass ₹200 general or ₹100 with eligible ID, including children 6–17 and seniors. Under 6s need no pass.',
 plan:'Leave at 9 am for 22 Kasturba Road. Explore the free galleries from 10 am, drop in for cards at 11:30 am, then take a lunch break and leave around 2 pm. Allow extra time for parking.',
 maps:{MAP:'Museum of Art and Photography MAP 22 Kasturba Road Bengaluru','Cubbon Park metro':'Cubbon Park Metro Station Bengaluru'},
 sources:{'Official event':eventURL,'Visit MAP':visit,'MAP FAQ':faq},
 google:'4.5/5 · 2,932 reviews',opinion:'In one Google review, spoorthi R liked the art, photographs and interactive activities.'},
{title:'Janapada Loka + Channapatna',type:'Culture',tag:'Folk art & toys',img:3,extra:1,drive:'1½–2½ hr',summary:'Look for puppets at the folk museum, then pick out a bright, lacquered wooden toy.',
 status:'Call both stops',access:'Best longer outing if both stops confirm. Confirm the galleries and any special closure at '+call('96866 01166')+'. Try Meeran Art and Crafts on '+call('81236 11123')+' for walk-in shopping. Neither shop hours nor demonstrations are confirmed.',
 hours:'The museum FAQ says daily 9:30 am–5 pm, cleared by 4:45 pm. Other listings differ on Tuesdays. Individual rates are ₹100 for elders, ₹50 for children below 12 and ₹200 for foreigners.',
 plan:'Leave at 9 am. Allow 10:30–11:30 am for arrival on the old Mysuru Road. Spend about 90 minutes with the puppets, instruments and village tools. Have lunch near Ramanagara, allow 20–40 minutes for the onward drive, then browse one confirmed shop. Leave by 3:30 pm for a roughly 5:30–6:30 pm return. Check the correct exit and skip the shop if return traffic builds.',
 maps:{Museum:'Janapada Loka Ramanagara','Toy shops':'Channapatna wooden toy shops Channapatna Karnataka'},
 sources:{'Museum FAQ':'https://janapadaloka.in/faq/','Karnataka Tourism':'https://karnatakatourism.org/en/attractions/janapada-loka/','District crafts':south+'district-produce/handicraft/','Toy maker':'https://www.channapatnatoys.co.in/contactus/','Route guide':'https://www.imptbengaluru.in/day-trips/janapada-loka/'},
 google:'4.3/5 · 15,536 reviews',opinion:'jayaraj amin’s five-star Google review, shown as three months old, singled out the traditional homes, folk art, handicrafts, instruments and cultural displays.'},
{title:'Big Banyan Tree + Manchanabele',type:'Nature',tag:'Tree & reservoir',img:6,drive:'1½–2 hr',summary:'Follow the banyan’s hanging roots. Make the tree and lunch the whole outing if needed.',
 status:'Conflicting hours',access:'Check tree entry before leaving. Treat the reservoir as optional. A Tripadvisor snippet suggests the dam is closed to visitors. Neither the dam nor a viewpoint has confirmed public access for Sunday.',
 hours:'The district lists 7 am–6 pm every day, but the page was last updated on 16 August 2018. Google Maps showed 8 am–5:30 pm on 26 December 2026. Both are routine listings. No dependable reservoir visiting hours found.',
 plan:'Leave at 9 am. Explore Dodda Alada Mara around 11 am and have lunch nearby. Keep food packed away from monkeys. Only add Manchanabele if staff confirm a legal public viewing spot. Stay off the dam and shoreline. No swimming. Head back by 3 pm for a daylight return.',
 maps:{Tree:'Dodda Alada Mara Big Banyan Tree Kethohalli Bengaluru',Reservoir:'Manchanabele Dam Karnataka'},
 sources:{'District hours':urban+'big-banyan-tree/','District reservoir advice':south+'tourist-place/manchanaabele-dam/'},
 review:'Tripadvisor · Manchanabele Dam',score:'3.5/5 · 77 reviews',url:ta+'g8138613-d3530377-Reviews-Manchanabele_Dam-Manchanabele_Bangalore_Rural_District_Karnataka.html'},
{title:'Tipu Sultan’s Summer Palace',type:'Culture',tag:'Old city & architecture',img:20,drive:'30–65 min',summary:'Trace the arches with your eyes, count the columns and sketch a favourite pattern over lunch.',
 status:'Check admission',access:'This Archaeological Survey of India monument is near KR Market. No special Sunday notice verified. Check the ticket counter, accessible areas and photography rules. Pick the Bengaluru palace, not the one in Srirangapatna.',
 hours:'Bengaluru Urban lists daily 8:30 am–5:30 pm. Verify the current entry fee and any restoration restrictions.',
 plan:'Leave at 9 am, allow extra time around the market and explore for about an hour from 10:15 am. Compare the patterns on the arches. Have an early lunch in the old city, then head back by 1 pm. Use a cab if parking looks difficult.',
 maps:{Palace:"Tipu Sultan's Summer Palace Kalasipalya Bengaluru Karnataka"},
 sources:{'District guide':urban+'tipu-sultans-summer-palace/'},review:'Tripadvisor · Fort and palace',url:ta+'g297628-d631366-Reviews-Tipu_Sultan_Fort_and_Palace_Bangalore_KR_Market-Bengaluru_Bangalore_District_Karna.html'},
{title:'Visvesvaraya Museum (VITM)',type:'Culture',tag:'Science & design',img:19,drive:'35–75 min',summary:'Pick two galleries, try a science experiment and find a machine you’d like to build.',
 status:'Check shows',access:'The Visvesvaraya Industrial and Technological Museum makes an easy alternative to MAP. Call '+call('080 2286 6200')+' for gallery availability, entry and show slots. Sunday queues could change the plan.',
 hours:'Daily 9:30 am–6 pm, counter closes 5:30 pm. Usual exceptions are Deepavali and Ganesha Chaturthi. From 1 April 2026 general entry is ₹100, free for children below 5. A general 3D show ticket is ₹50 extra.',
 plan:'Leave around 9 am. Try Fun Science and Engine Hall from 10:15 am, allowing time for queues. Add a 3D show only if tickets and timing suit. Lunch near Kasturba Road around 1 pm, then leave by 2:30 pm.',
 maps:{VITM:'Visvesvaraya Industrial and Technological Museum Kasturba Road Bengaluru'},sources:{'Museum hours':'https://www.vismuseum.gov.in/timing.php','Official prices':'https://www.vismuseum.gov.in/ticket.php',Galleries:'https://vismuseum.gov.in/'},google:'4.6/5 · 17,785 reviews'},
{title:'Muthyala Maduvu (Pearl Valley)',type:'Waterfalls',tag:'Waterfall & shrine',img:11,drive:'1–1½ hr',summary:'Take a short outing near Anekal for the valley and shrine. The cascade depends on rain.',
 status:'Flow unknown',access:'Confirm the gate, steps, shrine and water flow locally. Neither the cascade nor dam views are assured on 27 December. Skip the descent if anyone finds steep steps difficult.',
 hours:'Holidify lists 6 am–6 pm. Incredible India lists 24 hours. The district gives no hours. Stick to daylight if local staff confirm entry.',
 plan:'Set off at 9 am. Allow an hour for the valley and Shiva shrine if accessible. Watch for monkeys, keep snacks sealed and avoid wet steps and rocks. Lunch in Anekal, then only stop for a permitted dam view. Head back around 2:30 pm.',
 maps:{Falls:'Muthyala Maduvu Waterfall Trek Anekal Karnataka',Lunch:'Restaurants Anekal Karnataka'},
 sources:{'District guide':urban+'muthyalamaduvu/','Incredible India':'https://www.incredibleindia.gov.in/en/karnataka/bengaluru/muthyala-maduvu',Holidify:'https://www.holidify.com/places/bangalore/muthyala-maduvu-sightseeing-124440.html','Steps & shrine':'https://www.trawell.in/karnataka/bangalore/muthyala-maduvu'},google:'3.7/5 · 6,402 reviews',place:'Muthyala Maduvu Waterfall Trek'},
{title:'National Gallery of Modern Art',type:'Culture',tag:'Painting & sculpture',img:22,drive:'45–90 min',summary:'Go on a slow family art hunt through a mansion on Palace Road. Give each painting a new title.',
 status:'Check galleries',access:'Ask NGMA Bengaluru on '+call('080 2234 2338')+' about holiday hours and current displays. Plan a self-guided visit. Its regular gallery walk schedule doesn’t list Sunday.',
 hours:'NGMA lists weekends 11 am–8 pm, closed Mondays and national holidays. The page lists ₹20 for Indians, ₹500 for foreign nationals and free entry through Class XII with school ID. Recheck at the desk.',
 plan:'Leave about 9:30 am. Have breakfast nearby if early, then explore from 11 am to 12:30 pm. Find one work each to describe to the others. Lunch near Palace Road and leave by 2 pm.',
 maps:{NGMA:'National Gallery of Modern Art 49 Palace Road Bengaluru'},
 sources:{'NGMA hours':'https://www.ngmaindia.gov.in/ngma_bangaluru_hours_admission.asp','Contact NGMA':'https://ngmaindia.gov.in/ngma_bangaluru_contactus.asp'},
 review:'Tripadvisor · NGMA',url:ta+'g297628-d3671421-Reviews-National_Gallery_of_Modern_Art-Bengaluru_Bangalore_District_Karnataka.html'},
{title:'Chunchi Falls + Sangama',type:'Waterfalls',tag:'Falls & confluence',img:10,drive:'2–2½ hr',summary:'A longer day for views of the Arkavathi and its meeting with the Kaveri. Stay on dry land.',
 status:'Check both gates',access:'Confirm forest and local entry restrictions, flow and safe viewing areas at both sites. Do not enter either river or the pools. Stay well behind barriers, away from the gorge and slick rock edges.',
 hours:'Trawell lists 9 am–6 pm for Chunchi. No reliable Sunday hours confirmed for Sangama. Use daylight only and disregard any suggestions to swim.',
 plan:'Leave 8:30–9 am. Stop near Kanakapura for an early lunch or collect packed food before the falls to avoid backtracking. See Chunchi from a safe permitted spot. Only add Sangama if access and time allow. Start home by 3:30 pm. Allow 3 hours or more if traffic builds.',
 maps:{Falls:'Chunchi Falls Kanakapura Karnataka',Sangama:'Sangama Kaveri Arkavathi Kanakapura Karnataka'},
 sources:{'District falls guide':south+'places-of-interest/','District confluence guide':south+'tourist-place/sangama-and-mekedatu/','Trawell hours':'https://www.trawell.in/karnataka/bangalore/chunchi-falls'},
 review:'Tripadvisor · Chunchi',url:ta+'g27423721-d8702251-Reviews-Chunchi_Falls-Madarahalli_Ramanagara_District_Karnataka.html'},
{title:'Thottikallu (TK) Falls',type:'Waterfalls',tag:'Seasonal cascade',img:7,drive:'45–90 min',summary:'A short drive, but uncertain trail access. Save this one until you can confirm entry.',
 status:'Hold off for now',access:'Wanderlog flags a closure. That’s a third-party listing, not an official order for 27 December. No dependable gate hours or flow report found. Skip unless local authorities confirm public entry and a safe approach.',
 hours:'Daylight is a safety preference only. For a separate Art of Living campus visit, ask '+call('080 6726 2626')+' about Sunday visitor rules, timings and registration.',
 plan:'If cleared, leave around 9:30 am. Expect limited facilities, carry water and avoid slippery rocks and stream crossings. Lunch on Kanakapura Road, then the campus only with permission. Leave by mid-afternoon.',
 maps:{Falls:'Thottikallu Falls Karnataka',Campus:'Art of Living International Center Kanakapura Road Bengaluru'},
 sources:{'Wanderlog listing':'https://wanderlog.com/place/details/764050/thottikallu-falls','Campus guide':'https://bangaloreashram.org/must-see-places/'},google:'3.9/5 · 13,833 reviews'}
];
const photos={
1:['Janapada Loka gate','Sandeshsandym','Janapada_Loka..jpg',3],
3:['Channapatna toys','HPNadig','Channapatna-toys.jpg',3],
6:['Dodda Alada Mara','BostonMA at English Wikipedia','DodaAladaMara.jpg',3],
7:['Thottikallu Falls','Manjukirans at English Wikipedia','Thottikallu_falls.jpg',0],
10:['Chunchi Falls','Mishrasasmita','Chunchifalls.jpg',4],
11:['Pearl Valley rock face','Mishrasasmita','Muthyalamaduvu1.jpg',4],
16:['Wheeled animal at MAP','Gpkp','Museum_of_Art_and_Photography,_Bangalore_(2025)_90.jpg',4],
19:['VITM façade','Krishnendu biswas','Visvesvaraya_Industrial_and_Technological_Museum_Bangalore.jpg',4],
20:['Summer Palace','PBallal','Tippu_Sultan_Summer_Palace_Bangalore.jpg',4],
22:['NGMA Bengaluru','Rameshng','National_Gallery_of_Modern_Art_-_NGMA_-_Bangalore_6644.JPG',3],
23:['MAP gallery','Gpkp','Museum_of_Art_and_Photography,_Bangalore_(2025)_37.jpg',4],
24:['MAP exterior','Gpkp','Museum_of_Art_and_Photography,_Bangalore_(2025)_109.jpg',4]
};
const credit=n=>{
 let [alt,by,f,v]=photos[n];
 return link(alt,'https://commons.wikimedia.org/wiki/File:'+f)+' · '+by+' · '+(v?link('CC BY-SA '+v+'.0','https://creativecommons.org/licenses/by-sa/'+v+'.0/'):'Public domain')
};
$('#credits ul').innerHTML=Object.keys(photos).map(n=>'<li>'+credit(n)+'</li>').join('');
const timeline=[
 ['9:00 am','Leave South Bengaluru','Budget 35–75 minutes plus parking. Check live traffic first. Try a cab or the metro to Cubbon Park if roads look busy.'],
 ['10:15 am','Start with a picture hunt','At 22 Kasturba Road, ask about drop-in space. Pick a colour and look for it in the free galleries. Arrived before 10? Take a breakfast break.'],
 ['11:30 am','Make a New Year card','Head downstairs to the HDFC Learning Centre. Use a detail from a favourite work as inspiration. Allow about an hour at your own pace.'],
 ['12:45 pm','Lunch and a breather','Try the museum café or a nearby restaurant. If it’s dry and everyone has energy, take a short stroll in Cubbon Park where permitted.'],
 ['2:00 pm','Head home','Aim for 3–3:30 pm. Sunday traffic or parking queues could stretch that. Skip the walk if the roads are filling up.']
];
$('#timeline').innerHTML=timeline.map(([time,title,body])=>'<li><b>'+time+'</b><h3>'+title+'</h3><p>'+body+'</p></li>').join('');
$('#ticketLinks').innerHTML=link('MAP visitor guide',visit)+link('Google Maps',map(trips[0].maps.MAP));
const storage={
 get(key,fallback){try{return JSON.parse(localStorage.getItem('sunday27-'+key))||fallback}catch{return fallback}},
 put(key,val){try{localStorage.setItem('sunday27-'+key,JSON.stringify(val))}catch{}}
};
const packing=['Call ahead about entry and special hours','Check weather alerts and road traffic','Pack water, snacks, hats and a light layer','Bring ID for concessions and a charged phone'];
const checked=storage.get('check',{});
$('#checklist').innerHTML=packing.map((x,i)=>'<label><input type="checkbox" data-task="'+i+'" '+(checked[i]?'checked':'')+'><span>'+x+'</span></label>').join('');
$('#checklist').onchange=e=>{checked[e.target.dataset.task]=e.target.checked;storage.put('check',checked)};
let filter='All',onlySaved=false;
const saved=new Set(storage.get('saved',[]));
const picture=n=>'<img src="images/'+n+'.jpg" alt="'+photos[n][0]+'">';
const filters=document.querySelectorAll('[data-type]');
const heart=i=>'<button class="heart" data-heart="'+i+'" aria-label="Save '+trips[i].title+'" aria-pressed="'+saved.has(i)+'">'+icon('heart')+'</button>';
const panel=$('dialog');
function render(){
 $('.saveList b').textContent=saved.size;
 $('.saveList').setAttribute('aria-pressed',onlySaved);
 $('#heading').textContent=onlySaved?'Saved trips':'Pick your adventure';
 filters.forEach(b=>b.setAttribute('aria-pressed',b.dataset.type===filter));
 let count=0;
 $('#cards').innerHTML=trips.map((t,i)=>{
 if((onlySaved&&!saved.has(i))||(filter!=='All'&&t.type!==filter))return '';
 count++;
 return '<article class="trip"><div class="cover">'+picture(t.img)+(i===0?'<span class="best">'+icon('star')+'Sunday’s pick</span>':'')+heart(i)+'</div><div class="copy"><div class="meta"><span>'+t.tag+'</span><span>'+icon('car')+t.drive+'</span></div><h3><button data-open="'+i+'">'+t.title+'</button></h3><p>'+t.summary+'</p><div class="more"><span class="flag '+(i===0?'yes':'')+'">'+t.status+'</span><span>View trip '+icon('arrow')+'</span></div></div></article>'
 }).join('')||'<div class="empty"><h3>No trips saved here yet</h3><p>Use the heart on a trip to keep it on this device.</p><button class="cta" id="reset">Browse all trips</button></div>';
 $('#live').textContent=count+' trips shown, '+saved.size+' saved.';
}
function listLinks(obj,isMap=false){
 return Object.entries(obj).map(([l,u])=>link(l,isMap?map(u):u)).join('');
}
function show(i){
 const t=trips[i],q=Object.values(t.maps)[0];
 $('#tripContent').innerHTML='<div class="detailpic">'+picture(t.img)+(t.extra?picture(t.extra):'')+'</div><div class="inside"><div class="meta"><span>'+t.tag+'</span><span>'+icon('car')+t.drive+' one way</span></div><h2 id="tripTitle">'+t.title+'</h2><div class="links maps">'+listLinks(t.maps,true)+'</div><div class="call '+(i?'warn':'')+'"><h3>27 Dec · '+(i?t.status:'Event listed')+'</h3>'+t.access+'</div><h3>Routine hours & admission</h3><p>'+t.hours+'</p><h3>A self-guided day</h3><p>'+t.plan+'</p>'+(i===0?'<a class="line" href="#plan">Full Sunday itinerary '+icon('arrow')+'</a>':'')+'<h3>Visitor reviews</h3>'+link(t.google?'Google Maps · '+(t.place||t.title.split(' + ')[0]):t.review,t.url||map(q))+(t.url?' · '+link('Google Maps reviews',map(t.score?t.maps.Reservoir:q)):'')+((t.google||t.score)?'<p><strong>'+ (t.google||t.score)+'</strong><br>Family snapshot, 26 Dec 2026. Ratings change and don’t establish entry.</p>':'')+(t.opinion?'<p>'+t.opinion+' This is one visitor’s view.</p>':'')+'<h3>Check the sources</h3><div class="links">'+listLinks(t.sources)+'</div><p class="caption">Earlier photos · '+credit(t.img)+(t.extra?'<br>'+credit(t.extra):'')+'</p></div>';
 externalLinks(panel);panel.showModal();panel.scrollTop=0;document.body.classList.add('locked');
}
panel.onclose=()=>document.body.classList.remove('locked');
panel.onclick=e=>{if(e.target===panel||e.target.closest('.close,a[href^="#"]'))panel.close()};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.hasAttribute('data-open'))show(+b.dataset.open);
 if(b.hasAttribute('data-heart')){
 const i=+b.dataset.heart;
 if(saved.has(i))saved.delete(i);else saved.add(i);
 storage.put('saved',[...saved]);render();
 (document.querySelector('[data-heart="'+i+'"]')||$('.saveList')).focus({preventScroll:true});
 }
 if(b.dataset.type){filter=b.dataset.type;render()}
 if(b.matches('.saveList,#reset')){
 onlySaved=b.id==='reset'?false:!onlySaved;filter='All';render();$('#trips').scrollIntoView();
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
