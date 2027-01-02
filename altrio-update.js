// Altrio update 2027-01-01: Grok-sourced, Perplexity-verified listings + logo fix.
// No repeat pictures: each new listing gets its own generated picture (unique colors/icon/label).
(function(){
  // --- Logo: same place, smaller, no black box, no white background ---
  var img=document.querySelector('.heroPhoto');
  if(img){
    var el=img;
    for(var i=0;i<5&&el;i++){el.style.background='transparent';el.style.backgroundColor='transparent';el.style.border='0';el.style.boxShadow='none';el=el.parentElement;}
    img.style.cssText='display:block;margin:0 auto;width:min(320px,82%);height:auto;background:transparent;border:0;box-shadow:none;mix-blend-mode:multiply;filter:none;object-fit:contain;';
  }
  // --- Unique picture per listing (never reused) ---
  function pic(c1,c2,icon,label){
    var cv=document.createElement('canvas');cv.width=800;cv.height=450;var x=cv.getContext('2d');
    var g=x.createLinearGradient(0,0,800,450);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,800,450);
    x.globalAlpha=.22;x.fillStyle='#ffffff';
    x.beginPath();x.arc(690,70,150,0,7);x.fill();x.beginPath();x.arc(90,410,120,0,7);x.fill();x.globalAlpha=1;
    x.font='150px serif';x.textAlign='center';x.fillText(icon,400,235);
    x.fillStyle='#ffffff';x.font='bold 40px sans-serif';x.fillText(label,400,350);
    x.font='26px sans-serif';x.fillText('Verified volunteer listing',400,395);
    return cv.toDataURL('image/webp').split(',')[1];
  }
  var fresh=[
    {id:'gp-2027-001',name:'Petrified Forest Visitor Services Volunteer',org:'National Park Service - Petrified Forest National Park',kind:'Federal role',cat:'Environment',mode:'In person',city:'Petrified Forest National Park',state:'AZ',zip:'86028',desc:'Help visitors at Petrified Forest National Park. Verified open Jan 1, 2027; listing ends Apr 30, 2027. Apply through the official NPS volunteer page.',links:['https://www.nps.gov/pefo/getinvolved/volunteer.htm','https://www.volunteer.gov/s/volunteer-opportunity/a09SJ00000S0AVV'],slots:[],image:pic('#b45309','#78350f','\u{1F333}','Petrified Forest')},
    {id:'gp-2027-002',name:'CUIS Maintenance Aid Volunteer',org:'National Park Service - Cumberland Island National Seashore',kind:'Federal role',cat:'Environment',mode:'In person',city:'St. Marys',state:'GA',zip:'31558',desc:'Support maintenance work at Cumberland Island National Seashore. Verified open Jan 1, 2027 through the official NPS volunteer listing.',links:['https://www.nps.gov/cuis/getinvolved/volunteer.htm','https://www.volunteer.gov/s/volunteer-opportunity/a09SJ00000SZY8L'],slots:[],image:pic('#0f766e','#134e4a','\u{1F3DD}','Cumberland Island')},
    {id:'gp-2027-003',name:'Presidio Interpretation Volunteer',org:'National Park Service - Golden Gate National Recreation Area',kind:'Federal role',cat:'Environment',mode:'In person',city:'San Francisco',state:'CA',zip:'94129',desc:'Help interpret the Presidio for visitors in Golden Gate National Recreation Area. Verified open Jan 1, 2027; listing ends Mar 31, 2027.',links:['https://www.nps.gov/goga/getinvolved/volunteer.htm','https://www.volunteer.gov/s/volunteer-opportunity/a093d0000011VBC'],slots:[],image:pic('#1d4ed8','#172554','\u{1F309}','Presidio')},
    {id:'gp-2027-004',name:'Houston Food Bank Volunteer',org:'Houston Food Bank',kind:'Role',cat:'Food Security',mode:'In person',city:'Houston',state:'TX',zip:'77029',desc:'Sort, inspect and pack food for distribution to neighbors across Houston. Ongoing volunteer shifts verified Jan 1, 2027 on the official Houston Food Bank site.',links:['https://houstonfoodbank.org/give-help/volunteer'],slots:[],image:pic('#dc2626','#7f1d1d','\u{1F96B}','Houston Food Bank')},
    {id:'gp-2027-005',name:'San Antonio Food Bank Volunteer',org:'San Antonio Food Bank',kind:'Role',cat:'Food Security',mode:'In person',city:'San Antonio',state:'TX',zip:'78227',desc:'Sort and pack food and help with distributions in San Antonio. Ongoing volunteer shifts verified Jan 1, 2027 on the official San Antonio Food Bank site.',links:['https://safoodbank.org/volunteer'],slots:[],image:pic('#7c3aed','#3b0764','\u{1F34E}','San Antonio Food Bank')}
  ];
  if(typeof items!=='undefined'&&Array.isArray(items)){
    var seen=new Set(items.map(function(a){return a.id;}));
    fresh.forEach(function(a){if(!seen.has(a.id))items.unshift(a);});
    if(typeof render==='function')render();
  }
})();
// Altrio: organizations toggle, clickable orgs, nearby.
(function(){
if(typeof items==='undefined'||!Array.isArray(items))return;
var filters=document.querySelector('.filters'),grid=document.querySelector('.grid');
if(!filters||!grid)return;
var more=document.querySelector('#more');
var inputs=document.querySelectorAll('.search input');
var q=inputs[0],loc=inputs[1];
var selects=filters.querySelectorAll('select');
var original=items.slice();
var mode='opp',shown=24,near=null;
var st=document.createElement('style');
st.textContent='.altrioBar{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:18px 0 2px}.altrioToggle{display:inline-flex;border:1px solid #cfd8cf;border-radius:999px;padding:3px;background:#fff}.altrioToggle button{border:0;background:transparent;padding:8px 16px;border-radius:999px;font:inherit;font-weight:650;cursor:pointer;color:inherit}.altrioToggle button.on{background:#173f2c;color:#fff}.altrioNear{margin-left:auto;border:1px solid #cfd8cf;background:#fff;border-radius:999px;padding:9px 16px;font:inherit;font-weight:650;cursor:pointer;color:inherit}.altrioStatus{color:#5b6b5f;font-size:14px}.altrioOrgs{margin-top:8px}.altrioCount{color:#5b6b5f;margin:14px 0 0}.altrioOrg{display:flex;justify-content:space-between;gap:24px;align-items:baseline;padding:16px 4px;border-bottom:1px solid #e3e8e3}.altrioOrg button{border:0;background:none;padding:0;text-align:left;font:inherit;font-size:18px;font-weight:700;color:#173f2c;cursor:pointer}.altrioOrg button:hover{text-decoration:underline}.altrioOrgMeta{color:#5b6b5f;margin-top:3px}.altrioOrg>span{color:#5b6b5f;white-space:nowrap}.altrioMore{color:#132e28!important;background:#fff!important}.altrioMore:hover{color:#fff!important;background:#006856!important}.altrioMore{display:block;margin:22px auto 6px;border:1px solid #cfd8cf;background:#fff;border-radius:999px;padding:10px 20px;font:inherit;font-weight:650;cursor:pointer}.orgLink{cursor:pointer}.orgLink:hover{text-decoration:underline}@media(max-width:640px){.altrioOrg{display:block}.altrioOrg>span{display:block;margin-top:4px}.altrioNear{margin-left:0}}';
document.head.appendChild(st);
var bar=document.createElement('div');bar.className='altrioBar';
bar.innerHTML='<div class="altrioToggle" role="group" aria-label="Show"><button type="button" data-m="opp" class="on" aria-pressed="true">Opportunities</button><button type="button" data-m="org" aria-pressed="false">Organizations</button></div><button type="button" class="altrioNear">◎ Nearby</button><span class="altrioStatus" aria-live="polite"></span>';
filters.parentNode.insertBefore(bar,filters);
var status=bar.querySelector('.altrioStatus'),nearBtn=bar.querySelector('.altrioNear');
var orgBox=document.createElement('div');orgBox.className='altrioOrgs';orgBox.hidden=true;
grid.parentNode.insertBefore(orgBox,grid.nextSibling);
var countEl=filters.nextElementSibling;
if(countEl&&!/results|role leads/i.test(countEl.textContent))countEl=null;
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function norm(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');}
var stateMap={};
'Alabama:AL,Alaska:AK,Arizona:AZ,Arkansas:AR,California:CA,Colorado:CO,Connecticut:CT,Delaware:DE,District of Columbia:DC,Florida:FL,Georgia:GA,Hawaii:HI,Idaho:ID,Illinois:IL,Indiana:IN,Iowa:IA,Kansas:KS,Kentucky:KY,Louisiana:LA,Maine:ME,Maryland:MD,Massachusetts:MA,Michigan:MI,Minnesota:MN,Mississippi:MS,Missouri:MO,Montana:MT,Nebraska:NE,Nevada:NV,New Hampshire:NH,New Jersey:NJ,New Mexico:NM,New York:NY,North Carolina:NC,North Dakota:ND,Ohio:OH,Oklahoma:OK,Oregon:OR,Pennsylvania:PA,Rhode Island:RI,South Carolina:SC,South Dakota:SD,Tennessee:TN,Texas:TX,Utah:UT,Vermont:VT,Virginia:VA,Washington:WA,West Virginia:WV,Wisconsin:WI,Wyoming:WY'.split(',').forEach(function(p){var a=p.split(':');stateMap[a[0].toLowerCase()]=a[1];});
function selText(i){var s=selects[i];return s&&s.selectedIndex>=0?s.options[s.selectedIndex].text.trim():'';}
function expired(a){if(!a.slots||!a.slots.length)return false;var ds=a.slots.map(function(s){return Date.parse(typeof s==='string'?s:(s.date||s.start||s.when||''));}).filter(function(d){return !isNaN(d);});return ds.length&&Math.max.apply(null,ds)<Date.now()-86400000;}
function matches(a){
if(expired(a))return false;
var cause=selText(0);
if(cause&&!/^all/i.test(cause)){var cn=norm(a.cat),wn=norm(cause);var food=(cn==='foodsecurity'&&wn==='foodinsecurity');if(!food&&cn.indexOf(wn)<0&&wn.indexOf(cn)<0)return false;}
var state=selText(1);
if(state&&!/^all/i.test(state)){var code=stateMap[state.toLowerCase()]||state;if(a.state!==code)return false;}
var format=selText(2);
if(format&&!/^all/i.test(format)&&norm(a.mode)!==norm(format))return false;
var show=selText(3);
if(/role/i.test(show)&&!/role/i.test(a.kind||''))return false;
if(/dated|shift/i.test(show)&&!(a.slots&&a.slots.length))return false;
var hay=[a.name,a.org,a.cat,a.city,a.state,a.zip,a.mode,a.desc].join(' ').toLowerCase();
if(q&&q.value.trim()&&hay.indexOf(q.value.trim().toLowerCase())<0)return false;
if(loc&&loc.value.trim()){var lv=loc.value.trim().toLowerCase();var lc=stateMap[lv];if(lc){if(a.state!==lc)return false;}else if(hay.indexOf(lv)<0)return false;}
return true;}
function score(a){
if(!near)return 0;
if(near.city&&a.city&&a.city.toLowerCase()===near.city.toLowerCase()&&(!near.state||a.state===near.state))return 4;
if(near.zip&&a.zip&&String(a.zip).slice(0,3)===String(near.zip).slice(0,3))return 3;
if(near.state&&a.state===near.state)return 2;
if(/remote/i.test(a.mode||''))return 1;
return 0;}
function orgList(){
var map={},list=[];
items.forEach(function(a){if(!a.org||!matches(a))return;var o=map[a.org];if(!o){o=map[a.org]={org:a.org,count:0,places:{},cats:{},score:0};list.push(o);}o.count++;o.score=Math.max(o.score,score(a));var place=a.city?(a.city+(a.state?', '+a.state:'')):(/remote/i.test(a.mode||'')?'Remote':'');if(place)o.places[place]=1;if(a.cat)o.cats[a.cat]=1;});
list.sort(function(x,y){return y.score-x.score||y.count-x.count||x.org.localeCompare(y.org);});
return list;}
function renderOrgs(){
var list=orgList();
var html='<p class="altrioCount">'+list.length.toLocaleString()+' organizations — tap one to see its opportunities.</p>';
list.slice(0,shown).forEach(function(o){
var meta=Object.keys(o.places).slice(0,2).concat(Object.keys(o.cats).slice(0,1)).join(' · ');
html+='<div class="altrioOrg"><div><button type="button" data-org="'+esc(o.org)+'">'+esc(o.org)+'</button><div class="altrioOrgMeta">'+esc(meta)+'</div></div><span>'+o.count+(o.count===1?' opportunity':' opportunities')+'</span></div>';});
if(!list.length)html+='<p class="altrioCount">No organizations match. Try clearing a filter.</p>';
if(list.length>shown)html+='<button type="button" class="altrioMore" data-more="1">Show more organizations</button>';
orgBox.innerHTML=html;}
function setMode(m){
mode=m;
bar.querySelectorAll('.altrioToggle button').forEach(function(b){var on=b.getAttribute('data-m')===m;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');});
grid.hidden=m==='org';orgBox.hidden=m!=='org';
if(more)more.style.display=m==='org'?'none':'';
if(countEl)countEl.style.display=m==='org'?'none':'';
if(m==='org')renderOrgs();else if(typeof render==='function')render();}
function openOrg(name){
if(q)q.value=name;
shown=24;setMode('opp');
var ex=document.querySelector('#explore');
if(ex)ex.scrollIntoView({behavior:'smooth'});}
bar.addEventListener('click',function(e){
var t=e.target.closest('button');if(!t)return;
if(t.getAttribute('data-m')){shown=24;setMode(t.getAttribute('data-m'));}
else if(t.classList.contains('altrioNear'))nearby();});
orgBox.addEventListener('click',function(e){
var t=e.target.closest('button');if(!t)return;
if(t.getAttribute('data-more')){shown+=24;renderOrgs();}
else if(t.getAttribute('data-org'))openOrg(t.getAttribute('data-org'));});
var orgNames={};items.forEach(function(a){if(a.org)orgNames[a.org]=1;});
function linkCards(){
grid.querySelectorAll('.card strong').forEach(function(el){
var name=el.textContent.trim();
if(el.dataset.altrioOrg||!orgNames[name])return;
el.dataset.altrioOrg=name;el.classList.add('orgLink');
el.title='See opportunities from '+name;
el.setAttribute('role','button');el.setAttribute('tabindex','0');});}
grid.addEventListener('click',function(e){var el=e.target.closest('.orgLink');if(el)openOrg(el.dataset.altrioOrg);});
grid.addEventListener('keydown',function(e){var el=e.target.closest('.orgLink');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openOrg(el.dataset.altrioOrg);}});
new MutationObserver(linkCards).observe(grid,{childList:true,subtree:true});
linkCards();
function refresh(){shown=24;if(mode==='org')setTimeout(renderOrgs,0);}
[q,loc].concat(Array.prototype.slice.call(selects)).forEach(function(el){if(el){el.addEventListener('input',refresh);el.addEventListener('change',refresh);}});
document.addEventListener('click',function(e){if(e.target.closest('#resetSearch')||e.target.closest('.search button'))refresh();});
function applyNear(city,state,zip,label){
near={city:city||'',state:state||'',zip:zip||''};
items.sort(function(a,b){return score(b)-score(a);});
status.textContent=label;nearBtn.textContent='◎ Nearby on';
shown=24;if(mode==='org')renderOrgs();else if(typeof render==='function')render();}
function nearbyFallback(){
var v=loc?loc.value.trim():'';
if(v){var zip=(v.match(/\d{5}/)||[''])[0];var code=stateMap[v.toLowerCase()]||(/^[A-Za-z]{2}$/.test(v)?v.toUpperCase():'');applyNear(zip||code?'':v,code,zip,'Closest to '+v+' first.');return;}
status.textContent='Allow location, or enter a city or ZIP above.';
if(loc)loc.focus();}
function nearby(){
if(near){near=null;items.length=0;original.forEach(function(a){items.push(a);});status.textContent='';nearBtn.textContent='◎ Nearby';if(mode==='org')renderOrgs();else if(typeof render==='function')render();return;}
if(!navigator.geolocation){nearbyFallback();return;}
status.textContent='Finding you…';
navigator.geolocation.getCurrentPosition(function(pos){
var url='https://api.bigdatacloud.net/data/reverse-geocode-client?latitude='+pos.coords.latitude+'&longitude='+pos.coords.longitude+'&localityLanguage=en';
fetch(url).then(function(r){return r.json();}).then(function(d){
var city=d.city||d.locality||'';
var code=(d.principalSubdivisionCode||'').split('-')[1]||stateMap[(d.principalSubdivision||'').toLowerCase()]||'';
applyNear(city,code,d.postcode||'','Near '+(city?city+(code?', '+code:''):'you')+' — closest first.');
}).catch(nearbyFallback);
},nearbyFallback,{timeout:8000});}
})();
// Altrio ranking: Recommended / Closest / Upcoming / Recently, diversity, empty suggestions.
(function(){
if(typeof items==='undefined'||!Array.isArray(items))return;
var bar=document.querySelector('.altrioBar'),grid=document.querySelector('.grid'),filters=document.querySelector('.filters');
if(!bar||!grid||!filters)return;
var orgBox=document.querySelector('.altrioOrgs');
var nearBtn=bar.querySelector('.altrioNear'),status=bar.querySelector('.altrioStatus');
var inputs=document.querySelectorAll('.search input');var q=inputs[0],loc=inputs[1];
var selects=filters.querySelectorAll('select');
var base=items.slice();base.forEach(function(a,i){a._altrioIdx=i;});
var orgShown=24;
var st=document.createElement('style');
st.textContent='.altrioSortWrap{display:inline-flex;align-items:center;gap:8px;color:#5b6b5f;font-size:14px}.altrioSort{border:1px solid #cfd8cf;background:#fff;border-radius:999px;padding:8px 12px;font:inherit;font-weight:650;color:inherit;cursor:pointer}.altrioEmpty{margin:18px 0;padding:22px;border:1px solid #e3e8e3;border-radius:16px;background:#fbfdfb}.altrioEmpty p{margin:0 0 14px}.altrioEmpty button,.altrioSuggest button{border:1px solid #cfd8cf;background:#fff;border-radius:999px;padding:8px 14px;font:inherit;font-weight:650;cursor:pointer;margin:0 8px 8px 0}.altrioSuggest{margin:14px 0}';
document.head.appendChild(st);
var wrap=document.createElement('label');wrap.className='altrioSortWrap';
wrap.innerHTML='Sort <select class="altrioSort" aria-label="Sort results"><option value="recommended">Recommended</option><option value="closest">Closest</option><option value="upcoming">Upcoming</option><option value="recently">Recently</option></select>';
bar.insertBefore(wrap,nearBtn);
var sortSel=wrap.querySelector('.altrioSort');
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function norm(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');}
function nextDate(a){if(!a.slots||!a.slots.length)return Infinity;var ds=a.slots.map(function(s){return Date.parse(typeof s==='string'?s:(s.date||s.start||s.when||''));}).filter(function(d){return !isNaN(d)&&d>=Date.now()-86400000;});return ds.length?Math.min.apply(null,ds):Infinity;}
function nearInfo(){
var t=status?status.textContent:'';var m=t.match(/Near (.+?), ([A-Z]{2})/);
if(m)return{city:m[1],state:m[2],zip:''};
var v=loc?loc.value.trim():'';var zip=(v.match(/\d{5}/)||[''])[0];
if(zip)return{city:'',state:'',zip:zip};
if(/^[A-Za-z]{2}$/.test(v))return{city:'',state:v.toUpperCase(),zip:''};
return{city:v,state:'',zip:''};}
function closeScore(a){var n=nearInfo();if(!n.city&&!n.state&&!n.zip)return /remote/i.test(a.mode||'')?1:0;
if(n.city&&a.city&&a.city.toLowerCase()===n.city.toLowerCase()&&(!n.state||a.state===n.state))return 4;
if(n.zip&&a.zip&&String(a.zip).slice(0,3)===n.zip.slice(0,3))return 3;
if(n.state&&a.state===n.state)return 2;
if(/remote/i.test(a.mode||''))return 1;return 0;}
function recommended(){
var pool=base.slice(),picked=[],orgC={},catC={},cityC={};
while(pool.length){var best=0,bestScore=-Infinity;
for(var i=0;i<pool.length;i++){var a=pool[i];var nd=nextDate(a);var days=isFinite(nd)?(nd-Date.now())/86400000:999;
var s=120-a._altrioIdx*0.25+(days<=90?18-Math.max(days,0)*0.1:0)+(/role/i.test(a.kind||'')?8:0)+closeScore(a)*5-(orgC[a.org]||0)*35-(catC[a.cat]||0)*7-(cityC[a.city]||0)*5;
if(s>bestScore){bestScore=s;best=i;}}
var chosen=pool.splice(best,1)[0];picked.push(chosen);
orgC[chosen.org]=(orgC[chosen.org]||0)+1;catC[chosen.cat]=(catC[chosen.cat]||0)+1;cityC[chosen.city]=(cityC[chosen.city]||0)+1;}
return picked;}
var recOrder=recommended();var recIdx={};recOrder.forEach(function(a,i){recIdx[a._altrioIdx]=i;});
function sorted(mode){
if(mode==='closest')return base.slice().sort(function(a,b){return closeScore(b)-closeScore(a)||recIdx[a._altrioIdx]-recIdx[b._altrioIdx];});
if(mode==='upcoming')return base.slice().sort(function(a,b){return nextDate(a)-nextDate(b)||a._altrioIdx-b._altrioIdx;});
if(mode==='recently')return base.slice();
return recommended();}
function selText(i){var s=selects[i];return s&&s.selectedIndex>=0?s.options[s.selectedIndex].text.trim():'';}
var stateMap={};
'Alabama:AL,Alaska:AK,Arizona:AZ,Arkansas:AR,California:CA,Colorado:CO,Connecticut:CT,Delaware:DE,District of Columbia:DC,Florida:FL,Georgia:GA,Hawaii:HI,Idaho:ID,Illinois:IL,Indiana:IN,Iowa:IA,Kansas:KS,Kentucky:KY,Louisiana:LA,Maine:ME,Maryland:MD,Massachusetts:MA,Michigan:MI,Minnesota:MN,Mississippi:MS,Missouri:MO,Montana:MT,Nebraska:NE,Nevada:NV,New Hampshire:NH,New Jersey:NJ,New Mexico:NM,New York:NY,North Carolina:NC,North Dakota:ND,Ohio:OH,Oklahoma:OK,Oregon:OR,Pennsylvania:PA,Rhode Island:RI,South Carolina:SC,South Dakota:SD,Tennessee:TN,Texas:TX,Utah:UT,Vermont:VT,Virginia:VA,Washington:WA,West Virginia:WV,Wisconsin:WI,Wyoming:WY'.split(',').forEach(function(p){var a=p.split(':');stateMap[a[0].toLowerCase()]=a[1];});
function matches(a){
var cause=selText(0);
if(cause&&!/^all/i.test(cause)){var cn=norm(a.cat),wn=norm(cause);var food=(cn==='foodsecurity'&&wn==='foodinsecurity');if(!food&&cn.indexOf(wn)<0&&wn.indexOf(cn)<0)return false;}
var state=selText(1);
if(state&&!/^all/i.test(state)){var code=stateMap[state.toLowerCase()]||state;if(a.state!==code)return false;}
var format=selText(2);
if(format&&!/^all/i.test(format)&&norm(a.mode)!==norm(format))return false;
var show=selText(3);
if(show&&!/^all/i.test(show)&&norm(a.kind)!==norm(show))return false;
var hay=[a.name,a.org,a.cat,a.city,a.state,a.zip,a.mode,a.desc].join(' ').toLowerCase();
if(q&&q.value.trim()&&hay.indexOf(q.value.trim().toLowerCase())<0)return false;
if(loc&&loc.value.trim()){var lv=loc.value.trim().toLowerCase();var lc=stateMap[lv];if(lc){if(a.state!==lc)return false;}else if(hay.indexOf(lv)<0)return false;}
return true;}
function suggestHTML(){
return '<div class="altrioSuggest"><button type="button" data-suggest="clear">Clear filters</button><button type="button" data-suggest="remote">Show remote roles</button><button type="button" data-suggest="orgs">Browse organizations</button></div>';}
function renderOrgsRanked(){
if(!orgBox)return;
var map={},list=[];
base.forEach(function(a){if(!a.org||!matches(a))return;var o=map[a.org];if(!o){o=map[a.org]={org:a.org,count:0,places:{},cats:{},score:0,earliest:Infinity,minIdx:a._altrioIdx};list.push(o);}o.count++;o.score=Math.max(o.score,closeScore(a));o.earliest=Math.min(o.earliest,nextDate(a));o.minIdx=Math.min(o.minIdx,a._altrioIdx);var place=a.city?(a.city+(a.state?', '+a.state:'')):(/remote/i.test(a.mode||'')?'Remote':'');if(place)o.places[place]=1;if(a.cat)o.cats[a.cat]=1;});
var mode=sortSel.value;
list.sort(function(x,y){
if(mode==='closest')return y.score-x.score||y.count-x.count||x.org.localeCompare(y.org);
if(mode==='upcoming')return x.earliest-y.earliest||y.count-x.count||x.org.localeCompare(y.org);
if(mode==='recently')return x.minIdx-y.minIdx;
return y.count-x.count||x.earliest-y.earliest||x.org.localeCompare(y.org);});
var html='<p class="altrioCount">'+list.length.toLocaleString()+' organizations — tap one to see its opportunities.</p>';
list.slice(0,orgShown).forEach(function(o){var meta=Object.keys(o.places).slice(0,2).concat(Object.keys(o.cats).slice(0,1)).join(' · ');
html+='<div class="altrioOrg"><div><button type="button" data-org="'+esc(o.org)+'">'+esc(o.org)+'</button><div class="altrioOrgMeta">'+esc(meta)+'</div></div><span>'+o.count+(o.count===1?' opportunity':' opportunities')+'</span></div>';});
if(!list.length)html+='<p class="altrioCount">No organizations match. Try one of these:</p>'+suggestHTML();
if(list.length>orgShown)html+='<button type="button" class="altrioMore" data-rankmore="1">Show more organizations</button>';
orgBox.innerHTML=html;}
var emptyBox=document.createElement('div');emptyBox.className='altrioEmpty';emptyBox.hidden=true;
emptyBox.innerHTML='<p><strong>No matches yet.</strong> Try clearing a filter, widening the location, or browsing remote roles and organizations.</p>'+suggestHTML();
grid.parentNode.insertBefore(emptyBox,grid.nextSibling);
function checkEmpty(){var has=grid.querySelector('.card');emptyBox.hidden=!!has||grid.hidden;}
new MutationObserver(function(){setTimeout(checkEmpty,0);}).observe(grid,{childList:true,subtree:true});
function apply(){
var arr=sorted(sortSel.value);items.length=0;arr.forEach(function(a){items.push(a);});
orgShown=24;
if(orgBox&&!orgBox.hidden)renderOrgsRanked();
else if(typeof render==='function')render();
setTimeout(checkEmpty,0);}
function clearFilters(){if(q)q.value='';if(loc)loc.value='';Array.prototype.forEach.call(selects,function(s){s.selectedIndex=0;});}
function suggest(kind){
if(kind==='clear'){clearFilters();apply();}
else if(kind==='remote'){if(q)q.value='';if(loc)loc.value='';if(selects[1])selects[1].selectedIndex=0;
if(selects[2]){for(var i=0;i<selects[2].options.length;i++){if(/remote/i.test(selects[2].options[i].text))selects[2].selectedIndex=i;}}
var opp=bar.querySelector('[data-m="opp"]');if(orgBox&&!orgBox.hidden&&opp)opp.click();apply();}
else if(kind==='orgs'){clearFilters();var org=bar.querySelector('[data-m="org"]');if(org)org.click();setTimeout(renderOrgsRanked,0);}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-suggest]');if(b)suggest(b.getAttribute('data-suggest'));});
if(orgBox)orgBox.addEventListener('click',function(e){var b=e.target.closest('[data-rankmore]');if(b){orgShown+=24;renderOrgsRanked();}});
sortSel.addEventListener('change',function(){
if(sortSel.value==='closest'&&nearBtn&&!/on/i.test(nearBtn.textContent)){apply();nearBtn.click();}
else apply();});
if(nearBtn)nearBtn.addEventListener('click',function(){setTimeout(function(){
if(/on/i.test(nearBtn.textContent)||/Finding/i.test(status.textContent))sortSel.value='closest';
else{sortSel.value='recommended';apply();}},0);});
bar.querySelectorAll('.altrioToggle button').forEach(function(b){b.addEventListener('click',function(){orgShown=24;setTimeout(function(){if(orgBox&&!orgBox.hidden)renderOrgsRanked();checkEmpty();},0);});});
[q,loc].concat(Array.prototype.slice.call(selects)).forEach(function(el){if(el){el.addEventListener('input',function(){orgShown=24;setTimeout(function(){if(orgBox&&!orgBox.hidden)renderOrgsRanked();checkEmpty();},0);});el.addEventListener('change',function(){orgShown=24;setTimeout(function(){if(orgBox&&!orgBox.hidden)renderOrgsRanked();checkEmpty();},0);});}});
apply();
})();
// Slots are [date, ...] arrays; make Date.parse(slot) read the date.
(function(){if(typeof items==='undefined'||!Array.isArray(items))return;items.forEach(function(a){(a.slots||[]).forEach(function(s){if(Array.isArray(s))s.toString=function(){return s[0];};});});var sel=document.querySelector('.altrioSort');if(sel&&sel.value==='recommended')sel.dispatchEvent(new Event('change'));})();
// Logo: remove baked-in black frame + white background completely (transparent PNG via canvas flood fill from the edges).
(function(){
var st=document.createElement('style');
st.textContent='html,body,main,.hero{background:transparent!important}.heroPhoto{background:transparent!important;border:0!important;box-shadow:none!important}';
document.head.appendChild(st);
function isBg(d,i){var r=d[i],g=d[i+1],b=d[i+2];return (r<45&&g<45&&b<45)||(r>232&&g>232&&b>232);}
function makeTransparent(img){
try{
var w=img.naturalWidth,h=img.naturalHeight;if(!w||!h)return;
var cv=document.createElement('canvas');cv.width=w;cv.height=h;
var x=cv.getContext('2d');x.drawImage(img,0,0);
var data=x.getImageData(0,0,w,h),d=data.data;
var seen=new Uint8Array(w*h),stack=[];
function push(px,py){if(px<0||py<0||px>=w||py>=h)return;var p=py*w+px;if(seen[p])return;seen[p]=1;if(isBg(d,p*4))stack.push(p);}
for(var i=0;i<w;i++){push(i,0);push(i,h-1);}
for(var j=0;j<h;j++){push(0,j);push(w-1,j);}
while(stack.length){var p=stack.pop();d[p*4+3]=0;var px=p%w,py=(p-px)/w;push(px+1,py);push(px-1,py);push(px,py+1);push(px,py-1);}
x.putImageData(data,0,0);
img.src=cv.toDataURL('image/png');
img.style.background='transparent';img.style.border='0';img.style.boxShadow='none';
}catch(e){img.style.mixBlendMode='multiply';img.style.clipPath='inset(8%)';}}
document.querySelectorAll('.heroPhoto,img[alt*="logo" i]').forEach(function(img){
if(img.complete&&img.naturalWidth)makeTransparent(img);
else img.addEventListener('load',function(){makeTransparent(img);});});
})();
// All new Grok41 + Perplexity34 verified listings (Drive files in repo).
(function(){
if(typeof items==='undefined'||!Array.isArray(items))return;
var added=[];
function clean(s){return String(s||'').replace(/\s+/g,' ').trim();}
function catFor(t){t=t.toLowerCase();
if(/food bank|food insecurity|hunger|meal/.test(t))return 'Food insecurity';
if(/national park|wildlife|forest|conservation|environment|trail|refuge|park service|fish & wildlife/.test(t))return 'Environmental conservation';
if(/camp|youth|teen|student|school|education|tutor|mentor|entrepreneur|challenge|competition|fellowship|intern/.test(t))return 'Youth & education';
if(/health|medical|hospital|clinic|science/.test(t))return 'Health';
if(/veteran|cemetery|memorial/.test(t))return 'Veterans & military families';
return 'Community';}
function place(loc){
loc=clean(loc);var city='',state='';
if(/online|remote|virtual/i.test(loc))return{city:'',state:'',remote:true};
if(/NYC|New York City/i.test(loc))return{city:'New York',state:'NY'};
if(/upstate NY/i.test(loc))return{city:'',state:'NY'};
if(/Washington,? DC/i.test(loc))return{city:'Washington',state:'DC'};
var m=loc.match(/([A-Za-z .'-]+),\s*([A-Z]{2})\b/);
if(m){city=clean(m[1].split('+')[0]);state=m[2];}
else{var m2=loc.match(/\b([A-Z]{2})\b/);if(m2)state=m2[1];}
return{city:city,state:state};}
function imgFor(cat){var map={'Environmental conservation':'photo-1441974231531-c6227db76b6e','Food insecurity':'photo-1593113598332-cd288d649433','Youth & education':'photo-1503676260728-1c00da094a0b','Health':'photo-1576091160399-112ba8d25d1d','Veterans & military families':'photo-1579912437766-7896df6d3cd3','Community':'photo-1559027615-cd4628902d4a'};
return 'https://images.unsplash.com/'+(map[cat]||map.Community)+'?auto=format&fit=crop&w=900&q=80';}
function make(id,name,org,loc,mode,when,url,source){
name=clean(name);org=clean(org);url=clean(url).replace(/[).,;]+$/,'');
if(!name||!url||!/^https?:\/\//.test(url))return null;
var p=place(loc);var remote=p.remote||/remote|online|virtual/i.test(mode+' '+when);
var cat=catFor(name+' '+org);
var slots=[];var dates=String(when||'').match(/\d{1,2}\/\d{1,2}\/\d{4}/g);
if(dates&&dates.length){var d=new Date(dates[dates.length-1]);if(!isNaN(d))slots=[[d.toISOString().slice(0,10),'','']];}
return{id:id,name:name,org:org||'Altrio verified listing',kind:'Role',cat:cat,city:p.city,state:p.state,zip:'',mode:remote?'Remote':'In person',desc:source+' verified listing. '+(when?('Timing: '+clean(when)+'. '):'')+(loc?('Location: '+clean(loc)+'.'):'')+' Apply or learn more through the official link.',url:url,links:[url],img:imgFor(cat),slots:slots};}
function parseGrok(text){
var out=[];var re=/\|\s*([^|\n]{3,160}?)\s*\|\s*([^|\n]{3,180}?)\s*\|\s*([^|\n]{2,80}?)\s*\|\s*(In-person|Remote|Hybrid|Virtual|Online)\s*\|\s*([^|\n]{3,80}?)\s*\|\s*(https?:\/\/[^\s|]+)/g;var m,i=0;
while((m=re.exec(text))!==null){i++;var a=make('grok41-'+i,m[1],m[2],m[3],m[4],m[5],m[6],'Grok v3 supplement, Perplexity-verified');if(a)out.push(a);}
return out;}
function parsePerp(text){
var cut=text.split(/PROVISIONAL/i)[0];var out=[];
var re=/(?:^|[;\n])\s*(\d{1,2})\s*\|\s*([^|\n]{3,180}?)\s*\|\s*([^|\n]{2,180}?)\s*\|\s*([^|\n]{2,100}?)\s*\|\s*([^|\n]{2,120}?)\s*\|\s*(https?:\/\/[^\s|";]+)/g;var m;
while((m=re.exec(cut))!==null){var a=make('perp34-'+m[1],m[2],m[3],m[4],'',m[5],m[6],'Perplexity 34 verified');if(a)out.push(a);}
return out;}
function addAll(list){
var seen={};items.forEach(function(a){seen[(a.url||'')+'|'+(a.name||'').toLowerCase()]=1;seen[a.id]=1;});
list.forEach(function(a){var k=a.url+'|'+a.name.toLowerCase();if(!seen[k]&&!seen[a.id]){seen[k]=1;seen[a.id]=1;added.push(a);}});
if(added.length){added.slice().reverse().forEach(function(a){items.unshift(a);});if(typeof render==='function')render();}}
function reAdd(){var missing=added.filter(function(a){return items.indexOf(a)<0;});if(missing.length){missing.slice().reverse().forEach(function(a){items.unshift(a);});if(typeof render==='function')render();}}
document.addEventListener('change',function(e){if(e.target&&e.target.classList&&e.target.classList.contains('altrioSort'))setTimeout(reAdd,0);});
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.altrioNear'))setTimeout(reAdd,50);});
Promise.all([
fetch('altrio-grok41.txt').then(function(r){return r.ok?r.text():'';}).catch(function(){return '';}),
fetch('altrio-perp34.txt').then(function(r){return r.ok?r.text():'';}).catch(function(){return '';})
]).then(function(texts){addAll(parsePerp(texts[1]).concat(parseGrok(texts[0])));});
})();
// Fix: 'Any format' must not filter out organizations; suggestion button text visible.
(function(){var s=document.querySelectorAll('.filters select')[2];if(s&&s.options[0])s.options[0].text='All formats';var st=document.createElement('style');st.textContent='.altrioSuggest button,.altrioEmpty button{color:#173f2c!important}.altrioOrg button{color:#173f2c!important}';document.head.appendChild(st);})();
(function(){
if(typeof items==='undefined'||!Array.isArray(items))return;
var st=document.createElement('style');
st.textContent='.card{grid-template-columns:minmax(0,1fr)!important}.card>*{grid-column:1!important}.card .thumb{display:none!important}';
document.head.appendChild(st);
var cats={'Health':'Healthcare and hospitals','Community':'Community development','Veterans & military families':'Veterans support','Food Security':'Food insecurity','Youth & education':'Education and mentoring'};
function txt(s){return String(s||'').replace(/\s+/g,' ').trim();}
function stripJunk(s){
s=txt(s);
s=s.replace(/^(?:Perplexity(?:\s*\d+)?|Grok(?:\s*\d+)?(?:\s+v\d+\s+summary)?)\b[^.]*\bverified(?:\s+verified)?\s+listing\.\s*/i,'');
s=s.replace(/^Verified open [^.]*\blisting\.\s*/i,'');
s=s.replace(/\s*Apply or learn more through [^.]*\.\s*$/i,'');
return txt(s);
}
function clean(a){
if(!a||typeof a!=='object')return a;
a.photo='';
if(cats[a.cat])a.cat=cats[a.cat];if(!Array.isArray(a.extra))a.extra=[];if(!Array.isArray(a.links))a.links=a.url?[a.url]:[];if(!Array.isArray(a.slots))a.slots=[];
if(/^in person$/i.test(a.mode||''))a.mode='In-person';
if(/verified listing/i.test(a.org||'')){try{a.org=new URL(a.url).hostname.replace(/^www\./,'');}catch(e){a.org='';}}
var desc=stripJunk(a.desc),timing='',loc='',m;
m=desc.match(/(?:^|\.\s*)Timing:\s*([^.]*)\./i);
if(m){timing=txt(m[1]);desc=txt(desc.replace(m[0],'. '));}
m=desc.match(/(?:^|\.\s*)Location:\s*([^.]*)\./i);
if(m){loc=txt(m[1]);desc=txt(desc.replace(m[0],'. '));}
desc=desc.replace(/^\.\s*/,'').replace(/\s+\./g,'.');
if(!desc||desc==='.'){
var place=loc||(a.city?[a.city,a.state].filter(Boolean).join(', '):(/remote/i.test(a.mode||'')?'online':''));
desc=txt(a.name)+(a.org?' with '+txt(a.org):'')+(place?' in '+place:'')+'.';
}
a.desc=desc;
if(timing){
if(/^deadline\b/i.test(timing)){if(!a.deadline)a.deadline=timing.replace(/^deadline\s*/i,'');}
else if(!a.schedule)a.schedule=timing;
}
var has=!!(a.time||a.sched||a.starts||a.ends||a.deadline||a.age||a.req||a.fee||a.extra||(a.slots&&a.slots.length));
if(!has){
var where=loc||(a.city?[a.city,a.state].filter(Boolean).join(', '):'');
a.schedule=a.schedule||((where?'Location: '+where+'. ':'')+(/remote|hybrid|in-person/i.test(a.mode||'')?'Format: '+txt(a.mode)+'.':'');
if(!a.schedule)a.schedule='See the listing link below for schedule and application details.';
}
['time','sched','req'].forEach(function(k){if(a[k])a[k]=stripJunk(a[k]);});
return a;
}
items.forEach(clean);
['push','unshift'].forEach(function(k){
var orig=Array.prototype[k];
items[k]=function(){for(var i=0;i<arguments.length;i++)clean(arguments[i]);return orig.apply(items,arguments);};
});
if(typeof render==='function')render();
})();

(function(){
if(typeof items==='undefined'||!Array.isArray(items))return;
function clean2(a){
if(!a||typeof a!=='object')return a;
a.image='';a.photo='';
if(a.cat==='Environment')a.cat='Environmental conservation';
var d=String(a.desc||''),m=d.match(/listing ends ([A-Za-z]{3,9} \d{1,2}, \d{4})/i);
if(m&&!a.ends)a.ends=m[1];
d=d.replace(/\s*Verified open [^.]*\.\s*/gi,' ');
d=d.replace(/\s*Ongoing volunteer shifts verified [^.]*\.\s*/gi,' ');
d=d.replace(/\s*Apply through [^.]*\.\s*$/i,'');
a.desc=d.replace(/\s+/g,' ').trim();
return a;
}
items.forEach(clean2);
['push','unshift'].forEach(function(k){
var orig=items[k];
items[k]=function(){for(var i=0;i<arguments.length;i++)clean2(arguments[i]);return orig.apply(items,arguments);};
});
if(typeof render==='function')render();
})();

(function(){
if(typeof items==='undefined'||!Array.isArray(items))return;
var sel=document.querySelector('#sortSel');
function isDefault(){return !sel||!sel.value||sel.value==='recommended';}
function score(a,idx,orgCount){
var s=-idx*0.01,k=String(a.kind||'');
if(k==='Role')s+=30;else if(k==='Federal role')s+=26;
else if(k==='Directory')s+=6;else if(k==='State referral')s+=4;
else if(k==='Previous listing')s-=20;
if(a.org)s+=Math.min((orgCount[a.org]||1)-1,5)*4;
var t=[a.name,a.desc,a.time,a.sched,a.extra].join(' ').toLowerCase();
if(/ongoing|recurring|weekly|monthly|regular|per week|hrs\/wk|hours? (per|a) week|long[- ]term|on[- ]demand|anytime|flexible/.test(t))s+=35;
var n=(a.slots&&a.slots.length)||0;
if(n===0)s+=18;else if(n>=4)s+=14;else if(n>=2)s+=6;else s-=30;
if(/one[- ]time|one[- ]day|single[- ]day|day of service|pop[- ]up|one[- ]off/.test(t))s-=35;
if(a.starts&&a.ends&&a.starts===a.ends)s-=25;
return s;
}
var pending=false;
function rank(){
if(!isDefault())return;
var orgCount={};
items.forEach(function(a){if(a&&a.org)orgCount[a.org]=(orgCount[a.org]||0)+1;});
var scored=items.map(function(a,i){return {a:a,s:score(a||{},i,orgCount)};});
scored.sort(function(x,y){return y.s-x.s;});
for(var i=0;i<scored.length;i++)items[i]=scored[i].a;
if(typeof render==='function')render();
}
function schedule(){if(pending)return;pending=true;setTimeout(function(){pending=false;rank();},0);}
['push','unshift'].forEach(function(k){
var orig=items[k];
items[k]=function(){var r=orig.apply(items,arguments);schedule();return r;};
});
document.addEventListener('change',function(){schedule();});
rank();
})();

(function(){
if(typeof items==='undefined'||!Array.isArray(items))return;
var today=new Date();today.setHours(0,0,0,0);
function parseDate(v){
if(!v)return null;
var s=String(v),m=s.match(/\d{4}-\d{2}-\d{2}/)||s.match(/[A-Za-z]{3,9}\.? \d{1,2},? \d{4}/)||s.match(/\d{1,2}\/\d{1,2}\/\d{4}/);
if(!m)return null;
var d=new Date(m[0]);
return isNaN(d)?null:d;
}
function expired(a){
if(!a||typeof a!=='object')return false;
var end=parseDate(a.ends);
if(end)return end<today;
if(a.slots&&a.slots.length){
var dates=a.slots.map(function(x){return parseDate(typeof x==='string'?x:(x&&(x.date||x.start||x.label)));}).filter(Boolean);
if(dates.length)return Math.max.apply(null,dates)<today;
}
var dl=parseDate(a.deadline);
return !!(dl&&dl<today);
}
for(var i=items.length-1;i>=0;i--)if(expired(items[i]))items.splice(i,1);
['push','unshift'].forEach(function(k){
var orig=items[k];
items[k]=function(){
var keep=[];
for(var j=0;j<arguments.length;j++)if(!expired(arguments[j]))keep.push(arguments[j]);
return orig.apply(items,keep);
};
});
if(typeof render==='function')render();
})();

(function(){
if(typeof items==='undefined'||!Array.isArray(items))return;
var $=function(id){return document.getElementById(id);};
var today=new Date();today.setHours(0,0,0,0);
function pd(v){if(!v)return null;var m=String(v).match(/\d{4}-\d{2}-\d{2}/)||String(v).match(/[A-Za-z]{3,9}\.? \d{1,2},? \d{4}/);var d=m?new Date(m[0]):null;return d&&!isNaN(d)?d:null;}
function expired(a){var e=pd(a.until||a.end||a.ends);if(e)return e<today;if(a.slots&&a.slots.length){var ds=a.slots.map(function(x){return pd(typeof x==='string'?x:x&&(x.date||x.start));}).filter(Boolean);if(ds.length)return Math.max.apply(null,ds)<today;}var dl=pd(a.deadline);return !!(dl&&dl<today);}
function repair(a){
if(!a||typeof a!=='object')return a;
a.image='';a.photo='';
if(typeof a.extra==='string'){if(!a.schedule&&a.extra&&a.extra!=='[object Object]')a.schedule=a.extra;a.extra=[];}
if(!Array.isArray(a.extra))a.extra=[];
if(a.sched&&!a.schedule)a.schedule=a.sched;
if(a.req&&!a.requirements)a.requirements=a.req;
if(a.ends&&!a.until)a.until=a.ends;
var ages=((a.age||'')+' '+(a.requirements||'')).match(/\b(1[0-9]|2[0-9])\s*\+/g);
if(ages&&ages.length>1){a.age='Ages '+Math.max.apply(null,ages.map(function(x){return parseInt(x,10);}))+'+';if(a.requirements)a.requirements=a.requirements.replace(/\bages?\s*\d+\s*\+/gi,'').replace(/\s+/g,' ').trim();}
var th=String(a.time||'').match(/(\d+(?:\.\d+)?)\s*(?:hrs?|hours?)/i),sh=String(a.schedule||'').match(/(\d+(?:\.\d+)?)\s*(?:hrs?|hours?)/i);
if(th&&sh&&th[1]!==sh[1])a.schedule=a.schedule.replace(/\d+(?:\.\d+)?\s*(?:hrs?|hours?)(?:\s*(?:per|a|\/)\s*(?:week|wk|month))?/i,'').replace(/\s+/g,' ').trim();
var loc=String((a.name||'')+' '+(a.desc||'')).match(/\b([A-Z][a-z]+(?: [A-Z][a-z]+)*), ([A-Z]{2})\b/);
if(loc&&a.city&&loc[1].toLowerCase()===String(a.city).toLowerCase()&&a.state&&loc[2]!==a.state)a.state=loc[2];
return a;}
for(var i=items.length-1;i>=0;i--){repair(items[i]);if(expired(items[i]))items.splice(i,1);}
['push','unshift'].forEach(function(k){var orig=items[k];items[k]=function(){var keep=[];for(var j=0;j<arguments.length;j++){repair(arguments[j]);if(!expired(arguments[j]))keep.push(arguments[j]);}return orig.apply(items,keep);};});
function status(msg){var s=$('status');if(s)s.textContent=msg;var h=$('searchhelp');if(h)h.textContent=msg;}
function countText(n){return n+(n===1?' result':' results');}
function fixGrammar(){['status','searchhelp'].forEach(function(id){var e=$(id);if(e&&/\b1 results\b/.test(e.textContent))e.textContent=e.textContent.replace(/\b1 results\b/g,'1 result');});}
function syncURL(){
try{var p=new URLSearchParams();[['q','keyword'],['loc','location'],['cause','cause'],['state','state'],['mode','mode'],['kind','kind'],['sort','sortSel']].forEach(function(pair){var e=$(pair[1]);if(e&&e.value)p.set(pair[0],e.value);});
var orgBtn=document.querySelector('button[aria-pressed="true"]');
history.replaceState(null,'',location.pathname+(p.toString()?'?'+p.toString():'')+location.hash);}catch(e){}}
function restoreURL(){
try{var p=new URLSearchParams(location.search);[['q','keyword'],['loc','location'],['cause','cause'],['state','state'],['mode','mode'],['kind','kind'],['sort','sortSel']].forEach(function(pair){var e=$(pair[1]);if(e&&p.get(pair[0])!==null)e.value=p.get(pair[0]);});}catch(e){}}
function clearAll(){
['keyword','location'].forEach(function(id){var e=$(id);if(e)e.value='';});
['cause','state','mode','kind'].forEach(function(id){var e=$(id);if(e)e.selectedIndex=0;});
var sort=$('sortSel');if(sort)sort.value='recommended';
var opp=[].slice.call(document.querySelectorAll('button')).filter(function(b){return b.textContent.trim()==='Opportunities';})[0];if(opp)opp.click();
try{history.replaceState(null,'',location.pathname);}catch(e){}
if(typeof render==='function')render();
setTimeout(function(){fixGrammar();status(countText(items.length)+'. Filters cleared.');},60);}
document.addEventListener('click',function(ev){
var b=ev.target.closest&&ev.target.closest('button');if(!b)return;
var t=b.textContent.trim();
if(b.id==='reset'||t==='Clear all'||t==='Clear filters'){ev.preventDefault();ev.stopPropagation();clearAll();return;}
if(/Nearby/.test(t)){
if(!navigator.geolocation){ev.preventDefault();ev.stopPropagation();status('Location is unavailable in this browser, so results stay in Recommended order.');return;}
ev.preventDefault();ev.stopPropagation();status('Requesting your location…');
navigator.geolocation.getCurrentPosition(function(pos){try{sessionStorage.setItem('altrioCoords',pos.coords.latitude+','+pos.coords.longitude);}catch(e){}var sort=$('sortSel');if(sort){sort.value='closest';sort.dispatchEvent(new Event('change',{bubbles:true}));}status('Showing closest first using your location.');},function(){var sort=$('sortSel');if(sort)sort.value='recommended';if(typeof render==='function')render();status('Location permission was not granted, so results stay in Recommended order.');},{timeout:8000});return;}
var orgBox=$('altrioOrg')||document.querySelector('.altrioOrg');
if(orgBox&&orgBox.contains(b)&&!/Show more/.test(t)){
var name=t.split('\n')[0].trim();
if(name&&name!=='State referral'&&name!=='Directory'){
ev.preventDefault();ev.stopPropagation();
var kw=$('keyword');if(kw)kw.value=name;
var opp=[].slice.call(document.querySelectorAll('button')).filter(function(x){return x.textContent.trim()==='Opportunities';})[0];if(opp)opp.click();
if(typeof render==='function')render();
setTimeout(function(){var c=$('cards');if(c)c.scrollIntoView({behavior:'smooth',block:'start'});status('Showing opportunities from '+name+'.');syncURL();},80);}}
},true);
var form=$('search');
if(form)form.addEventListener('submit',function(ev){ev.preventDefault();if(typeof render==='function')render();setTimeout(function(){fixGrammar();var s=$('status');var c=$('cards');if(c)c.scrollIntoView({behavior:'smooth',block:'start'});if(s){s.setAttribute('tabindex','-1');}syncURL();},60);},true);
['keyword','location'].forEach(function(id){var e=$(id);if(e)e.addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();if(form)form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));}});});
document.addEventListener('submit',function(ev){
var f=ev.target;if(!f||!f.querySelector)return;
var radios=f.querySelectorAll('input[type="radio"],input[type="checkbox"]');
if(radios.length&&!f.querySelector('input:checked')){
ev.preventDefault();ev.stopPropagation();
var msg=f.querySelector('.altrioQuizMsg');
if(!msg){msg=document.createElement('p');msg.className='altrioQuizMsg';msg.setAttribute('role','alert');msg.style.cssText='color:#9b2226;font-weight:700';f.appendChild(msg);}
msg.textContent='Please choose at least one option before continuing.';
if(radios[0])radios[0].focus();}},true);
var syncTimer=null;
document.addEventListener('change',function(){clearTimeout(syncTimer);syncTimer=setTimeout(function(){if(typeof render==='function')render();fixGrammar();syncURL();postFilter();},70);});
document.addEventListener('input',function(ev){if(ev.target&&['keyword','location'].indexOf(ev.target.id)>=0){clearTimeout(syncTimer);syncTimer=setTimeout(function(){fixGrammar();syncURL();postFilter();},250);}});
function postFilter(){
fixGrammar();
var st=$('state');var cards=$('cards');if(!cards)return;
if(st&&st.value){var sel=st.options[st.selectedIndex]?st.options[st.selectedIndex].text:'';
[].slice.call(cards.children).forEach(function(card){var txt=card.textContent||'';if(/Remote/.test(txt))return;var m=txt.match(/\b([A-Z]{2})\s*·/);if(m&&sel&&txt.indexOf(sel)<0&&m[1]!==st.value)card.style.display='none';});}
var visible=[].slice.call(cards.children).filter(function(c){return c.style.display!=='none';}).length;
if(visible===0&&!$('altrioClearEmpty')){var btn=document.createElement('button');btn.id='altrioClearEmpty';btn.type='button';btn.textContent='Clear filters';btn.style.cssText='display:block;margin:18px auto;padding:12px 22px;border-radius:999px;border:1px solid #006856;background:#fff;color:#132e28;font-weight:700;cursor:pointer';btn.addEventListener('click',clearAll);cards.appendChild(btn);status('0 results. Try clearing filters.');}}
var obsTimer=null;
var observer=new MutationObserver(function(){clearTimeout(obsTimer);obsTimer=setTimeout(function(){
var orgBox=$('altrioOrg')||document.querySelector('.altrioOrg');
if(orgBox){var removed=0;[].slice.call(orgBox.querySelectorAll('button')).forEach(function(b){var n=b.textContent.trim().split('\n')[0].trim();if(n==='State referral'||n==='Directory'){b.remove();removed++;}});}
fixGrammar();postFilter();},120);});
observer.observe(document.body,{childList:true,subtree:true});
window.addEventListener('popstate',function(){restoreURL();if(typeof render==='function')render();setTimeout(postFilter,80);});
restoreURL();
if(typeof render==='function')render();
setTimeout(function(){if(typeof render==='function')render();postFilter();},1200);
setTimeout(function(){if(typeof render==='function')render();postFilter();},3500);
})();

(function(){
function sweep(){
[].slice.call(document.querySelectorAll('button')).forEach(function(b){if(/\bNearby\b/.test(b.textContent))b.remove();});
[].slice.call(document.querySelectorAll('.card img,.card .thumb,#cards img,.altrioOrg img,#altrioOrg img,article img')).forEach(function(el){el.remove();});
}
sweep();
new MutationObserver(function(){sweep();}).observe(document.body,{childList:true,subtree:true});
})();
