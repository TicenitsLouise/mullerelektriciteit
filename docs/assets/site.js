const $=i=>document.getElementById(i),TEL='32471490092';
if($('kast')){$('kast').innerHTML=['Keuken','Living','Badkamer','Oven','Laadpaal','Tuin'].map((x,i)=>`<button type="button" aria-pressed="${i!==5}"><i></i>${x}</button>`).join('');
$('kast').onclick=e=>{const b=e.target.closest('button');b?.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')};
}
if($('temp')){const K=[['Warm','#ffdf9e'],['Neutraal','#fff0d2'],['Koel','#e4ebf0']];
$('temp').innerHTML=K.map((k,i)=>`<button type="button" aria-pressed="${!i}" data-i="${i}">${k[0]}</button>`).join('');
$('temp').onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of $('temp').children)x.setAttribute('aria-pressed',x===b);$('licht').style.background=K[b.dataset.i][1]};
}
const zicht=new Map(),kijk=new IntersectionObserver(es=>{for(const e of es)zicht.set(e.target,e.isIntersecting);document.querySelector('.bar').classList.toggle('weg',[...zicht.values()].some(Boolean))});document.querySelectorAll('main .cta,#f').forEach(e=>kijk.observe(e));
if($('vr')){const bel=['Bel Anneline','tel:+'+TEL];
const V={
 a:['Hebben je buren nog licht?','Kijk even naar de ramen in de straat of de straatverlichting.','b','net'],
 b:['Is er een schakelaar uitgesprongen in je zekeringkast?','Eén schakelaar staat dan anders dan de rest.','c','geen'],
 c:['Blijft hij aan als je hem terugzet?','Trek eerst de stekkers uit van de toestellen op die kring. Zet de schakelaar daarna één keer terug aan.','toestel','uit'],
 net:['Het ligt wellicht aan het net','Kijk op de website van Fluvius of er een stroompanne is in je straat.',['Naar Fluvius','https://www.fluvius.be']],
 geen:['Dan zoek ik het graag voor je uit','Laat alles zoals het is en bel me. Vertel erbij welke kamers zonder stroom zitten.',bel],
 toestel:['Wellicht is een toestel de oorzaak','Steek de toestellen één voor één weer in. Valt de kring opnieuw uit, laat dat laatste toestel dan uitgetrokken.',['Blijft het gebeuren? Bel me',bel[1]]],
 uit:['Laat hem uit en bel me','Er zit wellicht een fout in de kring zelf. Probeer hem niet opnieuw aan te zetten.',bel]};
const toon=k=>{const q=V[k];$('vr').innerHTML=`<h3>${q[0]}</h3><p>${q[1]}</p>`;const r=k==='a'?'':'<button type="button" class="btn om" data-k="a">Opnieuw</button>';
 $('ant').innerHTML=q.length===4?`<button type="button" class="btn dk" data-k="${q[2]}">Ja</button><button type="button" class="btn dk" data-k="${q[3]}">Nee</button>`+r:`<a class="btn dk" href="${q[2][1]}" ${q[2][1][0]==='h'?'target="_blank" rel="noopener"':''}>${q[2][0]}</a>`+r};
$('ant').onclick=e=>{const k=e.target.dataset.k;if(k){toon(k);$('ant').firstElementChild.focus({preventScroll:true})}};toon('a');
}
if($('scene')){const S={Goeiemorgen:['1100','0000'],Filmavond:['0010','1111'],Vertrekken:['0000','1111']},k=document.querySelectorAll('.km'),z=n=>{k.forEach((g,i)=>{g.classList.toggle('aan',S[n][0][i]==='1');g.classList.toggle('toe',S[n][1][i]==='1')});for(const b of $('scene').children)b.setAttribute('aria-pressed',b.textContent===n)};$('scene').innerHTML=Object.keys(S).map(n=>`<button type="button">${n}</button>`).join('');$('scene').onclick=e=>{const b=e.target.closest('button');b&&z(b.textContent)};z('Goeiemorgen')}
if($('f')){$('chips').innerHTML=['Laadpaal','Domotica','Verlichting','Zekeringkast','Renovatie','Keuring','Herstelling','Iets anders'].map((x,i)=>`<label><input type="radio" name="werk" id="werk${i}" value="${x}" ${i?'':'checked'}><span>${x}</span></label>`).join('');
const text=()=>`Dag Anneline,\n\nIk ben ${$('naam').value.trim()} uit ${$('gemeente').value.trim()}.\nHet gaat over: ${document.querySelector('[name=werk]:checked').value}.\n\n${$('uitleg').value.trim()}`;
$('f').onsubmit=e=>{e.preventDefault();const a=document.createElement('a');a.href=`https://wa.me/${TEL}?text=${encodeURIComponent(text())}`;a.target='_blank';a.rel='noopener';a.click();$('msg').textContent='Je bericht staat klaar in WhatsApp. Druk daar nog op verzenden.'};
$('kopie').onclick=async()=>{if(!$('f').reportValidity())return;try{await navigator.clipboard.writeText(text());$('msg').textContent='Gekopieerd. Plak het in een mail of sms.'}catch{$('msg').textContent='Kopiëren lukte niet. Gebruik de WhatsApp-knop of bel me.'}};}
const menus=document.querySelectorAll('header nav .sub,.menu');
addEventListener('click',e=>menus.forEach(m=>{if(!m.contains(e.target))m.open=false}));
addEventListener('keydown',e=>{if(e.key==='Escape')menus.forEach(m=>{if(m.open){m.open=false;m.querySelector('summary').focus()}})});
