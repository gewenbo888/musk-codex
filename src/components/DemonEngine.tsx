"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { T, useLang } from "./lang";

// ─── layout constants ────────────────────────────────────────────────────────
const W = 600;
const H = 420;

// box definitions: id, label, x, y, w, h, accent
type Box = {
  id: string;
  en: string;
  zh: string;
  captionEn: string;
  captionZh: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
};

const BOXES: Box[] = [
  {
    id: "trauma",
    en: "Pretoria / Errol",
    zh: "普勒托利亚 / 埃罗尔",
    captionEn: "Childhood trauma",
    captionZh: "童年创伤",
    x: 20, y: 30, w: 140, h: 72,
    color: "#9b6dff",
  },
  {
    id: "drive",
    en: "Drive",
    zh: "驱动力",
    captionEn: "Tolerance for chaos",
    captionZh: "对混乱的容忍",
    x: 230, y: 30, w: 140, h: 72,
    color: "#f5a623",
  },
  {
    id: "output",
    en: "Engineering output",
    zh: "工程产出",
    captionEn: "Visible breakthroughs",
    captionZh: "可见的突破",
    x: 440, y: 30, w: 140, h: 72,
    color: "#3d8bfd",
  },
  {
    id: "impact",
    en: "Civilizational impact",
    zh: "文明级影响",
    captionEn: "EV · launch · broadband",
    captionZh: "电动化 · 发射 · 宽带",
    x: 440, y: 200, w: 140, h: 72,
    color: "#2fd4a8",
  },
  {
    id: "cost",
    en: "Relational cost",
    zh: "关系代价",
    captionEn: "Marriages · employees",
    captionZh: "婚姻 · 员工",
    x: 230, y: 200, w: 140, h: 72,
    color: "#ff6b6b",
  },
];

// Arrow paths: from box edge → to box edge (x1,y1,x2,y2)
type Arrow = {
  id: string;
  x1: number; y1: number;
  x2: number; y2: number;
  // optional midpoint for elbow routing
  mx?: number; my?: number;
  color: string;
  label?: { en: string; zh: string };
  isFeedback?: boolean;
};

const ARROWS: Arrow[] = [
  // trauma → drive (horizontal right)
  {
    id: "a-td",
    x1: 160, y1: 66, x2: 230, y2: 66,
    color: "#cab8ff",
  },
  // drive → output (horizontal right)
  {
    id: "a-do",
    x1: 370, y1: 66, x2: 440, y2: 66,
    color: "#f5a623",
  },
  // output → impact (vertical down)
  {
    id: "a-oi",
    x1: 510, y1: 102, x2: 510, y2: 200,
    color: "#3d8bfd",
  },
  // output → cost (diagonal: output center-bottom → cost top-right)
  {
    id: "a-oc",
    x1: 510, y1: 102, x2: 370, y2: 210,
    color: "#ff6b6b",
  },
  // impact → cost (horizontal left)
  {
    id: "a-ic",
    x1: 440, y1: 236, x2: 370, y2: 236,
    color: "#2fd4a8",
  },
  // cost → drive feedback (elbow: up then right—actually left then up)
  {
    id: "a-feedback",
    x1: 230, y1: 236, x2: 300, y2: 102,
    mx: 190, my: 180,
    color: "#ff6b6b",
    label: { en: "demon mode", zh: "恶魔模式" },
    isFeedback: true,
  },
];

// ─── particle type ────────────────────────────────────────────────────────────
type Particle = {
  arrowId: string;
  t: number; // 0..1 position along arrow
  speed: number;
};

// ─── helpers ─────────────────────────────────────────────────────────────────
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function arrowPoint(a: Arrow, t: number): [number, number] {
  if (a.mx !== undefined && a.my !== undefined) {
    // elbow: two segments
    const t0 = 0.5;
    if (t < t0) {
      const s = t / t0;
      return [lerp(a.x1, a.mx, s), lerp(a.y1, a.my, s)];
    } else {
      const s = (t - t0) / t0;
      return [lerp(a.mx, a.x2, s), lerp(a.my, a.y2, s)];
    }
  }
  return [lerp(a.x1, a.x2, t), lerp(a.y1, a.y2, t)];
}

// ─── main component ───────────────────────────────────────────────────────────
export default function DemonEngine() {
  const { lang } = useLang();
  const [intensity, setIntensity] = useState(0.5);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const intensityRef = useRef(intensity);

  // keep ref in sync so rAF can read latest
  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  // ── seeding particles ──────────────────────────────────────────────────────
  useEffect(() => {
    const particles: Particle[] = [];
    ARROWS.forEach((a) => {
      const count = a.isFeedback ? 2 : 3;
      for (let i = 0; i < count; i++) {
        particles.push({ arrowId: a.id, t: i / count, speed: 0.003 + Math.random() * 0.002 });
      }
    });
    particlesRef.current = particles;
  }, []);

  // ── animation loop ─────────────────────────────────────────────────────────
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const iv = intensityRef.current;

    ctx.clearRect(0, 0, W, H);

    // Update particles
    particlesRef.current = particlesRef.current.map((p) => {
      const arrow = ARROWS.find((a) => a.id === p.arrowId);
      if (!arrow) return p;
      const speedMult = 0.4 + iv * 2.4;
      let t = p.t + p.speed * speedMult;
      if (t > 1) t -= 1;
      return { ...p, t };
    });

    // Draw arrows
    ARROWS.forEach((a) => {
      const baseWidth = 1.5 + iv * 3;
      const alpha = 0.3 + iv * 0.55;

      ctx.save();
      ctx.strokeStyle = hexAlpha(a.color, alpha);
      ctx.lineWidth = a.isFeedback ? baseWidth * 0.8 : baseWidth;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (a.isFeedback) ctx.setLineDash([6, 5]);
      else ctx.setLineDash([]);

      ctx.beginPath();
      ctx.moveTo(a.x1, a.y1);
      if (a.mx !== undefined && a.my !== undefined) {
        ctx.lineTo(a.mx, a.my);
        ctx.lineTo(a.x2, a.y2);
      } else {
        ctx.lineTo(a.x2, a.y2);
      }
      ctx.stroke();

      // arrowhead
      drawArrowHead(ctx, a, hexAlpha(a.color, 0.6 + iv * 0.4), baseWidth);

      ctx.restore();
    });

    // Draw boxes
    const costBox = BOXES.find((b) => b.id === "cost")!;
    BOXES.forEach((box) => {
      const isCost = box.id === "cost";
      const glow = isCost ? iv * 18 : iv * 10;
      const pulseOffset = isCost ? Math.sin(Date.now() / 200) * iv * 4 : 0;

      ctx.save();
      // glow shadow
      ctx.shadowColor = box.color;
      ctx.shadowBlur = glow + (isCost ? Math.abs(pulseOffset) * 3 : 0);

      // box fill
      ctx.beginPath();
      ctx.roundRect(box.x, box.y + (isCost ? pulseOffset * 0.5 : 0), box.w, box.h, 6);
      ctx.fillStyle = hexAlpha(box.color, 0.08 + iv * 0.1);
      ctx.fill();

      // box border
      ctx.strokeStyle = hexAlpha(box.color, 0.45 + iv * 0.45);
      ctx.lineWidth = isCost ? 1.5 + iv * 1.5 : 1 + iv * 0.8;
      ctx.setLineDash([]);
      ctx.stroke();
      ctx.restore();

      // WARNING badge
      if (isCost && iv > 0.85) {
        ctx.save();
        const bx = box.x + box.w - 64;
        const by = box.y - 22;
        ctx.beginPath();
        ctx.roundRect(bx, by, 62, 17, 4);
        ctx.fillStyle = hexAlpha("#ff6b6b", 0.85);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.font = "bold 9px monospace";
        ctx.textAlign = "center";
        ctx.fillText("⚠ HIGH COST", bx + 31, by + 12);
        ctx.restore();
      }
    });

    // Draw particles
    particlesRef.current.forEach((p) => {
      const arrow = ARROWS.find((a) => a.id === p.arrowId);
      if (!arrow) return;
      const [px, py] = arrowPoint(arrow, p.t);
      const r = 2.5 + iv * 2;
      ctx.save();
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fillStyle = hexAlpha(arrow.color, 0.7 + iv * 0.3);
      ctx.shadowColor = arrow.color;
      ctx.shadowBlur = 6 + iv * 10;
      ctx.fill();
      ctx.restore();
    });

    rafRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [draw]);

  // ── reading panel text ────────────────────────────────────────────────────
  const reading = getReading(intensity, lang);

  return (
    <section className="space-y-6">
      {/* header */}
      <div className="space-y-1">
        <p className="label-mono text-signal-400">
          <T v={{ en: "Demon Engine · psychological model", zh: "恶魔引擎 · 心理模型" }} />
        </p>
        <h2 className="display text-2xl text-ghost-50">
          <T v={{ en: "Is the demon necessary for the work?", zh: "那个恶魔，是工作所必需的吗？" }} />
        </h2>
        <p className="text-ghost-300 text-sm">
          <T v={{
            en: "Isaacson's central thesis — mapped as a five-stage feedback engine.",
            zh: "艾萨克森的核心论点——作为五阶段反馈引擎的映射。",
          }} />
        </p>
      </div>

      <div className="h-px rule-signal" />

      {/* main grid */}
      <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
        {/* LEFT: SVG / Canvas flow diagram */}
        <div className="holo rounded-xl p-4 overflow-hidden">
          <div className="relative" style={{ width: "100%", aspectRatio: `${W}/${H}` }}>
            {/* SVG label overlay */}
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              {BOXES.map((box) => (
                <BoxLabel key={box.id} box={box} lang={lang} />
              ))}
              {/* feedback arrow label */}
              <FeedbackLabel lang={lang} />
            </svg>

            {/* Canvas for animated particles + boxes */}
            <canvas
              ref={canvasRef}
              width={W}
              height={H}
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* legend */}
          <div className="mt-3 flex flex-wrap gap-3">
            {BOXES.map((b) => (
              <div key={b.id} className="flex items-center gap-1.5">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-sm"
                  style={{ background: b.color, opacity: 0.8 }}
                />
                <span className="text-ghost-300 text-xs font-mono">
                  {lang === "zh" ? b.zh : b.en}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT column */}
        <div className="flex flex-col gap-5">
          {/* Intensity slider */}
          <div className="holo rounded-xl p-4 space-y-3">
            <p className="label-mono text-ghost-300">
              <T v={{ en: "Intensity · control", zh: "强度 · 控制" }} />
            </p>
            <div className="flex gap-4 items-center">
              {/* vertical slider wrapper */}
              <div className="flex flex-col items-center gap-1 select-none" style={{ height: 160 }}>
                <span className="text-ghost-300 text-[10px] font-mono">1.0</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={intensity}
                  onChange={(e) => setIntensity(parseFloat(e.target.value))}
                  className="vertical-slider"
                  style={{
                    writingMode: "vertical-lr" as const,
                    direction: "rtl" as const,
                    width: 32,
                    height: 120,
                    cursor: "pointer",
                    accentColor: getIntensityColor(intensity),
                  }}
                  aria-label="intensity"
                />
                <span className="text-ghost-300 text-[10px] font-mono">0.0</span>
              </div>

              {/* gauge readout */}
              <div className="flex-1 space-y-2">
                <div
                  className="text-3xl font-bold font-mono tnum"
                  style={{ color: getIntensityColor(intensity) }}
                >
                  {intensity.toFixed(2)}
                </div>
                <div className="w-full h-2 rounded-full bg-ink-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-75"
                    style={{
                      width: `${intensity * 100}%`,
                      background: `linear-gradient(90deg, #9b6dff, ${getIntensityColor(intensity)})`,
                    }}
                  />
                </div>
                <p
                  className="text-xs font-mono"
                  style={{ color: getIntensityColor(intensity) }}
                >
                  {intensity < 0.3 ? (
                    <T v={{ en: "IDLE", zh: "怠速" }} />
                  ) : intensity < 0.7 ? (
                    <T v={{ en: "RUNNING", zh: "运转中" }} />
                  ) : (
                    <T v={{ en: "SURGE", zh: "激增" }} />
                  )}
                </p>
              </div>
            </div>

            {/* cost indicator */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono text-ghost-400">
                <span><T v={{ en: "Output", zh: "产出" }} /></span>
                <span style={{ color: "#3d8bfd" }}>{(intensity * 10).toFixed(1)}×</span>
              </div>
              <div className="flex justify-between text-xs font-mono text-ghost-400">
                <span><T v={{ en: "Relational cost", zh: "关系代价" }} /></span>
                <span style={{ color: intensity > 0.85 ? "#ff6b6b" : "#ff9999" }}>
                  {(intensity * intensity * 10).toFixed(1)}×
                </span>
              </div>
              <p className="text-ghost-500 text-[10px] font-mono">
                <T v={{ en: "cost grows as intensity²", zh: "代价随强度² 增长" }} />
              </p>
            </div>
          </div>

          {/* Reading panel */}
          <div className="holo rounded-xl p-4 space-y-3">
            <p className="label-mono text-ghost-300">
              <T v={{ en: "Engine reading", zh: "引擎读数" }} />
            </p>
            <p className="text-ghost-100 text-sm leading-relaxed">
              {reading.body}
            </p>
            {intensity >= 0.99 && (
              <p className="text-ghost-400 text-xs italic leading-relaxed border-l-2 border-signal-500/40 pl-3">
                {lang === "zh"
                  ? "那个恶魔，是工作所必需的吗？——艾萨克森，序章"
                  : "Is the demon necessary for the work? — Isaacson, prologue"}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* caveat */}
      <div className="holo rounded-lg px-4 py-3 text-ghost-400 text-xs leading-relaxed">
        <T v={{
          en: "This is an analytical model of the book's central thesis, not a clinical diagnosis. Isaacson's opening question is honestly open.",
          zh: "这是对本书核心论点的分析性模型，而非临床诊断。艾萨克森的开篇之问，是诚实地开放的。",
        }} />
      </div>
    </section>
  );
}

// ─── SVG box label overlay ────────────────────────────────────────────────────
function BoxLabel({ box, lang }: { box: Box; lang: "en" | "zh" }) {
  const label = lang === "zh" ? box.zh : box.en;
  const caption = lang === "zh" ? box.captionZh : box.captionEn;
  const cx = box.x + box.w / 2;
  const cy = box.y + box.h / 2;

  return (
    <g>
      <text
        x={cx}
        y={cy - 8}
        textAnchor="middle"
        fontSize={lang === "zh" ? 10 : 9}
        fontFamily={lang === "zh" ? '"Noto Sans SC", sans-serif' : '"Space Grotesk", sans-serif'}
        fontWeight="600"
        fill={box.color}
        className="pointer-events-none"
      >
        {label}
      </text>
      <text
        x={cx}
        y={cy + 10}
        textAnchor="middle"
        fontSize={8}
        fontFamily={lang === "zh" ? '"Noto Sans SC", sans-serif' : '"JetBrains Mono", monospace'}
        fill="rgba(232,236,244,0.55)"
        className="pointer-events-none"
      >
        {caption}
      </text>
    </g>
  );
}

function FeedbackLabel({ lang }: { lang: "en" | "zh" }) {
  return (
    <text
      x={148}
      y={175}
      textAnchor="middle"
      fontSize={7.5}
      fontFamily='"JetBrains Mono", monospace'
      fill="#ff9999"
      opacity={0.8}
      className="pointer-events-none"
    >
      {lang === "zh" ? "恶魔模式" : "demon mode"}
    </text>
  );
}

// ─── arrowhead ────────────────────────────────────────────────────────────────
function drawArrowHead(
  ctx: CanvasRenderingContext2D,
  a: Arrow,
  color: string,
  lineWidth: number
) {
  // compute direction at tip
  let dx: number, dy: number;
  if (a.mx !== undefined && a.my !== undefined) {
    dx = a.x2 - a.mx;
    dy = a.y2 - a.my;
  } else {
    dx = a.x2 - a.x1;
    dy = a.y2 - a.y1;
  }
  const len = Math.sqrt(dx * dx + dy * dy);
  if (len === 0) return;
  const nx = dx / len;
  const ny = dy / len;

  const size = 6 + lineWidth * 0.8;
  const tipX = a.x2;
  const tipY = a.y2;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(tipX - size * nx + size * 0.45 * ny, tipY - size * ny - size * 0.45 * nx);
  ctx.lineTo(tipX - size * nx - size * 0.45 * ny, tipY - size * ny + size * 0.45 * nx);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.shadowBlur = 0;
  ctx.fill();
  ctx.restore();
}

// ─── utils ────────────────────────────────────────────────────────────────────
function hexAlpha(hex: string, alpha: number): string {
  const a = Math.min(1, Math.max(0, alpha));
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a.toFixed(3)})`;
}

function getIntensityColor(iv: number): string {
  if (iv < 0.3) return "#9b6dff";
  if (iv < 0.7) return "#f5a623";
  return "#ff6b6b";
}

function getReading(iv: number, lang: "en" | "zh"): { body: string } {
  if (iv <= 0.3) {
    return {
      body: lang === "zh"
        ? "引擎处于怠速状态。产出低，代价低。这是大多数人的状态。"
        : "The engine is at idle. Output is low; cost is low. This is most people.",
    };
  }
  if (iv <= 0.7) {
    return {
      body: lang === "zh"
        ? "引擎正在运转。产出上升，代价上升。这是一个普通创始人的状态。"
        : "The engine is running. Output rises; cost rises. This is a normal founder.",
    };
  }
  return {
    body: lang === "zh"
      ? "引擎处于激增状态。产出达到文明级别，代价极为沉重。这就是这本书所描述的。"
      : "The engine is at surge. Output is civilizational; cost is severe. This is the book.",
  };
}
