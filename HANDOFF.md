# HANDOFF · PICADAS: BUENOS AIRES

Documento de traspaso para retomar el proyecto en otra sesión sin releer el historial. Estado al último commit de `main`.

- Juego: **un solo `index.html`** (Three.js r160 por import map desde jsdelivr, todo procedural + algunos GLB/texturas en `assets/`).
- Online: https://acostamoises2-max.github.io/PICADAS-BUENOS-AIRES/ (GitHub Pages sobre `main`).
- Local: `python3 -m http.server 8123` en la raíz y abrir `http://localhost:8123/`. No abre con doble clic (`file://`) porque carga `assets/*.json` y GLB por fetch.

## Controles
| Entrada | Acción |
|---|---|
| ENTER | Correr (desde el título) · ←/→ elegir auto · **T** cambia de pista (recarga) |
| W/S · A/D · SHIFT · ESPACIO · R | Acelerar/frenar · doblar · nitro · freno de mano · reiniciar |
| **Arrastrar mouse** | Orbita la cámara alrededor del auto (yaw ±180°, pitch −14°..+50°); al soltar vuelve sola |
| **B** o **clic derecho** (mantener) | Cámara trasera: mira hacia atrás para ver a los rivales |
| C | Menú clima/hora (guarda en `localStorage.picadas_wx`) |
| M | Mapa grande de la ruta (solo pista `ruta`) |
| V · F2 | Sonido · captura PNG con HUD |

## Pistas (`?pista=`)
| Valor | Qué es |
|---|---|
| `ruta` (default) | **Del Viso → Parque Sarmiento/Dot Baires**, 32,3 km punto a punto sobre la Panamericana real (datos OSM en `assets/ruta.json`). Colectoras, pasto central, barrios, mapa M, meta con arco. |
| `pana` | Circuito cerrado Acceso Norte (`assets/panamericana.json`) |
| `paz` | Circuito General Paz |
| `9dj` | Rectángulo original (9 de Julio) |

Otros parámetros: `?hora=0-5&lluvia=0-3&estilo=0|1|2` (DÍA, TARDE, NOCHE, MEDIANOCHE, AMANECER, ATARDECER · sin lluvia…tormenta), `?pr=N` fija pixel ratio (si no, es adaptativo), `?sh=0` apaga sombras dinámicas.

## Arquitectura de `index.html` (~1700 líneas)
- **Pista**: arrays `Px/Pz/Tx/Tz/Rx/Rz/Kc` (muestras cada `DS`≈3 m). `frameAt(s,o)`, `atD(s,d,o)`, `idxAt`, `ribbon(...)`. Convención de autos: adelante = (sin h, cos h); modelo mira a +z; `R=(-Tz,Tx)` = derecha. Calzada del jugador `d∈[3,21]`.
- **RUTA**: curva Catmull-Rom abierta, relleno recto de 400 m antes/después (`RD.pad`), `S_FINISH`, `RACE_LEN`, `urbanAt(s)` (suburbano→denso), `zoneAt(s)`. Escenografía por chunks de 500 m con visibilidad por frame (`updateRoute`), árboles con LOD (`tree.glb` ±260 m, `tree_lo.glb` hasta 800 m), tráfico opuesto en la calzada contraria y 36 autos en las colectoras (derecha: mismo sentido, lentos 6–13 m/s; izquierda: sentido contrario), reciclados alrededor del jugador; sin colisión.
- **Sección de ruta (RUTA)**: calzada → banquina → pasto → colectora → vereda; sin muro lateral; guardrail.
- **Autos** (`buildCar(S)`): 6 formas procedurales (fai, tornado, 128, gol, taxi, taunus). Si carga el GLB de `GLBS`, `useGLB` lo reemplaza: escala a `len`, rota con `yaw`, pinta materiales que matchean `paint`, y si hay nodos `wheel_0..3` los separa para girar/doblar. **Si el GLB no tiene ruedas** (`wheels:{zf,zr,x,y,s}`), reusa las ruedas procedurales colocadas en los pasarruedas.
- **Cámara** (`updateCamera`): persecución + `LOOK{yaw,pitch,drag,back}` (orbitar con mouse y vista trasera). Expuesto como `window.__LOOK`.
- **Clima**: `TIMES`, `RAINS`, `REFLS`, `WX`, `updateWeather(dt)`; cielo con shader + estrellas; asfalto mojado con reflexión planar (`addReflection`).
- **Estilos** (`ESTILOS`/`ESTP`; `?estilo=0|1|2` o menú C → ESTILO VISUAL): 0 REALISTA, **1 VICE CITY (default)**: pastel, saturación .66, bruma rosada/lila que levanta negros, contornos casi nulos, bloom 60%; 2 TINTA: la versión anterior, saturada, con contornos. Implementados en `stylePass` (uniforms `uSat,uInk,uPost,uHaze,uHazeC`): pasada después de OutputPass con suavizado tipo pintura, contornos de tinta (Sobel sobre luminancia), posterizado suave, sombras violeta levantadas y luces durazno. Preset de hora **ATARDECER** (índice 5, default sin guardado) con nubes rosas en el shader del cielo (`uCloud`, `uCC`; campos `cl`/`cc` en `TIMES`). Referencia: cómic/ilustración atardecer tipo Miami-pop con sombras duras.
- **Post**: EffectComposer (HalfFloat, MSAA 4) + UnrealBloom + OutputPass (ACES) + clamp anti-NaN.
- **HUD/mapa**: posición, KM x/32,3, etiqueta de zona, minimapa circular (`mmBuild`), mapa grande (`drawBigMap`), km/h y barra de nitro.

## Autos y GLB (`GLBS`, `assets/cars/`)
| id | Archivo | yaw | Notas |
|---|---|---|---|
| fai | falcon.glb | 0 | tinte violeta |
| tornado | torino.glb | π | pintura naranja |
| 128 | fiat128.glb | **0** | **solo carrocería, un único material, sin ruedas** → ruedas procedurales (`wheels`). Todo el modelo se pinta verde (vidrios incluidos) |
| taxi | r12.glb | 0 | |
| taunus | taunus_tc.glb | 0 | Ford Taunus TC coupé (CC-BY, ver CREDITOS). Modelo de configurador recortado con gltf-transform (se quitaron ruedas y variantes duplicadas; **sin dedup**: los materiales son todos gris y el color se asigna por nombre en `GLBS.taunus.mats`/`paint`). Ruedas procedurales + `lift:.18` |
| gol | — | — | procedural |

Regla para el yaw: el modelo se orienta con `rotation.y = (alongX?π/2:0)+yaw`; verificar siempre con `tools/back.js K` (captura del auto K visto desde atrás en la largada). Los errores de "auto al revés" históricos eran yaw invertido.

## Tráfico (`TRAF`, solo pista `ruta`)
- 30 autos opuestos (contramano, decorativos), 36 en colectoras (decorativos) y **22 en tu mismo sentido sobre la calzada principal (`same:true`), con colisión real**.
- Mismo sentido: 3 carriles `SAME_LANES=[6.5,12,17.5]` a velocidad fija por carril `SAME_V=[30,26,22]` m/s (sin velocidad variable para que no se pisen entre sí), separación mínima 48 m al reaparecer (`placeSame`), reciclados 700–1300 m por delante del jugador, ocultos pasada la meta.
- `collideTraffic()` (en `simulate`): círculos como `collideCars`, el tráfico es cinemático (empuja al auto, rebote 1,25, `hit` + sacudida de cámara).
- IA (`aiControl`): planificador de carril; mira `70+1.7·v` m, elige el carril libre más lejano (sin cruzar carriles ocupados cerca) y limita la velocidad (`tCap`) detrás de un auto. Con tráfico, la carrera simulada pasó de ~555 s a ~700 s y las IA terminan juntas (rubber band con el jugador).
- Para probar: `tools/sim3.js` (carrera completa con conteo de contactos) y `tools/same.js` (vista + choque). `simulate()` no mueve el tráfico: hay que llamar `P.trafRef.s=P.player.s; P.updateTraffic(dt)` en cada paso.

## Datos de ruta
`tools/crawl.py` + `tools/walk2.py` bajan vías `motorway` de la API de mapas OSM por tiles de 0,02° (Overpass/Nominatim no accesibles desde el sandbox) y recorren la ruta hacia adelante/atrás; el eje es la calzada de entrada desplazada 12 m a la izquierda. Salida: `assets/ruta.json` = `{pts (8 m), pad, L, zones, attrib}`. Zonas aproximadas por longitud (no por límites reales).

## Pruebas (Playwright + swiftshader, sin GPU)
Los scripts de `tools/` usan rutas absolutas del scratchpad de la sesión original (`/tmp/claude-0/.../t/`, `node_modules/three`): ajustar `ROOT` y la URL (`http://localhost:8123/`). Ejecutar con `NODE_PATH=$(npm root -g) node tools/X.js`.
- `back.js K` – captura desde atrás del auto K · `look.js K "yaw,..,b"` – cámara orbital/trasera · `wchk.js` – giro/pivote de ruedas · `sim2.js` – carrera completa simulada (las 4 IA terminan en ~9,3 min, sin NaN) · `view2.js` – capturas a distancia/hora/clima.
- **FPS real nunca medido** (solo render por software). Único warning de consola: `KHR_materials_pbrSpecularGlossiness`, inofensivo.

## Créditos y licencias
Ver `CREDITOS.md` (modelos CC-BY, HDRI/texturas Poly Haven CC0, datos © colaboradores de OpenStreetMap, ODbL). Sin marcas ni logos reales.

## Límites conocidos / backlog
- Edificios procedurales (no huellas OSM); sin rampas/empalmes reales (Pacheco, Ramal Tigre, Gral. Paz); tráfico de colectoras decorativo (sin colisión).
- Fiat 128: sin separar vidrios/neumáticos del chasis (todo verde); taxi sin techo amarillo ni calcos.
- Longitud 32,4 km vs 31,7 km de Google (el eje sale de OSM, no de Google).
- Artefacto publicado (`aa903653-3b43-4100-9e97-aa8127fa4e27`) está desactualizado y no carga GLB/ruta; la versión buena es la de GitHub Pages.
- Pendiente: física/caja/sonido de motor por auto, contrarreloj, gamepad/táctil, GIF en README. Más en `PENDIENTES.md`.

## Convenciones
Commits con trailer `Co-Authored-By` y `Claude-Session`; no crear PR salvo pedido; no incluir datos personales ni identificadores de modelo en commits/archivos.
