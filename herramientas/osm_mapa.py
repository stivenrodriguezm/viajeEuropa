"""Descarga datos de OpenStreetMap (Overpass) y genera map-XXX.json para el mapa SVG de la página.
Uso: python3 osm_mapa.py ../map-mun.json S W N E      (caja en grados: sur, oeste, norte, este)
Formato: river/parks/roads = listas planas [lon,lat,lon,lat...]; lines = [{r:ref,c:color,p:[...]}] (metro);
st = [[nombre,lon,lat]]; bbox=[s,w,n,e]; minor = calles finas codificadas por diferencias en unidades de 1e-4°
(x=(lon-w)*1e4, y=(n-lat)*1e4, luego dx,dy). Overpass-api.de exige User-Agent (curl -A); si está saturado
(502/504), reintentar o usar https://maps.mail.ru/osm/tools/overpass/api/interpreter. Caja grande = timeout:
para rutas largas usar 'out geom(S,W,N,E)' para recortar.
"""
import json,subprocess,sys
out,s,w,n,e=sys.argv[1],*map(float,sys.argv[2:6])
bb=f'{s},{w},{n},{e}'
q=f'''[out:json][timeout:120];
(way["waterway"="river"]({bb});way["leisure"="park"]({bb});relation["leisure"="park"]({bb});
 way["highway"~"^(motorway|trunk|primary|secondary|tertiary)$"]({bb});
 way["highway"~"^(residential|unclassified|pedestrian|living_street)$"]({bb});
 relation["route"~"^(subway|light_rail)$"]({bb});node["railway"="station"]({bb}););out geom({bb}) qt;'''
d=None
for u in ['https://overpass-api.de/api/interpreter','https://maps.mail.ru/osm/tools/overpass/api/interpreter']:
    r=subprocess.run(['curl','-s','-m','180','-A','viaje-europa-map/1.0','--data-urlencode','data='+q,u],capture_output=True,text=True).stdout
    try: d=json.loads(r);break
    except Exception: print('falló',u,r[:100],file=sys.stderr)
if d is None: sys.exit(1)
R=lambda v:round(v,5);flat=lambda g:[c for p in g if p for c in (R(p['lon']),R(p['lat']))]
river=[];parks=[];roads=[];minor=[];lines={};st=[]
for el in d['elements']:
    t=el.get('tags',{})
    if el['type']=='way' and 'geometry' in el:
        g=[p for p in el['geometry'] if p]
        if len(g)<2: continue
        if t.get('waterway')=='river': river.append(flat(g))
        elif t.get('leisure')=='park': parks.append(flat(g))
        elif t.get('highway') in ('motorway','trunk','primary','secondary','tertiary'): roads.append(flat(g))
        elif 'highway' in t:
            x0=round((g[0]['lon']-w)*1e4);y0=round((n-g[0]['lat'])*1e4);a=[x0,y0];px,py=x0,y0
            for p in g[1:]:
                x=round((p['lon']-w)*1e4);y=round((n-p['lat'])*1e4)
                if (x,y)!=(px,py): a+=[x-px,y-py];px,py=x,y
            if len(a)>2: minor.append(a)
    elif el['type']=='relation':
        if t.get('leisure')=='park':
            parks+=[flat(m['geometry']) for m in el.get('members',[]) if m.get('role')=='outer' and 'geometry' in m]
        else:
            ref=t.get('ref','?');L=lines.setdefault(ref,{'r':ref,'c':t.get('colour','#888'),'p':[]})
            if not L['p']: L['p']=[flat(m['geometry']) for m in el.get('members',[]) if m['type']=='way' and 'geometry' in m and m.get('role','')=='']
    elif el['type']=='node' and t.get('name'): st.append([t['name'],R(el['lon']),R(el['lat'])])
seen=set();st=[x for x in st if not (x[0] in seen or seen.add(x[0]))]
json.dump(dict(river=river,parks=parks,roads=roads,lines=list(lines.values()),st=st,bbox=[s,w,n,e],minor=minor),open(out,'w'),separators=(',',':'))
print('ok',len(roads),len(minor),[l['r'] for l in lines.values()],len(st))
