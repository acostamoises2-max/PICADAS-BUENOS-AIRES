# PICADAS: BUENOS AIRES — Pendientes

Leyenda: ✅ hecho · 🔜 próximo · ⬜ pendiente

## Publicación
- ✅ Repo en GitHub (`main`)
- 🔜 (lo hace el dueño del repo, la API no me deja) Activar GitHub Pages (Settings → Pages → Deploy from a branch → `main` / `/ (root)`) → https://acostamoises2-max.github.io/PICADAS-BUENOS-AIRES/
- ⬜ README con captura/GIF y link para jugar

## Autos reales (GLB)
- ✅ 6 autos procedurales (placeholder): Fai, Tornado, 128, Gol, Taxi, Taunus de Moe
- ✅ (primera pasada) Modelos GLB reales cargados desde `assets/cars/`; Gol queda procedural. ✅ ruedas separadas que giran y doblan (Falcon, Torino, Renault 12, Taunus) y Falcon repintado violeta. Falta: ruedas del Fiat 128 (modelo con la malla rota), calcomanías, techo amarillo del taxi, luces de freno, Taunus cupé ancho
- 🔜 (hecho en parte) Reemplazar por modelos GLB reales con licencia CC-BY (se guardan en `assets/cars/` + `CREDITOS.md` con autor y link)
  - Falcon → "Ford Falcon GT 1973" (CC-BY)
  - Taunus → "Ford Taunus" (CC-BY) para el Taunus de Moe (azul, flares, 4 faros, llantas negras con labio rojo)
  - Fiat 128 → "Fiat 128 Super Europa" (CC-BY)
  - Torino → "IKA Torino 380w" (CC-BY)
  - Renault 12 → "VEHICLE - RENAULT 12" (CC-BY)
  - Gol / taxi: buscar (Gol G3 no apareció como descargable; taxi = Torino/Falcon pintado negro-amarillo)
- ⬜ Cargador GLB (GLTFLoader + DRACO opcional), auto-escalado y centrado, detectar ruedas por nombre/posición para girar y doblar
- ⬜ Pintura configurable, underglow violeta, nitro, luces de freno sobre el modelo real
- ⬜ Fallback al auto procedural si el GLB no carga

## Pista real: General Paz (✅ primera versión) / Panamericana / Autopista Ezeiza–Cañuelas
- ✅ Pista "Autopista General Paz" (por defecto): lazo de ~4,6 km con spline, cantero New Jersey, guardrail, muro lateral, 5 puentes, 6 carteles verdes, tráfico contrario. La 9 de Julio queda con `?pista=9dj` (tecla T en el título las alterna)
- ⬜ Ajustar el trazado a la forma real de la General Paz (hoy es una versión estilizada, sin datos de OpenStreetMap)
- ⬜ Colectoras, accesos/ramas, cruces a nivel, nudos (Liniers, Lugano, Saavedra)
- ⬜ Decidir tramo y escala (ej.: Ezeiza–Cañuelas ≈ 30 km, recta con curvas suaves y peajes; General Paz ≈ 24 km con puentes y cruces)
- ⬜ Trazado a partir de coordenadas de OpenStreetMap (spline) en vez del rectángulo actual
- ⬜ Calzada de 3 carriles + banquina, cantero central con guardarrail, carteles verdes de ruta, puentes peatonales, peaje
- ⬜ Entorno: campo/pampa en Ezeiza–Cañuelas, galpones, estaciones de servicio, columnas de luz
- ⬜ Tráfico más denso en ambos sentidos
- ⬜ Minimapa con el trazado real

## Jugabilidad
- ⬜ Física: peso, tracción, caja de cambios, sonido de motor por auto
- ⬜ IA con nombres locales ("El Gordo", "La Negra", "Cacho")
- ⬜ Modo contrarreloj + mejores tiempos (localStorage)
- ⬜ Control táctil / gamepad

## Visual
- ⬜ Sombras reales, GTAO, reflejos de cielo (HDRI), gotas en lente, niebla volumétrica
- ✅ Reflejos planares en asfalto mojado, bloom, grade cinematográfico
