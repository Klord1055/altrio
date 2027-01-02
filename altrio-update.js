// Altrio follow-up: txt loader + Organizations/Sort + chevron/grammar fixes.
(function(){
 
if(window.__altrioUpdate)return;window.__altrioUpdate=1;var $=function(s,r){return (r||document).querySelector(s)};var items=window.items||[];var render=window.render||function(){};var original=items.slice();function grammar(){}function pseudo(org){return /state referral|directory|referral service/i.test(org||'')}function applySort(){render()}function setView(){render()}if(false){
var $=function(s,r){return (r||document).querySelector(s)};
var h1=document.querySelector('h1');if(h1)h1.textContent='Find volunteering.';var steps=document.createElement('p');steps.className='plainSteps';steps.innerHTML='<b>Pick</b> a cause, city, or remote. &nbsp;<b>Tap</b> a role. &nbsp;<b>Apply</b> on the host site.';steps.style.cssText='font-size:1.15rem;line-height:1.5;margin:12px auto 18px;text-align:center;max-width:34rem';if(h1&&h1.parentNode)h1.parentNode.insertBefore(steps,h1.nextSibling);var hero=$('.heroPhoto');
if(hero){var el=hero;for(var i=0;i<5&&el;i++){el.style.background='transparent';el.style.backgroundColor='transparent';el=el.parentElement}
if(hero)hero.style.cssText='display:block;margin:0 auto;width:min(220px,60%);height:auto;background:transparent';if(0)hero.style.cssText='display:block;margin:0 auto;width:min(320px,82%);height:auto;background:transparent;mix-blend-mode:multiply';}
var st=document.createElement('style');
st.textContent='.hero{display:block!important;text-align:center}.hero form{justify-content:center}.hero p{margin-left:auto;margin-right:auto}.hero h1,h1{text-align:center}.heroPhoto{display:block!important;margin:0 auto;width:min(220px,60%);height:auto}.card img,.card .photo,.card .thumb{display:none!important}'
+'.card details summary{display:inline-flex!important;align-items:center;gap:6px;list-style:none;cursor:pointer}'
+'.card details summary::-webkit-details-marker{display:none}'
+'.card details summary::after{content:"›";display:inline-block;align-self:center;line-height:1;font-size:1.15em;font-weight:700;transition:transform .15s}'
+'.card details[open] summary::after{transform:rotate(90deg)}'
+'.viewToggle{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}'
+'.viewToggle button[aria-pressed="true"]{background:#1d6b4f;color:#fff}'
+'.orgGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px;margin:12px 0}'
+'.orgCard{text-align:left;padding:14px;border:1px solid #d8e2dc;border-radius:12px;background:#fff;cursor:pointer;font:inherit}'
+'.orgCard b{display:block;margin-bottom:4px}.orgCard span{opacity:.75;font-size:.92em}'
+'@media(max-width:640px){.orgGrid{grid-template-columns:1fr}.viewToggle{gap:6px}.viewToggle label{flex:1}.viewToggle select{width:100%}.card{padding:14px}}';
document.head.appendChild(st);
function grammar(){var hh=document.querySelector('h1');if(hh&&hh.textContent.trim()!=='Find volunteering.')hh.textContent='Find volunteering.';document.querySelectorAll('button,a').forEach(function(b){if(/nearby/i.test(b.textContent))b.style.display='none'});document.querySelectorAll('p,span,small,div').forEach(function(e){if(e.children.length===0&&/^Updated\b/i.test(e.textContent.trim()))e.style.display='none'});document.querySelectorAll('.card summary').forEach(function(s){if(s.textContent.indexOf('\u2304')>-1)s.innerHTML=s.innerHTML.replace(/\u2304/g,'')});document.querySelectorAll('#searchhelp,#status,.count').forEach(function(n){if(/\b1 results\b/.test(n.textContent))n.textContent=n.textContent.replace(/\b1 results\b/g,'1 result')})}
new MutationObserver(grammar).observe(document.body,{childList:true,subtree:true,characterData:true});grammar();
var items=window.items||[];var render=window.render||function(){};
var filters=$('.filters')||($('#keyword')&&$('#keyword').closest('form,section,div')),grid=$('#cards')||$('.grid')||($('#results'))||(document.querySelector('.card')&&document.querySelector('.card').parentNode);if(!filters||!grid)return;
var keyword=$('#keyword');
var bar=document.createElement('div');bar.className='viewToggle';
bar.innerHTML='<button type="button" id="viewListings" aria-pressed="true">Listings</button>'
+'<button type="button" id="viewOrgs" aria-pressed="false">Organizations</button>'
+'<label>Sort <select id="sortSel" aria-label="Sort listings">'
+'<option value="recommended">Recommended</option><option value="name">Name A-Z</option>'
+'<option value="org">Organization A-Z</option><option value="ending">Ending soon</option>'
+'<option value="ongoing">Ongoing first</option></select></label>';
filters.parentNode.insertBefore(bar,filters.nextSibling);
var orgBox=document.createElement('div');orgBox.id='orgBox';orgBox.hidden=true;
grid.parentNode.insertBefore(orgBox,grid);
var view='listings',orgShown=24,original=items.slice();
function syncURL(push){try{var u=new URL(location.href);if(view==='orgs')u.searchParams.set('view','orgs');else u.searchParams.delete('view');
var s=$('#sortSel').value;if(s!=='recommended')u.searchParams.set('sort',s);else u.searchParams.delete('sort');
history[push?'pushState':'replaceState'](null,'',u)}catch(e){}}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function isOngoing(a){return /ongoing|weekly|monthly|recurring/i.test((a.kind||'')+' '+(a.commitment||'')+' '+(a.schedule||''))||!a.ends}
function pseudo(org){return /state referral|directory|referral service/i.test(org||'')}
function renderOrgs(){
 var map={};items.forEach(function(a){if(!a.org||pseudo(a.org))return;var o=map[a.org]||(map[a.org]={org:a.org,n:0,on:0});o.n++;if(isOngoing(a))o.on++});
 var list=Object.values(map).sort(function(x,y){return y.n-x.n||x.org.localeCompare(y.org)});
 var html='<div class="orgGrid">'+list.slice(0,orgShown).map(function(o){
  return '<button type="button" class="orgCard" data-org="'+esc(o.org)+'"><b>'+esc(o.org)+'</b><span>'+o.n+(o.n===1?' listing':' listings')+' - '+o.on+' ongoing</span></button>'}).join('')+'</div>';
 if(list.length>orgShown)html+='<button type="button" id="moreOrgs">Show more organizations ('+(list.length-orgShown)+' more)</button>';
 orgBox.innerHTML=html;
 orgBox.querySelectorAll('.orgCard').forEach(function(b){b.onclick=function(){setView('listings',true);
  if(keyword){keyword.value=b.dataset.org;keyword.dispatchEvent(new Event('input',{bubbles:true}));keyword.dispatchEvent(new Event('change',{bubbles:true}))}
  grid.scrollIntoView({behavior:'smooth'})}});
 var m=$('#moreOrgs');if(m)m.onclick=function(){orgShown+=24;renderOrgs()};
}
function setView(v,push){view=v;$('#viewListings').setAttribute('aria-pressed',v==='listings');$('#viewOrgs').setAttribute('aria-pressed',v==='orgs');
 orgBox.hidden=v!=='orgs';grid.style.display=v==='orgs'?'none':'';var more=$('#more');if(more&&v==='orgs')more.style.display='none';
 if(v==='orgs')renderOrgs();else render();syncURL(push);grammar()}
$('#viewListings').onclick=function(){setView('listings',true)};
$('#viewOrgs').onclick=function(){orgShown=24;setView('orgs',true)};
function applySort(s){var rank={};original.forEach(function(a,i){rank[a.name+'|'+a.org]=i});
 items.sort(function(x,y){
  if(s==='name')return x.name.localeCompare(y.name);
  if(s==='org')return (x.org||'').localeCompare(y.org||'')||x.name.localeCompare(y.name);
  if(s==='ending')return String(x.ends||'9999').localeCompare(String(y.ends||'9999'));
  if(s==='ongoing')return (isOngoing(y)-isOngoing(x))||x.name.localeCompare(y.name);
  return (rank[x.name+'|'+x.org]||0)-(rank[y.name+'|'+y.org]||0)});
 if(view==='orgs')renderOrgs();else render();grammar()}
$('#sortSel').onchange=function(){applySort(this.value);syncURL(true)};
function clearExtra(){var s=$('#sortSel');if(s.value!=='recommended'){s.value='recommended';applySort('recommended')}if(view!=='listings')setView('listings',false);syncURL(false)}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');
 if(b&&(/^(clear filters|clear|reset)$/i.test(b.textContent.trim())||b.id==='reset'))setTimeout(clearExtra,0)});
window.addEventListener('popstate',function(){var p=new URLSearchParams(location.search);
 var s=p.get('sort')||'recommended';if($('#sortSel').value!==s){$('#sortSel').value=s;applySort(s)}
 setView(p.get('view')==='orgs'?'orgs':'listings',false)});
}function clean(s){return String(s||'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*/g,'')
 .replace(/\bVerified (open|listing)[^.]*\./gi,'').replace(/\bListing ends[^.]*\./gi,'')
 .replace(/\bApply through[^.]*\./gi,'').replace(/\bSource:[^.]*\./gi,'')
 .replace(/https?:\/\/\S+/g,'').replace(/\s+/g,' ').trim()}
function norm(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function urlKey(u){return String(u||'').toLowerCase().replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'')}
var STATES='AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
function stateOf(loc,mode){if(/remote|virtual|online/i.test(mode+' '+loc))return 'Remote';
 var m=String(loc).match(/,\s*([A-Z]{2})\b/);if(m&&STATES.indexOf(m[1])>-1)return m[1];
 m=String(loc).match(/\b([A-Z]{2})\b/);return (m&&STATES.indexOf(m[1])>-1)?m[1]:'Nationwide'}
function parse(txt){
 var out=[];
 txt.split(/\n/).forEach(function(line){
  line=line.trim();if(!line)return;
  var cells=null;
  if(line.charAt(0)==='|'&&/\|\s*\d+\s*\|/.test(line))cells=line.split('|').slice(1,-1).map(function(c){return c.trim()}).slice(1);
  else if(line.indexOf('|')>-1&&/https?:\/\//.test(line))cells=line.replace(/^\d+[.)]\s*/,'').split('|').map(function(c){return c.trim()});
  if(!cells||cells.length<3)return;
  var joined=cells.join(' | ');
  var um=joined.match(/https?:\/\/[^\s|)]+/);var url=um?um[0].replace(/[.,]$/,''):'';
  var name=clean(cells[0]),org=clean(cells[1]);
  if(!name||!org||pseudo(org)||pseudo(name))return;
  var rest=cells.slice(2).map(clean).filter(Boolean);
  var loc=rest.find(function(c){return /,\s*[A-Z]{2}\b|remote|virtual|nationwide|online/i.test(c)&&c.length<60})||'';
  var mode=/remote|virtual|online/i.test(joined)?'Remote':(/hybrid/i.test(joined)?'Hybrid':'In person');
  if(!loc)loc=mode==='Remote'?'Remote':'Nationwide';
  var dm=joined.match(/(?:ends?|deadline|through|until)[:\s]*(20\d\d-\d\d-\d\d)/i)||joined.match(/\b(20\d\d-\d\d-\d\d)\b/);
  var ends=dm?dm[1]:'';
  var desc=rest.filter(function(c){return c!==loc&&c.length>25}).sort(function(a,b){return b.length-a.length})[0]||rest.join('. ');
  desc=clean(desc).slice(0,320);
  var age=/\b18\+|18 and (over|older)|adults? only/i.test(joined)?'18+':(/\b13\+|teens?|youth/i.test(joined)?'13+':'All ages');
  var commit=/one[- ]?time|single (day|event)|event day/i.test(joined)?'One-time':(/weekly/i.test(joined)?'Weekly':(/monthly/i.test(joined)?'Monthly':'Ongoing'));
  var cat=(rest.find(function(c){return c.length<40&&/animal|environment|education|health|food|community|youth|senior|arts|housing|disaster/i.test(c)})||'Community');
  var a={name:name,org:org,desc:desc,cat:cat,mode:mode,kind:commit==='One-time'?'One-time':'Ongoing',
   commitment:commit,location:loc,state:stateOf(loc,mode),age:age,image:'',ends:ends,
   schedule:commit,fee:'',links:url?[url]:[],text:''};
  a.text=[name,org,desc,cat,mode,loc,a.state,age,commit].join(' ');
  out.push(a);
 });
 return out;
}
var today=new Date();today.setHours(0,0,0,0);
Promise.all(['altrio-grok41.txt','altrio-perp34.txt','altrio-extra.txt','altrio-perp-extra.txt','altrio-drive.txt','altrio-fresh.txt'].map(function(f){
 return fetch(f,{cache:'no-cache'}).then(function(r){return r.ok?r.text():''}).catch(function(){return ''})}))
.then(function(texts){
 var seen={},urls={};
 items.forEach(function(a){seen[norm(a.name)+'|'+norm(a.org)]=1;(a.links||[]).forEach(function(u){urls[urlKey(u)]=1})});
 var fresh=[];
 texts.forEach(function(t){parse(t).forEach(function(a){
  if(a.ends&&new Date(a.ends+'T00:00:00')<today)return;
  var k=norm(a.name)+'|'+norm(a.org);if(seen[k])return;
  if(a.links[0]&&urls[urlKey(a.links[0])])return;
  seen[k]=1;if(a.links[0])urls[urlKey(a.links[0])]=1;fresh.push(a)})});
 window.__fresh=fresh;function addFresh(){var cur=window.items||items;var have={};cur.forEach(function(a){have[norm(a.name)+'|'+norm(a.org)]=1});var add=fresh.filter(function(a){return !have[norm(a.name)+'|'+norm(a.org)]});if(add.length){cur.unshift.apply(cur,add);items=cur;original=cur.slice();render();grammar()}}addFresh();setInterval(addFresh,3000);
 var p=new URLSearchParams(location.search);
 if(p.get('sort')){$('#sortSel').value=p.get('sort');applySort(p.get('sort'))}else render();
 if(p.get('view')==='orgs')setView('orgs',false);
 grammar();
}).catch(function(){render();grammar()});
})();
/* Opportunities / Organizations toggle at the results, plus the Role details arrowhead. */
(function(){
if(window.__altrioViewToggle)return;
var cards=document.getElementById('cards');
if(!cards)return;
window.__altrioViewToggle=1;
var statusEl=document.getElementById('status');
var moreBtn=document.getElementById('more');
var style=document.createElement('style');
style.textContent='#altrioViewToggle{display:flex;margin:20px 0 4px}'
+'.altrio-view-btn{font:inherit;font-weight:600;padding:9px 18px;border:1px solid #8aa79b;background:#fff;color:#0b3b2e;cursor:pointer}'
+'.altrio-view-btn:first-child{border-radius:6px 0 0 6px}'
+'.altrio-view-btn:last-child{border-radius:0 6px 6px 0;margin-left:-1px}'
+'.altrio-view-btn[aria-pressed="true"]{background:#0a5c4d;border-color:#0a5c4d;color:#fff}'
+'#altrioOrgResults{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 48px;margin-top:24px}'
+'#altrioOrgResults[hidden]{display:none}'
+'.altrio-org{border-top:1px solid #d8e2dd;padding-top:18px;cursor:pointer}'
+'.altrio-org h3{margin:0 0 6px;color:#0b3b2e}'
+'.altrio-org-count{margin:0 0 4px;font-weight:700;color:#0a5c4d}'
+'.altrio-org-meta{margin:0 0 8px;color:#52655d}'
+'.altrio-org-view{font:inherit;font-weight:600;padding:0;border:0;background:none;color:#0a5c4d;cursor:pointer;text-decoration:underline}'
+'@media(max-width:700px){#altrioOrgResults{grid-template-columns:1fr}}'
+'#cards details summary{display:inline-flex;align-items:center;gap:7px;list-style:none}'
+'#cards details summary::-webkit-details-marker{display:none}'
+'#cards details summary::after{content:"";width:0;height:0;border-left:8px solid currentColor;border-top:5px solid transparent;border-bottom:5px solid transparent;transition:transform .15s ease}'
+'#cards details[open] summary::after{transform:rotate(90deg)}';
document.head.appendChild(style);
var view='opportunities';
var all=(window.items||[]).slice();
var orgSubset=false;var orgSubsetOrg=null;var orgSubsetCount=0;
var toggle=document.createElement('div');
toggle.id='altrioViewToggle';
toggle.setAttribute('role','group');
toggle.setAttribute('aria-label','Results view');
function makeBtn(label,value){
var b=document.createElement('button');
b.type='button';b.className='altrio-view-btn';b.textContent=label;
b.setAttribute('aria-pressed',value===view?'true':'false');
b.addEventListener('click',function(){setView(value)});
toggle.appendChild(b);return b;
}
var oppBtn=makeBtn('Opportunities','opportunities');
var orgBtn=makeBtn('Organizations','organizations');
cards.parentNode.insertBefore(toggle,cards);
var orgResults=document.createElement('div');
orgResults.id='altrioOrgResults';orgResults.hidden=true;
cards.parentNode.insertBefore(orgResults,cards.nextSibling);
function enforceOrg(){if(!orgSubsetOrg)return;cards.querySelectorAll('.card,article').forEach(function(c){var ok=false;c.querySelectorAll('p').forEach(function(p){if(p.textContent.trim()===orgSubsetOrg)ok=true});if(!ok)c.remove()});if(statusEl)statusEl.textContent=orgSubsetCount+(orgSubsetCount===1?' opportunity':' opportunities')+' from '+orgSubsetOrg+'.';var sh2=document.getElementById('searchhelp');if(sh2)sh2.textContent=orgSubsetCount+' results.'} function fixArrows(){enforceOrg();
cards.querySelectorAll('details summary').forEach(function(s){
if(s.textContent.indexOf('\u2304')>-1)s.textContent=s.textContent.replace(/\s*\u2304\s*/g,'').trim();
});
}
new MutationObserver(fixArrows).observe(cards,{childList:true,subtree:true});
fixArrows();
function field(id){var el=document.getElementById(id);return el?el.value.trim():''}
var stateCodes={'Alabama':'AL','Alaska':'AK','Arizona':'AZ','Arkansas':'AR','California':'CA','Colorado':'CO','Connecticut':'CT','Delaware':'DE','District of Columbia':'DC','Florida':'FL','Georgia':'GA','Hawaii':'HI','Idaho':'ID','Illinois':'IL','Indiana':'IN','Iowa':'IA','Kansas':'KS','Kentucky':'KY','Louisiana':'LA','Maine':'ME','Maryland':'MD','Massachusetts':'MA','Michigan':'MI','Minnesota':'MN','Mississippi':'MS','Missouri':'MO','Montana':'MT','Nebraska':'NE','Nevada':'NV','New Hampshire':'NH','New Jersey':'NJ','New Mexico':'NM','New York':'NY','North Carolina':'NC','North Dakota':'ND','Ohio':'OH','Oklahoma':'OK','Oregon':'OR','Pennsylvania':'PA','Rhode Island':'RI','South Carolina':'SC','South Dakota':'SD','Tennessee':'TN','Texas':'TX','Utah':'UT','Vermont':'VT','Virginia':'VA','Washington':'WA','West Virginia':'WV','Wisconsin':'WI','Wyoming':'WY'};
function hay(x){return (x.text||[x.name,x.org,x.desc,x.cat,x.mode,x.kind,x.commitment,x.location,x.state,x.age].join(' ')).toLowerCase()}
function matches(x){
var q=field('keyword').toLowerCase(),loc=field('location').toLowerCase();
var cause=field('cause'),state=field('state'),mode=field('mode'),kind=field('kind');
var h=hay(x);
if(q&&h.indexOf(q)===-1&&!q.split(/\s+/).every(function(w){return h.indexOf(w)>-1}))return false;
if(loc&&[x.location,x.state,x.org,x.name].join(' ').toLowerCase().indexOf(loc)===-1&&!/remote|nationwide/i.test(x.mode+' '+x.location))return false;
if(cause&&x.cat!==cause)return false;
if(kind&&x.kind!==kind)return false;
if(mode&&String(x.mode||'').toLowerCase().replace('-',' ')!==mode.toLowerCase().replace('-',' '))return false;
if(state){
var code=stateCodes[state]||state;
var inState=x.state===state||x.state===code||String(x.location||'').indexOf(state)>-1||String(x.location||'').indexOf(', '+code)>-1||/remote|nationwide/i.test(x.mode+' '+x.location);
if(!inState)return false;
}
return true;
}
function uniq(list){return list.filter(function(v,i){return v&&list.indexOf(v)===i})}
function renderOrgs(){
var groups={},order=[];
all.filter(matches).forEach(function(x){
var org=(x.org||'').trim()||'Other organizations';
if(!groups[org]){groups[org]=[];order.push(org)}
groups[org].push(x);
});
order.sort(function(a,b){return groups[b].length-groups[a].length||a.localeCompare(b)});
var total=order.reduce(function(n,o){return n+groups[o].length},0);
orgResults.textContent='';
if(!order.length){var p=document.createElement('p');p.textContent='No organizations match your search and filters.';orgResults.appendChild(p)}
order.forEach(function(org){
var roles=groups[org];
var card=document.createElement('article');card.className='altrio-org';
var h=document.createElement('h3');h.textContent=org;card.appendChild(h);
var c=document.createElement('p');c.className='altrio-org-count';
c.textContent=roles.length+(roles.length===1?' opportunity':' opportunities');card.appendChild(c);
var meta=uniq(roles.map(function(x){return x.cat})).slice(0,2).concat(uniq(roles.map(function(x){return x.location})).slice(0,2));
if(meta.length){var m=document.createElement('p');m.className='altrio-org-meta';m.textContent=meta.join(' \u00b7 ');card.appendChild(m)}
var b=document.createElement('button');b.type='button';b.className='altrio-org-view';b.textContent='View roles';card.appendChild(b);
card.addEventListener('click',function(){showOrgRoles(org)});
orgResults.appendChild(card);
});
var sh=document.getElementById('searchhelp');if(sh)sh.textContent=total+' results.';if(statusEl)statusEl.textContent=order.length+(order.length===1?' organization':' organizations')+' \u00b7 '+total+(total===1?' opportunity':' opportunities')+'. Click an organization to see its roles.';
}
function restoreAll(){
if(!orgSubset)return;
orgSubset=false;orgSubsetOrg=null;window.items=all;
if(view==='opportunities'&&window.render)window.render();
}
function setView(next){
view=next;
oppBtn.setAttribute('aria-pressed',view==='opportunities'?'true':'false');
orgBtn.setAttribute('aria-pressed',view==='organizations'?'true':'false');
if(view==='organizations'){
restoreAll();
cards.style.display='none';orgResults.hidden=false;
if(moreBtn)moreBtn.style.display='none';
renderOrgs();
}else{
orgResults.hidden=true;cards.style.display='';
if(moreBtn)moreBtn.style.display='';
if(!orgSubset&&window.render)window.render();
}
}
function showOrgRoles(org){
['location','cause','state','mode','kind'].forEach(function(id){var el=document.getElementById(id);if(el)el.value='' });
window.items=all.filter(function(x){return ((x.org||'').trim()||'Other organizations')===org});
orgSubset=true;orgSubsetOrg=org;orgSubsetCount=window.items.length;var kw=document.getElementById('keyword');if(kw)kw.value=org;
setView('opportunities');
if(window.render)window.render();
enforceOrg();var d=document.getElementById('discover');
if(d)d.scrollIntoView({block:'start'});
}
['input','change'].forEach(function(type){
document.addEventListener(type,function(e){
if(e.target.closest&&e.target.closest('#altrioViewToggle'))return;
restoreAll();
if(view==='organizations'){renderOrgs();setTimeout(function(){if(view==='organizations')renderOrgs()},400)}
});
});
document.addEventListener('click',function(e){
var t=e.target.closest?e.target.closest('button,a'):null;
if(t&&/clear all|find my match|search/i.test(t.textContent||'')){
restoreAll();
if(view==='organizations'){renderOrgs();setTimeout(function(){if(view==='organizations')renderOrgs()},400)}
}
});
setInterval(function(){
if(orgSubset)return;
var current=window.items||[];
if(current.length!==all.length){all=current.slice();if(view==='organizations')renderOrgs()}
},700);
})();
/* Remove the Federal data updates section from the website. */
(function(){
var label='Federal data '+'updates';
document.querySelectorAll('summary').forEach(function(s){
if(s.textContent.trim().indexOf(label)===0){
var d=s.closest('details');
var box=d?d.parentElement:null;
if(d)d.remove();
if(box&&!box.textContent.trim())box.remove();
}
});
})();
