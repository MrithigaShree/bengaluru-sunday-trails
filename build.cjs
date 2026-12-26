const fs=require('node:fs');
const {icon,link,map,trips,photos,credit,urls,picture,listLinks}=require('./places.js');
const plans=require('./plans.cjs');
const home=fs.readFileSync('index.html','utf8');
const header=home.slice(0,home.indexOf('<main>'))
 .replace(/<link rel="preload".*\n/,'')
 .replace(/<script.*<\/script>\n/g,'')
 .replace('<body id="top">','<body id="top" class="day">')
 .replace('href="#trips" class="skip">Skip to trips','href="#schedule" class="skip">Skip to itinerary')
 .replace('href="#top"','href="index.html"')
 .replace('href="#trips" class="on"','href="index.html#trips"')
 .replace('href="#plan"','href="index.html#plan"')
 .replace('href="#check"','href="index.html#check"')
 .replace(/<button class="saveList".*?<\/button>/,'<a class="saveList" href="index.html#saved">'+icon('heart')+'Saved <b>0</b></a>');
const footer=home.match(/<footer>.*<\/footer>/)[0].replace('href="#top"','href="index.html"');
const weather={
 city:['Bengaluru','https://www.timeanddate.com/weather/india/bengaluru/ext'],
 kanaka:['Kanakapura','https://www.timeanddate.com/weather/@1268189/ext'],
 anekal:['Anekal','https://www.timeanddate.com/weather/@1278609/ext'],
 rama:['Ramanagara','https://www.news9live.com/weather-forecast/ramanagara-weather-update']
};
function makePage(t,i){
 const p=plans[i], pin=Object.values(t.maps)[0];
 const [town,forecast]=weather[({1:'rama',5:'anekal',7:'kanaka'})[i]||'city'];
 const weatherLine=i===1?'Partly cloudy, 29° / 17°C · News9':'Cloudy, 28° / 16°C · Timeanddate';
 const destination='https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+encodeURIComponent(pin);
 const title=i===9?'Palace gates & parking':i===0?'Make at MAP':t.status;
 const review=t.google?'Google Maps · '+(t.place||t.title.split(' + ')[0]):t.review;
 const related=p.near.map(n=>'<a class="option" href="'+urls[n]+'">'+picture(trips[n].img)+'<span><small>'+trips[n].tag+'</small>'+trips[n].title+'</span>'+icon('arrow')+'</a>').join('');
 const notes=[t.img,...(p.album||[])].map(credit).join('<br>');
 const steps=p.steps.map(([time,label,body])=>'<li><b>'+time+'</b><h3>'+label+'</h3><p>'+body+'</p></li>').join('\n');
 return header.replace(/<title>.*<\/title>/,'<title>'+t.title+' · Sunday Trails</title>').replaceAll(/<i data-i="(.*?)"><\/i>/g,(_,n)=>icon(n))+
 `<main data-trip="${i}">
<section class="first"><div class="wrap">
<a class="crumb" href="index.html#trips">← All day trips</a>
<div class="post">
<div>
<div class="eyebrow">${icon(i===0?'star':'calendar')} Sunday, 27 December 2026</div>
<h1>${t.title}</h1>
<p>${t.summary}</p>
<div class="buttons"><a class="cta" href="#schedule">See the day plan ${icon('arrow')}</a><button id="keep" aria-pressed="false">${icon('heart')} <span>Save trip</span></button></div>
</div>
<figure>${picture(t.img)}<figcaption>${t.tag}</figcaption></figure>
</div>
<div class="facts">
<div>${icon('car')}<span>From South Bengaluru<b>${t.drive} one way</b></span></div>
<div>${icon('sun')}<span>Leave around<b>${p.steps[0][0]}</b></span></div>
<div>${icon('pin')}<span>Estimated return<b>${p.back}</b></span></div>
</div>
</div></section>
<section class="route" id="schedule"><div class="wrap block">
<div class="toolbar"><h2>Your Sunday plan</h2><button class="line" id="print">Print itinerary</button></div>
<div class="planGrid">
<div>
<div class="call ${i?'warn':''}"><h3>27 Dec · ${title}</h3>${t.access} ${i===0?link('Event details',t.sources['Official event']):i===9?link('Summit notice',t.sources['Summit dates']):''}</div>
<a class="line driveJump" href="#driving">${icon('car')} Driving &amp; parking ↓</a><ol>${steps}</ol>
</div>
<aside id="driving">
<h3>Driving &amp; parking</h3>
<p>${p.parking}</p>
<a class="cta" href="${destination}">${icon('car')} Driving directions ${icon('out')}</a>
<div class="links maps">${listLinks(t.maps,true)}</div>
<p class="caption">Parking spaces and charges can change. Check live traffic for both legs. Maps will ask for a starting point if needed.</p>
<hr>
<h3>Usual hours &amp; tickets</h3>
<p>${t.hours}</p>
<h3>Sunday forecast</h3>
<p>${link(town,forecast)} · ${weatherLine}. Town forecast checked 26 Dec. Local conditions may differ. ${link('Check alerts','https://sachet.ndma.gov.in/')}</p>
<h3>If plans change</h3><p>${p.backup}</p>
${p.album?'<div class="pair">'+p.album.map(picture).join('')+'</div><small>'+p.album.map(n=>photos[n][0]).join(' · ')+' · Earlier visits</small>':''}
</aside>
</div></div></section>
<section class="wrap block endnotes">
<h2>${i===9?'Nearby places to choose from':'Two more ideas'}</h2>
<p>${i===9?'Pick one after lunch, or use it as the whole outing if palace entry falls through.':'Compare these as alternative days out. Drive times start in South Bengaluru.'}</p>
<div class="others">${related}</div>
<div class="notes">
<article><h3>Visitor reviews</h3>
<p>${link(review,t.url||map(pin))}${t.url?' · '+link('Google Maps reviews',map(t.score?t.maps.Reservoir:pin)):''}</p>
${t.score||t.google?'<strong>'+(t.google||t.score)+'</strong><p>Family snapshot, 26 December 2026. Ratings change and don’t establish entry.</p>':''}
${t.opinion?'<p>'+t.opinion+' This is one visitor’s view.</p>':''}
</article>
<article><h3>Check the sources</h3><div class="links">${listLinks(t.sources)}</div><p class="caption">Photos from Wikimedia Commons, resized or cropped for display. Earlier visits only.</p><div class="credits">${notes}</div></article>
</div>
<a class="line" href="index.html#trips">← Explore all twelve trips</a>
</section></main>
${footer}
<script src="day.js"></script>
</body></html>`.replaceAll('href="https://','target="_blank" rel="noopener noreferrer" href="https://');
}
trips.forEach((t,i)=>fs.writeFileSync(urls[i],makePage(t,i)));
