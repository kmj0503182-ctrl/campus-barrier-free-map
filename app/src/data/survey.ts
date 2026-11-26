/*
 * 문항 구조는 「2026 장애대학생 교육복지지원 실태조사」 3. 시설·설비 영역 26문항을 따릅니다.
 * 건물별 판정은 모두 예시값입니다 (실제 조사 결과가 아닙니다).
 */
export type Status = "적정" | "개선 필요" | "외부 협조 필요" | "미설치" | "미조사";
export const STATUSES: Status[] = ["적정", "개선 필요", "외부 협조 필요", "미설치", "미조사"];
export const STATUS_RANK: Record<Status, number> = { "미조사": 0, "적정": 1, "외부 협조 필요": 2, "미설치": 3, "개선 필요": 4 };

export type GroupId = "approach" | "inside" | "toilet" | "guide" | "type" | "campus";
export const GROUPS: { id: GroupId; label: string; icon: string }[] = [
  { id: "approach", label: "접근로·주차", icon: "/assets/icons/ramp.svg" },
  { id: "inside", label: "출입·이동", icon: "/assets/icons/elevator.svg" },
  { id: "toilet", label: "화장실", icon: "/assets/icons/toilet.svg" },
  { id: "guide", label: "안내·경보", icon: "/assets/icons/guide.svg" },
  { id: "type", label: "건물 유형별", icon: "/assets/icons/building.svg" },
  { id: "campus", label: "캠퍼스 경로", icon: "/assets/icons/route.svg" },
];

export type Role = "강의동" | "기숙사" | "식당" | "도서관" | "학생지원시설/행정동" | "기타(강당형 건물)";
export type Item = { no: string; group: GroupId; label: string; question: string; reasons: string[]; role?: Role | "키오스크" };

export const ITEMS: Item[] = [
  { no: "3.1.1", group: "approach", label: "주요 출입구 접근로", question: "교사시설 주요 출입구의 접근로는 장애학생이 안전하고 불편 없이 이동하기에 적정합니까?", reasons: ["접근로 폭 부족", "바닥 경사 기울기 과다", "단차 존재", "장애물 존재", "보행로·차도 분리 미흡"] },
  { no: "3.1.2", group: "approach", label: "장애인 주차구역 면수·위치", question: "장애인 전용 주차구역의 주차 면수, 설치 위치, 보행안전통로는 장애학생이 이용하기에 적정합니까?", reasons: ["주차 면수 부족", "설치 위치 부적절", "보행안전통로 미흡", "승·하차 공간 부족", "출입구와 거리 과다"] },
  { no: "3.1.3", group: "approach", label: "주차구역 크기·안내표시", question: "장애인 전용 주차구역의 크기, 바닥면, 안내표시는 장애학생이 이용하기에 적정합니까?", reasons: ["구획 크기 미준수", "바닥면 불량", "바닥 표시 미흡", "입식 안내표시 미설치", "안내표시 위치 부적절"] },
  { no: "3.1.4", group: "approach", label: "주출입구 경사로", question: "교사시설 주출입구(단차 제거, 경사로)는 휠체어 사용학생이 출입하기에 적정합니까?", reasons: ["경사로 미설치", "경사로 폭 부족", "경사로 기울기·바닥 불량", "손잡이 미설치", "휠체어 리프트 필요"] },
  { no: "3.2.1", group: "inside", label: "주출입구 문", question: "교사시설 주출입구(문)는 장애학생이 불편 없이 접근하고 출입하기에 적정합니까?", reasons: ["유효폭 부족", "단차 과다", "점형블록 미설치", "출입문 개폐 불편", "출입구 위치 부적절"] },
  { no: "3.2.2", group: "inside", label: "내부 출입문", question: "교사시설 내부 출입구(문)는 장애학생이 불편 없이 접근하고 출입하기에 적정합니까?", reasons: ["유효폭 부족", "단차 과다", "손잡이 부적정", "출입문 개폐 불편", "자동문 미설치"] },
  { no: "3.2.3", group: "inside", label: "내부 복도", question: "교사시설 내부 복도는 장애학생이 통행하기에 적정합니까?", reasons: ["유효폭 부족", "회전 공간 미확보", "장애물 적치", "단차 미해소", "바닥 상태 불량"] },
  { no: "3.2.4", group: "inside", label: "내부 계단", question: "교사시설 내부 계단은 장애학생이 안전하게 이용하기에 적정합니까?", reasons: ["유효폭 부족", "손잡이 미설치·부족", "미끄럼 방지 미흡", "계단코 대비 불분명", "시각장애인 안내설비 미설치"] },
  { no: "3.2.5", group: "inside", label: "승강기", question: "교사시설 내부 승강기는 유효 바닥 크기를 갖추고 있으며, 장애학생이 이용하기에 적정합니까?", reasons: ["장애인용 승강기 미설치", "휠체어 사용자용 조작반 미설치", "홀·짝층 전용 운행", "시각신호·음성안내 미흡", "호출버튼 점형블록 미설치"] },
  { no: "3.3.1", group: "toilet", label: "장애인용 화장실", question: "교사시설 장애인용 화장실은 장애학생이 이용하기에 적정합니까?", reasons: ["전용 화장실 별도 설치 필요", "대변기칸 분리 필요", "남녀별 설치 필요", "출입문 유효폭 미준수", "접근 통로 개선 필요"] },
  { no: "3.3.2", group: "toilet", label: "위생기기", question: "교사시설 화장실의 위생기기(대변기, 소변기, 세면대)는 장애학생이 접근하고 이용하기에 적정합니까?", reasons: ["대변기 손잡이 설치·위치 미흡", "소변기 손잡이 설치·위치 미흡", "세면대 하부 공간 부족", "위생기기 사용 편의 개선 필요", "부가 설비 미설치"] },
  { no: "3.4.1", group: "guide", label: "유도·안내설비", question: "교사시설의 유도 및 안내설비(안내도, 음성안내장치, 유도신호장치 등)는 시각장애학생이 이용하기에 적정합니까?", reasons: ["점자 안내판 설치·위치 미흡", "촉지도식 안내도 부재", "음성 안내장치 미설치 또는 작동 불량", "점형블록 설치 미흡", "일반 안내판 점자 병기 미비"] },
  { no: "3.4.2", group: "guide", label: "경보·피난설비", question: "교사시설의 경보·피난설비는 시각 및 청각장애학생이 위급한 상황에서 대피하기에 적정합니까?", reasons: ["비상벨(시각장애인용) 미설치", "피난구유도등(시각장애인용) 미설치", "비상경보등(청각장애인용) 미설치", "피난구유도등(청각장애인용) 미설치"] },
  { no: "3.5.1", group: "type", role: "강의동", label: "일반 강의실", question: "단차 없는 일반 강의실은 휠체어 사용 학생과 시각장애 학생이 이용하기에 적정합니까?", reasons: ["통로 확보 미흡", "회전 공간 미확보", "접근 가능한 좌석 미설치", "시각 안내 보완 필요", "접근좌석 수 부족"] },
  { no: "3.5.2", group: "type", role: "강의동", label: "계단식 강의실", question: "계단식 강의실은 휠체어 사용학생과 시각장애학생이 이용하기에 적정합니까?", reasons: ["접근 경로 단차 미해소", "휠체어 접근 좌석 미설치", "이동 수단 부족", "시각 안내 설비 미흡", "접근좌석 수 부족"] },
  { no: "3.6.1", group: "type", role: "도서관", label: "도서관 내부 출입구", question: "도서관 내부 출입구(개찰구 등)는 휠체어 사용 학생과 시각장애 학생이 이용하기에 적정합니까?", reasons: ["출입구 폭 협소", "개찰구 구조 부적정", "보조 출입구 미설치", "시각 안내 설비 미흡", "관리 상태 불량"] },
  { no: "3.6.2", group: "type", role: "도서관", label: "열람 공간", question: "도서관 열람 공간은 휠체어 사용 학생과 시각장애 학생이 독립적으로 이용하기에 적정합니까?", reasons: ["통로 확보 미흡", "회전 공간 부족", "접근 열람석 미설치 또는 규격 미달", "시각 안내 설비 미흡", "접근 열람석 수 부족"] },
  { no: "3.7.1", group: "type", role: "기타(강당형 건물)", label: "무대·좌석 사이 통로", question: "강당(또는 다목적 집회실)의 무대와 좌석 사이 통로는 장애학생이 이용하기에 적정합니까?", reasons: ["통로 폭 협소", "단차 해소 미흡", "휠체어 접근 수단 부족", "시각 안내 설비 미흡", "관리 상태 불량"] },
  { no: "3.7.2", group: "type", role: "기타(강당형 건물)", label: "관람석", question: "강당(또는 다목적 집회실) 내 관람석(좌석)은 장애학생이 이용하기에 적정합니까?", reasons: ["휠체어 좌석 수 부족", "관람석 유효 바닥면적 부족", "접근좌석 수 부족", "좌석 분산 배치 미흡", "시야 확보 미흡"] },
  { no: "3.8.1", group: "type", role: "식당", label: "식당 출입·주문", question: "식당은 장애학생이 출입하여 식사 메뉴를 확인하고 주문하기에 적정합니까?", reasons: ["출입구 단차 제거 필요", "장애인용 키오스크 설치 필요", "메뉴 확인 수단 보완 필요", "키오스크 접근성 부족", "대체 수단 제공 필요"] },
  { no: "3.8.2", group: "type", role: "식당", label: "식사 공간", question: "식당의 식사 공간(좌석, 통로 등)은 장애학생이 자유롭게 접근하고 이용하기에 적정합니까?", reasons: ["휠체어 통로·회전 공간 확보 필요", "이동식 테이블·의자 도입 필요", "좌석 안내·식별 정보 제공 필요", "장애학생 우선 좌석 설치 필요", "좌석 배치·동선 개선 필요"] },
  { no: "3.9.1", group: "type", role: "기숙사", label: "장애인용 객실·위생시설", question: "기숙사에 장애인용 객실이 설치되어 있으며, 객실 내 위생시설(화장실, 욕실 등)은 장애학생이 이용하기에 적정합니까?", reasons: ["객실 수 미흡", "배치 위치 부적절", "내부 공간 부족", "위생시설 미비", "경보·표시 설비 미흡"] },
  { no: "3.9.2", group: "type", role: "학생지원시설/행정동", label: "장애학생 휴게시설", question: "장애학생 휴게시설은 장애학생이 독립적으로 이용하기에 적정합니까?", reasons: ["휴게시설 신설 필요", "공간 확보 부족", "장애학생지원센터와 연계 개선 필요", "편의설비 미비", "실질적 이용 제한"] },
  { no: "3.9.3", group: "type", role: "학생지원시설/행정동", label: "장애학생지원센터", question: "장애학생지원센터는 행정·상담 등의 기능을 수행하기에 적정합니까?", reasons: ["센터 신설 필요", "전용 공간 확보 필요", "기능별 공간 구분 미흡", "편의·보조 설비 미비", "장애학생 휴게시설 연계 미흡"] },
  { no: "3.10.1", group: "campus", label: "무인 정보 키오스크", question: "무인 정보제공 수단(무인증명서 발급기, 안내 키오스크 등)은 장애학생이 독립적으로 이용하기에 적정합니까?", reasons: ["출입구 단차 제거 필요", "장애인용 키오스크 설치 필요", "메뉴 확인 수단 보완 필요", "키오스크 접근성 부족", "대체 수단 제공 필요"] },
  { no: "3.10.2", group: "campus", label: "캠퍼스 무장애 경로", question: "캠퍼스 내 무장애 경로(연속동선, 안내 포함)는 장애학생이 이용하기에 적정합니까?", reasons: ["경로 단차 해소 필요", "통행 폭·회전 공간 확보 필요", "시각 안내 설비 보완 필요", "차도·보행로 분리 필요", "경로 표지 명확화 필요"] },
];

export type Building = { no: number; name: string; label: string; role?: Role; osm: string | null };

const RAW: { name: string; role?: Role; osm: string | null }[] = [
  { name: "김수환관_강의용", role: "강의동", osm: "343596941" },
  { name: "김수환관_기숙사", role: "기숙사", osm: "343596941" },
  { name: "니콜스관", role: "학생지원시설/행정동", osm: "343597087" },
  { name: "다솔관", osm: "dasol-approx" },
  { name: "마리아관", osm: "343597050" },
  { name: "미카엘관", osm: "343597964" },
  { name: "밤비노관", osm: "343597646" },
  { name: "비르투스관", osm: "343597329" },
  { name: "성당", osm: "278736792" },
  { name: "성심관", osm: "343598901" },
  { name: "소피이바라관", role: "식당", osm: "343597846" },
  { name: "안드레아관_기숙사", role: "기숙사", osm: "1196300637" },
  { name: "약학관", osm: "468614431" },
  { name: "중앙도서관", role: "도서관", osm: "278736790" },
  { name: "창업보육센터", osm: "278736793" },
  { name: "콘서트홀", role: "기타(강당형 건물)", osm: "343598816" },
];

export const BUILDINGS: Building[] = RAW.map((b, i) => ({ ...b, no: i + 1, label: b.name.replace("_", " ") }));

export function itemsFor(b: Building): Item[] {
  return ITEMS.filter((it) => !it.role || it.role === "키오스크" || it.role === b.role);
}

/* Deterministic sample values: same every visit, clearly not real survey data. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

export type Answer = { status: Status; reason?: string };

export function sampleAnswer(b: Building, it: Item): Answer {
  const r = hash(`${b.name}|${it.no}`);
  let status: Status;
  if (r < 0.58) status = "적정";
  else if (r < 0.76) status = "개선 필요";
  else if (r < 0.88) status = "외부 협조 필요";
  else if (r < 0.94) status = "미설치";
  else status = "미조사";
  if (status === "개선 필요") {
    const k = Math.floor(hash(`${it.no}|${b.name}|reason`) * it.reasons.length);
    return { status, reason: it.reasons[Math.min(k, it.reasons.length - 1)] };
  }
  if (status === "외부 협조 필요") return { status, reason: "시설팀 실측 필요" };
  return { status };
}

export function summarize(b: Building, group: GroupId | "all"): { worst: Status | null; counts: Record<Status, number>; total: number } {
  const counts: Record<Status, number> = { "적정": 0, "개선 필요": 0, "외부 협조 필요": 0, "미설치": 0, "미조사": 0 };
  let worst: Status | null = null;
  const list = itemsFor(b).filter((it) => group === "all" || it.group === group);
  for (const it of list) {
    const s = sampleAnswer(b, it).status;
    counts[s] += 1;
    if (!worst || STATUS_RANK[s] > STATUS_RANK[worst]) worst = s;
  }
  return { worst, counts, total: list.length };
}
