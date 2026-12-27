import csv,re,sys,collections
NORM={'Maya':'Mayans','Inca':'Incas','Indians':'Hindustanis'}
CIVS=set("Armenians Aztecs Bengalis Berbers Bohemians Britons Bulgarians Burgundians Burmese Byzantines Celts Chinese Cumans Danes Dravidians Ethiopians Franks Georgians Goths Gurjaras Hindustanis Huns Incas Italians Japanese Jurchens Khitans Khmer Koreans Lithuanians Magyars Malay Malians Mapuche Mayans Mongols Muisca Persians Poles Portuguese Romans Saracens Saxons Shu Sicilians Slavs Spanish Tatars Teutons Tupi Turks Varangians Vietnamese Vikings Wei Wu".split())
def civ(cell):
    for t in re.findall(r'\[([^\]]+)\]',cell):
        t=NORM.get(t,t)
        if t in CIVS: return t
    return ''
def parse(path):
    out=[]
    for line in open(path,encoding='utf-8-sig'):
        c=line.rstrip('\n').split('\t')
        if len(c)<9 or not re.match(r'\d{4}-\d\d-\d\d',c[0]): continue
        tour=re.sub(r'\s*\[.*\]$','',c[3]).strip(); mp=re.sub(r'\s*\[.*\]$','',c[4]).strip()
        p1=c[6].split(' [')[0].strip(); p2=c[8].split(' [')[0].strip()
        win={'<':'2','>':'1'}.get(c[7].strip(),'')
        urls=' '.join(u for u in (c[10].split() if len(c)>10 else []) if 'liquipedia' not in u)
        vod='1' if ('Watch VOD' in (c[9] if len(c)>9 else '') or urls) else '0'
        out.append(dict(date=c[0],map=mp,mode=c[5].strip(),tournament=tour,p1=p1,civ1=civ(c[6]),winner=win,p2=p2,civ2=civ(c[8]),vod=vod,vod_url=urls))
    return out
if __name__=='__main__':
    R=parse(sys.argv[1]); dst=sys.argv[2]
    w=csv.DictWriter(open(dst,'w',encoding='utf-8',newline=''),fieldnames=list(R[0]));w.writeheader();w.writerows(R)
    print(len(R),'rows',collections.Counter(r['map'] for r in R),collections.Counter(r['mode'] for r in R))
    print('missing civ',[(r['date'],r['p1'],r['p2']) for r in R if r['mode']=='1v1' and (not r['civ1'] or not r['civ2'])][:5])
    print('no winner',sum(not r['winner'] for r in R), 'dates',min(r['date'] for r in R),max(r['date'] for r in R))
