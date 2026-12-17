"""Búsqueda en Airbnb (airbnb.es) por cuadrícula del mapa. Devuelve precio TOTAL en COP con impuestos.

OJO: los resultados de búsqueda INCLUYEN anuncios ocupados. La disponibilidad solo se confirma
abriendo la ficha (/rooms/ID?check_in=..&check_out=..&adults=6&currency=COP) en un navegador real:
"Fechas no disponibles" / "No hay apartamentos disponibles" = ocupado; botón "Reservar" + total = libre.

Uso:
  python3 airbnb_busqueda.py --ciudad Munich --checkin 2027-01-12 --checkout 2027-01-14 --adultos 6 \
     --caja 48.117,11.540,48.158,11.610 --grid 5 --extra "&min_bathrooms=2&min_bedrooms=2" --out mun.json
Filtros útiles en --extra: min_bedrooms=3, min_bathrooms=2. Siempre se aplican lavadora (amenities 33) y cocina (8).
"""
import argparse,base64,json,re,subprocess
from concurrent.futures import ThreadPoolExecutor
UA='Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/131 Safari/537.36'
def buscar(a,ne_lat,ne_lng,sw_lat,sw_lng):
    q=(f'https://www.airbnb.es/s/{a.ciudad}/homes?checkin={a.checkin}&checkout={a.checkout}&adults={a.adultos}&currency=COP'
       '&amenities%5B%5D=33&amenities%5B%5D=8&search_by_map=true&room_types%5B%5D=Entire%20home%2Fapt'
       f'&ne_lat={ne_lat}&ne_lng={ne_lng}&sw_lat={sw_lat}&sw_lng={sw_lng}&zoom=15'+a.extra)
    h=subprocess.run(['curl','-s','-L','--max-time','40','-H','User-Agent: '+UA,'-H','Accept-Language: es-ES',q],capture_output=True,text=True).stdout
    m=re.search(r'<script id="data-deferred-state-0"[^>]*>(.*?)</script>',h,re.S)
    if not m: return []
    out=[]
    def walk(o):
        if isinstance(o,dict):
            if 'demandStayListing' in o and o.get('structuredDisplayPrice'):
                L=o['demandStayListing'];tot=json.dumps(o['structuredDisplayPrice'],ensure_ascii=False)
                lid=re.sub(r'\D','',base64.b64decode(L['id']).decode()) if L.get('id') else ''
                co=L.get('location',{}).get('coordinate',{})
                t=re.search(r'([\d.]+)\s*\$\s*COP\s*en total',tot) or re.search(r'([\d.]+)\s*\$\s*COP',tot)
                out.append(dict(id=lid,titulo=o.get('title'),sub=o.get('subtitle') or '',rating=o.get('avgRatingLocalized'),
                                lat=co.get('latitude'),lng=co.get('longitude'),total_cop=int(t.group(1).replace('.','')) if t else 0))
                return
            for v in o.values(): walk(v)
        elif isinstance(o,list):
            for v in o: walk(v)
    walk(json.loads(m.group(1)))
    return out
if __name__=='__main__':
    p=argparse.ArgumentParser()
    for k in ['ciudad','checkin','checkout','caja','out']: p.add_argument('--'+k,required=True)
    p.add_argument('--adultos',default='6');p.add_argument('--grid',type=int,default=4);p.add_argument('--extra',default='')
    a=p.parse_args()
    s,w,n,e=map(float,a.caja.split(','));g=a.grid;T=[]
    for i in range(g):
        for j in range(g):
            T.append((s+(n-s)*(i+1)/g,w+(e-w)*(j+1)/g,s+(n-s)*i/g,w+(e-w)*j/g))
    R={}
    with ThreadPoolExecutor(6) as ex:
        for res in ex.map(lambda t:buscar(a,*t),T):
            for r in res: R[r['id']]=r
    L=sorted(R.values(),key=lambda r:r['total_cop'] or 9e15)
    json.dump(L,open(a.out,'w'),ensure_ascii=False,indent=0)
    for r in L: print(r['id'],f"{r['total_cop']:,}",r['rating'],round(r['lat'] or 0,4),round(r['lng'] or 0,4),'|',r['sub'][:50])
