"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useLang, T, t } from "./lang";

// ── Types ────────────────────────────────────────────────────────────────────

type Bi = { en: string; zh: string };

interface BreakdownItem {
  name: Bi;
  value: number;
  color: string;
}

interface Target {
  id: string;
  name: Bi;
  marketPrice: number;
  unit: Bi;
  breakdown: BreakdownItem[];
  rawTotal: number;
  idiotIndex: number;
  conclusion: Bi;
}

// ── Data ─────────────────────────────────────────────────────────────────────

const TARGETS: Target[] = [
  {
    id: "rocket",
    name: { en: "Rocket cost · Falcon 1 era", zh: "火箭成本 · 猎鹰 1 时期" },
    marketPrice: 60_000_000,
    unit: { en: "USD per launch", zh: "美元/发射" },
    breakdown: [
      { name: { en: "Aluminum alloy",  zh: "铝合金" },        value: 350_000, color: "#3d8bfd" },
      { name: { en: "Copper",           zh: "铜" },            value: 80_000,  color: "#e87aaf" },
      { name: { en: "Titanium",         zh: "钛" },            value: 220_000, color: "#cab8ff" },
      { name: { en: "Carbon fiber",     zh: "碳纤维" },        value: 180_000, color: "#9b6dff" },
      { name: { en: "Kerosene / LOX",   zh: "煤油 / 液氧" },  value: 200_000, color: "#f5a623" },
      { name: { en: "Electronics",      zh: "电子元件" },      value: 150_000, color: "#2fd4a8" },
    ],
    rawTotal: 1_180_000,
    idiotIndex: 50.8,
    conclusion: {
      en: "Found a company. (Isaacson ch. 14)",
      zh: "创办一家公司。（艾萨克森第 14 节）",
    },
  },
  {
    id: "battery",
    name: { en: "Battery pack · Tesla 2008", zh: "电池组 · 特斯拉 2008" },
    marketPrice: 600,
    unit: { en: "USD per kWh", zh: "美元/千瓦时" },
    breakdown: [
      { name: { en: "Lithium carbonate",  zh: "碳酸锂" },          value: 12, color: "#cab8ff" },
      { name: { en: "Cobalt",             zh: "钴" },               value: 28, color: "#9b6dff" },
      { name: { en: "Nickel",             zh: "镍" },               value: 15, color: "#2fd4a8" },
      { name: { en: "Manganese",          zh: "锰" },               value: 6,  color: "#e87aaf" },
      { name: { en: "Aluminum",           zh: "铝" },               value: 9,  color: "#3d8bfd" },
      { name: { en: "Polymer & graphite", zh: "聚合物与石墨" },     value: 10, color: "#f5a623" },
    ],
    rawTotal: 80,
    idiotIndex: 7.5,
    conclusion: {
      en: "Pursue the ratio: integrate, scale, integrate again. (Gigafactory; 4680 cells)",
      zh: "追那个比率：整合、放大、再整合。（吉佳工厂；4680 电芯）",
    },
  },
  {
    id: "tunnel",
    name: { en: "Tunnel cost · 2016 era", zh: "隧道成本 · 2016 时期" },
    marketPrice: 1_000_000_000,
    unit: { en: "USD per mile", zh: "美元/英里" },
    breakdown: [
      { name: { en: "Borer machine (amort.)",  zh: "钻机（摊销）" },  value: 20_000_000, color: "#3d8bfd" },
      { name: { en: "Concrete segments",       zh: "混凝土管片" },    value: 25_000_000, color: "#777a9e" },
      { name: { en: "Power & fuel",            zh: "电力与燃料" },    value: 5_000_000,  color: "#f5a623" },
      { name: { en: "Crew (continuous)",       zh: "班组（连续）" },  value: 40_000_000, color: "#9b6dff" },
      { name: { en: "Spoil disposal",          zh: "弃土处置" },      value: 10_000_000, color: "#2fd4a8" },
      { name: { en: "Materials & overhead",    zh: "材料与杂费" },    value: 30_000_000, color: "#cab8ff" },
    ],
    rawTotal: 130_000_000,
    idiotIndex: 7.7,
    conclusion: {
      en: "Boring Co. Not yet validated; Isaacson cautious about the verdict.",
      zh: "Boring 公司。尚未被证实；艾萨克森对裁决谨慎。",
    },
  },
];

// ── Formatters ────────────────────────────────────────────────────────────────

function fmt(n: number): string {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000)     return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)         return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n.toFixed(0)}`;
}

function fmtFull(n: number): string {
  return "$" + n.toLocaleString("en-US");
}

// ── SVG Viz ───────────────────────────────────────────────────────────────────

const SVG_W = 580;
const SVG_H = 440;
const BAR_MAX_H = 340;
const BAR_W = 80;
const LEFT_X = 70;
const RIGHT_X = 420;
const BAR_BOTTOM_Y = 390;

interface AnimState {
  marketH: number;
  rawH: number;
  segments: { y: number; h: number; color: string }[];
}

function buildState(target: Target): AnimState {
  const marketH = BAR_MAX_H;
  const ratio = target.rawTotal / target.marketPrice;
  const rawH = Math.max(4, Math.round(BAR_MAX_H * ratio));

  const total = target.breakdown.reduce((s, b) => s + b.value, 0);
  let cursor = 0;
  const segments = target.breakdown.map((b) => {
    const h = Math.round(BAR_MAX_H * (b.value / total));
    const seg = { y: BAR_BOTTOM_Y - rawH + cursor, h, color: b.color };
    cursor += h;
    return seg;
  });
  return { marketH, rawH, segments };
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

interface VizProps {
  target: Target;
}

function DecompViz({ target }: VizProps) {
  const { lang } = useLang();

  const animRef = useRef<AnimState>(buildState(target));
  const fromRef = useRef<AnimState>(buildState(target));
  const toRef   = useRef<AnimState>(buildState(target));
  const tRef    = useRef<number>(1);
  const rafRef  = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  const [display, setDisplay] = useState<AnimState>(buildState(target));
  const DURATION = 600;

  const tick = useCallback((now: number) => {
    if (startRef.current === null) startRef.current = now;
    const elapsed = now - startRef.current;
    tRef.current = Math.min(elapsed / DURATION, 1);
    const p = tRef.current;
    // ease-out cubic
    const ease = 1 - Math.pow(1 - p, 3);

    const from = fromRef.current;
    const to   = toRef.current;

    const next: AnimState = {
      marketH: lerp(from.marketH, to.marketH, ease),
      rawH:    lerp(from.rawH,    to.rawH,    ease),
      segments: to.segments.map((seg, i) => {
        const f = from.segments[i] ?? seg;
        return {
          y:     lerp(f.y, seg.y, ease),
          h:     lerp(f.h, seg.h, ease),
          color: seg.color,
        };
      }),
    };

    animRef.current = next;
    setDisplay({ ...next });

    if (p < 1) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      rafRef.current = null;
      startRef.current = null;
    }
  }, []);

  useEffect(() => {
    const next = buildState(target);
    fromRef.current = animRef.current;
    toRef.current   = next;
    startRef.current = null;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [target, tick]);

  const { marketH, rawH, segments } = display;
  const marketTop = BAR_BOTTOM_Y - marketH;
  const rawTop    = BAR_BOTTOM_Y - rawH;
  const midX      = (LEFT_X + BAR_W / 2 + RIGHT_X + BAR_W / 2) / 2;

  const gapArrowY1 = marketTop + 12;
  const gapArrowY2 = rawTop - 12;
  const gapMidY    = (gapArrowY1 + gapArrowY2) / 2;

  return (
    <svg
      viewBox={`0 0 ${SVG_W} ${SVG_H}`}
      width="100%"
      className="overflow-visible"
      aria-label="First-principles cost decomposition"
    >
      {/* Background grid lines */}
      {[0.25, 0.5, 0.75, 1].map((frac) => {
        const y = BAR_BOTTOM_Y - BAR_MAX_H * frac;
        return (
          <line
            key={frac}
            x1={0} y1={y} x2={SVG_W} y2={y}
            stroke="rgba(168,211,255,0.07)" strokeWidth={1}
          />
        );
      })}

      {/* Market price bar */}
      <rect
        x={LEFT_X} y={marketTop}
        width={BAR_W} height={marketH}
        rx={4}
        fill="rgba(61,139,253,0.18)"
        stroke="rgba(61,139,253,0.55)"
        strokeWidth={1.5}
      />
      {/* Market bar shimmer top edge */}
      <rect x={LEFT_X} y={marketTop} width={BAR_W} height={3} rx={1}
        fill="rgba(111,178,255,0.7)" />

      {/* Market price label */}
      <text x={LEFT_X + BAR_W / 2} y={marketTop - 14}
        textAnchor="middle" fill="#6fb2ff" fontSize={11} fontFamily="JetBrains Mono"
        letterSpacing="0.06em" fontWeight={600}>
        MARKET
      </text>
      <text x={LEFT_X + BAR_W / 2} y={marketTop - 2}
        textAnchor="middle" fill="#a8d3ff" fontSize={11} fontFamily="JetBrains Mono">
        {fmt(target.marketPrice)}
      </text>

      {/* Raw materials breakdown bar (right) — stacked segments */}
      {segments.map((seg, i) => (
        <rect
          key={i}
          x={RIGHT_X} y={seg.y}
          width={BAR_W} height={Math.max(1, seg.h)}
          fill={seg.color}
          opacity={0.82}
        />
      ))}
      {/* Outline */}
      <rect
        x={RIGHT_X} y={rawTop}
        width={BAR_W} height={rawH}
        rx={2}
        fill="none"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth={1}
      />
      {/* Top shimmer */}
      <rect x={RIGHT_X} y={rawTop} width={BAR_W} height={3} rx={1}
        fill="rgba(255,255,255,0.4)" />

      {/* Raw label */}
      <text x={RIGHT_X + BAR_W / 2} y={rawTop - 14}
        textAnchor="middle" fill="#9bf0d8" fontSize={11} fontFamily="JetBrains Mono"
        letterSpacing="0.06em" fontWeight={600}>
        RAW
      </text>
      <text x={RIGHT_X + BAR_W / 2} y={rawTop - 2}
        textAnchor="middle" fill="#9bf0d8" fontSize={11} fontFamily="JetBrains Mono">
        {fmt(target.rawTotal)}
      </text>

      {/* Breakdown item labels to the right */}
      {segments.map((seg, i) => {
        const item = target.breakdown[i];
        if (!item) return null;
        const cy = seg.y + seg.h / 2;
        return (
          <g key={`label-${i}`}>
            <line
              x1={RIGHT_X + BAR_W} y1={cy}
              x2={RIGHT_X + BAR_W + 10} y2={cy}
              stroke={seg.color} strokeWidth={1} opacity={0.6}
            />
            <text
              x={RIGHT_X + BAR_W + 14} y={cy + 4}
              fill={seg.color} fontSize={10}
              fontFamily="JetBrains Mono"
            >
              {t(item.name, lang)} · {fmt(item.value)}
            </text>
          </g>
        );
      })}

      {/* Gap arrow / connector */}
      {gapArrowY2 > gapArrowY1 + 20 && (
        <g>
          <line
            x1={midX} y1={gapArrowY1}
            x2={midX} y2={gapArrowY2}
            stroke="rgba(245,166,35,0.55)"
            strokeWidth={1.5}
            strokeDasharray="4 5"
          />
          {/* arrowheads */}
          <polygon
            points={`${midX},${gapArrowY1 - 6} ${midX - 5},${gapArrowY1 + 4} ${midX + 5},${gapArrowY1 + 4}`}
            fill="rgba(245,166,35,0.6)"
          />
          <polygon
            points={`${midX},${gapArrowY2 + 6} ${midX - 5},${gapArrowY2 - 4} ${midX + 5},${gapArrowY2 - 4}`}
            fill="rgba(245,166,35,0.6)"
          />
          {/* Idiot index badge */}
          <rect
            x={midX - 44} y={gapMidY - 14}
            width={88} height={28}
            rx={5}
            fill="rgba(15,19,29,0.88)"
            stroke="rgba(245,166,35,0.5)"
            strokeWidth={1}
          />
          <text x={midX} y={gapMidY + 5}
            textAnchor="middle" fill="#ffbe52"
            fontSize={12} fontFamily="JetBrains Mono" fontWeight={700}>
            {target.idiotIndex.toFixed(1)}× markup
          </text>
        </g>
      )}

      {/* Bottom axis */}
      <line x1={20} y1={BAR_BOTTOM_Y + 4} x2={SVG_W - 20} y2={BAR_BOTTOM_Y + 4}
        stroke="rgba(168,211,255,0.14)" strokeWidth={1} />

      {/* Column labels at bottom */}
      <text x={LEFT_X + BAR_W / 2} y={BAR_BOTTOM_Y + 20}
        textAnchor="middle" fill="#596174" fontSize={10} fontFamily="JetBrains Mono"
        letterSpacing="0.1em">
        {lang === "en" ? "MARKET" : "市价"}
      </text>
      <text x={RIGHT_X + BAR_W / 2} y={BAR_BOTTOM_Y + 20}
        textAnchor="middle" fill="#596174" fontSize={10} fontFamily="JetBrains Mono"
        letterSpacing="0.1em">
        {lang === "en" ? "MATERIALS" : "原材料"}
      </text>
    </svg>
  );
}

// ── Sidebar ────────────────────────────────────────────────────────────────────

interface SidebarProps {
  target: Target;
}

function Sidebar({ target }: SidebarProps) {
  const { lang } = useLang();

  return (
    <div className="flex flex-col gap-4">
      {/* Target name */}
      <div>
        <p className="label-mono mb-1">target</p>
        <h3 className="display text-ghost-50 text-lg leading-snug">
          <T v={target.name} />
        </h3>
        <p className="text-ghost-300 text-sm mt-0.5">
          <T v={target.unit} />
        </p>
      </div>

      <div className="h-px rule-signal" />

      {/* Price figures */}
      <div className="grid grid-cols-2 gap-3">
        <div className="holo rounded-lg p-3">
          <p className="label-mono mb-1 text-ghost-300">{lang === "en" ? "market" : "市价"}</p>
          <p className="display text-signal-400 text-base tnum">
            {fmt(target.marketPrice)}
          </p>
        </div>
        <div className="holo rounded-lg p-3">
          <p className="label-mono mb-1 text-ghost-300">{lang === "en" ? "raw mat." : "原材料"}</p>
          <p className="display text-mint-400 text-base tnum">
            {fmt(target.rawTotal)}
          </p>
        </div>
      </div>

      {/* Idiot index — hero callout */}
      <div className="holo rounded-xl p-4 text-center"
        style={{ boxShadow: "0 0 40px -16px rgba(245,166,35,0.5), inset 0 1px 0 rgba(255,190,82,0.08)" }}>
        <p className="label-mono mb-1 text-amber-300">idiot index</p>
        <p className="display text-5xl font-black tnum pulse"
          style={{ color: "#f5a623", textShadow: "0 0 32px rgba(245,166,35,0.65)" }}>
          {target.idiotIndex.toFixed(1)}
          <span className="text-2xl text-amber-400">×</span>
        </p>
        <p className="text-ghost-300 text-xs mt-1 tnum">
          {fmtFull(target.marketPrice)} ÷ {fmtFull(target.rawTotal)}
        </p>
      </div>

      {/* Breakdown list */}
      <div className="holo rounded-xl p-4">
        <p className="label-mono mb-3">{lang === "en" ? "breakdown" : "成本明细"}</p>
        <ul className="space-y-2">
          {target.breakdown.map((item, i) => {
            const pct = ((item.value / target.rawTotal) * 100).toFixed(0);
            return (
              <li key={i} className="flex items-center gap-2">
                <span
                  className="block w-2.5 h-2.5 rounded-sm flex-shrink-0"
                  style={{ background: item.color, boxShadow: `0 0 6px ${item.color}88` }}
                />
                <span className="text-ghost-200 text-xs flex-1 truncate">
                  <T v={item.name} />
                </span>
                <span className="mono text-xs tnum" style={{ color: item.color }}>
                  {fmt(item.value)}
                </span>
                <span className="mono text-xs text-ghost-500 tnum w-8 text-right">
                  {pct}%
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-3 pt-3 border-t border-ghost-700/30 flex justify-between">
          <span className="label-mono text-ghost-400">{lang === "en" ? "total" : "合计"}</span>
          <span className="mono text-mint-400 text-sm tnum">{fmt(target.rawTotal)}</span>
        </div>
      </div>

      {/* Musk's conclusion */}
      <div className="holo rounded-xl p-4"
        style={{ borderColor: "rgba(155,109,255,0.22)" }}>
        <p className="label-mono mb-2 text-iris-300">
          {lang === "en" ? "conclusion" : "结论"}
        </p>
        <p className={`text-ghost-100 text-sm leading-relaxed ${lang === "zh" ? "zh" : ""}`}>
          {t(target.conclusion, lang)}
        </p>
      </div>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────

export default function FirstPrinciplesDecomp() {
  const { lang } = useLang();
  const [activeId, setActiveId] = useState<string>(TARGETS[0].id);

  const target = TARGETS.find((t) => t.id === activeId) ?? TARGETS[0];

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      {/* Section header */}
      <div className="mb-10">
        <p className="label-mono mb-3 text-amber-400">
          {lang === "en" ? "first-principles decomposition" : "第一性原理分解"}
        </p>
        <h2 className="display text-3xl text-ghost-50 mb-3">
          {lang === "en"
            ? "The Idiot Index"
            : "愚蠢指数"}
        </h2>
        <p className={`text-ghost-300 text-base max-w-2xl leading-relaxed ${lang === "zh" ? "zh" : ""}`}>
          {lang === "en"
            ? "Strip a product to its raw materials. Divide market price by input cost. The ratio reveals the manufacturing gap — and the opportunity."
            : "将产品还原为原材料。用市价除以输入成本，所得比率揭示制造差距，也指向机会。"}
        </p>
      </div>

      <div className="h-px rule-signal mb-10" />

      {/* Target tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {TARGETS.map((tgt) => {
          const active = tgt.id === activeId;
          return (
            <button
              key={tgt.id}
              onClick={() => setActiveId(tgt.id)}
              className={`px-4 py-2 rounded-lg text-sm transition-all duration-200 border font-mono ${
                active
                  ? "bg-signal-500/20 border-signal-500/60 text-signal-300 shadow-glow"
                  : "bg-ink-800 border-ghost-700/20 text-ghost-300 hover:border-signal-500/30 hover:text-signal-400"
              }`}
            >
              <span className={lang === "zh" ? "zh" : ""}>{t(tgt.name, lang)}</span>
            </button>
          );
        })}
      </div>

      {/* Viz + sidebar grid */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* SVG visualization */}
        <div className="holo rounded-2xl p-6 grid-bg min-h-[460px] flex items-center justify-center">
          <DecompViz target={target} />
        </div>

        {/* Sidebar */}
        <div className="min-w-0">
          <Sidebar target={target} />
        </div>
      </div>

      {/* Caveat */}
      <div className="mt-8 holo rounded-xl px-5 py-4 max-w-3xl"
        style={{ borderColor: "rgba(168,211,255,0.07)" }}>
        <p className="label-mono mb-2 text-ghost-500">note</p>
        <p className="text-ghost-500 text-xs leading-relaxed mb-1">
          Numbers are approximate decompositions from public sources, used pedagogically.
          Isaacson treats first-principles thinking as method and posture, not exact accounting.
          The point is the ratio.
        </p>
        <p className="zh text-ghost-500 text-xs leading-relaxed">
          数字是源自公开来源的近似分解，用于教学。艾萨克森把第一性原理视为方法与姿态，而非精确核算。要点在于比率。
        </p>
      </div>
    </section>
  );
}
