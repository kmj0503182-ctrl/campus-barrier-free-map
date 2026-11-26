import type { Status } from "../../data/survey";

export const STATUS_HELP: Record<Status, string> = {
  "적정": "지침 기준을 충족합니다.",
  "개선 필요": "기준에 못 미쳐 고칠 점이 있습니다. 사유를 함께 적습니다.",
  "외부 협조 필요": "실측처럼 시설팀 등 다른 부서의 확인이 필요합니다.",
  "미설치": "해당 설비가 없습니다.",
  "미조사": "아직 조사하지 않았습니다.",
};

export function StatusShape({ status, size = 16 }: { status: Status; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 16 16", "aria-hidden": true as const, className: "shrink-0" };
  switch (status) {
    case "적정":
      return (<svg {...common}><circle cx="8" cy="8" r="6.5" fill="#15202B" /></svg>);
    case "개선 필요":
      return (<svg {...common}><path d="M8 1.5 15 14.5H1z" fill="#F5C400" stroke="#15202B" strokeWidth="1.5" strokeLinejoin="round" /></svg>);
    case "외부 협조 필요":
      return (<svg {...common}><path d="M8 1 15 8 8 15 1 8z" fill="url(#hatch-sm)" stroke="#15202B" strokeWidth="1.5" /><defs><pattern id="hatch-sm" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.4" height="3" fill="#15202B" /></pattern></defs></svg>);
    case "미설치":
      return (<svg {...common}><rect x="2" y="2" width="12" height="12" fill="#fff" stroke="#15202B" strokeWidth="2" /></svg>);
    default:
      return (<svg {...common}><circle cx="8" cy="8" r="6" fill="none" stroke="#4A5561" strokeWidth="1.5" strokeDasharray="2.5 2" /></svg>);
  }
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[15px] font-semibold text-ink">
      <StatusShape status={status} />
      {status}
    </span>
  );
}
