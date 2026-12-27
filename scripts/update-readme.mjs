// README의 자동 생성 구간을 저장소 내용으로 다시 쓴다. 실행: bun scripts/update-readme.mjs
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { BUILDINGS, GROUPS, ITEMS } from "../app/src/data/survey.ts";

const PACKAGE = "app/package.json";
const TECH = { react: "React", typescript: "TypeScript", tailwindcss: "Tailwind CSS" };
const content = [
  `**건물 ${BUILDINGS.length}곳**: ${BUILDINGS.map((b) => b.label).join(", ")}`,
  "",
  `**문항 ${ITEMS.length}개**`,
  "",
  "| 분류 | 문항 수 | 내용 |",
  "| --- | --- | --- |",
  ...GROUPS.map((g) => [g, ITEMS.filter((i) => i.group === g.id)])
    .map(([g, items]) => `| ${g.label} | ${items.length} | ${items.map((i) => i.label).join(", ")} |`),
];

// 아래는 공통 부분: 사용 기술 버전과 최근 바뀐 내용
const root = new URL("../", import.meta.url);
const pkg = JSON.parse(readFileSync(new URL(PACKAGE, root), "utf8"));
const deps = { ...pkg.dependencies, ...pkg.devDependencies };
const tech = Object.entries(TECH).filter(([k]) => deps[k])
  .map(([k, name]) => `${name} ${deps[k].replace(/^[^\d]*/, "").split(".").slice(0, k === "three" ? 2 : 1).join(".")}`);

// 자동 커밋, 문서만 고친 커밋, 비밀번호·키 관련 커밋은 README에 싣지 않는다.
const HIDE = /비밀번호|암호|비번|토큰|시크릿|인증키|API ?키|password|passwd|\bpw\b|secret|token|api.?key|credential/i;
const recent = execFileSync("git", ["log", "--no-merges", "--date=short", "--format=%ad%x09%an%x09%s", "--",
  ".", ":!README.md", ":!DEPLOY.md", ":!.github", ":!scripts/update-readme.mjs"], { cwd: root, encoding: "utf8" })
  .trim().split("\n").filter(Boolean).map((l) => l.split("\t"))
  .filter(([, who, title]) => !who.endsWith("[bot]") && !HIDE.test(title))
  .slice(0, 5)
  .map(([date, , ...t]) => `- ${date} ${t.join(" ").replace(/\s*(\(#\d+\)|\[skip ci\])/g, "").replace(/[<>*_`[\]|\\@]/g, "\\$&")}`);

const START = "<!-- 자동 생성 시작: scripts/update-readme.mjs -->";
const END = "<!-- 자동 생성 끝 -->";
const file = new URL("README.md", root);
const readme = readFileSync(file, "utf8");
const nl = readme.includes("\r\n") ? "\r\n" : "\n";
const a = readme.indexOf(START), b = readme.indexOf(END);
if (a < 0 || b < a) throw new Error("README.md에서 자동 생성 구간 표시를 찾지 못했습니다.");
const body = [...content, "", `**주요 기술 버전**: ${tech.join(", ")}`, "", "**최근 바뀐 내용**", "", ...recent].join(nl);
const next = readme.slice(0, a + START.length) + nl + body + nl + readme.slice(b);
if (next === readme) console.log("README가 이미 최신입니다.");
else { writeFileSync(file, next); console.log("README를 갱신했습니다."); }
