import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Explorer } from "../components/map/explorer";
import { AboutBand, BuildingTable, IndexLink, LegendStrip, MapHeader } from "../components/map/sections";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [selected, setSelected] = useState(3);
  return (
    <>
      <MapHeader />
      <main id="main" tabIndex={-1}>
        <section id="top" aria-labelledby="hero-title" className="px-5 pb-16 pt-10 md:px-8 md:pb-20 md:pt-14">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="sample-tag">시안 · 판정은 예시값</p>
                <h1 id="hero-title" className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-ink md:text-6xl">
                  배리어프리 캠퍼스 맵
                </h1>
                <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-slate">
                  건물 16곳을 실태조사 26문항으로 살펴봅니다. 보고 싶은 항목을 고르고, 건물을 눌러 자세히 보세요.
                </p>
              </div>
              <IndexLink />
            </div>
            <div id="explorer" className="mt-10 scroll-mt-20">
              <Explorer selected={selected} onSelect={setSelected} />
            </div>
          </div>
        </section>
        <BuildingTable selected={selected} onSelect={setSelected} />
        <LegendStrip />
        <AboutBand />
      </main>
      <footer className="bg-ink px-5 pb-8 text-sm text-[#D7DCE1] md:px-8">
        <div className="mx-auto max-w-7xl border-t border-[#2C3946] pt-5">© 2026 김민주 · 배리어프리 캠퍼스 맵 시안</div>
      </footer>
    </>
  );
}
