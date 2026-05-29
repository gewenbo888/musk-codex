"use client";

import { useState, useEffect, useCallback } from "react";
import { useLang, T } from "./lang";
import { SOFT_LAYERS } from "./content";

type BoxId = "spec"|"cad"|"review"|"sourcing"|"tooling"|"assembly"|"qa"|"ship";
interface Box { id: BoxId; label:{en:string;zh:string}; owner:string; hours:number }

const INITIAL: Box[] = [
  { id:"spec",     label:{en:"Spec",     zh:"规约"}, owner:"Engineer R", hours:8  },
  { id:"cad",      label:{en:"CAD",      zh:"建模"}, owner:"Design T",   hours:12 },
  { id:"review",   label:{en:"Review",   zh:"评审"}, owner:"PM Team",    hours:16 },
  { id:"sourcing", label:{en:"Sourcing", zh:"采购"}, owner:"?",          hours:20 },
  { id:"tooling",  label:{en:"Tooling",  zh:"工装"}, owner:"?",          hours:24 },
  { id:"assembly", label:{en:"Assembly", zh:"组装"}, owner:"Ops Lead",   hours:18 },
  { id:"qa",       label:{en:"QA",       zh:"质检"}, owner:"?",          hours:14 },
  { id:"ship",     label:{en:"Ship",     zh:"发布"}, owner:"Release M",  hours:6  },
];

const DELETED: BoxId[] = ["review","tooling","qa"];
const STEP_LABELS = [
  {en:"1 · Question",zh:"1 · 质疑"},
  {en:"2 · Delete",  zh:"2 · 删除"},
  {en:"3 · Simplify",zh:"3 · 简化"},
  {en:"4 · Accelerate",zh:"4 · 加速"},
  {en:"5 · Automate",zh:"5 · 自动化"},
];

const SVG_W=580, SVG_H=300, BW=56, BH=48, BY=128;

interface VBox extends Box {
  x:number; deleted:boolean; merged:boolean;
  mergeLabel?:{en:string;zh:string}; highlighted:boolean; cycleFactor:number;
}

function layout(step:number, questioned:Set<BoxId>): VBox[] {
  const base: VBox[] = INITIAL.map(b=>({...b,x:0,deleted:false,merged:false,highlighted:false,cycleFactor:1}));
  if(step>=1) base.forEach(b=>{ if(b.owner==="?"||questioned.has(b.id)) b.highlighted=true; });
  if(step>=2) base.forEach(b=>{ if(DELETED.includes(b.id)) b.deleted=true; });
  if(step>=3) {
    base.forEach(b=>{
      if(b.id==="sourcing") b.mergeLabel={en:"Vertical Assembly",zh:"垂直装配"};
      if(b.id==="assembly") { b.merged=true; b.deleted=true; }
    });
  }
  if(step>=4) base.forEach(b=>{ b.cycleFactor=0.25; });
  const vis=base.filter(b=>!b.deleted&&!b.merged);
  const gap=(SVG_W-28)/vis.length;
  vis.forEach((b,i)=>{ b.x=14+gap*i+gap/2-BW/2; });
  return base;
}

export default function AlgorithmExplorer() {
  const { lang } = useLang();
  const [step, setStep] = useState(0);
  const [questioned, setQuestioned] = useState<Set<BoxId>>(new Set());
  const [pulse, setPulse] = useState(false);

  useEffect(()=>{ const id=setInterval(()=>setPulse(p=>!p),1200); return ()=>clearInterval(id); },[]);

  const ask = useCallback((id:BoxId)=>{
    setQuestioned(prev=>{ const n=new Set(prev); n.add(id); return n; });
  },[]);

  const reset = ()=>{ setStep(0); setQuestioned(new Set()); };

  const boxes = layout(step,questioned);
  const vis = boxes.filter(b=>!b.deleted&&!b.merged);
  const delCount = step>=2 ? DELETED.length : 0;
  const totalInit = INITIAL.reduce((s,b)=>s+b.hours,0);
  const visBoxes = step>=2 ? INITIAL.filter(b=>!DELETED.includes(b.id)) : INITIAL;
  const cf = step>=4 ? 0.25 : 1;
  const totalNow = Math.round(visBoxes.reduce((s,b)=>s+b.hours*cf,0));
  const activeLayer = SOFT_LAYERS[step-1];

  return (
    <section className="w-full space-y-8 py-2">
      {/* Header */}
      <div className="space-y-2">
        <p className="label-mono text-signal-400"><T v={{en:"Interactive · The Algorithm",zh:"交互 · 算法"}}/></p>
        <h2 className="display text-2xl text-ghost-50"><T v={{en:"Apply the Algorithm to this assembly line",zh:"把算法应用到这条产线"}}/></h2>
        <p className="text-ghost-300 text-sm max-w-2xl">
          <T v={{en:"Walk Musk's five-step engineering protocol and watch how it transforms a fabrication process.",zh:"逐步走完马斯克五步工程协议，观察它如何改造一条制造流程。"}}/>
        </p>
        <div className="h-px rule-signal w-full mt-3"/>
      </div>

      {/* Step tabs */}
      <div className="flex flex-wrap gap-2">
        <button onClick={()=>setStep(0)} className={["px-3 py-2 rounded text-xs font-mono transition-all border",
          step===0?"bg-signal-500/15 border-signal-500/50 text-signal-300":"border-ghost-700/40 text-ghost-300 hover:border-signal-500/30 hover:text-signal-400"].join(" ")}>
          <T v={{en:"0 · Initial",zh:"0 · 初始"}}/>
        </button>
        {STEP_LABELS.map((label,i)=>{
          const layer=SOFT_LAYERS[i];
          const isActive=step===i+1;
          return (
            <button key={layer.key} onClick={()=>setStep(i+1)}
              className={["px-3 py-2 rounded text-xs font-mono transition-all border",
                isActive?"":"border-ghost-700/40 text-ghost-300 hover:border-signal-500/30 hover:text-signal-400",
              ].join(" ")}
              style={isActive?{backgroundColor:`${layer.accent}18`,borderColor:`${layer.accent}55`,color:layer.accent}:undefined}>
              <T v={label}/>
            </button>
          );
        })}
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-6">

        {/* SVG viz */}
        <div className="holo rounded-xl overflow-hidden grid-bg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="label-mono text-signal-400"><T v={{en:"Assembly line",zh:"组装产线"}}/></span>
            <div className="flex gap-4 text-xs font-mono">
              {step>=2&&<span className="text-signal-400">
                <span className="text-ghost-50">{8-delCount}</span><span className="text-ghost-300">/8 </span>
                <T v={{en:"retained",zh:"保留"}}/>{" · "}
                <span style={{color:"#ff6b6b"}}>{delCount}</span>{" "}<T v={{en:"deleted",zh:"已删"}}/>
              </span>}
              {step>=4&&<span style={{color:"#ffd98c"}}>{totalInit}h → {totalNow}h · 4× <T v={{en:"faster",zh:"提速"}}/></span>}
              {step>=5&&<span style={{color:"#d6c4ff"}}><T v={{en:"Automated",zh:"已自动化"}}/></span>}
            </div>
          </div>

          <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} width="100%" style={{maxHeight:300,display:"block"}}>
            {/* Track */}
            <rect x={8} y={BY-1} width={SVG_W-16} height={2} rx={1} fill="rgba(168,211,255,0.04)"/>

            {/* Arrows */}
            {vis.map((b,i)=>{
              if(i===0) return null;
              const prev=vis[i-1];
              const px=prev.mergeLabel?prev.x-8:prev.x;
              const pw=prev.mergeLabel?BW+16:BW;
              const color=step>=3?"#2fd4a8":step>=2?"#6fb2ff":"rgba(168,211,255,0.3)";
              const op=step>=3?0.7:0.45;
              return (
                <g key={`ar-${b.id}`}>
                  <line x1={px+pw} y1={BY} x2={b.x-2} y2={BY} stroke={color} strokeWidth={1.5} opacity={op}
                    className={step>=4?"flow":""} strokeDasharray={step>=4?"4 8":"none"}/>
                  <polygon points={`${b.x},${BY} ${b.x-6},${BY-4} ${b.x-6},${BY+4}`} fill={color} opacity={op}/>
                </g>
              );
            })}

            {/* Boxes */}
            {boxes.map(b=>{
              if(b.deleted&&!b.merged) return null;
              if(b.merged) return null;
              const isMerge=!!b.mergeLabel;
              const bw=isMerge?BW+16:BW;
              const bx=isMerge?b.x-8:b.x;
              const cx=b.x+BW/2;
              const isUnowned=b.owner==="?";
              let stroke="rgba(168,211,255,0.22)",fill="rgba(16,19,27,0.85)",lc="#c2cad8";
              if(b.highlighted&&step===1){stroke=isUnowned?"#ff6b6b":"#f5a623";fill=isUnowned?"rgba(255,107,107,0.08)":"rgba(245,166,35,0.07)";lc=isUnowned?"#ff6b6b":"#f5a623";}
              if(isMerge&&step>=3){stroke="#2fd4a8";fill="rgba(47,212,168,0.08)";lc="#9bf0d8";}
              if(step>=4){stroke="#f5a623";fill="rgba(245,166,35,0.07)";lc="#ffd98c";}
              if(step>=5){stroke="#9b6dff";fill="rgba(155,109,255,0.09)";lc="#d6c4ff";}
              const displayLabel=isMerge?(lang==="zh"?b.mergeLabel!.zh:b.mergeLabel!.en):(lang==="zh"?b.label.zh:b.label.en);
              return (
                <g key={b.id} onClick={step===1?()=>ask(b.id):undefined} style={{cursor:step===1?"pointer":"default"}}>
                  {b.highlighted&&step===1&&<rect x={bx-3} y={BY-BH/2-3} width={bw+6} height={BH+6} rx={8}
                    fill="none" stroke={isUnowned?"rgba(255,107,107,0.3)":"rgba(245,166,35,0.3)"} strokeWidth={2}
                    className={pulse?"pulse":""}/>}
                  <rect x={bx} y={BY-BH/2} width={bw} height={BH} rx={5} fill={fill} stroke={stroke} strokeWidth={1.5}/>
                  <text x={cx} y={BY-6} textAnchor="middle" fontSize={isMerge?8:9}
                    fontFamily="Space Grotesk,sans-serif" fontWeight={600} fill={lc}>{displayLabel}</text>
                  {step<=1&&<text x={cx} y={BY+9} textAnchor="middle" fontSize={7}
                    fontFamily="JetBrains Mono,monospace" fill={isUnowned?"#ff6b6b":"#596174"} opacity={0.9}>
                    {b.owner==="?"?"? owner":b.owner}</text>}
                  {step===1&&isUnowned&&<text x={cx} y={BY+22} textAnchor="middle" fontSize={10} fill="#ff6b6b" opacity={0.85}>✕</text>}
                  {step>=4&&<text x={cx} y={BY+14} textAnchor="middle" fontSize={7.5}
                    fontFamily="JetBrains Mono,monospace" fill="#ffd98c">{Math.round(b.hours*b.cycleFactor)}h</text>}
                  {step>=5&&<text x={cx} y={BY+26} textAnchor="middle" fontSize={9}>🤖</text>}
                </g>
              );
            })}

            {/* Deleted ghost row (step 2) */}
            {step>=2&&DELETED.map((id,i)=>{
              const b=INITIAL.find(x=>x.id===id)!;
              return (
                <g key={`del-${id}`} opacity={0.28}>
                  <rect x={50+i*100} y={BY+60} width={BW} height={BH} rx={5}
                    fill="rgba(255,107,107,0.04)" stroke="rgba(255,107,107,0.25)" strokeWidth={1} strokeDasharray="4 3"/>
                  <text x={50+i*100+BW/2} y={BY+79} textAnchor="middle" fontSize={8}
                    fontFamily="Space Grotesk,sans-serif" fill="#ff6b6b">{lang==="zh"?b.label.zh:b.label.en}</text>
                  <text x={50+i*100+BW/2} y={BY+92} textAnchor="middle" fontSize={9} fill="#ff6b6b">✕</text>
                </g>
              );
            })}

            {/* Idiot index mini-panel (step ≥ 3) */}
            {step>=3&&<g>
              <rect x={SVG_W-148} y={SVG_H-50} width={140} height={42} rx={6}
                fill="rgba(155,109,255,0.07)" stroke="rgba(155,109,255,0.28)" strokeWidth={1}/>
              <text x={SVG_W-78} y={SVG_H-33} textAnchor="middle" fontSize={7.5}
                fontFamily="JetBrains Mono,monospace" fill="#d6c4ff" opacity={0.8}>
                {lang==="zh"?"傻瓜指数":"IDIOT INDEX"}</text>
              <text x={SVG_W-78} y={SVG_H-17} textAnchor="middle" fontSize={11}
                fontFamily="JetBrains Mono,monospace" fill="#cab8ff" fontWeight={700}>
                5.2× → {step>=4?"1.3×":"5.2×"}</text>
            </g>}

            {/* Step-1 click hint */}
            {step===1&&<text x={SVG_W/2} y={SVG_H-10} textAnchor="middle" fontSize={9}
              fontFamily="JetBrains Mono,monospace" fill="rgba(168,211,255,0.4)">
              {lang==="zh"?"点击方块 · 质疑未知负责人":"click any box · challenge every requirement"}</text>}
          </svg>
        </div>

        {/* Explanation panel */}
        <div className="holo rounded-xl p-5 space-y-4 flex flex-col">
          {step===0?(
            <div className="flex-1 space-y-4">
              <p className="label-mono text-signal-400"><T v={{en:"Ready",zh:"就绪"}}/></p>
              <h3 className="display text-lg text-ghost-50"><T v={{en:"Musk's five-step Algorithm",zh:"马斯克的五步算法"}}/></h3>
              <p className="text-ghost-300 text-sm leading-relaxed">
                <T v={{en:"Select a step above to apply it to this assembly line. Each step removes something the previous allowed.",zh:"在上方选择一个步骤应用到这条产线。每一步都去掉前一步所保留的某些东西。"}}/>
              </p>
              <ul className="space-y-2 text-sm">
                {SOFT_LAYERS.slice(0,5).map(layer=>(
                  <li key={layer.key} className="flex items-start gap-2 text-ghost-300">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{backgroundColor:layer.accent}}/>
                    <span>{lang==="zh"?layer.name.zh:layer.name.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          ):activeLayer&&(
            <div className="flex-1 space-y-4">
              <div>
                <p className="label-mono" style={{color:activeLayer.accent}}><T v={{en:`Step ${step}`,zh:`第 ${step} 步`}}/></p>
                <h3 className="display text-lg text-ghost-50 mt-1"><T v={activeLayer.name}/></h3>
              </div>
              <p className="text-sm leading-relaxed border-l-2 pl-3"
                style={{borderColor:`${activeLayer.accent}55`,color:"#c2cad8"}}>
                <T v={activeLayer.examples}/>
              </p>
              <p className="text-ghost-300 text-sm leading-relaxed"><T v={activeLayer.gloss}/></p>

              {step===2&&(
                <div className="rounded-lg p-3 text-sm" style={{background:"rgba(111,178,255,0.07)",border:"1px solid rgba(111,178,255,0.22)"}}>
                  <p className="label-mono text-signal-400 mb-1"><T v={{en:"Corollary",zh:"推论"}}/></p>
                  <p className="text-ghost-200 leading-relaxed">
                    <T v={{en:"If you aren't adding back at least 10%, you didn't delete enough.",zh:"若你没加回至少 10%，你删得还不够。"}}/>
                  </p>
                </div>
              )}

              {step===5&&(
                <div className="rounded-lg p-3 text-sm" style={{background:"rgba(155,109,255,0.07)",border:"1px solid rgba(155,109,255,0.22)"}}>
                  <p className="label-mono mb-1" style={{color:"#9b6dff"}}><T v={{en:"Corollary",zh:"推论"}}/></p>
                  <p className="text-ghost-200 leading-relaxed">
                    <T v={{en:"Automating a bad process locks the badness in metal.",zh:"自动化一个坏流程，把坏冻结在金属里。"}}/>
                  </p>
                </div>
              )}

              {step>=3&&(
                <div className="rounded-lg p-3 text-sm space-y-1" style={{background:"rgba(155,109,255,0.06)",border:"1px solid rgba(202,184,255,0.18)"}}>
                  <p className="label-mono" style={{color:"#cab8ff"}}><T v={{en:"Idiot Index",zh:"傻瓜指数"}}/></p>
                  <p className="text-ghost-300 text-xs"><T v={{en:"Finished part price ÷ raw material cost",zh:"成品零件价格 ÷ 原材料成本"}}/></p>
                  <div className="flex items-center gap-3 font-mono text-sm pt-1">
                    <span style={{color:"#ff6b6b"}}>5.2×</span>
                    <span className="text-ghost-500">→</span>
                    <span style={{color:"#2fd4a8"}}>{step>=4?"1.3×":"5.2×"}</span>
                    {step>=4&&<span className="text-ghost-300 text-xs"><T v={{en:"4× reduction",zh:"降低 4 倍"}}/></span>}
                  </div>
                </div>
              )}
            </div>
          )}

          <button onClick={reset}
            className="mt-auto w-full py-2 rounded border border-ghost-700/40 text-ghost-300 text-xs font-mono hover:border-signal-500/40 hover:text-signal-400 transition-all">
            <T v={{en:"↺ Reset",zh:"↺ 重置"}}/>
          </button>
        </div>
      </div>

      {/* Attribution */}
      <div className="flex items-center gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono"
          style={{background:"rgba(47,212,168,0.07)",border:"1px solid rgba(47,212,168,0.25)",color:"#9bf0d8"}}>
          <span className="w-1.5 h-1.5 rounded-full bg-mint-400 pulse"/>
          <T v={{en:"Isaacson chs. 60 & 88 · 艾萨克森第 60、88 节",zh:"艾萨克森第 60、88 节 · The Algorithm"}}/>
        </div>
      </div>

      {/* Caveat */}
      <p className="text-ghost-500 text-xs leading-relaxed max-w-2xl border-t border-ghost-700/30 pt-4">
        <T v={{
          en:"Pedagogical illustration. The Algorithm in practice requires the founder's personal willingness to bear the cost of bad deletes. Imitators rarely have that constitution.",
          zh:"教学性图示。实践中，算法需要创始人亲自承担『错删』之代价的意愿。模仿者很少有那种体质。",
        }}/>
      </p>
    </section>
  );
}
