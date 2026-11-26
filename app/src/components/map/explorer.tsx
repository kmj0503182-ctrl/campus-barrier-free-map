import { useMemo, useState } from "react";
import { BUILDINGS, GROUPS, STATUSES, itemsFor, sampleAnswer, summarize, type Building, type GroupId, type Status } from "../../data/survey";
import { FOOTPRINTS, MAP_IMAGE, VIEWBOX } from "../../data/campus-geo";
import { StatusBadge, StatusShape } from "./status";

type Lens = GroupId | "all";

const FILL: Record<Status, string> = {
  "적정": "#15202B",
  "개선 필요": "#F5C400",
  "외부 협조 필요": "url(#hatch)",
  "미설치": "#FFFFFF",
  "미조사": "#C9CED4",
};

function worstOf(list: (Status | null)[]): Status | null {
  const rank: Record<Status, number> = { "미조사": 0, "적정": 1, "외부 협조 필요": 2, "미설치": 3, "개선 필요": 4 };
  let w: Status | null = null;
  for (const s of list) if (s && (!w || rank[s] > rank[w])) w = s;
  return w;
}

export function LensChips({ lens, onChange }: { lens: Lens; onChange: (l: Lens) => void }) {
  const options: { id: Lens; label: string; icon?: string }[] = [{ id: "all", label: "전체 문항" }, ...GROUPS.map((g) => ({ id: g.id as Lens, label: g.label, icon: g.icon }))];
  return (
    <div role="radiogroup" aria-label="지도에 표시할 항목" className="lens-chips">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={lens === o.id}
          onClick={() => onChange(o.id)}
          className="lens-chip"
        >
          {o.icon ? <img src={o.icon} alt="" width={180} height={180} className="h-5 w-5" /> : null}
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Explorer({ selected, onSelect }: { selected: number; onSelect: (n: number) => void }) {
  const [lens, setLens] = useState<Lens>("all");
  const current = BUILDINGS.find((b) => b.no === selected) ?? BUILDINGS[0];

  const footprints = useMemo(() => {
    return Object.entries(FOOTPRINTS).map(([osm, fp]) => {
      const owners = BUILDINGS.filter((b) => b.osm === osm);
      const worst = worstOf(owners.map((b) => summarize(b, lens).worst));
      return { osm, fp, owners, worst };
    });
  }, [lens]);

  const lensLabel = lens === "all" ? "전체 문항" : GROUPS.find((g) => g.id === lens)?.label;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-8">
      <div className="min-w-0">
        <LensChips lens={lens} onChange={setLens} />
        <figure className="mt-4 border border-line bg-paper">
          <svg viewBox={VIEWBOX} role="group" aria-label={`캠퍼스 지도, ${lensLabel} 기준 건물별 판정 (예시값)`} className="block h-auto w-full">
            <defs>
              <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="10" height="10" fill="#FFFFFF" />
                <rect width="4" height="10" fill="#15202B" />
              </pattern>
            </defs>
            <image href={MAP_IMAGE.href} x={0} y={0} width={MAP_IMAGE.width} height={MAP_IMAGE.height} aria-hidden="true" />
            {footprints.map(({ osm, fp, owners, worst }) => {
              const isSel = owners.some((o) => o.no === current.no);
              const names = owners.map((o) => o.label).join(", ");
              return (
                <g
                  key={osm}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSel}
                  aria-label={`${owners.map((o) => o.no).join("·")}번 ${names}, ${worst ?? "판정 없음"} (예시값)`}
                  className="map-building"
                  onClick={() => {
                    const idx = owners.findIndex((o) => o.no === current.no);
                    onSelect(owners[(idx + 1) % owners.length].no);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      const idx = owners.findIndex((o) => o.no === current.no);
                      onSelect(owners[(idx + 1) % owners.length].no);
                    }
                  }}
                >
                  <polygon
                    points={fp.points}
                    className="map-shape"
                    style={{ fill: worst ? FILL[worst] : "#15202B", fillOpacity: 0.88 }}
                    stroke={isSel ? "#F5C400" : "#15202B"}
                    strokeWidth={isSel ? 9 : 2.5}
                    strokeLinejoin="round"
                    paintOrder="stroke"
                  />
                  <g transform={`translate(${fp.center[0]} ${fp.center[1]})`}>
                    <rect x={owners.length > 1 ? -27 : -17} y={-15} width={owners.length > 1 ? 54 : 34} height={30} rx={3} fill={isSel ? "#F5C400" : "#FFFFFF"} stroke="#15202B" strokeWidth="2" />
                    <text textAnchor="middle" dominantBaseline="central" className="map-num">{owners.map((o) => o.no).join("·")}</text>
                  </g>
                </g>
              );
            })}
          </svg>
          <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line px-4 py-3">
            <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="범례">
              {STATUSES.map((s) => (
                <li key={s}><StatusBadge status={s} /></li>
              ))}
            </ul>
            <p className="text-sm text-slate">바탕 지도 © 가톨릭대학교 배리어프리 캠퍼스맵 · 노란 길: 급한 경사로(전동휠체어 권장) · 건물 윤곽 © OpenStreetMap 기여자</p>
          </figcaption>
        </figure>
      </div>
      <BuildingPanel building={current} lens={lens} />
    </div>
  );
}

const ROLE_ILLUST: Record<string, { src: string; alt: string }> = {
  "강의동": { src: "/assets/illust/lecture.webp", alt: "경사로와 점형블록이 있는 강의동 예시 그림" },
  "기숙사": { src: "/assets/illust/dorm.webp", alt: "단차 없는 출입구와 점형블록이 있는 기숙사 예시 그림" },
  "식당": { src: "/assets/illust/cafeteria.webp", alt: "낮은 키오스크와 단차 없는 출입구가 있는 식당 예시 그림" },
  "도서관": { src: "/assets/illust/library.webp", alt: "경사로와 엘리베이터가 있는 도서관 예시 그림" },
  "학생지원시설/행정동": { src: "/assets/illust/support.webp", alt: "경사로와 장애인 주차구역이 있는 학생지원 건물 예시 그림" },
  "기타(강당형 건물)": { src: "/assets/illust/hall.webp", alt: "휠체어 좌석이 있는 강당 단면 예시 그림" },
};
// 학교 홈페이지 입체 캠퍼스맵을 참고해 건물별로 다시 그린 그림 (건물 이름 → 파일)
const BUILDING_ILLUST: Record<string, string> = {
  "김수환관": "kimsuhwan", "니콜스관": "nichols", "다솔관": "dasol", "마리아관": "maria", "미카엘관": "michael",
  "밤비노관": "bambino", "비르투스관": "virtus", "성당": "church", "성심관": "seongsim", "소피이바라관": "sophie",
  "안드레아관": "andrea", "약학관": "pharmacy", "중앙도서관": "library", "창업보육센터": "changup", "콘서트홀": "concert",
};
function illustFor(b: Building) {
  const key = Object.keys(BUILDING_ILLUST).find((k) => b.label.startsWith(k));
  if (key) return { src: `/assets/buildings/${BUILDING_ILLUST[key]}.webp`, alt: `${key} 외관 그림`, real: true };
  const r = (b.role && ROLE_ILLUST[b.role]) || GENERIC_ILLUST;
  return { ...r, real: false };
}
const GENERIC_ILLUST = { src: "/assets/illust/generic.webp", alt: "점형블록이 이어진 캠퍼스 건물 예시 그림" };

function BuildingPanel({ building, lens }: { building: Building; lens: Lens }) {
  const items = itemsFor(building);
  const sum = summarize(building, "all");
  const order = lens === "all" ? GROUPS : [...GROUPS.filter((g) => g.id === lens), ...GROUPS.filter((g) => g.id !== lens)];
  return (
    <aside aria-labelledby="panel-title" aria-live="polite" className="panel border-t-4 border-ink bg-paper">
      <div className="border-b border-line p-5">
        <figure className="mb-4 -mx-5 -mt-5 border-b border-line bg-paper">
          <img
            src={illustFor(building).src}
            alt={illustFor(building).alt}
            width={900}
            height={605}
            decoding="async"
            className="mx-auto block h-32 w-auto object-contain sm:h-40"
          />
          
        </figure>
        <p className="font-mono text-sm text-slate">{building.no}번 건물{building.role ? ` · ${building.role}` : ""}</p>
        <h2 id="panel-title" className="mt-1 text-2xl font-semibold tracking-tight text-ink">{building.label}</h2>
        {!building.osm ? <p className="mt-2 text-sm text-slate">지도에 위치 정보가 없어 목록에서만 볼 수 있습니다.</p> : null}
        {building.osm?.endsWith("-approx") ? <p className="mt-2 text-sm text-slate">지도 데이터에 없는 건물이라 학교 캠퍼스맵을 보고 대략적인 위치를 그렸습니다.</p> : null}
        <p className="sample-tag mt-3">판정은 모두 예시값입니다</p>
        <dl className="mt-4 grid grid-cols-5 gap-2 text-center">
          {STATUSES.map((s) => (
            <div key={s} className="border border-line px-1 py-2">
              <dt className="flex justify-center"><StatusShape status={s} /><span className="sr-only">{s}</span></dt>
              <dd className="mt-1 font-mono text-lg text-ink">{sum.counts[s]}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="panel-scroll">
        {order.map((g) => {
          const list = items.filter((it) => it.group === g.id);
          if (!list.length) return null;
          return (
            <section key={g.id} aria-label={g.label} className="border-b border-line px-5 py-4 last:border-b-0">
              <h3 className="flex items-center gap-2 text-base font-semibold text-ink">
                <img src={g.icon} alt="" width={180} height={180} className="h-6 w-6" />
                {g.label}
              </h3>
              <ul className="mt-3 space-y-3">
                {list.map((it) => {
                  const a = sampleAnswer(building, it);
                  return (
                    <li key={it.no} className="grid grid-cols-[3.4rem_1fr] gap-x-3">
                      <span className="font-mono text-sm text-slate">{it.no}</span>
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                          <span className="font-medium text-ink" title={it.question}>{it.label}</span>
                          <StatusBadge status={a.status} />
                        </div>
                        {a.reason ? <p className="mt-0.5 text-sm text-slate">사유: {a.reason}</p> : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </aside>
  );
}
