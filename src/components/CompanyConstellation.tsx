"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { useLang, T, t, type Bi } from "./lang";

// ─── Types ───────────────────────────────────────────────────────────────────

type FlowKind = "money" | "personnel" | "thematic";

interface Company {
  id: string;
  name: Bi;
  year: number;
  capImpact: number; // $B equity created
  color: string;
  role: Bi;
  chapters: Bi;
  thesis: Bi;
  /** Y-offset from center lane (assigned below) */
  yOffset?: number;
}

interface Flow {
  from: string;
  to: string;
  kind: FlowKind;
}

// ─── Hard-coded data ──────────────────────────────────────────────────────────

const COMPANIES: Company[] = [
  { id: "zip2",      name: { en: "Zip2",           zh: "Zip2" },            year: 1996, capImpact: 0.022, color: "#777a9e", role: { en: "Local search · the warm-up",        zh: "本地搜索 · 预热" },          chapters: { en: "Isaacson chs. 10–11",                 zh: "艾萨克森第 10–11 节" },              thesis: { en: "Sold for $307M (Musk's $22M cut). First lesson in shipping and getting fired by your own board.", zh: "以 3.07 亿美元出售（马斯克分得 2200 万）。关于『发布』与『被自己董事会赶下台』的第一课。" } },
  { id: "paypal",    name: { en: "X.com / PayPal", zh: "X.com / PayPal" },  year: 1999, capImpact: 0.180, color: "#6fb2ff", role: { en: "Payments · the war chest",         zh: "支付 · 战争基金" },          chapters: { en: "Isaacson chs. 12–13",                 zh: "艾萨克森第 12–13 节" },              thesis: { en: "$1.5B eBay acquisition gave Musk $180M cash that funded SpaceX, Tesla, and SolarCity.",         zh: "eBay 15 亿美元收购，给了马斯克 1.8 亿美元现金，用于资助 SpaceX、特斯拉、SolarCity。" } },
  { id: "spacex",    name: { en: "SpaceX",          zh: "SpaceX" },          year: 2002, capImpact: 1.80,  color: "#f5a623", role: { en: "Propulsion · the mission company", zh: "推进 · 使命公司" },          chapters: { en: "Isaacson chs. 14–24, 33, 53–59, 95",  zh: "艾萨克森第 14–24、33、53–59、95 节" }, thesis: { en: "Returnable boosters. Mars as the existential mission. The clearest first-principles case study.", zh: "可返回的助推器。火星作为存在性使命。最清晰的第一性原理案例。" } },
  { id: "tesla",     name: { en: "Tesla",           zh: "特斯拉" },           year: 2004, capImpact: 1.20,  color: "#e87aaf", role: { en: "Energy storage · cars as software", zh: "储能 · 汽车作为软件" },     chapters: { en: "Isaacson chs. 21, 25, 31–32, 45–46, 50, 55", zh: "艾萨克森第 21、25、31–32、45–46、50、55 节" }, thesis: { en: "From Roadster to global volume. The production-hell case study. Now an AI company.",               zh: "从 Roadster 到全球量产。生产地狱案例。如今是一家 AI 公司。" } },
  { id: "boring",    name: { en: "Boring Co.",      zh: "Boring 公司" },     year: 2016, capImpact: 0.005, color: "#9b6dff", role: { en: "Tunneling · the side project",     zh: "钻隧 · 副业项目" },          chapters: { en: "Isaacson ch. 43",                     zh: "艾萨克森第 43 节" },                 thesis: { en: "First-principles applied to tunneling. Vegas Loop is operating; broader thesis unproven.",       zh: "把第一性原理应用于钻隧。拉斯维加斯环线运行中；更广命题未被证实。" } },
  { id: "neuralink", name: { en: "Neuralink",       zh: "Neuralink" },       year: 2016, capImpact: 0.005, color: "#cab8ff", role: { en: "Brain-machine bandwidth",           zh: "脑机带宽" },                chapters: { en: "Isaacson chs. 65–66",                 zh: "艾萨克森第 65–66 节" },              thesis: { en: "The hardware hedge against AI. First human implant 2024. Long path.",                             zh: "对 AI 的硬件对冲。2024 年首次人体植入。漫长之路。" } },
  { id: "twitter",   name: { en: "Twitter / X",     zh: "推特 / X" },        year: 2022, capImpact: 0.044, color: "#ff6b6b", role: { en: "Attention · the takeover",         zh: "注意力 · 接管" },            chapters: { en: "Isaacson chs. 81–95",                 zh: "艾萨克森第 81–95 节" },              thesis: { en: "$44B acquisition. 80% staff cut. The surge protocol applied to a public square.",                 zh: "440 亿美元收购。80% 裁员。狂飙协议被应用于一个公共广场。" } },
  { id: "xai",       name: { en: "xAI",             zh: "xAI" },             year: 2023, capImpact: 0.024, color: "#3d8bfd", role: { en: "AI · the contradiction",           zh: "AI · 矛盾" },                chapters: { en: "Isaacson ch. 94",                     zh: "艾萨克森第 94 节" },                 thesis: { en: "Found a competitor to OpenAI he co-founded. Grok built on Twitter data and Tesla compute.",       zh: "为他参与创立的 OpenAI 造一个竞争对手。Grok 建立在推特数据与特斯拉算力之上。" } },
];

// Deterministic Y-offsets so that clustered stars (2016×2) are visually separated
const Y_OFFSETS: Record<string, number> = {
  zip2: -30, paypal: 40, spacex: -50, tesla: 55,
  boring: -40, neuralink: 50, twitter: -20, xai: 30,
};
COMPANIES.forEach(c => { c.yOffset = Y_OFFSETS[c.id] ?? 0; });

const FLOWS: Flow[] = [
  // money flows (gold thick)
  { from: "zip2",      to: "paypal",    kind: "money" },
  { from: "paypal",    to: "spacex",    kind: "money" },
  { from: "paypal",    to: "tesla",     kind: "money" },
  { from: "tesla",     to: "twitter",   kind: "money" },
  // personnel flows (mint dashed)
  { from: "paypal",    to: "spacex",    kind: "personnel" },
  { from: "spacex",    to: "tesla",     kind: "personnel" },
  { from: "tesla",     to: "xai",       kind: "personnel" },
  // thematic (violet faint)
  { from: "spacex",    to: "twitter",   kind: "thematic" },
  { from: "tesla",     to: "neuralink", kind: "thematic" },
  { from: "neuralink", to: "xai",       kind: "thematic" },
];

// ─── SVG layout constants ─────────────────────────────────────────────────────

const SVG_W = 720;
const SVG_H = 480;
const PAD_L = 48;
const PAD_R = 32;
const PAD_T = 48;
const PAD_B = 72;
const YEAR_START = 1995;
const YEAR_END   = 2024;
const CHART_W = SVG_W - PAD_L - PAD_R;
const CHART_H = SVG_H - PAD_T - PAD_B;
const MID_Y   = PAD_T + CHART_H / 2;

function yearToX(year: number): number {
  return PAD_L + ((year - YEAR_START) / (YEAR_END - YEAR_START)) * CHART_W;
}

function companyToPoint(c: Company): { cx: number; cy: number; r: number } {
  const cx = yearToX(c.year);
  const cy = MID_Y + (c.yOffset ?? 0);
  // Radius: min 7 max 24, logarithmic
  const r = 7 + Math.log10(1 + c.capImpact * 10) * 14;
  return { cx, cy, r };
}

// ─── Flow style maps ──────────────────────────────────────────────────────────

const FLOW_STYLE: Record<FlowKind, { stroke: string; strokeWidth: number; dashArray: string; opacity: number }> = {
  money:     { stroke: "#f5a623", strokeWidth: 2.0, dashArray: "none",   opacity: 0.75 },
  personnel: { stroke: "#2fd4a8", strokeWidth: 1.5, dashArray: "5,4",    opacity: 0.65 },
  thematic:  { stroke: "#9b6dff", strokeWidth: 1.2, dashArray: "2,5",    opacity: 0.45 },
};

const LEGEND_LABELS: Record<FlowKind, Bi> = {
  money:     { en: "Money flow",     zh: "资金流动" },
  personnel: { en: "Personnel flow", zh: "人才流动" },
  thematic:  { en: "Thematic link",  zh: "主题关联" },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function FlowLine({
  flow,
  positions,
  active,
}: {
  flow: Flow;
  positions: Map<string, { cx: number; cy: number; r: number }>;
  active: string | null;
}) {
  const from = positions.get(flow.from);
  const to   = positions.get(flow.to);
  if (!from || !to) return null;

  const style = FLOW_STYLE[flow.kind];
  const isHighlighted = active === flow.from || active === flow.to;
  const opacity = active
    ? isHighlighted ? Math.min(style.opacity + 0.25, 1) : style.opacity * 0.25
    : style.opacity;

  // Curved path via cubic bezier
  const dx = to.cx - from.cx;
  const cp1x = from.cx + dx * 0.35;
  const cp2x = to.cx   - dx * 0.35;
  const vBend = flow.kind === "thematic" ? -28 : flow.kind === "personnel" ? 18 : 0;
  const cp1y = from.cy + vBend;
  const cp2y = to.cy   + vBend;

  const d = `M${from.cx},${from.cy} C${cp1x},${cp1y} ${cp2x},${cp2y} ${to.cx},${to.cy}`;

  return (
    <path
      d={d}
      fill="none"
      stroke={style.stroke}
      strokeWidth={style.strokeWidth}
      strokeDasharray={style.dashArray === "none" ? undefined : style.dashArray}
      opacity={opacity}
      style={{ transition: "opacity 0.25s" }}
    />
  );
}

function StarNode({
  company,
  pos,
  active,
  hovered,
  twinkleFactor,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: {
  company: Company;
  pos: { cx: number; cy: number; r: number };
  active: string | null;
  hovered: string | null;
  twinkleFactor: number;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  const isSelected = active === company.id;
  const isHovered  = hovered === company.id;
  const isActive   = isSelected || isHovered;
  const dimmed     = active !== null && !isSelected;

  const glowR  = pos.r * (1.8 + twinkleFactor * 0.4);
  const baseOp = dimmed ? 0.28 : 1;

  return (
    <g
      transform={`translate(${pos.cx},${pos.cy})`}
      style={{ cursor: "pointer", transition: "opacity 0.25s", opacity: baseOp }}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      role="button"
      aria-label={company.name.en}
    >
      {/* Outer glow */}
      <circle
        r={glowR}
        fill={company.color}
        opacity={isActive ? 0.18 : 0.07 + twinkleFactor * 0.05}
        style={{ transition: "opacity 0.3s, r 0.3s" }}
      />
      {/* Main star body */}
      <circle
        r={isActive ? pos.r * 1.15 : pos.r}
        fill={company.color}
        opacity={0.92}
        style={{ transition: "r 0.2s" }}
      />
      {/* Highlight ring when selected */}
      {isSelected && (
        <circle
          r={pos.r * 1.35}
          fill="none"
          stroke={company.color}
          strokeWidth={1.5}
          opacity={0.7}
        />
      )}
      {/* Name label */}
      <text
        y={pos.r + 14}
        textAnchor="middle"
        fontSize={10}
        fontFamily="'JetBrains Mono', monospace"
        fill={isActive ? company.color : "#8c95a8"}
        style={{ transition: "fill 0.2s", pointerEvents: "none" }}
      >
        {company.name.en}
      </text>
      {/* Year label (small, below name) */}
      <text
        y={pos.r + 25}
        textAnchor="middle"
        fontSize={8}
        fontFamily="'JetBrains Mono', monospace"
        fill="#596174"
        style={{ pointerEvents: "none" }}
      >
        {company.year}
      </text>
    </g>
  );
}

// ─── Legend ───────────────────────────────────────────────────────────────────

function Legend({ lang }: { lang: "en" | "zh" }) {
  const kinds: FlowKind[] = ["money", "personnel", "thematic"];
  return (
    <g transform={`translate(${PAD_L + 4}, ${SVG_H - PAD_B + 16})`}>
      <rect x={-6} y={-10} width={220} height={52} rx={4}
        fill="#10131b" fillOpacity={0.85} stroke="#232a3b" strokeWidth={0.8} />
      {kinds.map((k, i) => {
        const s = FLOW_STYLE[k];
        const label = LEGEND_LABELS[k][lang];
        const y = i * 16;
        return (
          <g key={k} transform={`translate(0, ${y})`}>
            <line x1={0} y1={4} x2={28} y2={4}
              stroke={s.stroke} strokeWidth={s.strokeWidth + 0.5}
              strokeDasharray={s.dashArray === "none" ? undefined : s.dashArray}
              opacity={s.opacity + 0.15}
            />
            <text x={34} y={8} fontSize={9}
              fontFamily="'JetBrains Mono', monospace"
              fill="#8c95a8">
              {label}
            </text>
          </g>
        );
      })}
    </g>
  );
}

// ─── Timeline axis ────────────────────────────────────────────────────────────

function TimelineAxis() {
  const ticks: number[] = [];
  for (let y = YEAR_START; y <= YEAR_END; y += 5) ticks.push(y);

  return (
    <g>
      {/* Axis line */}
      <line
        x1={PAD_L} y1={MID_Y} x2={SVG_W - PAD_R} y2={MID_Y}
        stroke="#232a3b" strokeWidth={1}
      />
      {ticks.map(y => {
        const x = yearToX(y);
        return (
          <g key={y}>
            <line x1={x} y1={MID_Y - 4} x2={x} y2={MID_Y + 4} stroke="#333c52" strokeWidth={1} />
            <text x={x} y={MID_Y + 15} textAnchor="middle" fontSize={8.5}
              fontFamily="'JetBrains Mono', monospace" fill="#596174">
              {y}
            </text>
          </g>
        );
      })}
    </g>
  );
}

// ─── Detail panel ─────────────────────────────────────────────────────────────

function DetailPanel({ company }: { company: Company | null }) {
  const { lang } = useLang();

  if (!company) {
    return (
      <div className="flex h-full min-h-[160px] items-center justify-center rounded-lg border border-ink-700 bg-ink-900/60 p-5">
        <p className="label-mono text-ghost-300/50 text-center text-xs">
          {lang === "en" ? "Select a company to see details" : "选择一家公司查看详情"}
        </p>
      </div>
    );
  }

  const impactStr = company.capImpact >= 1
    ? `$${company.capImpact.toFixed(1)}B`
    : `$${(company.capImpact * 1000).toFixed(0)}M`;

  return (
    <div className="rounded-lg border border-ink-700 bg-ink-900/80 p-5 space-y-3">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div
          className="mt-1 h-3 w-3 flex-none rounded-full"
          style={{ backgroundColor: company.color, boxShadow: `0 0 8px ${company.color}88` }}
        />
        <div>
          <h3 className="display text-sm font-semibold text-ghost-50 leading-tight">
            <T v={company.name} />
          </h3>
          <p className="label-mono text-xs" style={{ color: company.color }}>
            <T v={company.role} />
          </p>
        </div>
      </div>

      <div className="rule-signal" />

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <p className="label-mono text-ghost-300/60 text-[0.65rem] uppercase tracking-wider mb-0.5">
            {lang === "en" ? "Founded" : "成立年份"}
          </p>
          <p className="font-mono text-xs text-ghost-100">{company.year}</p>
        </div>
        <div>
          <p className="label-mono text-ghost-300/60 text-[0.65rem] uppercase tracking-wider mb-0.5">
            {lang === "en" ? "Capital Impact" : "资本影响"}
          </p>
          <p className="font-mono text-xs text-ghost-100">{impactStr}</p>
        </div>
        <div className="col-span-2">
          <p className="label-mono text-ghost-300/60 text-[0.65rem] uppercase tracking-wider mb-0.5">
            {lang === "en" ? "In Isaacson" : "艾萨克森传记"}
          </p>
          <p className="font-mono text-xs text-ghost-200">
            <T v={company.chapters} />
          </p>
        </div>
      </div>

      {/* Thesis */}
      <div className="rounded bg-ink-800/80 px-3 py-2.5">
        <p className="label-mono text-ghost-300/60 text-[0.65rem] uppercase tracking-wider mb-1">
          {lang === "en" ? "Thesis" : "核心论点"}
        </p>
        <p className="text-xs leading-relaxed text-ghost-200">
          <T v={company.thesis} />
        </p>
      </div>
    </div>
  );
}

// ─── Company picker ───────────────────────────────────────────────────────────

function CompanyPicker({
  active,
  onSelect,
}: {
  active: string | null;
  onSelect: (id: string) => void;
}) {
  const { lang } = useLang();
  return (
    <div className="space-y-1">
      <p className="label-mono text-ghost-300/50 text-[0.65rem] uppercase tracking-wider px-1 mb-2">
        {lang === "en" ? "Companies" : "公司"}
      </p>
      {COMPANIES.map(c => (
        <button
          key={c.id}
          onClick={() => onSelect(c.id)}
          className={`
            w-full flex items-center gap-2.5 rounded px-3 py-1.5 text-left
            transition-colors duration-150
            ${active === c.id
              ? "bg-ink-700 border border-ink-600"
              : "border border-transparent hover:bg-ink-800"}
          `}
        >
          <span
            className="h-2 w-2 flex-none rounded-full"
            style={{
              backgroundColor: c.color,
              boxShadow: active === c.id ? `0 0 6px ${c.color}` : "none",
            }}
          />
          <span className={`text-xs font-mono ${active === c.id ? "text-ghost-50" : "text-ghost-300"}`}>
            {t(c.name, lang)}
          </span>
          <span className="ml-auto font-mono text-[0.6rem] text-ghost-300/40">{c.year}</span>
        </button>
      ))}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function CompanyConstellation() {
  const { lang } = useLang();
  const [activeId, setActiveId]   = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  // Twinkling: array of per-company phase offsets
  const [twinkle, setTwinkle]     = useState<Record<string, number>>({});
  const rafRef = useRef<number | null>(null);
  const t0Ref  = useRef<number>(0);

  // Deterministic phase seeds per company
  const phaseSeeds = useRef<Record<string, number>>(
    Object.fromEntries(COMPANIES.map((c, i) => [c.id, (i * 1.618) % (Math.PI * 2)]))
  );

  // Compute SVG positions once
  const positions = new Map<string, { cx: number; cy: number; r: number }>(
    COMPANIES.map(c => [c.id, companyToPoint(c)])
  );

  const animate = useCallback((ts: number) => {
    if (!t0Ref.current) t0Ref.current = ts;
    const elapsed = (ts - t0Ref.current) / 1000;
    const next: Record<string, number> = {};
    COMPANIES.forEach(c => {
      const phase = phaseSeeds.current[c.id];
      // Slow 0–1 pulse
      next[c.id] = (Math.sin(elapsed * 0.6 + phase) + 1) / 2;
    });
    setTwinkle(next);
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  const handleSelect = (id: string) => {
    setActiveId(prev => (prev === id ? null : id));
  };

  const activeCompany = activeId ? COMPANIES.find(c => c.id === activeId) ?? null : null;

  return (
    <section className="space-y-4">
      {/* Section heading */}
      <div>
        <h2 className="display text-xl font-semibold text-ghost-50">
          <T v={{ en: "Company Constellation", zh: "公司星图" }} />
        </h2>
        <p className="text-xs text-ghost-300 mt-1 max-w-xl">
          <T v={{
            en: "Eight companies, three types of flow. Size = capital impact. Click any star or name to explore.",
            zh: "八家公司，三类流动。大小 = 资本影响力。点击星点或名称深入了解。",
          }} />
        </p>
      </div>

      {/* Main grid: constellation left, sidebar right */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">

        {/* ── Constellation SVG ── */}
        <div className="rounded-xl border border-ink-700 bg-ink-950/90 overflow-hidden"
             style={{ boxShadow: "inset 0 1px 0 rgba(168,211,255,0.04), 0 0 40px -16px rgba(0,0,0,0.8)" }}>
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            width="100%"
            height="auto"
            aria-label="Musk company constellation"
            style={{ display: "block" }}
          >
            {/* Subtle background grid lines */}
            {[1998, 2004, 2010, 2016, 2022].map(y => (
              <line key={y}
                x1={yearToX(y)} y1={PAD_T}
                x2={yearToX(y)} y2={SVG_H - PAD_B}
                stroke="#181d29" strokeWidth={0.8}
              />
            ))}

            {/* Timeline axis */}
            <TimelineAxis />

            {/* Flow lines (drawn behind stars) */}
            {FLOWS.map((f, i) => (
              <FlowLine
                key={i}
                flow={f}
                positions={positions}
                active={hoveredId ?? activeId}
              />
            ))}

            {/* Stars */}
            {COMPANIES.map(c => (
              <StarNode
                key={c.id}
                company={c}
                pos={positions.get(c.id)!}
                active={activeId}
                hovered={hoveredId}
                twinkleFactor={twinkle[c.id] ?? 0}
                onClick={() => handleSelect(c.id)}
                onMouseEnter={() => setHoveredId(c.id)}
                onMouseLeave={() => setHoveredId(null)}
              />
            ))}

            {/* Legend */}
            <Legend lang={lang} />
          </svg>
        </div>

        {/* ── Right sidebar ── */}
        <div className="flex flex-col gap-4">
          <CompanyPicker active={activeId} onSelect={handleSelect} />
          <DetailPanel company={activeCompany} />
        </div>
      </div>
    </section>
  );
}
