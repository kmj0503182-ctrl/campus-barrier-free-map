# Design brief: 캠퍼스 무장애 지도 (시안)

Design read: for disability-support staff, students and reviewers who need to see, building by building, where campus access works and where it does not; register is civic wayfinding signage, plain, high contrast, trustworthy.

Concept spine: "점형블록처럼 따라가는 지도". The site reads like tactile paving: one yellow line of attention leads from the map to the building to the item. Every status is carried by shape and text as well as color.

Delivery tier: editorial (user picked a non-animated site at intake; function-first).

Animation mode: non-animated — user picked Non-animated at intake for this build set

Tier-1 technique: B2 grade-shift interaction pair, adapted to a vector map. The same campus composition has a dormant grade (all buildings ink) and a lens grade (status fills for the chosen category). Choosing a lens chip crossfades the map between grades and every building answers the user's input; selecting a building lights its footprint in tactile yellow. Reduced motion: instant swaps. Mobile: map then list, same controls.

Locked palette (anti-convergence: previous build was pine/mint/emerald; this one is slate + concrete + tactile yellow):
- concrete #EEF0F2 page ground
- paper #FFFFFF surfaces
- ink #15202B text and dark band
- slate #4A5561 secondary text (AA on concrete and paper)
- tactile #F5C400 the ONE accent (fills and highlights only, ink text on it, never yellow text)
- line #C9CED4 hairlines
Status encoding (data, not accent): 적정 ink solid circle, 개선 필요 tactile triangle, 외부 협조 필요 hatched diamond, 미설치 hollow square, 미조사 dashed ring.

Locked type: IBM Plex Sans KR (600 display, 400 body) + IBM Plex Mono for item numbers. Sans only.

Anti-convergence vs previous build (portfolio): palette slate/yellow vs pine/mint; type Plex vs Pretendard; hero map-as-canvas vs split; Tier-1 B2 vs D2; CTA garments segmented lens chips, square-arrow index link, highlighter-sweep text link, row bar select (none shared); corners sharp 2px hairline-ruled vs soft 14px. Differs on all six.

Section plan (4 sections, 4 families, eyebrow budget 2, used 1):
1. Map hero: map-as-canvas with control rail (eyebrow notice, title, sub, lens chips, legend) and detail panel
2. 건물 목록: ledger table rows (accessible equivalent of the map)
3. 읽는 법: status definition strip
4. 이 지도에 대해: full-width ink band with illustration, data notes, credits

Asset plan: real OSM building footprints (vector), 6 generated signage pictograms (sheet sliced, keyed), generated isometric campus scene (about band + cover), tactile-dot monogram (inline SVG, head kit), launch cover + OG via compose script.

CTA inventory:
- LensChip: segmented control, active chip fills tactile yellow with ink text, sharp corners
- IndexLink "건물 목록 보기": ink square with arrow, label beside
- MakerLink "만든 사람": text with yellow highlighter sweep on hover
- BuildingRow: whole row button, yellow left bar on hover/selected
