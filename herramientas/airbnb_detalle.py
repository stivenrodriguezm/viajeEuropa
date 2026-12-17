"""Detalle de anuncios de Airbnb (sin navegador): título con ★, dormitorios, camas y baños; lavadora; licencia (España).
Uso: python3 airbnb_detalle.py 2027-01-12 2027-01-14 ID1 ID2 ...
NO confirma disponibilidad (eso solo en la ficha en navegador real). "1,5 baños" NO cuenta como 2 baños.
Las camas por dormitorio salen en la ficha, sección "¿Dónde dormirás?".
"""
import json,re,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
ci,co,ids=sys.argv[1],sys.argv[2],sys.argv[3:]
def det(i):
    u=f'https://www.airbnb.es/rooms/{i}?check_in={ci}&check_out={co}&adults=6&currency=COP'
    t=subprocess.run(['curl','-s','-L','--max-time','40','-H','User-Agent: Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/131 Safari/537.36','-H','Accept-Language: es-ES',u],capture_output=True,text=True).stdout.replace('\\u002F','/')
    og=(re.search(r'og:title" content="([^"]+)',t) or [0,''])[1]
    reg=re.search(r'Datos del registro.{0,200}?(VT-?\s?\d+|Exento[^\\"<]{0,40}|ESFCTU\w{10,})',t)
    return dict(id=i,resumen=og,lavadora=bool(re.search(r'laundry_33_\d+-0","available":true',t)),
                ascensor=bool(re.search(r'"available":true,"title":"Ascensor"',t)),licencia=reg.group(1) if reg else '')
with ThreadPoolExecutor(6) as ex:
    for r in ex.map(det,ids): print(json.dumps(r,ensure_ascii=False))
