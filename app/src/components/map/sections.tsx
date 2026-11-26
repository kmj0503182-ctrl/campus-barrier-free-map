import { BUILDINGS, STATUSES, summarize } from "../../data/survey";
import { STATUS_HELP, StatusBadge, StatusShape } from "./status";

export const PORTFOLIO_URL = "https://minju-social-welfare-portfolio.vercel.app/";

export function Mark({ className }: { className?: string }) {
  return <img src="/assets/walkcuk-symbol.png" alt="" width={128} height={113} className={`object-contain ${className ?? ""}`} />;
}

export function MapHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-concrete/95 backdrop-blur">
      <a href="#main" className="skip-link">본문 바로가기</a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-semibold text-ink">
          <Mark className="h-9 w-9" />
          <span className="whitespace-nowrap text-lg tracking-tight">배리어프리 캠퍼스 맵</span>
        </a>
        <nav aria-label="주요 메뉴" className="hidden sm:block">
          <ul className="flex gap-1 text-[15px] font-medium">
            <li><a className="map-nav" href="#explorer">지도</a></li>
            <li><a className="map-nav" href="#buildings">건물 목록</a></li>
            <li><a className="map-nav" href="#legend">읽는 법</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function IndexLink() {
  return (
    <a href="#buildings" className="index-link">
      <span className="index-link__box" aria-hidden="true">
        <svg viewBox="0 0 20 20" width="18" height="18"><path d="M10 4v11M5 10.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" /></svg>
      </span>
      건물 목록 보기
    </a>
  );
}

export function BuildingTable({ selected, onSelect }: { selected: number; onSelect: (n: number) => void }) {
  return (
    <section id="buildings" aria-labelledby="buildings-title" className="scroll-mt-20 border-t border-line bg-paper px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 id="buildings-title" className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">건물 목록</h2>
        <p className="mt-3 max-w-[60ch] leading-relaxed text-slate">
          지도와 같은 내용을 표로 봅니다. 건물을 고르면 위 지도와 상세 패널이 함께 바뀝니다. 판정은 예시값입니다.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="sr-only">건물 16곳의 전체 문항 판정 요약 (예시값)</caption>
            <thead>
              <tr className="border-b-2 border-ink text-sm text-slate">
                <th scope="col" className="py-3 pr-3 font-medium">번호</th>
                <th scope="col" className="py-3 pr-3 font-medium">건물</th>
                <th scope="col" className="py-3 pr-3 font-medium">유형</th>
                <th scope="col" className="py-3 pr-3 font-medium">가장 시급한 판정</th>
                <th scope="col" className="py-3 pr-3 text-right font-medium">개선 필요</th>
                <th scope="col" className="py-3 text-right font-medium">외부 협조 필요</th>
              </tr>
            </thead>
            <tbody>
              {BUILDINGS.map((b) => {
                const s = summarize(b, "all");
                const isSel = b.no === selected;
                return (
                  <tr key={b.no} className={`building-row border-b border-line ${isSel ? "is-selected" : ""}`}>
                    <td className="py-3 pr-3 font-mono text-slate">{b.no}</td>
                    <th scope="row" className="py-3 pr-3 font-semibold text-ink">
                      <button
                        type="button"
                        aria-pressed={isSel}
                        onClick={() => {
                          onSelect(b.no);
                          document.getElementById("explorer")?.scrollIntoView({ block: "start" });
                        }}
                        className="building-row__btn"
                      >
                        {b.label}
                      </button>
                    </th>
                    <td className="py-3 pr-3 text-slate">{b.role ?? "미분류"}</td>
                    <td className="py-3 pr-3">{s.worst ? <StatusBadge status={s.worst} /> : null}</td>
                    <td className="py-3 pr-3 text-right font-mono text-ink">{s.counts["개선 필요"]}</td>
                    <td className="py-3 text-right font-mono text-ink">{s.counts["외부 협조 필요"]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const GUIDE_STEPS = [
  { src: "/assets/illust/guide-1.webp", text: "지도 위 항목 버튼에서 보고 싶은 영역을 고릅니다. 건물 색과 모양이 그 영역 기준으로 바뀝니다." },
  { src: "/assets/illust/guide-2.webp", text: "지도에서 건물을 누르면 노란 테두리로 표시되고, 오른쪽 패널이 그 건물로 바뀝니다." },
  { src: "/assets/illust/guide-3.webp", text: "패널에서 문항별 판정과 사유를 읽습니다. 판정은 모양과 글자로도 구분합니다." },
];

export function LegendStrip() {
  return (
    <section id="legend" aria-labelledby="legend-title" className="scroll-mt-20 px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 id="legend-title" className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">읽는 법</h2>
        <p className="mt-3 max-w-[62ch] leading-relaxed text-slate">
          문항은 「2026 장애대학생 교육복지지원 실태조사」 시설·설비 영역 26문항을 따릅니다. 판정은 색만이 아니라 모양과 글자로도 구분합니다.
        </p>
        <h3 className="mt-10 text-xl font-semibold text-ink">이렇게 보세요</h3>
        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {GUIDE_STEPS.map((g, i) => (
            <li key={g.src} className="border border-line bg-paper">
              <img src={g.src} alt="" width={800} height={600} loading="lazy" decoding="async" className="block aspect-[4/3] w-full object-contain p-3" />
              <p className="flex gap-3 border-t border-line px-4 py-3 leading-relaxed text-ink">
                <span className="font-mono font-semibold">{i + 1}</span>
                {g.text}
              </p>
            </li>
          ))}
        </ol>
        <h3 className="mt-12 text-xl font-semibold text-ink">판정 기호</h3>
        <dl className="mt-4 grid border-y border-ink sm:grid-cols-2 lg:grid-cols-5">
          {STATUSES.map((s) => (
            <div key={s} className="border-b border-line py-5 pr-5 last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:pl-5 lg:first:pl-0 lg:last:border-r-0">
              <dt className="flex items-center gap-2 text-lg font-semibold text-ink"><StatusShape status={s} size={22} />{s}</dt>
              <dd className="mt-2 leading-relaxed text-slate">{STATUS_HELP[s]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function AboutBand() {
  return (
    <section aria-labelledby="about-title" className="bg-ink px-5 py-16 text-paper md:px-8 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
        <div>
          <h2 id="about-title" className="text-3xl font-semibold tracking-tight md:text-4xl">이 지도에 대해</h2>
          <p className="mt-5 max-w-[48ch] leading-relaxed text-[#D7DCE1]">
            장애학생지원센터 직무인턴으로 만든 캠퍼스 시설 조사 앱의 다음 단계를 보여 주는 시안입니다. 건물과 문항은 실제 조사 구조를 따르지만, 판정은 모두 예시값입니다. 센터 검토를 거치면 실제 결과로 바꿀 수 있습니다.
          </p>
          <ul className="mt-6 space-y-2 text-[15px] text-[#D7DCE1]">
            <li>건물 위치: OpenStreetMap 기여자 데이터 (ODbL)</li>
            <li>문항: 실태조사 지침 3. 시설·설비 영역 26문항</li>
            <li>항목 아이콘: Google Material Symbols (Apache 2.0)</li>
            <li>건물 그림: 가톨릭대학교 홈페이지 입체 캠퍼스맵을 참고해 AI로 다시 그림 (실제와 세부가 다를 수 있음)</li>
          </ul>
          <p className="mt-8">
            <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="maker-link">
              만든 사람: 김민주<span className="sr-only"> (새 창에서 열림)</span>
            </a>
          </p>
        </div>
        <img
          src="/assets/campus-scene.webp"
          alt="노란 점형블록이 이어진 캠퍼스 산책로에서 휠체어 사용 학생이 경사로를 오르고, 흰 지팡이를 쓰는 학생이 점형블록을 따라 걷는 아이소메트릭 일러스트"
          width={1400}
          height={941}
          loading="lazy"
          decoding="async"
          className="w-full rounded-[2px]"
        />
      </div>
    </section>
  );
}
