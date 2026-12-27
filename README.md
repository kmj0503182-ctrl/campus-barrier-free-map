# 워쿡 (WalkCUK) · 배리어프리 캠퍼스 맵

가톨릭대학교 성심교정 건물 16곳의 **출입구, 승강기, 경사로, 장애인용 화장실 같은 시설 상태를 지도에서 살펴보는** 웹 지도입니다.

- 바로가기: https://campus-barrier-free-map.kmj0503182.workers.dev/

> **시안입니다.** 건물과 문항은 실제 조사 구조를 따르지만, **화면의 판정은 모두 예시값**입니다. 실제 이동 경로를 정할 때 사용하지 마세요.

## 주요 기능

- **항목별 지도**: 접근로·주차, 출입·이동, 화장실, 안내·경보, 건물 유형별, 캠퍼스 경로 가운데 골라 보기
- **건물 상세**: 건물을 누르면 문항별 판정과 사유 표시
- **건물 목록**: 지도와 같은 내용을 표로 제공
- **색에만 기대지 않는 표시**: 적정, 개선 필요, 외부 협조 필요, 미설치, 미조사를 모양과 글자로도 구분

문항은 「2026 장애대학생 교육복지지원 실태조사」 시설·설비 영역 26문항을 따릅니다.

## 지도에 담긴 내용

<!-- 자동 생성 시작: scripts/update-readme.mjs -->
<!-- 자동 생성 끝 -->

## 사용 방법

1. 지도 위 버튼에서 보고 싶은 항목을 고릅니다.
2. 지도나 건물 목록에서 건물을 누릅니다.
3. 상세 패널에서 문항별 판정과 사유를 읽습니다.

## 사용 기술

- 화면·서버: React 19, TypeScript, TanStack Start, Tailwind CSS
- 배포: Cloudflare Workers, GitHub Actions

## 개발과 배포

```bash
cd app
bun install
bun run dev        # 로컬 미리보기
bun run typecheck  # 올리기 전 오류 확인
```

`main` 브랜치에 푸시하면 GitHub Actions가 Cloudflare Workers에 자동 배포합니다. 처음 준비하는 방법은 [DEPLOY.md](./DEPLOY.md)에 있습니다.

## 자료 출처

- 건물 위치: © OpenStreetMap contributors (ODbL)
- 항목 아이콘: Google Material Symbols (Apache 2.0)
- 건물 그림: 가톨릭대학교 홈페이지 입체 캠퍼스맵을 참고해 AI로 다시 그린 그림으로, 실제와 세부가 다를 수 있습니다.

## 만든 사람

김민주 · 가톨릭대학교 사회복지학과 ([GitHub](https://github.com/kmj0503182-ctrl))
장애학생지원센터 직무인턴으로 활동하며 만들었습니다.
