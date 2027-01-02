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
