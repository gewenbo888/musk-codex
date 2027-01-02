"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, FUTURES, BIG_QUESTIONS } from "./content";
import ProductField from "./ProductField";
import DemonEngine from "./DemonEngine";
import CompanyConstellation from "./CompanyConstellation";
import AlgorithmExplorer from "./AlgorithmExplorer";
import FirstPrinciplesDecomp from "./FirstPrinciplesDecomp";
import IndustrialSystem from "./IndustrialSystem";
import AttentionLoop from "./AttentionLoop";
import CapabilityLadder from "./CapabilityLadder";
import InterfaceLab from "./InterfaceLab";
import AIProductSim from "./AIProductSim";
import MergeSim from "./MergeSim";
import SoftwareStack from "./SoftwareStack";
import NeedValueMap from "./NeedValueMap";
import MarketSystems from "./MarketSystems";
import ProductPowerModel from "./ProductPowerModel";
import ProductAnalyst from "./ProductAnalyst";
import ProductRecursionSim from "./ProductRecursionSim";

const VIS: Record<string, ReactNode> = {
  demon: <DemonEngine />,
  companies: <CompanyConstellation />,
  algorithm: (
    <div className="space-y-12">
      <AlgorithmExplorer />
      <SoftwareStack />
    </div>
  ),
  "first-principles": <FirstPrinciplesDecomp />,
  manufacturing: (
    <div className="space-y-12">
      <IndustrialSystem />
      <AttentionLoop />
    </div>
  ),
  hardcore: <AttentionLoop />,
  family: <CapabilityLadder />,
  mars: <InterfaceLab />,
  ai: (
    <div className="space-y-12">
      <AIProductSim />
      <MergeSim />
    </div>
  ),
  pattern: (
    <div className="space-y-12">
      <NeedValueMap />
      <ProductPowerModel />
      <FuturesGrid />
      <QuestionsGrid />
    </div>
  ),
};

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-signal-500/12 bg-ink-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 32 32" className="h-8 w-8">
          {/* Codex mark: angled spine + spark */}
          <rect x="6"  y="4"  width="20" height="24" rx="2.5" fill="none" stroke="#3d8bfd" strokeWidth="1.2" opacity="0.85" />
          <line x1="6"  y1="10" x2="26" y2="10" stroke="#9b6dff" strokeWidth="1" opacity="0.7" />
          <line x1="6"  y1="16" x2="26" y2="16" stroke="#2fd4a8" strokeWidth="1" opacity="0.7" />
          <line x1="6"  y1="22" x2="26" y2="22" stroke="#f5a623" strokeWidth="1" opacity="0.7" />
          <circle cx="22" cy="8" r="1.6" fill="#ff6b6b" />
        </svg>
        <div className="leading-tight">
          <div className="display text-base text-ghost-50">Musk Codex</div>
          <div className="zh text-[0.6rem] text-ghost-300">马斯克 · 解码</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ghost-300 xl:flex">
        <a href="#demon" className="hover:text-signal-400">Demon</a>
        <a href="#companies" className="hover:text-signal-400">Companies</a>
        <a href="#algorithm" className="hover:text-signal-400">Algorithm</a>
        <a href="#hardcore" className="hover:text-signal-400">Hardcore</a>
        <a href="#mars" className="hover:text-signal-400">Mars</a>
        <a href="#ai" className="hover:text-signal-400">AI</a>
        <a href="#pattern" className="hover:text-signal-400">Pattern</a>
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-mint-400 hover:text-signal-400 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0 opacity-90"><ProductField /></div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-ink-950/30 via-transparent to-ink-950" />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · An analytical companion to Walter Isaacson's Elon Musk</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ghost-300">
          EN · 中文 · demon · algorithm · first principles · companies · hardcore · family · mars · AI · pattern
        </div>
        <h1 className="display mt-6 text-6xl leading-[0.95] text-ghost-50 md:text-8xl">
          Musk <span className="signal-text">Codex</span>
        </h1>
        <h2 className="zh mt-3 text-3xl text-ghost-200 md:text-5xl">马斯克 · 解码</h2>

        <p className="mt-9 max-w-2xl text-lg leading-relaxed text-ghost-100 md:text-xl">
          <T v={{
            en: "Original analytical commentary on Walter Isaacson's 2023 biography. Ten chapters reading Musk's life as a pattern: childhood pain → tolerance for chaos → engineering breakthroughs → relational and civilizational costs. The site cites Isaacson throughout, never reproduces his text, and treats the book's opening question — is the demon necessary for the work? — as honestly open.",
            zh: "依据沃尔特·艾萨克森 2023 年传记的原创分析性评论。十章把马斯克的人生读作一种图样：童年的痛 → 对混乱的容忍 → 工程突破 → 关系上与文明上的代价。本网站全文引注艾萨克森，从不复制其文字，并把本书的开篇之问——那个恶魔是否为工作所必需？——诚实地保留为开放之问。",
          }} />
        </p>

        <div className="mt-10 max-w-2xl holo rounded-lg p-6">
          <div className="label-mono">Isaacson's question · 艾萨克森的问题</div>
          <p className="mt-3 text-xl leading-relaxed text-ghost-50 md:text-2xl">
            <T v={{
              en: "Is the demon that drives Elon Musk also the engine necessary for the breakthroughs?",
              zh: "驱动埃隆·马斯克的那个恶魔，是否同时是那些突破所必需的引擎？",
            }} />
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ghost-300">
          <span>10 systems · 十大系统</span>
          <span>analytical · not derivative · bilingual</span>
          <span>Based on Walter Isaacson, Elon Musk (Simon &amp; Schuster, 2023)</span>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ s, vis }: { s: (typeof SECTIONS)[number]; vis?: ReactNode }) {
  return (
    <section id={s.id} className="relative border-t border-signal-500/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-5xl text-signal-500/25">{s.num}</span>
          <div>
            <h2 className="display text-4xl text-ghost-50 md:text-5xl"><T v={s.title} /></h2>
            <h3 className="mt-1 text-lg text-mint-400"><T v={s.sub} /></h3>
          </div>
        </div>
        <div className="mt-5 h-px rule-signal opacity-50" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ghost-200"><T v={s.body} /></p>
        {s.sources && (
          <div className="mt-5 inline-block rounded-md border border-mint-500/30 bg-ink-900/60 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-mint-400">
            Source · 出处 · <T v={s.sources} />
          </div>
        )}
        {vis && <div className="mt-12">{vis}</div>}
      </div>
    </section>
  );
}

function FuturesGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {FUTURES.map((f, i) => (
        <div key={i} className="holo rounded-xl p-5" style={{ borderTopColor: f.accent, borderTopWidth: 2 }}>
          <div className="flex items-center justify-between">
            <span className={`display text-base text-ghost-50 ${lang === "zh" ? "zh" : ""}`}><T v={f.name} /></span>
            <span className="font-mono text-[0.55rem] uppercase tracking-wider" style={{ color: f.accent }}><T v={f.horizon} /></span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ghost-300"><T v={f.desc} /></p>
        </div>
      ))}
    </div>
  );
}

function QuestionsGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {BIG_QUESTIONS.map((q, i) => (
        <div key={i} className="holo flex gap-4 rounded-xl p-5">
          <span className="mono shrink-0 text-2xl text-signal-400/60">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <div className={`text-base leading-snug text-ghost-50 ${lang === "zh" ? "zh" : "display"}`}><T v={q.q} /></div>
            <p className="mt-2 font-mono text-[0.68rem] leading-relaxed text-mint-400/80">{q.lens.en}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Body() {
  const { lang } = useLang();
  return (
    <main className="relative bg-ink-950 text-ghost-100">
      <Header />
      <Hero />

      <div className="grid-bg border-y border-signal-500/12 bg-ink-900/60 py-2.5 overflow-hidden">
        <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-mint-400/70 ticker inline-block">
          {(lang === "zh"
            ? "比勒陀利亚 · 加拿大 · 宾大 · Zip2 · X.com · PayPal · 火星 · SpaceX · 特斯拉 · 弗里蒙特 · 上海 · 博卡奇卡 · 推特 · 算法 · 第一性原理 · 狂飙 · 硬核 · 火星律令 · OpenAI · Neuralink · xAI · 那个恶魔 · "
            : "PRETORIA · CANADA · PENN · ZIP2 · X.COM · PAYPAL · MARS · SPACEX · TESLA · FREMONT · SHANGHAI · BOCA CHICA · TWITTER · ALGORITHM · FIRST PRINCIPLES · SURGE · HARDCORE · MARS IMPERATIVE · OPENAI · NEURALINK · XAI · THE DEMON · ").repeat(2)}
        </div>
      </div>

      {/* paradigms / companies spotlight */}
      <section className="relative border-t border-signal-500/8 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Companies · 公司 · 6-axis radar</div>
          <h2 className="display mt-3 text-3xl text-ghost-50 md:text-4xl">
            <T v={{ en: "Eight companies, eight shapes", zh: "八家公司，八种形状" }} />
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ghost-200">
            <T v={{
              en: "Score Zip2, PayPal, SpaceX, Tesla, Boring, Neuralink, Twitter, and xAI across the same six axes — ambition, engineering depth, capital intensity, regulatory exposure, cultural impact, and personal cost — and a different polygon emerges for each. Where two overlap is where they directly compete for Musk's bandwidth; where they don't is where each is irreplaceable to him.",
              zh: "在同样六根轴上为 Zip2、PayPal、SpaceX、特斯拉、Boring、Neuralink、推特、xAI 打分——雄心、工程深度、资本强度、监管暴露、文化影响、个人代价——每一家便描出不同的多边形。两家重叠之处，是它们直接竞争马斯克带宽之处；不重叠之处，是各自对他不可替代之处。",
            }} />
          </p>
          <div className="mt-10"><MarketSystems /></div>
        </div>
      </section>

      {/* Sections 01–10 */}
      {SECTIONS.map((s) => (
        <SectionBlock key={s.id} s={s} vis={VIS[s.id]} />
      ))}

      {/* AI Analyst */}
      <section id="analyst" className="relative border-t border-signal-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Six lenses · 六个视角</div>
          <h2 className="display mt-3 text-4xl text-ghost-50 md:text-5xl">
            <T v={{ en: "Ask the Codex", zh: "向 Codex 发问" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "Five questions the biography opens but does not close, read in turn by a biographer, an engineer, a psychologist, an ethicist, an investor, and a critic. Where they agree is solid ground; where they diverge is exactly where Isaacson left the verdict to the reader.",
              zh: "本传记打开却未关闭的五个问题，被一位传记作家、一位工程师、一位心理学家、一位伦理学者、一位投资者、与一位批评者依次阅读。他们一致之处，是坚实的地面；他们分歧之处，正是艾萨克森把判决留给读者之处。",
            }} />
          </p>
          <div className="mt-12"><ProductAnalyst /></div>
        </div>
      </section>

      {/* Recursive engine */}
      <section id="recursion" className="relative border-t border-signal-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Pattern at every scale · 各尺度上的图样</div>
          <h2 className="display mt-3 text-4xl text-ghost-50 md:text-5xl">
            <T v={{ en: "The Codex, scale by scale", zh: "Codex，逐尺度展开" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "The same move — tolerate the discomfort, halve the deadline, replace whoever flinches, ship to a public audience — appears at every scale from one human body to a multiplanetary species. Toggle which scales the codex applies at, and watch the surface area of consequence grow. The cost line on each scale is real; the book renders it carefully; this Codex does not soften it.",
              zh: "同样的动作——忍受不适、把最后期限砍半、替换退缩者、向公开受众发布——在每一个尺度上出现，从一具人类身体到一个多行星物种。切换 Codex 适用的尺度，观察后果的面积如何增长。每一尺度上的代价线都是真实的；本书审慎地呈现它；这份 Codex 也不去软化它。",
            }} />
          </p>
          <div className="mt-12"><ProductRecursionSim /></div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-signal-500/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display text-4xl leading-snug text-ghost-50 md:text-6xl">
            <T v={{ en: "The biography opens with a question and closes without resolving it. The Codex begins where Isaacson stops.", zh: "这本传记以一问开篇，又不解之而合卷。Codex 在艾萨克森止步之处开始。" }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ghost-300">
            <T v={{
              en: "What survives reading the book closely is a pattern of moves and a question about the cost of those moves. The pattern is portable — the Algorithm, the first-principles posture, the willingness to ship through resistance — but its full intensity, in the form Musk practices it, requires a constitution that few should imitate. The Codex's purpose is to make the moves legible, name the costs honestly, and refuse the temptation to simplify the man into either villain or messiah. Both readings exist; the book invites them both; this site keeps them both in view.",
              zh: "细读这本书后所幸存之物，是一种动作的图样，以及一份关于那些动作之代价的发问。这一图样是可移植的——算法、第一性原理姿态、不顾抵抗也要发布的意愿——但其完整强度，以马斯克所实践的形态，需要一种少有人当效仿的体质。Codex 的目的，是让那些动作可读、诚实地命名那些代价，并拒绝把这个人简化为反派或弥赛亚的诱惑。两种读法皆存在；本书邀请两者；本网站把两者同时保持在视野中。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-mint-500/25 bg-ink-900/60 p-5">
            <p className="text-xs leading-relaxed text-ghost-300">
              <T v={{
                en: "An analytical companion to Walter Isaacson, Elon Musk (Simon & Schuster, 2023). All commentary on this site is original analysis and interpretation. No portion of Isaacson's text is reproduced. Chapter references throughout point to the source for the underlying material; quotations attributed to subjects of the book are paraphrased from the biographer's account, not transcribed.",
                zh: "依据沃尔特·艾萨克森《埃隆·马斯克传》(Simon & Schuster, 2023) 的分析性伴读。本网站所有评论均为原创分析与诠释。本网站不复制艾萨克森原著文字。文中各处的章节引用，指向底层材料的出处；归属于本书中人物的话语，是对传记作者叙述的转述，而非转录。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-signal" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-mint-400/70">
            Musk Codex · 马斯克 · 解码 · Psyverse · 2026
          </p>
        </div>
      </section>

      <section className="border-t border-signal-500/12 bg-ink-950/60 px-6 py-16 md:px-12">
        <div className="mx-auto max-w-6xl rounded-xl border border-signal-500/25 bg-ink-950 p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="label-mono text-mint-400">
              <T v={{ en: "SOVEREIGN INFRASTRUCTURE · 0% PLATFORM FEE", zh: "主权基础设施 · 零中介抽成" }} />
            </div>
            <div className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ghost-400">
              5-Chain USDC/USDT · PayPal · WeChat/Alipay
            </div>
          </div>
          <h3 className="display mt-3 text-2xl text-ghost-50 md:text-3xl">
            <T v={{ en: "Own Your Code, Systems & Revenue Rails", zh: "掌控你的系统、代码与现金流管道" }} />
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ghost-300">
            <T v={{
              en: "Platform fees cost solo founders 10%-30% plus 40 hours of billing glue, however after 180 tests we built the 180,000-word Reality Sovereignty bundle ($29) and 83-tool Sovereign AI Hub ($59 vs $2,651 — save $2,592 across 129 kits) with 0%-fee USDC/USDT, PayPal & WeChat/Alipay checkout.",
              zh: "平台抽走 10%-30% 佣金并浪费 40 小时踩坑，但是经过 180 次以上真实环境验证，18万字《现实主权》典藏版 ($29/¥99) 与 131 工具 Sovereign AI 129件套源码 ($59 对比单买 $2,651 立省 $2,592) 支持 5链 USDC/USDT、PayPal 与微信支付宝 0 抽成秒发，所以独立开发者能直接掌控现金流。",
            }} />
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <a href="https://psyverse.fun/pay?sku=master&src=musk-codex&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-signal-500/25 bg-ink-900/60 p-5 hover:border-signal-400 transition">
              <div className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-signal-400">
                <T v={{ en: "FLAGSHIP TREATISE · $29 / ¥99", zh: "旗舰著作 · ¥99 / $29" }} />
              </div>
              <div className="display mt-1 text-lg text-ghost-50">
                <T v={{ en: "Reality Sovereignty Digital Edition →", zh: "《现实主权》五卷本数字自贩机 →" }} />
              </div>
              <p className="mt-1 text-xs text-ghost-300">
                <T v={{ en: "94-page vector PDF + offline Web-Book + Obsidian bi-directional vault.", zh: "94 页精排矢量 PDF + 离线交互 Web-Book + Obsidian 双链知识库。" }} />
              </p>
            </a>
            <a href="https://psyverse.fun/pay?sku=master&src=musk-codex&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-mint-500/25 bg-ink-900/60 p-5 hover:border-mint-400 transition">
              <div className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-mint-400">
                <T v={{ en: "PRODUCTION BUNDLE · $59 VS $2,651", zh: "生产源码合辑 · $59 对比 $2,651" }} />
              </div>
              <div className="display mt-1 text-lg text-ghost-50">
                <T v={{ en: "Sovereign AI Hub (131 Tools · 129 Kits) →", zh: "Sovereign AI Hub（131 工具 · 129 源码包）→" }} />
              </div>
              <p className="mt-1 text-xs text-ghost-300">
                <T v={{ en: "131 live Base USDC x402 APIs & MCP endpoints plus 129 self-hosted kits.", zh: "131 款在线 Base USDC x402 API & MCP 端点 + 129 套自托管源码包。" }} />
              </p>
            </a>
          </div>
          <div className="mt-5 flex flex-wrap gap-6 font-mono text-xs text-ghost-400">
            <a href="https://sovereign-ai.psyverse.fun/?src=musk-codex" target="_blank" rel="noopener noreferrer" className="hover:text-signal-300">
              <T v={{ en: "131 Live MCP/x402 Tools ↗", zh: "131 款在线 MCP/x402 工具 ↗" }} />
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?tier=starter&src=musk-codex#bundle-checkout" target="_blank" rel="noopener noreferrer" className="hover:text-signal-300"><T v={{ en: "$9 Top-5 Starter Pack ↗", zh: "$9 核心 5 件套体验包 ↗" }} /></a>
            <a href="https://ai-for-money.psyverse.fun/?src=musk-codex" target="_blank" rel="noopener noreferrer" className="hover:text-signal-300">
              <T v={{ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" }} />
            </a>
            <a href="https://psyverse.fun/payment?src=musk-codex" target="_blank" rel="noopener noreferrer" className="hover:text-signal-300">
              <T v={{ en: "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗", zh: "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" }} />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-signal-500/12 bg-ink-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-ghost-50">Musk Codex</div>
            <div className="zh mt-1 text-sm text-ghost-300">马斯克 · 解码</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ghost-300">
              <T v={{ en: "An analytical companion to Walter Isaacson, Elon Musk (Simon & Schuster, 2023). Ten chapters · five Codex questions · a six-lens analyst · eight companies × six axes · a nine-scale recursive engine. Original commentary throughout.", zh: "沃尔特·艾萨克森《埃隆·马斯克传》(2023) 的分析性伴读。十章 · 五道 Codex 问题 · 六视角分析者 · 八公司 × 六轴 · 九尺度递归引擎。全篇原创评论。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">Systems · 系统</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ghost-300">
              {SECTIONS.slice(0, 6).map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-signal-400">{s.num} · <T v={s.title} /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-ghost-300">
              <li><a href="https://elon-observatory.psyverse.fun" className="hover:text-signal-300">Elon Observatory · 马斯克观测站</a></li>
              <li><a href="https://product-engine.psyverse.fun" className="hover:text-signal-300">Product Engine · 产品引擎</a></li>
              <li><a href="https://innovation-engines.psyverse.fun" className="hover:text-signal-300">Innovation Engines · 创新引擎</a></li>
              <li><a href="https://additive-manufacturing.psyverse.fun" className="hover:text-signal-300">Additive Manufacturing · 增材制造引擎</a></li>
              <li><a href="https://read-every-book.psyverse.fun" className="hover:text-signal-300">Read Every Book · 读尽每一本书</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-mint-400 hover:text-signal-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-signal" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-ghost-300">
          <div>© 2026 Gewenbo · Psyverse · Analytical commentary on Walter Isaacson, Elon Musk (2023)</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>
    </main>
  );
}

export default function MuskCodex() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
