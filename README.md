# PICADAS: BUENOS AIRES

Prototipo original de carreras ilegales y tuning, nocturno, ambientado en una avenida ancha de Buenos Aires bajo la lluvia. Un solo archivo (`index.html`), todo procedural, Three.js r160 desde CDN.

## Cómo jugarlo
- Doble clic en `index.html` (necesita internet para cargar Three.js), o con un servidor local:
  ```bash
  python3 -m http.server 8000
  ```
  y abrir http://localhost:8000
- **ENTER** para correr.

## Controles
| Tecla | Acción |
|---|---|
| ← / → (o A / D) en el título | Elegir auto |
| T (en el título) | Cambiar pista: Panamericana (real) → General Paz → Av. 9 de Julio |
| W / S | Acelerar / frenar |
| A / D | Doblar |
| SHIFT | Nitro |
| ESPACIO | Freno de mano |
| R | Reiniciar |
| F2 | Captura PNG con HUD |
| M | Mapa grande de la ruta (Del Viso → Dot Baires) |
| C | Menú de clima y hora (día/tarde/noche/medianoche/amanecer, lluvia, reflejos) |
| Arrastrar mouse (clic izq.) | Orbitar la cámara alrededor del auto (al soltar vuelve sola) |
| B (mantener) o clic derecho (mantener) | Mirar hacia atrás (ver quién viene) |
| V | Sonido on/off |

## Autos (6, modelados proceduralmente, sin marcas ni logos reales)
- **EL FAI** – sedán grande de los 80, negro con fileteado porteño y underglow violeta
- **EL TORNADO** – cupé naranja con rayas blancas
- **EL CIENTO VEINTIOCHO** – compacto verde con banderita
- **EL GOL** – hatchback celeste con alerón
- **EL TAXI** – negro y amarillo, con luz de techo
- **TAUNUS DE MOE** – cupé azul widebody con pasarruedas, 4 faros y llantas bajas

Los 3 rivales usan los 3 modelos siguientes al que elijas.

## Modelos 3D
Los autos reales (Falcon, Torino, Fiat 128, Renault 12, Taunus) son modelos CC-BY de Sketchfab; ver [CREDITOS.md](CREDITOS.md). Necesitan servirse por http (GitHub Pages o `python3 -m http.server`); abriendo `index.html` con doble clic se usan los autos procedurales.


## Pistas
- **Por defecto: Ruta Del Viso → Parque Sarmiento** (32,3 km punto a punto, ~9–10 min). Tecla **T** en el título cambia: Panamericana corta (2 vueltas), General Paz, circuito 9 de Julio.
- Parámetro `?pista=ruta|pana|paz|9dj`; `?sh=0` apaga sombras; `?pr=0.8` fija resolución.
