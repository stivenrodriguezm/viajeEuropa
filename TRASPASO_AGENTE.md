# Traspaso para el próximo agente: viaje a Europa (dic 2026 – ene 2027)

Léelo completo antes de buscar o tocar la página. Aquí está todo lo que se sabe del proyecto, lo que ya se hizo, lo que el usuario rechazó y cómo continuar. **La tarea abierta es el hospedaje en Múnich (sección 6).**

---

## 1. El proyecto en 1 minuto

- Es una página web del viaje de un grupo de 6 adultos. Todo va en **español**.
- **Sitio público:** https://stivenrodriguezm.github.io/viajeEuropa/. Es GitHub Pages desde la rama `main` de https://github.com/stivenrodriguezm/viajeEuropa (repo público).
- **Cómo publicar un cambio:**
  1. Editar `index.html` (y los `map-*.json` si aplica).
  2. Validar el JavaScript (ver 2.4).
  3. Hacer `git add`, `git commit` y `git push origin main`. GitHub Pages se actualiza solo en 1–2 minutos.
- Hay una copia en claude.ai (artifact), pero es exclusiva de Claude. **Ignórala:** la que vale es GitHub Pages.
- `CLAUDE.md` es un archivo local (en `.gitignore`) con datos de la familia. Si trabajas en la carpeta local, puedes leerlo. **No lo subas a GitHub.**
- **El usuario** (el organizador del viaje) escribe en español informal. Responde en español, corto y al grano.

## 2. Cómo está hecha la página (`index.html`)

Es un solo archivo HTML con CSS y JS propios, sin dependencias.

### 2.1 Datos (al inicio del `<script>`, entre `// ====== DATOS DEL VIAJE` y `// ====== FIN DE DATOS ======`)

- `CITY`: clave → `{n: nombre, c: color}`. Claves: `rom, mad, zur, ams, kol, nur, mun, par`. Los colores son variables CSS `--rom`, etc. en `:root`.
- `STAYS`: estancias (`k, in, out, hotel, addr, conf, ok`). Generan la barra de ruta y la sección Hoteles.
- `LEGS`: vuelos y trenes (`d, a, b, m, info, conf, ok`).
- `ACTS`: actividades (`d, k, t, st: 'ok'|'pend'|'free'|'idea', p, l`).
- `DAYS`: un día por fila: `[fecha, [ciudades], título, 'línea|línea', 'Inicio etapa…'(opcional)]`. El 2027-01-12 se resalta como cumpleaños.
- `TAGS`: etiqueta corta por fecha para el calendario.
- `LODGE`: hospedaje. Es la parte importante; ver 2.2.
- `POI` (dentro del bloque "Opciones de hospedaje"): puntos de interés del mapa por ciudad.
  - Campos: `{n, lat, lon, d (cuándo), t (texto), s:1 si es sugerencia}`.

### 2.2 `LODGE` (sección "Dónde dormir", `#opciones`)

```js
LODGE.mun = { dates:['2027-01-12','2027-01-14'], note:'texto HTML', list:[ ... ] }
```

Cada opción de `list` tiene estos campos:

| Campo | Qué es |
|---|---|
| `n` | Nombre |
| `id` | Id de Airbnb, o `bk-algo` si no es de Airbnb |
| `rec:1` | Recomendada. Solo una por ciudad |
| `lat`, `lon` | Coordenadas |
| `cop` | **Total en COP de todas las noches, con impuestos y comisiones** |
| `tax` | Normalmente 0 |
| `src` | Plataforma, p. ej. `'Booking.com'`. Si no hay `src`, la ficha es de Airbnb y el enlace se arma con `id` |
| `url` | Enlace con fechas y 6 adultos |
| `z` | Zona. **Lo que va después del último " · " se muestra como distancia o transporte** |
| `b` | Camas, explicadas por cuarto |
| `fit` | Cumple camas: `'si'`, `'par'`, `'?'` o `'no'` |
| `coc`, `lav` | Cocina y lavadora, con los mismos valores |
| `t` | Transporte |
| `r` | Calificación |
| `pro`, `ojo` | A favor y en contra |

- Opcionales: `ap:1` + `eur` (precio aproximado de Holidu) y `lic` (licencia, solo Madrid).
- La página calcula el **precio por noche por persona como `cop / noches / 6`**. Las fichas van **ordenadas de menor a mayor por ese valor**.

### 2.3 Mapa

- Es un SVG propio: el visor de claude.ai bloquea los mosaicos externos.
- Lee `map-<ciudad>.json` (se genera con `herramientas/osm_mapa.py`; formato documentado en el script).
- `okLine` (en el JS) define qué líneas de metro se dibujan por ciudad. Para Múnich: `/^U[1-6]$/`.
- `fit()` encuadra el mapa con **todos** los alojamientos y POI de la ciudad: un punto muy lejano aleja todo el mapa.
- `map-mun.json` hoy es regional (bbox 48.075–48.235, 11.33–11.67): centro detallado más vías principales. Si las opciones quedan solo en el centro, se puede volver a la versión del centro del commit `bb30a13` (`git show bb30a13:map-mun.json`).

### 2.4 Validar antes de subir

```bash
python3 -c "import re;s=open('index.html').read();open('/tmp/c.js','w').write('\n;\n'.join(re.findall(r'<script>(.*?)</script>',s,re.S)))" && node --check /tmp/c.js
```

Prueba local: `python3 -m http.server 8765` y abre http://127.0.0.1:8765/ (en `file://` el mapa no carga).

### 2.5 Sitio público

- En `github.io`, un script del `<head>` pone la clase `pub`, y la regla CSS `.pub #pendientes,.pub #itinerario,...` oculta secciones.
- **Públicas hoy:** inicio, Calendario y "Dónde dormir" (`#opciones`).
- Los enlaces del menú con `data-priv` se ocultan.

## 3. El viaje

- **Fechas:** 27 dic 2026 – 17 ene 2027.

| Tramo | Fechas | Notas |
|---|---|---|
| Bogotá → Roma | 27–28 dic | Vuelo |
| Roma | 28 dic – 1 ene | Hospedaje **ya elegido** |
| Madrid | 1–5 ene | |
| Zúrich | 5–8 ene | |
| Ámsterdam | 8–10 ene | |
| Ámsterdam → Múnich | 9 ene | **Tren nocturno Nightjet NJ 421 COMPRADO** (19 dic): 19:00 Amsterdam Centraal → 7:15 München Hbf, 6 Mini Cabins, tarifa Semi-Flex, €719,40 |
| Múnich | 10–14 ene | 4 noches |
| París | 14–17 ene | Tren desde Múnich el 14 |
| París → Bogotá | 17 ene | Vuelo |

- **Vuelos comprados (4):** Bogotá–Roma, Roma–Madrid, Madrid–Zúrich y Zúrich–Ámsterdam. Ámsterdam–Múnich va en tren nocturno (comprado el 19 dic), no en vuelo.
- **18 dic: se cancelaron las paradas en Colonia y Núremberg.** Ya no hay tren por Alemania; la sección `#alemania` y los datos de Colonia y Núremberg se borraron de la página. Lo que se hará en Múnich el 10 y el 11 está "por definir" (el usuario lo decidirá).
- **Múnich:**
  - 12 ene, **cumpleaños de una integrante del grupo**: Marienplatz, Viktualienmarkt, Hofbräuhaus y cena.
  - 13 ene: Neuschwanstein de día; **20:30 Bayern – Leverkusen** en el Allianz Arena (U6 a Fröttmaning).
  - 14 ene: tren a París desde la estación central (Hauptbahnhof).

## 4. Grupo y requisitos de hospedaje (NO hacer que el usuario los repita)

- **Grupo:** 6 adultos: 2 parejas (una de adultos mayores) y 2 adultos solos (hermanos).
- **Camas:** al menos **2 camas dobles + 2 sencillas**, de preferencia en cuartos separados (cada pareja en una cama doble, cada hermano en su cama). Un sofá cama para una persona se ha aceptado, siempre que se diga claramente.
- **Baños:** **al menos 2 baños completos. "1,5 baños" NO cuenta.**
- **Lavadora o servicio de lavandería:** obligatorio en las estancias de varias noches.
- **Cocina:** preferida (para ahorrar). Un hotel también sirve si es mejor calidad-precio (más aún si tiene desayuno o se puede cocinar).
- **Ascensor: NO es requisito.** El usuario: "nadie está pidiendo ascensor, eso son inventos tuyos". Solo se menciona como dato.
- **Ubicación:** zona bonita y segura, con metro, tranvía o bus cerca, **dentro de la zona que el usuario indique**.
- **Precio:** es **lo más importante**.
  - Siempre en **COP con impuestos y comisiones**: por noche por persona, total y por persona.
  - Mostrar solo precios reales para las fechas exactas.
- **Disponibilidad:** **solo opciones DISPONIBLES y verificadas** para las fechas exactas.
- **Formato:** fichas en la página, ordenadas por precio por noche por persona, con una recomendada (`rec:1`).
- **Plataformas:** buscar en **TODAS**: hoteles, aparthoteles, apartamentos, Booking, Airbnb, Expedia/Hotels.com, Google Hotels, Vrbo, webs directas. **No limitarse a Airbnb ni solo a apartamentos.** El usuario lo pidió muchas veces y se molestó cuando no se hizo.
- **Ideas creativas bienvenidas:** suite de hotel con cocina + 1–2 habitaciones en el mismo lugar; aparthotel con 2–3 unidades; 3 habitaciones con baño en el mismo hotel.

## 5. Reglas de trabajo con este usuario (aprendidas por errores)

1. **Hacer solo lo que pide.** Si pide una ciudad, no tocar ni buscar las demás.
2. **Nunca salir de la zona pedida.** Fue el error que más lo enojó, en Roma y en Múnich. Si no hay nada dentro de la zona, decirlo con cifras; no rellenar con opciones de fuera.
3. **No inventar requisitos** (lo del ascensor) **y no vaciar la lista.** En Roma, al quitar todo, se quejó: "quitaste todas las opciones".
4. **No mostrar el mismo alojamiento publicado en dos plataformas.** Se compara por coordenadas (< ~15 m) y por nombre.
5. **No presentar precios estimados como reales.** Holidu a veces da precios absurdos.
6. **No gastar tiempo en búsquedas que no pidió.** Le importa el tiempo y el costo; quiere resultados, no explicaciones largas.
7. Cuando algo choca (precio bajo + todos los requisitos + zona), **decirlo en una línea con los números y ofrecer la alternativa concreta**.

## 6. TAREA ABIERTA: hospedaje en Múnich (AHORA 10–14 ene 2027, 4 noches, 6 adultos)

> **18 dic: Múnich pasó a 4 noches (10–14 ene).** Las combinaciones que hay en la página (`munPlans`, `munDates`) y los precios de abajo son del 12–14 ene; un aviso en `#munIntro` lo dice. Hay que volver a buscar para 10–14 ene y luego cambiar `munDates` y los precios (el `/12` en `partsHTML` asume 2 noches × 6).

### 6.1 Lo que el usuario exige ahora (mensajes del 17 dic)

- **Solo dentro de Múnich, en zona central.** Rechazó Germering, Karlsfeld y Gröbenzell ("el viaje es a Múnich, no a las afueras"). También rechazó Obersendling (~4,9 km de Marienplatz) y Neuperlach (~7 km): "me sigues dando opciones fuera de Múnich".
  - Usar como zona aproximada **unos 2,5 km alrededor de Marienplatz (48.1374, 11.5755)**: Altstadt, Ludwigsvorstadt (junto a la estación central), Isarvorstadt/Glockenbach, Maxvorstadt, Lehel, Haidhausen y la parte cercana de Westend y Schwabing.
  - Si dudas de un barrio, **es mejor preguntarle con un mapa** que salirse.
- **Más barato.** Le parecieron "exageradamente caras" las de $408–497 mil por noche por persona. Como referencia, aceptó Madrid a $205–340 mil y Roma a unos $188–350 mil.
- **Buscar hoteles Y apartamentos.** Su queja final fue que no se buscó bien entre hoteles.
- **Más puntos de interés en el mapa de Múnich** ("no se ve casi nada").
  - Hoy hay 7: estación central, Marienplatz, Viktualienmarkt, Hofbräuhaus, Frauenkirche, Odeonsplatz/Residenz y Jardín Inglés.
  - Faltan, por ejemplo: Karlsplatz/Stachus y la calle Neuhauser, Alter Peter (mirador), Asamkirche, Feldherrnhalle, Hofgarten, Königsplatz y Pinakotheken, Deutsches Museum, Gärtnerplatz, Isartor, Theresienwiese, Siegestor, Chinesischer Turm, Olympiapark y BMW Welt, palacio de Nymphenburg, Allianz Arena (13 ene), Sendlinger Tor (U6 al estadio).
  - Para los POI lejanos (Allianz Arena, Olympiapark, Nymphenburg), conviene añadir un campo tipo `far:1` y excluirlos en `fit()` para que el mapa no se aleje.

### 6.2 Estado actual de la página (LODGE.mun): HAY QUE CORREGIRLO

Hoy la lista tiene 6 opciones. **Las 2 primeras están fuera de la zona que quiere y hay que quitarlas.**

| # | Opción | Total 2 noches | Por noche por persona | Estado |
|---|---|---|---|---|
| 1 | Numa Munich Obersendling, 2 suites (rec) | $3.734.000 | $311 mil | **Quitar: fuera de zona** |
| 2 | Limehome Fritz-Erler-Straße (Neuperlach), 2 suites | $4.198.000 | $350 mil | **Quitar: fuera de zona** |
| 3 | Numa Munich Blend, 2 estudios (cama doble + sofá cama + baño + cocina c/u; lavadora en el sótano) | $4.896.000 | $408 mil | Cumple todo; 300 m de la estación central |
| 4 | Bob W Munich City Centre, 2 apartamentos (dormitorio con cama doble + sofá cama en la sala, cocina, lavandería) | $5.104.000 | $425 mil | Cumple todo; 400 m de la estación central |
| 5 | KOOS Hotel & Apartments City, 2 estudios (lavadora en el baño) | $5.509.000 | $459 mil | Cumple todo; 8,7 |
| 6 | Conlon House Central, 2 apartamentos (servicio de lavandería) | $5.968.000 | $497 mil | Cumple todo; 8,9; Westend |

- Las opciones 3 a 6 están en zona y verificadas (Booking, 17 dic), pero el usuario las considera caras.
- También hay que actualizar la mini-lista de Múnich en `#alemania`. Se genera sola desde `LODGE.mun`.

### 6.3 Por qué está caro y qué ya se revisó (no repetir)

**Contexto:** del **11 al 15 ene 2027 es la feria BAU** en Múnich (feria bienal muy grande), que sube mucho los precios. Datos del 17 dic, en Booking (6 adultos, impuestos incluidos):

| Qué se buscó | Resultado |
|---|---|
| Combinaciones de 2 unidades a menos de 2,5 km de Marienplatz | La más barata que no es hostal compartido: Homaris Theresienwiese, $3,55 M (≈ $296 mil), **sin lavadora ni lavandería** |
| Apartamentos con 1 baño | OViV1 y Munique City Residence, $3,88 M (≈ $323 mil): **1 baño → no cumplen** |
| Hoteles con 3 habitaciones | Desde unos $4,0 M (Pension Haydn: 2 triples con 6 camas individuales, sin cocina) |
| Habitación doble privada en el centro, incluso en hostales-hotel (a&o, Euro Youth, Schwanthaler Hof, Goethe) | Desde **$1,4–1,6 M por habitación por 2 noches** → 3 habitaciones ≈ $4,2–4,8 M ($350–400 mil por persona) |

Revisado en **Airbnb** (17 dic; la búsqueda incluye anuncios ocupados):
- Con `min_bathrooms=2` en el centro solo hay unos pocos, desde ~$520 mil por noche por persona o ocupados. Ocupados confirmados en la ficha: 1832529061404047195 (dúplex Theresienwiese), 48458370 (Flatista Hirschgarten), 44319001, 644615022041454113 (Neuhausen), 1816361.
- Sin filtro de baños, para 6 en el centro:
  - **1652067217486822663** "Lumen Homes Boutique-Apt. 2": $3.638.000 (≈ $303 mil), 5,0 (30), 1,75 km de Marienplatz. Tiene **1,5 baños → no cumple**. Disponibilidad no verificada.
  - **28002324**: $3.887.000 (≈ $324 mil), 4,89 (57), 2 km. No revisado.
  - **1492221995340850486** "Flatista Rudolf": $2.537.000 (≈ $211 mil), 4,98 (46), 1 baño, 3 dormitorios y 6 camas, Schwanthalerhöhe. Disponibilidad no verificada.
- Dos apartamentos para 3 en el mismo edificio: no salió ningún par con buena calificación a menos de 350 m entre sí por menos de $3,4 M.

**Descartados** (no volver a proponer):
- Afueras: Germering, Karlsfeld, Gröbenzell, Pasing, Unterhaching.
- Obersendling y Neuperlach.
- Sin lavadora ni lavandería: Homaris (todas), Pine Living (Moosach) y guenstigschlafen24.
- Schwanthaler Hof: lavadora no confirmada.

### 6.4 Qué falta probar (sugerencias)

1. **Hoteles y aparthoteles por sus webs directas** (a menudo más baratos que en Booking) y en **Expedia, Hotels.com y Google Hotels** (google.com/travel/hotels, filtro para 6 personas o 3 habitaciones).
   - Cadenas con unidades familiares o apartamentos en el centro: Adina, Citadines, Staycity/Wilde, Living Hotels, Derag, Motel One (sin cocina), Meininger (habitaciones privadas + cocina común + lavandería), a&o, Wombat's, Holiday Inn Express/Hampton (desayuno incluido).
2. **3 habitaciones con baño en el mismo hotel + servicio de lavandería** (el hotel es válido si sale mejor). Comprobar en la ficha cuántas quedan: el `select` de cantidad de cada fila de Booking.
3. **Suite con cocina + 1–2 habitaciones en el mismo hotel o aparthotel.**
4. **Airbnb en el centro sin el filtro `min_bathrooms`,** revisando en la ficha si los baños son completos. Verificar SIEMPRE la disponibilidad en la ficha.
5. Si nada en la zona baja de ~$400 mil cumpliendo todo, **decírselo en una línea con 2–3 alternativas concretas y su precio**. Ejemplos: "Flatista Rudolf $211 mil pero 1 baño" o "Homaris $296 mil sin lavadora". Que él decida. **No mezclar opciones fuera de zona.**

## 7. Estado de las demás ciudades

| Ciudad | Estado | Detalle |
|---|---|---|
| **Roma** | ELEGIDA | Airbnb Cavour, Monti (id 902619756611751054). No buscar más |
| **Madrid** | 10 opciones verificadas | $219–391 mil (las 10 están en la página). Recomendada Moratín (Airbnb 32414685). Solo con licencia VT; "Exento (alquiler de temporada)" no es legal para turistas |
| **Zúrich, Ámsterdam, París** | Pendientes | El usuario aún no lo ha pedido; no adelantarse |

## 8. Herramientas y técnicas que funcionan

### 8.1 Booking.com

- **Necesita un navegador real con ventana.** Las consultas automáticas (`curl`, headless) se bloquean.
- **Búsqueda:**
  ```
  https://www.booking.com/searchresults.es.html?ss=Munich&dest_type=latlong&latitude=48.1374&longitude=11.5755&checkin=2027-01-12&checkout=2027-01-14&group_adults=6&no_rooms=N&group_children=0&selected_currency=COP&order=price&nflt=distance%3D2500
  ```
  - `no_rooms=1`, `2` o `3` cambia las combinaciones que propone.
  - Filtros (se separan con `%3B`): `ht_id%3D201` (apartamentos), `review_score%3D80`, `entire_place_bedroom_count%3D3`.
- **Tarjetas de resultados:** `[data-testid=property-card]`. Total = `price-and-discounted-price` + `taxes-and-charges`.
  - Hay que hacer scroll y pulsar "Cargar más resultados" para ver todo.
- **Ficha:** `/hotel/de/<slug>.es.html?checkin=..&checkout=..&group_adults=6&no_rooms=N&selected_currency=COP`. Se puede leer con `fetch` desde una pestaña de booking.com.
  - Filas: `table.hprt-table tbody tr`.
  - Coordenadas: `[data-atlas-latlng]`.
  - Unidades disponibles: el `select` de cada fila.
  - **Ojo:** "Lavandería" aparece en un diccionario genérico del HTML (falso positivo). Busca lavadora o lavandería en el texto **sin scripts** y descarta las coincidencias con el patrón `"NN : "`.

### 8.2 Airbnb

- La búsqueda funciona con `curl` a **airbnb.es** con `currency=COP`, que da el total con impuestos: `herramientas/airbnb_busqueda.py`.
- **La búsqueda incluye anuncios OCUPADOS.** La disponibilidad solo se confirma abriendo la ficha en un navegador real:
  ```
  https://www.airbnb.es/rooms/ID?check_in=2027-01-12&check_out=2027-01-14&adults=6&currency=COP
  ```
  - "Fechas no disponibles" o "No hay apartamentos disponibles" = ocupado.
  - "Reservar" + "X $ COP en total" = libre.
- **Camas por cuarto:** en la ficha, sección "¿Dónde dormirás?". Datos rápidos (baños, lavadora): `herramientas/airbnb_detalle.py`.
- La API del calendario de Airbnb **no** está permitida. airbnb.com.co no incluye impuestos.

### 8.3 Otras fuentes

- **Trenes:** bahn.de bloquea la consulta automática. **Trainline funciona en el navegador:**
  ```
  https://www.thetrainline.com/book/results?journeySearchType=single&origin=urn%3Atrainline%3Ageneric%3Aloc%3A<ID>&destination=urn%3Atrainline%3Ageneric%3Aloc%3A<ID>&outwardDate=2027-01-10T07%3A00%3A00&outwardDateType=departAfter&lang=es&selectedTab=train&passengers%5B%5D=1990-01-01%7C1 ... %7C6
  ```
  - IDs: Ámsterdam C. 5894, Köln Hbf 7561, Nürnberg Hbf 7691, München Hbf 7480.
  - Buscador de IDs: `/api/locations-search/v2/search?searchTerm=...&locale=es-ES`.
- **Holidu** (holidu.es) reúne Booking, Vrbo y Expedia para apartamentos. Sus precios "aproximados" no sirven como reales.
- **Expedia, Vrbo y Plum Guide** bloquean la lectura automática. **Google Hotels** funciona en el navegador, pero carga los precios poco a poco.
- **Mapas:** `herramientas/osm_mapa.py` (Overpass; usar `curl -A` con User-Agent, reintentar si devuelve 502/504).
- **Tasa de referencia usada:** 1 € ≈ $3.769 COP (solo para precios en euros; preferir siempre el COP de la plataforma).

## 9. Al terminar cada cambio

1. Validar el JS (2.4) y revisar la página en local, en fichas y en mapa.
2. `git add index.html map-*.json && git commit -m "…" && git push origin main`.
3. Responder al usuario en español, corto: qué cambió, la tabla de opciones con precio por noche por persona y total, la recomendada y lo que no se pudo cumplir (con números).
4. Si aprendes una preferencia nueva del usuario, añádela a este archivo (sección 4 o 5). No pongas aquí datos personales: el repo es público.
