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
