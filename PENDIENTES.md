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

## Realismo visual (v3)
- ✅ Pista Autopista Panamericana (Acceso Norte) con trazado y edificios reales de OpenStreetMap (por defecto); General Paz y 9 de Julio con T
- ✅ HDRI nocturno real para reflejos, normal map de asfalto real, edificios PBR con parapetos/azoteas, filtro anti-NaN del bloom
- ⬜ Extender el tramo real (Panamericana completa hasta Tigre / Pilar), colectoras y calles transversales reales
- ✅ Fachadas con texturas fotográficas CC0 (revoque, ladrillo) + normal maps, ventanas con marco/antepecho/cortinas y vidrio reflectante, balcones, aires acondicionados y retiros superiores
- ✅ Planta baja con locales/persianas/toldos, cableado aéreo, árboles GLB reales, sombras dinámicas de los faros (`?sh=0` las apaga)
- ✅ **Primera carrera: Del Viso → Parque Sarmiento** (32,3 km, trazado real de OpenStreetMap: Ramal Pilar RN8 + Acceso Norte RN9), punto a punto, escenario en tramos de 500 m, tráfico contrario, barrios aproximados (Del Viso, Tortuguitas, Pacheco, Boulogne, Martínez, Olivos, Saavedra)
- ✅ Menú de **Clima y hora** (tecla C): Día / Tarde / Noche / Medianoche / Amanecer, lluvia (sin/llovizna/lluvia/tormenta) y reflejos del asfalto (apagados/suaves/plenos); se guarda en el navegador (`?hora=0-4&lluvia=0-3` también)
- ✅ Ruta: sin muro lateral; banquina, cantero de pasto con árboles, colectora y vereda a cada lado; barrios según el mapa (Del Viso → Dot Baires); mapa grande con **M**
- ✅ Taxi (R12) y Taunus corregidos (iban de culata); letreros de largada/meta y carteles verdes con texto ajustado
- ⬜ Rampas/enlaces reales (Pacheco, Ramal Tigre, Gral. Paz), colectoras con tránsito
- ⬜ Edificios reales (huellas OSM) en toda la ruta, hoy son procedurales con densidad creciente hacia la ciudad
- ⬜ Carteles publicitarios reales de ruta, peajes
- ⬜ Sombras dinámicas + GTAO, volumétricos de faroles, gotas en lente
- ✅ Tráfico en colectoras (ambos sentidos, decorativo) · ✅ tráfico en tu mismo sentido en la calzada (22 autos, con choque real; la IA los esquiva)
- ⬜ Cargar más datos: Street View NO se puede usar (términos de Google); alternativa: Mapillary (CC-BY-SA, requiere token) como referencia

## Jugabilidad
- ⬜ Física: peso, tracción, caja de cambios, sonido de motor por auto
- ⬜ IA con nombres locales ("El Gordo", "La Negra", "Cacho")
- ⬜ Modo contrarreloj + mejores tiempos (localStorage)
- ⬜ Control táctil / gamepad

## Visual
- ⬜ Sombras reales, GTAO, reflejos de cielo (HDRI), gotas en lente, niebla volumétrica
- ✅ Reflejos planares en asfalto mojado, bloom, grade cinematográfico

## Hecho en la última ronda
- ✅ Cámara orbital con mouse y vista trasera (B / clic derecho)
- ✅ Fiat 128: orientación y ruedas
- ✅ Luces traseras / de freno también en los autos con modelo GLB (Falcon, Torino, 128, R12, Taunus)
- ✅ Tráfico en las colectoras de la ruta (36 autos, algunos taxis amarillos)
- ✅ Taunus de Moe: ahora es un Ford Taunus TC coupé (guardabarros anchos, faros de rally, alerón), azul, con ruedas negras procedurales
- ✅ Estilo gráfico ilustrado (atardecer rosa/naranja, tinta, sombras violetas) + preset ATARDECER; se apaga desde C o con ?estilo=0
- ⬜ Estilo: autos con sombreado toon propio, palmeras/vegetación estilizada, personajes/peatones, afinar contornos (ruido en edificios lejanos)
- ✅ Estilo VICE CITY (pastel, bruma, menos saturado) como default; TINTA queda como alternativa
