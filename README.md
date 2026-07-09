# FIFA Archive · Explorador del Mundial

**Demo:** [sophirj.github.io/WorldCupMatches](https://sophirj.github.io/WorldCupMatches/)

Aplicación web **estática, sin backend**, para consultar, filtrar y visualizar
resultados históricos del Mundial de fútbol. Toda la carga y transformación de
los datos ocurre en el navegador a partir de un fichero JSON.

---

## Índice

- [Stack](#stack)
- [Puesta en marcha](#puesta-en-marcha)
- [Características](#características)
- [Arquitectura](#arquitectura)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Tratamiento de datos](#tratamiento-de-datos)
- [Despliegue en GitHub Pages](#despliegue-en-github-pages)

---

## Stack

- **React 18 + TypeScript** (modo estricto).
- **Vite** como bundler y servidor de desarrollo.
- **React Router** con `HashRouter` (compatible con GitHub Pages).
- **Recharts** para las gráficas del dashboard.
- **reactstrap + Bootstrap** para el paginador y el cajón de filtros (`Offcanvas`).
- **CSS Modules** + variables CSS para el diseño y los temas.
- Tipografías **Archivo Narrow** (titulares) e **Inter** (cuerpo); iconos **Material Symbols**.

---

## Puesta en marcha

```bash
npm install     # instala dependencias
npm run dev     # servidor de desarrollo
npm run build   # compila a /dist (tsc + vite)
npm run preview # sirve la build de producción en local
```

El fichero de datos vive en `public/data/worldcup_matches.json` (732 partidos de
13 Mundiales, 1974–2022). Puede sustituirse por otro fichero manteniendo la misma
estructura y nombre.

---

## Características

- Listado de partidos en tarjetas con diseño responsive (navegación inferior en
  móvil y superior en escritorio).
- Filtros por año, equipo, fase, grupo, ciudad y estadio.
- Buscador por nombre de equipo.
- Ordenación por fecha, año o número de goles.
- Vista de detalle de cada partido.
- Resumen estadístico: total de partidos y de goles, media de goles por partido,
  equipo con más goles y partido con mayor asistencia.
- Dashboard con gráficas: goles por Mundial, máximos goleadores y partidos por fase.
- Ranking histórico de selecciones.
- Comparador de enfrentamientos entre dos selecciones.
- Filtros, orden y página persistidos en la URL (estado compartible por enlace).
- Modo claro / oscuro con persistencia.

---

## Arquitectura

Idea rectora: **los datos son de solo lectura y se cargan una sola vez; todo lo
demás son derivaciones**. El flujo va en una sola dirección:

```
JSON  →  services (fetch + normalización)  →  context (carga 1 vez y comparte)
      →  lib (lógica pura: filtrar, ordenar, estadísticas, ranking, comparar)
      →  hooks (estado de React y filtros en la URL)
      →  components (presentación)  →  pages (ensamblan la vista)
```

Cada capa depende solo de la anterior:

- **`services/`** — único punto que sabe de dónde vienen los datos. Si mañana
  fuera una API real, solo cambia este archivo.
- **`lib/`** — funciones puras, **sin React**. Al no depender del framework son
  fáciles de razonar y de testear de forma aislada.
- **`hooks/` y `context/`** — conectan los datos con React (estado, carga, URL).
- **`components/`** — solo pintan; no contienen lógica de negocio.
- **`pages/`** — componen los componentes y aplican el pipeline de datos.

Los filtros, el orden y la página viven en la **URL** (`useSearchParams`), de modo
que el estado es compartible, sobrevive a recargas y se conserva al volver desde el
detalle (resuelve la persistencia de filtros).

---

## Estructura del proyecto

Cada componente y página vive en su propia carpeta junto a su `.module.css` y un
`index.ts` que lo re-exporta, de forma que el import externo no cambia y cada
pieza queda aislada.

```
public/
  data/worldcup_matches.json     Dataset (reemplazable por el oficial)
  stadium-bg.png                 Fondo global
  fondo-tarjeta-partido.jpg      Fondo del póster de detalle

src/
  types/
    match.ts                     Tipos (RawMatch, Match, Filters, SortKey/SortDir)

  services/                      Acceso a datos
    matchesService.ts            getMatches(): fetch del JSON
    normalizeMatch.ts            Saneado de datos crudos (nulos, trim, fechas)

  lib/                           Lógica pura (sin React, testeable)
    filterMatches.ts             Filtros + búsqueda
    sortMatches.ts               Ordenación
    computeStats.ts              Resumen estadístico
    getFilterOptions.ts          Valores únicos para los desplegables
    ranking.ts                   Ranking histórico
    compareTeams.ts              Enfrentamientos directos

  hooks/
    useMatches.ts                Carga vía servicio (loading / error / datos)
    useMatchFilters.ts           Filtros, orden y página en la URL
    useTheme.tsx                 Hook de consumo del tema

  context/
    MatchesContext.tsx           Carga los datos una vez y los comparte
    ThemeContext.tsx             Contexto y provider del tema (claro/oscuro)

  components/                    (carpeta + .module.css + index.ts cada uno)
    NavBar/                      Barra superior (escritorio)
    BottomNav/                   Barra inferior (móvil)
    ThemeToggle/                 Interruptor de tema
    SearchBar/                   Buscador reutilizable (variantes pill/field)
    SortPills/                   Ordenación por fecha/año/goles
    FilterDrawer/                Cajón de filtros (Offcanvas de reactstrap)
    Pagination/                  Paginador (reactstrap)
    MatchCard/                   Tarjeta de partido
    TeamCrest/                   Escudo/bandera con fallback a iniciales
    StatsSummary/                Tarjetas de estadísticas
    Dashboard/                   Gráficas (Recharts)
    RankingTable/                Tabla de ranking con podio
    TeamComparator/              Comparador de selecciones
    StateMessage/                Estados de carga / vacío / error

  pages/
    HomePage/                    Partidos (grid + filtros + orden + paginación)
    MatchDetailPage/             Detalle (póster + ficha completa)
    DashboardPage/               Resumen estadístico + gráficas
    RankingPage/                 Ranking histórico
    ComparePage/                 Comparador
    NotFoundPage/                404

  styles/
    global.css                   Tokens de color, tipografías, fondos y temas
    page.module.css              Estilos de cabecera compartidos por páginas

  utils/
    format.ts                    Formateo de fechas y asistencia
    countryCode.ts               Equipo → país (banderas) + iniciales de respaldo

  App.tsx                        Rutas + barras de navegación
  main.tsx                       Arranque y providers (tema, router, datos)
```

---

## Tratamiento de datos

Todo el saneado se concentra en `services/normalizeMatch.ts`, de modo que el
resto de la aplicación asume datos limpios:

- Los nombres de equipo se recortan (`trim`) para evitar duplicados por espacios.
- `attendance` y `group` ausentes se conservan como `null` y se muestran como
  `N/D` en la interfaz, en lugar de romper o mostrar texto vacío.
- Las fechas se parsean una sola vez para poder ordenar sin recalcular.
- Los marcadores nulos se normalizan a `0` de forma segura.
- El campo `group` del JSON mezcla grupos reales con etiquetas de eliminatoria
  (`R16`, `QF`, `SF`, `Final`…); solo se conservan como grupo los valores reales
  (`A`–`H` y `1`–`6`), el resto pasa a `null`.
- El campo `stage` llega con formatos y mayúsculas inconsistentes
  (`Quarter-final` / `Quarter-Final`, tres variantes de "Third place"…) y se
  canoniza a una única etiqueta por fase.
- El `match_id` se repite entre Mundiales (no es único), así que se asigna a cada
  partido un **id único interno** para identificarlo sin ambigüedad.

---

## Despliegue en GitHub Pages

1. En `vite.config.ts`, `base` debe coincidir con el nombre del repositorio
   (por defecto `"/WorldCupMatches/"`).
2. Publicar:

```bash
npm run deploy   # build + publicación de /dist en la rama gh-pages
```

3. En GitHub: **Settings → Pages → Branch: `gh-pages`**.

Se usa `HashRouter` (URL con `#`) para que rutas como el detalle de un partido
funcionen al recargar en GitHub Pages, donde no hay servidor que resuelva rutas.
