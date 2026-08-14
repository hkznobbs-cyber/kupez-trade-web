"use client";

type PanelLabels = Record<string, string>;

type PanelProps = {
  labels: PanelLabels;
  active?: boolean;
};

function PanelShell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`tech-panel group/panel ${className}`}
      aria-hidden
    >
      {children}
    </div>
  );
}

export function SupplierRadarPanel({ labels }: PanelProps) {
  return (
    <PanelShell>
      <svg viewBox="0 0 240 240" className="h-full w-full max-h-[220px] max-w-[220px]">
        <circle cx="120" cy="120" r="90" fill="none" stroke="#3f3f46" strokeWidth="1" opacity="0.5" />
        <circle
          cx="120"
          cy="120"
          r="70"
          fill="none"
          stroke="#34d399"
          strokeWidth="1"
          opacity="0.35"
          className="radar-ring origin-center"
          style={{ transformOrigin: "120px 120px" }}
        />
        <circle
          cx="120"
          cy="120"
          r="48"
          fill="none"
          stroke="#34d399"
          strokeWidth="1.5"
          opacity="0.55"
          className="radar-ring-delayed origin-center"
          style={{ transformOrigin: "120px 120px" }}
        />
        <line
          x1="120"
          y1="120"
          x2="120"
          y2="30"
          stroke="#34d399"
          strokeWidth="1.5"
          opacity="0.6"
          className="radar-sweep origin-center"
          style={{ transformOrigin: "120px 120px" }}
        />
        <circle cx="120" cy="120" r="4" fill="#34d399" opacity="0.9" />
        <circle cx="158" cy="88" r="3" fill="#34d399" className="group-hover/panel:opacity-100 opacity-70 transition-opacity duration-200" />
        <circle cx="92" cy="142" r="2.5" fill="#71717a" className="group-hover/panel:opacity-40 opacity-80 transition-opacity duration-200" />
      </svg>
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
        <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-400 group-hover/panel:border-emerald-400/50 group-hover/panel:shadow-[0_0_12px_rgba(52,211,153,0.25)] transition-all duration-200">
          {labels.badge}
        </div>
        <div className="text-right text-[10px] leading-tight text-zinc-400 group-hover/panel:text-zinc-300 transition-colors duration-200">
          <div>{labels.risk}</div>
          <div className="text-emerald-400/80">{labels.authentic}</div>
        </div>
      </div>
    </PanelShell>
  );
}

export function FactoryMatchPanel({ labels }: PanelProps) {
  return (
    <PanelShell>
      <svg viewBox="0 0 260 200" className="h-full w-full max-h-[200px]">
        {[
          [40, 100, 120, 60],
          [40, 100, 120, 140],
          [120, 60, 210, 100],
          [120, 140, 210, 100],
        ].map(([x1, y1, x2, y2], i) => (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#3f3f46"
            strokeWidth="1.5"
            className="group-hover/panel:stroke-[#34d399]/50 transition-colors duration-200"
          />
        ))}
        <circle r="3" fill="#34d399" className="node-flow-dot">
          <animateMotion dur="3s" repeatCount="indefinite" path="M40,100 L120,60 L210,100" />
        </circle>
        {[
          [40, 100, labels.nodeCn],
          [120, 60, labels.nodeFactory],
          [120, 140, labels.nodeAlt],
          [210, 100, labels.nodeTop],
        ].map(([cx, cy, label]) => (
          <g key={String(label)}>
            <circle
              cx={Number(cx)}
              cy={Number(cy)}
              r="14"
              fill="#09090b"
              stroke="#3f3f46"
              strokeWidth="1.5"
              className="group-hover/panel:stroke-[#34d399]/40 transition-colors duration-200"
            />
            <text
              x={Number(cx)}
              y={Number(cy) + 28}
              textAnchor="middle"
              fill="#a1a1aa"
              fontSize="8"
            >
              {String(label)}
            </text>
          </g>
        ))}
        <rect x="168" y="148" width="72" height="40" rx="4" fill="#09090b" stroke="#3f3f46" strokeWidth="1" />
        <rect x="176" y="168" width="48" height="8" rx="2" fill="#3f3f46" className="group-hover/panel:fill-[#34d399]/60 transition-colors duration-200" />
        <rect x="176" y="156" width="32" height="8" rx="2" fill="#3f3f46" opacity="0.6" />
        <text x="204" y="152" textAnchor="middle" fill="#34d399" fontSize="8" fontWeight="600">
          {labels.matchScore}
        </text>
      </svg>
    </PanelShell>
  );
}

export function LegalStampPanel({ labels }: PanelProps) {
  return (
    <PanelShell>
      <svg viewBox="0 0 240 220" className="h-full w-full max-h-[210px]">
        <rect x="30" y="30" width="180" height="160" rx="8" fill="#09090b" stroke="#3f3f46" strokeWidth="1.5" />
        <text x="120" y="58" textAnchor="middle" fill="#a1a1aa" fontSize="9">
          {labels.ndsTitle}
        </text>
        <text x="120" y="82" textAnchor="middle" fill="#34d399" fontSize="22" fontWeight="700">
          20%
        </text>
        <text x="120" y="98" textAnchor="middle" fill="#71717a" fontSize="8">
          {labels.ndsSubtitle}
        </text>
        <rect x="55" y="110" width="130" height="1" fill="#3f3f46" />
        <text x="68" y="128" fill="#71717a" fontSize="8">{labels.line1}</text>
        <text x="68" y="142" fill="#71717a" fontSize="8">{labels.line2}</text>
        <g className="group-hover/panel:opacity-100 opacity-80 transition-all duration-200 group-hover/panel:drop-shadow-[0_0_8px_rgba(52, 211, 153,0.45)]">
          <circle cx="168" cy="155" r="28" fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="3 2" opacity="0.8" />
          <text x="168" y="152" textAnchor="middle" fill="#34d399" fontSize="8" fontWeight="700">
            ООО
          </text>
          <text x="168" y="163" textAnchor="middle" fill="#34d399" fontSize="8">
            {labels.stampShort}
          </text>
        </g>
      </svg>
      <div className="absolute bottom-3 left-3 right-3 rounded border border-emerald-400/20 bg-emerald-400/5 px-2 py-1 text-center text-[10px] text-emerald-400/80 opacity-0 group-hover/panel:opacity-100 transition-opacity duration-200">
        {labels.stampHover}
      </div>
    </PanelShell>
  );
}

export function CustomsPassPanel({ labels }: PanelProps) {
  return (
    <PanelShell>
      <svg viewBox="0 0 240 220" className="h-full w-full max-h-[210px]">
        <rect
          x="40"
          y="40"
          width="160"
          height="140"
          rx="6"
          fill="#09090b"
          stroke="#34d399"
          strokeWidth="1.5"
          className="group-hover/panel:stroke-emerald-400 group-hover/panel:shadow-[0_0_20px_rgba(52,211,153,0.15)] transition-all duration-200"
        />
        <text x="120" y="68" textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="600">
          {labels.passTitle}
        </text>
        {["EAC", "GOST", "OTTS"].map((mark, i) => (
          <g key={mark}>
            <rect
              x={52 + i * 52}
              y="82"
              width="40"
              height="22"
              rx="3"
              fill="#3f3f46"
              stroke="#34d399"
              strokeWidth="0.8"
              opacity="0.9"
              className="group-hover/panel:stroke-[#34d399] transition-colors duration-200"
            />
            <text x={72 + i * 52} y="97" textAnchor="middle" fill="#34d399" fontSize="8" fontWeight="600">
              {mark}
            </text>
          </g>
        ))}
        <path d="M80 130 L110 155 L160 115" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-1.5 rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-400 opacity-0 group-hover/panel:opacity-100 transition-opacity duration-200">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        {labels.passHover}
      </div>
    </PanelShell>
  );
}

export function LogisticsRoutePanel({ labels }: PanelProps) {
  return (
    <PanelShell>
      <svg viewBox="0 0 280 200" className="h-full w-full max-h-[200px]">
        <path
          id="logistics-route"
          d="M30,100 C80,60 120,60 160,100 S240,140 250,100"
          fill="none"
          stroke="#3f3f46"
          strokeWidth="2"
          strokeDasharray="4 4"
          className="group-hover/panel:stroke-[#34d399]/40 transition-colors duration-200"
        />
        <circle r="4" fill="#34d399" className="opacity-80 group-hover/panel:opacity-100">
          <animateMotion dur="4s" repeatCount="indefinite" path="M30,100 C80,60 120,60 160,100 S240,140 250,100" />
        </circle>
        {[
          [30, 100, labels.nodeWarehouseCn],
          [160, 100, labels.nodeBorder],
          [250, 100, labels.nodeWarehouseRu],
        ].map(([cx, cy, label]) => (
          <g key={String(label)}>
            <rect
              x={Number(cx) - 12}
              y={Number(cy) - 12}
              width="24"
              height="24"
              rx="4"
              fill="#09090b"
              stroke="#3f3f46"
              strokeWidth="1.5"
            />
            <text x={Number(cx)} y={Number(cy) + 26} textAnchor="middle" fill="#a1a1aa" fontSize="8">
              {String(label)}
            </text>
          </g>
        ))}
        <g className="group-hover/panel:opacity-100 opacity-70 transition-opacity duration-200">
          <rect x="88" y="152" width="18" height="10" rx="1" fill="#3f3f46" stroke="#71717a" strokeWidth="0.8" />
          <rect x="116" y="152" width="22" height="10" rx="1" fill="#3f3f46" stroke="#71717a" strokeWidth="0.8" />
          <rect x="148" y="152" width="26" height="10" rx="1" fill="#3f3f46" stroke="#71717a" strokeWidth="0.8" />
          <text x="97" y="172" textAnchor="middle" fill="#71717a" fontSize="8">{labels.modeSea}</text>
          <text x="127" y="172" textAnchor="middle" fill="#71717a" fontSize="8">{labels.modeRail}</text>
          <text x="161" y="172" textAnchor="middle" fill="#71717a" fontSize="8">{labels.modeRoad}</text>
        </g>
        <text x="140" y="192" textAnchor="middle" fill="#71717a" fontSize="8">
          {labels.modes}
        </text>
      </svg>
    </PanelShell>
  );
}
