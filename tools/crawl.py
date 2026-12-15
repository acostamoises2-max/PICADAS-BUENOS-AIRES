import urllib.request,xml.etree.ElementTree as ET,os,math,pickle,sys,time
D='/tmp/claude-0/s/724792775047/scratchpad/ruta/tiles'; os.makedirs(D,exist_ok=True)
nodes={}; ways={}; loaded=set()
STEP=0.02
def tile(lat,lon):
    return (math.floor(lat/STEP),math.floor(lon/STEP))
def ensure(lat,lon):
    k=tile(lat,lon)
    if k in loaded:return
    f=f'{D}/{k[0]}_{k[1]}.xml'
    if not os.path.exists(f):
        b=f'{k[1]*STEP:.4f},{k[0]*STEP:.4f},{(k[1]+1)*STEP:.4f},{(k[0]+1)*STEP:.4f}'
        for t in range(4):
            try:
                req=urllib.request.Request('https://api.openstreetmap.org/api/0.6/map?bbox='+b,headers={'User-Agent':'picadas-prototype/1.0'})
                data=urllib.request.urlopen(req,timeout=60).read(); break
            except Exception as e:
                print('retry',b,e); time.sleep(3*(t+1)); data=None
        if data is None: raise SystemExit('fail '+b)
        open(f,'wb').write(data); time.sleep(.4)
    root=ET.parse(f).getroot()
    for n in root.iter('node'): nodes[n.get('id')]=(float(n.get('lat')),float(n.get('lon')))
    for w in root.iter('way'):
        tags={t.get('k'):t.get('v') for t in w.findall('tag')}
        if tags.get('highway') in ('motorway','trunk','motorway_link','trunk_link','primary','secondary'):
            ways[w.get('id')]=(tags,[nd.get('ref') for nd in w.findall('nd')])
    loaded.add(k)
def ensure_way_nodes(r):
    for n in r:
        if n not in nodes: raise KeyError(n)
