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
// Altrio: organizations toggle, clickable orgs, nearby.(function(){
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
st.textContent='.altrioBar{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:18px 0 2px}.altrioToggle{display:inline-flex;border:1px solid #cfd8cf;border-radius:999px;padding:3px;background:#fff}.altrioToggle button{border:0;background:transparent;padding:8px 16px;border-radius:999px;font:inherit;font-weight:650;cursor:pointer;color:inherit}.altrioToggle button.on{background:#173f2c;color:#fff}.altrioNear{margin-left:auto;border:1px solid #cfd8cf;background:#fff;border-radius:999px;padding:9px 16px;font:inherit;font-weight:650;cursor:pointer;color:inherit}.altrioStatus{color:#5b6b5f;font-size:14px}.altrioOrgs{margin-top:8px}.altrioCount{color:#5b6b5f;margin:14px 0 0}.altrioOrg{display:flex;justify-content:space-between;gap:24px;align-items:baseline;padding:16px 4px;border-bottom:1px solid #e3e8e3}.altrioOrg button{border:0;background:none;padding:0;text-align:left;font:inherit;font-size:18px;font-weight:700;color:#173f2c;cursor:pointer}.altrioOrg button:hover{text-decoration:underline}.altrioOrgMeta{color:#5b6b5f;margin-top:3px}.altrioOrg>span{color:#5b6b5f;white-space:nowrap}.altrioMore{display:block;margin:22px auto 6px;border:1px solid #cfd8cf;background:#fff;border-radius:999px;padding:10px 20px;font:inherit;font-weight:650;cursor:pointer}.orgLink{cursor:pointer}.orgLink:hover{text-decoration:underline}@media(max-width:640px){.altrioOrg{display:block}.altrioOrg>span{display:block;margin-top:4px}.altrioNear{margin-left:0}}';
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
