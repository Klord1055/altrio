"""Run python Altrio_refresh.py in the folder with Altrio_v0.5.html or index.html.
For unattended updates, run once per day after 08:00 UTC with your local scheduler.
Only the adjacent HTML copy changes. No GitHub or Drive credentials are needed.
"""
import datetime as dt, json, os, re, sys, tempfile, urllib.request
from pathlib import Path
from urllib.parse import urlsplit

def update(path,raw,now):
    root=raw.get('results',raw)
    rows=root['records']
    stamp=raw.get('runDate') or root['runDate']
    run=dt.datetime.fromisoformat(stamp.replace('Z','+00:00')).date()
    if not -1<=(now-run).days<=2 or not rows:raise ValueError('Empty or stale file')
    selected=[]
    for row in rows:
        url=urlsplit(row.get('Community_Link__c') or '')
        if url.scheme!='https' or url.hostname not in ['www.volunteer.gov','volunteer.gov']:continue
        if not re.fullmatch('[a-zA-Z0-9]{15,18}',row.get('Id','')) or not row.get('Name'):continue
        if any(row.get(k) and row[k][:10]<now.isoformat() for k in ['End_Date__c','Recruitment_End_Date_Time__c']):continue
        fields='Id Name Agency__c Community_Link__c Virtual__c Start_Date__c End_Date__c Recruitment_Start_Date_Time__c Recruitment_End_Date_Time__c Primary_Category__c Skills__c Required_Days__c Availability_Duration__c Suitability__c Opportunity_Type__c'.split()
        dest={k:row[k] for k in fields if k in row and isinstance(row[k],(str,bool))}
        loc=(row.get('Site__r') or row.get('site__r') or row) if row.get('Use_Address_from_the_Site__c') else row
        for key in ['City__c','State_Province__c','Zip_Postal_Code__c']:dest[key]=str(loc.get(key) or '')
        selected.append(dest)
    if not selected:raise ValueError('No usable federal links')
    text=path.read_text(encoding='utf-8')
    head,sep,tail=text.partition('const dailyData=')
    if not sep or ';/*daily*/' not in tail:raise ValueError('Wrong Altrio version')
    safe=json.dumps(dict(runDate=stamp,records=selected),separators=(',',':')).replace('<',r'\u003c')
    with tempfile.NamedTemporaryFile('w',dir=path.parent,delete=False,encoding='utf-8') as f:
        f.write(head+sep+safe+';/*daily*/'+tail.split(';/*daily*/',1)[1])
    os.replace(f.name,path)
    print('Saved',len(selected),'federal source records dated',stamp)
if __name__=='__main__':
    folder=Path(__file__).resolve().parent
    path=next(p for p in [folder/'Altrio_v0.5.html',folder/'index.html'] if p.exists())
    url=re.search("const endpoint='([^']+)'",path.read_text(encoding='utf-8'))[1]
    if urlsplit(url).hostname!='doinps-vol.file.force.com':sys.exit('Unexpected source')
    with urllib.request.urlopen(url,timeout=75) as response:
        raw=json.loads(response.read(40000000).decode('utf-8-sig'))
    update(path,raw,dt.date.today())
