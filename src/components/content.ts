import { Bi } from "./lang";

/* ============================================================
   MUSK CODEX
   An analytical companion to Walter Isaacson, *Elon Musk* (Simon & Schuster, 2023).
   Every section is original analytical commentary built around the book's
   structure, citing Isaacson's chapter ranges where applicable. No portion of
   Isaacson's text is reproduced. Quotations are not used; what appears below
   are interpretations of the book's argument.

   依据沃尔特·艾萨克森《埃隆·马斯克传》(2023) 的原创分析性评论。
   每一节都标注艾萨克森的相关章节。本网站不复制原著文字，仅作分析与阐释。
   ============================================================ */

export type Section = { num: string; id: string; title: Bi; sub: Bi; body: Bi; sources?: Bi };

export const SECTIONS: Section[] = [
  {
    num: "01", id: "demon",
    title: { en: "The Demon Engine", zh: "恶魔引擎" },
    sub: { en: "Childhood in Pretoria · the father wound · the formation of drive", zh: "在比勒陀利亚的童年 · 父亲的创伤 · 驱动力的形成" },
    body: {
      en: "Isaacson's biography opens not with a rocket or a roadster but with a question — what does the demon that drives Elon Musk owe to a violent childhood, and is that demon also necessary for the work? The book returns to this question in its preface and again in its closing chapters, and the structure of the entire 700-page narrative is shaped around it. The boy growing up in apartheid-era South Africa was bullied at school and battered, psychologically, at home; his father Errol — engineer, raconteur, intermittent abuser — moved between charm and cruelty in ways Musk's siblings would later describe as bipolar in pattern if not in diagnosis. At sixteen, Musk left for Canada with a few thousand dollars and a list of distant relatives. The argument Isaacson builds is not deterministic but structural: a child who learns to dissociate from a tyrant in the kitchen becomes an adult who can sleep on a factory floor through production hell; a child who cannot please his father becomes an executive whose engineers feel they can never make him fully happy. The pattern stops being a wound and starts being an engine. The site that follows reads the entire arc — Zip2 through Twitter and xAI — through this lens, not because it explains everything, but because the book argues it explains more than any other single variable.",
      zh: "艾萨克森的传记不以一枚火箭或一辆 Roadster 开篇，而以一个问题开篇——驱动着埃隆·马斯克的那个『恶魔』，多少欠了一个暴力童年的债，而这个恶魔，是否同时是工作所必需？这本书在序言中提出这一问题，又在末尾几章再次回到它——整本 700 页的叙事结构，便是围绕它展开的。这个在种族隔离时代的南非长大的男孩，在学校遭欺凌，在家里被父亲——工程师、说书人、间歇性虐待者——心理上殴打；父亲埃罗尔在魅力与残忍之间切换，他的兄弟姐妹日后会用『双相』来形容那种模式（即便不是诊断意义上）。十六岁时，他带着几千美元和一份疏远亲戚的名单去了加拿大。艾萨克森所建构的论证并非决定论的，而是结构性的：一个在厨房中学会与暴君解离的孩子，成年后能在『生产地狱』里睡在工厂地板上；一个无法取悦父亲的孩子，成年后成为一位工程师们觉得『永远无法让他完全满意』的高管。那个模式不再是伤口，而开始成为引擎。接下来的整个网站——从 Zip2 到 Twitter 与 xAI——皆以这一视角来阅读这条弧线；并非因为它解释一切，而是因为这本书论证：它比任何单一变量都解释得更多。",
    },
    sources: { en: "Isaacson chs. 1–9 (childhood) · ch. 26 (Justine) · prologue · pp. 1–80, 624 of the English edition", zh: "艾萨克森第 1–9 章（童年）· 第 26 节（贾丝廷）· 序章 · 英文版第 1–80、624 页等" },
  },
  {
    num: "02", id: "companies",
    title: { en: "The Companies", zh: "公司谱系" },
    sub: { en: "Zip2 · X.com / PayPal · SpaceX · Tesla · Boring · Neuralink · Twitter/X · xAI", zh: "Zip2 · X.com / PayPal · SpaceX · 特斯拉 · Boring · Neuralink · Twitter/X · xAI" },
    body: {
      en: "The arc of the book is, on one reading, simply the arc of these eight companies. Zip2 (1995–99) — a directory startup that taught him to ship software at internet speed and to be removed by his own board. X.com (1999–2000), which merged into PayPal and again ejected him; Isaacson's account of this period emphasizes how the patterns later attributed to Musk's leadership style — speed, deadline brinksmanship, refusal of nuance — were forged in the dot-com pressure cooker. SpaceX (2002–): the first 'one in a million' bet, born from a Russian rocket-shopping trip and a back-of-envelope cost calculation that turned into the company. Tesla (2004–): originally not founded by Musk, taken over by him, nearly destroyed by him, and saved by him in 2008–09. The Boring Company (2016), Neuralink (2016), Twitter/X (2022), xAI (2023) form a second cluster — smaller in headcount but larger in cultural footprint, and increasingly entangled with politics and AI. Isaacson's structural insight is that the companies are not a portfolio but a single object: a distributed bet on engineering as the path through which a civilization survives. Each company is a lever on a different physics — propulsion, energy storage, attention, intelligence — and Musk treats them as one machine.",
      zh: "在一种阅读下，本书的弧线，仅仅就是这八家公司的弧线。Zip2（1995–99）——一家目录创业公司，教会他以互联网的速度发布软件，也教会他被自己的董事会赶下台。X.com（1999–2000），并入 PayPal，再次将他踢出；艾萨克森对这一时期的叙述强调，后来被归于马斯克领导风格的那些模式——速度、最后期限的边缘游走、拒绝细微差别——是在网络泡沫的压力锅中锻造的。SpaceX（2002–）：第一次『百万分之一』的赌注，源自一次俄国采购火箭之旅与一份信封背面的成本计算，而那份计算成了公司。特斯拉（2004–）：起初并非他创办，被他接管，几乎被他毁掉，又在 2008–09 年被他救回。Boring 公司（2016）、Neuralink（2016）、Twitter/X（2022）、xAI（2023）形成第二簇——员工规模较小，但文化足迹更大，并日益与政治和 AI 纠缠。艾萨克森的结构性洞见是：这些公司并非投资组合，而是单一对象——一份对『工程是文明赖以存续之路径』的、分布式的赌注。每一家公司，都是某一种物理学上的杠杆——推进、储能、注意力、智能——而马斯克把它们当作一台机器对待。",
    },
    sources: { en: "Isaacson chs. 10–13, 14–24, 31–34, 43, 65–66, 81–95", zh: "艾萨克森第 10–13、14–24、31–34、43、65–66、81–95 节" },
  },
  {
    num: "03", id: "algorithm",
    title: { en: "The Algorithm", zh: "算法" },
    sub: { en: "Question · Delete · Simplify · Accelerate · Automate", zh: "质疑 · 删除 · 简化 · 加速 · 自动化" },
    body: {
      en: "Of the many frameworks Isaacson surfaces, one is treated as central enough that the book repeats it like a chorus: Musk's 'Algorithm', a five-step engineering protocol he had drilled into every employee at SpaceX, Tesla, and eventually Twitter. (1) Question every requirement — and name the human who specified it; an unowned requirement is a dead one. (2) Delete any part or process you can — and the test is whether you have to add things back; if you aren't adding 10% back, you didn't delete enough. (3) Simplify and optimize — but only after the first two; pre-optimization is the root of waste. (4) Accelerate cycle time — every process can run faster; the limit is almost never physical. (5) Automate — last, never first; automating a bad process freezes the badness. To these Isaacson notes Musk's two corollaries: the 'idiot index' (the ratio of a finished part's price to the cost of its raw materials), and the rule that comradely good-natured stupidity gets fired. The Algorithm is itself a deletion — it removes every step that is not strictly required, including most management. Read uncharitably it is brutalist; read charitably it is the most explicit operating system any large enterprise has ever been run on.",
      zh: "在艾萨克森揭示的诸多框架中，有一个被反复重唱：马斯克的『算法』——他在 SpaceX、特斯拉、最终在推特，向每一位员工灌输的五步工程协议。（1）质疑每一项需求——并说出指定它的那个人的名字；无人认领的需求即死掉的需求。（2）尽可能删除任何部件或流程——检验是『你是否必须加回一些东西』；若你没有加回 10%，你删除得还不够。（3）简化并优化——但要在前两步之后；过早优化是浪费的根源。（4）加快循环时间——任何流程都能更快；极限几乎从不是物理的。（5）自动化——最后做，永远不先做；自动化一个坏流程，只会把坏冻结在那里。艾萨克森指出马斯克的两条推论：『傻瓜指数』（成品零件价格相对于其原材料成本的比值），以及『随和的好心愚蠢必须被解雇』。算法本身就是一次删除——它移除所有不严格必需的步骤，包括大部分管理。不够宽容地读，它是粗野主义的；宽容地读，它是任何大型企业被运行过的、最为明晰的操作系统。",
    },
    sources: { en: "Isaacson ch. 60 (solar surge), chs. 77, 88; 'Algorithm' summary in chs. 60 & 88", zh: "艾萨克森第 60（太阳能屋顶狂飙）、77、88 节；『算法』概要见第 60、88 节" },
  },
  {
    num: "04", id: "first-principles",
    title: { en: "First-Principles Thinking", zh: "第一性原理思维" },
    sub: { en: "Decompose to physics · count atoms · price the raw materials", zh: "分解到物理 · 数原子 · 为原材料定价" },
    body: {
      en: "First-principles thinking is the mental move that turned the early-2000s rocket-shopping fiasco into SpaceX. The story Isaacson tells is now famous: Musk concluded the Russian quotes were robbery, decomposed a rocket into its constituent metals, fuels, and electronics, and asked what those raw materials should cost on the open market. The answer was an order of magnitude below the asking price. The conclusion — that rockets were grossly mispriced — became the company. The same move appears repeatedly. For Tesla's battery packs: a battery is cobalt, nickel, aluminium, iron, carbon, polymer — what does that cost per kilowatt-hour? For Tesla's autopilot: humans drive with vision, so cameras alone should be sufficient and lidar is a tax. For Starship's landing: legs are mass, mass is fuel, fuel is range — so catch the booster with the launch tower instead. The discipline is not invention; it is permission to ignore conventional wisdom when the math allows it. Isaacson's book treats first principles less as an analytical method than as an attitude — a refusal to accept inherited cost structures or industry norms as physical law. Most companies cannot do this because most companies are run by people whose job is to defend the inherited assumption.",
      zh: "第一性原理思维，是那一招把 2000 年代初的『火箭采购惨案』，变成了 SpaceX 的精神动作。艾萨克森讲述的故事如今已广为人知：马斯克得出结论——俄国人的报价是抢劫，于是把一枚火箭分解为它的组成金属、燃料、电子元件，再问那些原材料在公开市场上应当多少钱。答案，比报价低一个数量级。结论——火箭被严重定价错误——成了那家公司。同样的动作反复出现。特斯拉的电池组：电池是钴、镍、铝、铁、碳、聚合物——每千瓦时应当多少钱？特斯拉的 Autopilot：人类用视觉开车，所以单凭摄像头应当够用，激光雷达是一笔税。Starship 的着陆：起落架是质量，质量是燃料，燃料是航程——所以用发射塔架来接住助推器。这门功夫不是发明；它是一份『当数学允许时无视常识』的许可证。艾萨克森的书把第一性原理，与其说当作一种分析方法，不如说当作一种态度——一种拒绝把『继承的成本结构』或『行业范式』当作物理定律的态度。大多数公司无法这样做，因为大多数公司由这样一些人运行：他们的工作就是捍卫那些被继承的假设。",
    },
    sources: { en: "Isaacson chs. 14, 18, 41 (autopilot / camera-only), 59 (Starship chopsticks)", zh: "艾萨克森第 14、18、41（纯视觉自动驾驶）、59（星舰筷子）节" },
  },
  {
    num: "05", id: "manufacturing",
    title: { en: "Manufacturing as Religion", zh: "制造即宗教" },
    sub: { en: "Production hell · the machine that makes the machine · sleeping on the factory floor", zh: "生产地狱 · 制造机器的机器 · 睡在工厂地板上" },
    body: {
      en: "Isaacson treats Musk's manufacturing fixation as a religious devotion. Tesla's near-death came not from designing a beautiful car but from failing to make many of them; the 'production hell' of the Model 3 at Fremont in 2018 — Musk sleeping on the factory floor, walking the line, removing managers — is the book's most extensively rendered industrial scene. The corollary phrase, 'the machine that makes the machine,' captures the doctrine: the factory itself is the harder engineering problem, and most of the world's wealth follows whoever solves it. SpaceX's Raptor engine campaign and the Cybertruck's stainless-steel exoskeleton both reflect the same belief: design choices are subordinate to manufacturability. Musk applies the Algorithm at the production line, and the casualty rate among managers tasked with hitting impossible weekly targets is genuinely alarming. Read positively, this is a corrective to a century of strategy literature that disrespected the floor. Read critically, it produces a workplace culture where what Musk's biographer-subject calls 'extreme hardcore' is enforced not as one option but as the only one — and a sequence of public-health, labor, and racial-discrimination claims trail behind it.",
      zh: "艾萨克森把马斯克对制造的执着当作一种宗教式的虔诚来处理。特斯拉的『几乎死亡』，不是因为没设计出一辆漂亮的车，而是因为造不出足够多的；2018 年 Model 3 在弗里蒙特的『生产地狱』——马斯克睡在工厂地板上、巡视生产线、撤换经理——是本书着墨最多的工业场景。其推论『制造机器的机器』，捕捉了这一教义：工厂本身是更难的工程问题，世上大部分的财富，跟随谁解决这个问题。SpaceX 的猛禽引擎大会战，以及 Cybertruck 的不锈钢外骨骼，皆映照这同一种信念：设计选择，从属于可制造性。马斯克把算法应用于生产线，而那些被指派去达成不可能周度目标的经理们，伤亡率确实惊人。正面阅读，这是对过去一个世纪『不尊重车间』的战略文献的一次校正。批评地阅读，它制造了一种工作文化，在其中马斯克本人所称的『极端硬核』，不是作为一种选项、而是作为唯一一种被强制实施——而一连串关于公共卫生、劳工与种族歧视的指控，尾随其后。",
    },
    sources: { en: "Isaacson chs. 46 (Fremont hell), 50 (Shanghai), 51 (Cybertruck), 63 (Raptor), 55 (Texas), 87 (Twitter all-in)", zh: "艾萨克森第 46（弗里蒙特工厂地狱）、50（上海建厂）、51（Cybertruck）、63（猛禽升级）、55（得州超级工厂）、87（全力以赴）节" },
  },
  {
    num: "06", id: "hardcore",
    title: { en: "The Hardcore Doctrine", zh: "硬核教义" },
    sub: { en: "Surge mode · the loyalty test · the layoff", zh: "狂飙模式 · 忠诚测试 · 解雇" },
    body: {
      en: "The book documents Musk's management style in unsparing detail, and Isaacson does not pretend it is gentle. The dominant pattern is the 'surge': a publicly declared crisis in which a project's leadership is summoned to a daily standup, told the target is several times what they had planned for, and replaced if they say it is not achievable. The Solar Roof surges of 2021, the Twitter 'extreme hardcore' email of 2022, and the Christmas server raid in Sacramento are three case studies of the same playbook. Adjacent to the surge is the 'loyalty test', a phrase Musk himself uses without irony: employees who hesitate at a deadline or push back on a directive are read as not committed and removed. Isaacson notes the asymmetry — the engineers who survive these tests describe them in the language of war stories rather than complaints — but also the cost: families, marriages, mental health, and at scale, an industry-wide signal that this is what large-tech-company management looks like in 2023. The Twitter takeover is the natural endpoint of the doctrine — Musk acquires a company and applies the surge protocol to a workforce that did not opt in.",
      zh: "本书以毫不留情的细节记录了马斯克的管理风格，艾萨克森也并不假装那是温和的。主导模式是『狂飙』：一场公开宣布的危机，一个项目的负责团队被召至每日站会，被告知目标是他们原定的数倍，若回答『不可达成』便被替换。2021 年的太阳能屋顶狂飙、2022 年推特的『极端硬核』邮件、与萨克拉门托圣诞节的服务器大洗劫，是同一套打法的三个案例。与狂飙相邻的是『忠诚测试』——马斯克本人毫无反讽地使用这一词组：在最后期限前犹豫、或对一项指示提出反推的员工，被读作『未投入』并被裁掉。艾萨克森注意到那种不对称——熬过这些测试的工程师把它们当作『战斗故事』、而非投诉来叙述——但他也注意到代价：家庭、婚姻、心理健康，以及在更大尺度上，一种产业级信号：这就是 2023 年大科技公司管理的样子。推特收购，是这一教义的自然终点——马斯克买下一家公司，并把『狂飙协议』应用到一支并未自愿加入的劳动力身上。",
    },
    sources: { en: "Isaacson chs. 46–48, 60 (Solar Roof surges), 82–88 (Twitter), 92 (Christmas raid)", zh: "艾萨克森第 46–48、60（太阳能屋顶狂飙）、82–88（推特）、92（圣诞大洗劫）节" },
  },
  {
    num: "07", id: "family",
    title: { en: "The Family Architecture", zh: "家庭建构" },
    sub: { en: "Errol · Maye · Kimbal · Justine · Talulah · Grimes · the children", zh: "埃罗尔 · 梅耶 · 金博尔 · 贾丝廷 · 妲露拉 · 格莱姆斯 · 孩子们" },
    body: {
      en: "Isaacson devotes more pages to Musk's relationships than most business biographies allot to their subjects' private lives, and the structural reason is that the family architecture mirrors the corporate one. Errol Musk casts a long shadow; Maye Musk's narrative of survival and self-reinvention provides one model, Errol's volatility another, and the adult Musk seems to ricochet between them. The marriages — Justine, twice; Talulah, twice; the relationship with Grimes; and a cluster of more recent partners — are rendered with the same dual gaze Isaacson uses for the companies: tender at moments, almost forensic at others. The children — eleven by the book's count, including the trans daughter Vivian (formerly Xavier), the toddler X who appears in meetings, and the IVF twins with Shivon Zilis — sit at the center of the narrative's most painful sequences. Isaacson does not psychoanalyze his subject; he lays out the pattern: a father who was emotionally unsafe became a father who is physically present but cognitively elsewhere, except for the youngest child, whom he carries everywhere. The arc is not closed at the end of the book. The estrangement with Vivian, in particular, is unresolved and reads as the book's quietest tragedy.",
      zh: "艾萨克森用比大多数商业传记多得多的篇幅写马斯克的关系，其结构性原因是：家庭的建构，镜像着公司的建构。埃罗尔·马斯克投下长长的阴影；梅耶·马斯克的『生存与自我重塑』叙事提供一种模型，埃罗尔的反复无常提供另一种，而成年的马斯克，似乎在两者之间反复弹跳。婚姻——与贾丝廷，两次；与妲露拉，两次；与格莱姆斯的关系；以及一群更近期的伴侣——艾萨克森以与他对公司同样的『双重凝视』来呈现：有时温柔，有时近乎法医式。孩子们——按书中所记共十一名，包括跨性别女儿 Vivian（原名 Xavier）、出现在会议中的幼子 X、与希冯·齐利斯通过试管婴儿所生的双胞胎——坐在叙事最痛苦段落的中心。艾萨克森不去精神分析他的研究对象；他把模式摆出来：一个在情感上不安全的父亲，长成了一位在身体上在场、却在认知上不在场的父亲——除了最小的孩子，他随身带着那个。这条弧线在书末没有合拢。与 Vivian 的疏远，尤其，悬而未决，读起来是本书最为安静的悲剧。",
    },
    sources: { en: "Isaacson chs. 3 (with father), 11 (Justine), 27 (Talulah), 39 (marriage trouble), 49 (Grimes), 56 (family life), 68, 75 (Father's Day)", zh: "艾萨克森第 3（与父亲一起生活）、11（贾丝廷）、27（妲露拉）、39（婚变）、49（格莱姆斯）、56（家庭生活）、68、75（父亲节）节" },
  },
  {
    num: "08", id: "mars",
    title: { en: "The Mars Imperative", zh: "火星律令" },
    sub: { en: "Multiplanetary species · Starship · the cosmic timeline", zh: "多行星物种 · 星舰 · 宇宙时间线" },
    body: {
      en: "The 2001 Mars trip is the book's most explicit pivot. The story Isaacson reconstructs — a malaria recovery, a Labor Day weekend research binge, the realization that NASA had no plan to put humans on Mars — is the moment Musk's life acquires what he and Isaacson both describe as a 'mission'. The mission is not science. It is insurance: a multiplanetary species cannot be extinguished by a single catastrophe on Earth, and the window for becoming one might be narrow. SpaceX is the operational arm of this mission, and Starship — fully reusable, refuelable, methane-burning, twice the height of a Saturn V — is its decisive vehicle. The book takes Musk's cosmic timeline seriously without endorsing his self-imposed deadlines: Isaacson is more interested in why the urgency feels existential to Musk than in whether 2029 or 2050 is the realistic date. The thread connecting Mars to the rest of the codex is consequentialist: if you genuinely believe civilization has a small window to extend itself across two planets, almost any earthly cost becomes a price worth paying. That belief explains the work pace, the impatience with regulation, the harshness with employees, and — Isaacson suggests — much of the loneliness.",
      zh: "2001 年的火星之旅，是本书最明确的转折。艾萨克森重建的故事——一场疟疾的康复、一个劳工节周末的研究狂飙、意识到 NASA 并无计划把人类送上火星——是马斯克的人生获得他与艾萨克森皆称之为『使命』的那一刻。这使命不是科学。它是保险：一个多行星的物种，无法被地球上一次灾难灭绝；而成为多行星物种的窗口，或许狭窄。SpaceX，是这一使命的执行部门；而 Starship——完全可重用、可再加注、燃烧甲烷、比土星 V 火箭高出一倍——是其决定性载具。本书严肃对待马斯克的宇宙时间线，但不为他自己强加的最后期限背书：艾萨克森更感兴趣于『为何那份紧迫对马斯克而言感觉存在论性』，而非 2029 还是 2050 才是现实的日期。把火星与本『codex』其余部分连接起来的线是后果主义的：若你真心相信文明只有一个狭窄窗口去把自己延展至两个星球，那么几乎任何地球上的代价，都成为一笔值得付的价钱。这一信念，解释了工作节奏、对监管的不耐烦、对员工的严厉——以及，艾萨克森暗示，那份孤独的大部分。",
    },
    sources: { en: "Isaacson chs. 14–15, 22, 28, 34, 53, 59, 95 (Starship launch)", zh: "艾萨克森第 14–15、22、28、34、53、59、95（星舰发射）节" },
  },
  {
    num: "09", id: "ai",
    title: { en: "AI Anxiety", zh: "AI 焦虑" },
    sub: { en: "OpenAI · the split · Neuralink · xAI · the contradiction", zh: "OpenAI · 分裂 · Neuralink · xAI · 矛盾" },
    body: {
      en: "Few threads in the book are as internally contradictory — and Isaacson treats this directly. Musk co-founded OpenAI in 2015 to ensure that the most powerful AI labs would be non-profit and aligned with humanity; he left the board in 2018; he watched it become commercial and dominant; and he co-founded xAI in 2023 explicitly to compete with the entity he had helped create. Neuralink, in Isaacson's reading, is the same logic in hardware: if AI is going to be smarter than humans, the only acceptable response is to bandwidth-merge with it. Tesla's Autopilot work, the Dojo training computer, and the FSD Beta program complete the picture — Musk is simultaneously the loudest voice warning about AI's risks and one of the largest builders of AI capability on Earth. Isaacson does not resolve this; he describes it as Musk's most legible contradiction. The biographer's hypothesis is that Musk's relationship to AI is structurally identical to his relationship to most other forces — he cannot accept being a passenger on a vehicle he does not steer. If extinction is on the table, he prefers to be the one driving toward and away from it.",
      zh: "本书少有几条线如此内在矛盾——而艾萨克森直接对待这一点。马斯克于 2015 年共同创立 OpenAI，目的是确保最强 AI 实验室是非营利的、与人类对齐的；2018 年退出董事会；眼看着它走向商业化、走向主导；并在 2023 年明确为了与他帮忙创建的实体竞争，共同创立 xAI。Neuralink，在艾萨克森的解读中，是同一逻辑的硬件版本：若 AI 将比人类更聪明，那么唯一可接受的回应，是与之进行带宽合并。特斯拉的 Autopilot 工作、Dojo 训练计算机、FSD Beta 计划，补全这一画面——马斯克同时是关于 AI 风险最响亮的警告者，与地球上最大规模的 AI 能力建设者之一。艾萨克森不解决这个；他把它描述为马斯克最易读的矛盾。这位传记作家的假设是：马斯克与 AI 的关系，在结构上与他和大多数其他力量的关系是相同的——他无法接受自己只是一辆他不掌舵的车上的乘客。若灭绝在桌上，他更愿意是那个朝它驶去、又从它驶离的人。",
    },
    sources: { en: "Isaacson chs. 40 (AI), 65 (Neuralink), 66, 93 (FSD AI), 94 (AI for humanity / xAI)", zh: "艾萨克森第 40（人工智能）、65（Neuralink）、66、93（车用 AI）、94（人工智能为人类服务）节" },
  },
  {
    num: "10", id: "pattern",
    title: { en: "The Pattern · The Codex Synthesis", zh: "图样 · Codex 综合" },
    sub: { en: "Pain → drive → engineering → output → relational cost", zh: "痛 → 驱动 → 工程 → 产出 → 关系代价" },
    body: {
      en: "Isaacson closes the book without resolving its opening question. He has rendered a man who has done civilization-altering work and who has hurt people, including those who love him, at every step. The synthesis the biographer offers is not a verdict but a pattern: an early-life wound becomes a tolerance for risk, the tolerance produces a willingness to do what is structurally hard, the willingness produces visible breakthroughs (returning rockets, mass-market EVs, satellite broadband), and the same trait, applied to humans, produces loneliness and damage. This site does not improve on Isaacson's restraint. It reframes the same material as a Codex — a set of frameworks and patterns to read, examine, and argue with — and explicitly invites the reader to disagree. The most honest reading of the biography is that the man and the question are open. We have a 700-page book in part because there is no shorter answer. We have this site in part because there are still patterns inside the book that reward being held up to the light alone.",
      zh: "艾萨克森在书末并未解答它在开篇所提之问。他呈现了一个做了改变文明的工作、并在每一步都伤害过人——包括那些爱他的人——的男人。这位传记作家所提供的综合，不是判决，而是一个图样：早年的伤口，成为一种对风险的容忍；那种容忍，产出做结构上之难事的意愿；那意愿，产出可见的突破（返回的火箭、大众市场的电动车、卫星宽带）；而同样的特质，应用于人类，产出孤独与损害。本网站不去优化艾萨克森的克制。它把同一材料重新框定为一份 Codex——一套可阅读、可审视、可与之争论的框架与模式——并明确邀请读者去不同意。对这本传记最诚实的阅读是：这个人与这个问题，皆开放。我们之所以有一本 700 页的书，部分原因是没有更短的答案。我们之所以有这个网站，部分原因是书里仍有一些图样，值得单独被举到光下端详。",
    },
    sources: { en: "Isaacson prologue · epilogue · whole book", zh: "艾萨克森序章 · 后记 · 全书" },
  },
];

/* ============================================================
   CAPABILITY ERAS — Musk's life timeline as an externalization ladder
   (uses product-engine's CapabilityLadder component)
   ============================================================ */
export type CapabilityEra = { key: string; era: Bi; name: Bi; externalizes: Bi; accent: string };
export const CAPABILITY_ERAS: CapabilityEra[] = [
  { key: "pretoria",   era: { en: "1971 – 1989",         zh: "1971 – 1989" },         name: { en: "Pretoria · the field",                  zh: "比勒陀利亚 · 蕴藏期" },          externalizes: { en: "Survival inside Errol's house. Books and computers as a way out.",                          zh: "在埃罗尔家的生存。书与计算机，作为出口。" },                              accent: "#777a9e" },
  { key: "canada",     era: { en: "1989 – 1992",         zh: "1989 – 1992" },         name: { en: "Canada · the escape",                   zh: "加拿大 · 出走" },                externalizes: { en: "$2 000 of travelers' cheques, a hostel bunk, and a Greyhound pass.",                       zh: "2 000 美元旅行支票、一张青年旅舍的床位、一张灰狗巴士票。" },             accent: "#9b6dff" },
  { key: "penn",       era: { en: "1992 – 1995",         zh: "1992 – 1995" },         name: { en: "Penn · physics & business",             zh: "宾大 · 物理与商业" },            externalizes: { en: "The two majors that defined the toolkit: math intuition + transaction sense.",              zh: "两个专业定义了工具箱：数学直觉 + 交易感。" },                            accent: "#3d8bfd" },
  { key: "zip2",       era: { en: "1995 – 1999",         zh: "1995 – 1999" },         name: { en: "Zip2 · the first sell",                  zh: "Zip2 · 第一次套现" },           externalizes: { en: "Online business directory; $22M payout; first lesson in being fired by his own board.",   zh: "在线商业目录；2200 万美元退出；被自己的董事会赶下台的第一课。" },         accent: "#6fb2ff" },
  { key: "paypal",     era: { en: "1999 – 2002",         zh: "1999 – 2002" },         name: { en: "X.com / PayPal · ejection again",        zh: "X.com / PayPal · 再次出局" },    externalizes: { en: "Merger, ejection, and the war chest that funded SpaceX and Tesla.",                       zh: "合并、出局，以及为 SpaceX 与特斯拉提供资金的战争基金。" },                accent: "#2fd4a8" },
  { key: "spacex",     era: { en: "2002 –",              zh: "2002 至今" },           name: { en: "SpaceX · rockets that come back",        zh: "SpaceX · 会回来的火箭" },         externalizes: { en: "Falcon 1 → Falcon 9 → Dragon → Falcon Heavy → Starlink → Starship.",                       zh: "猎鹰 1 → 猎鹰 9 → Dragon → 重型猎鹰 → 星链 → 星舰。" },                  accent: "#f5a623" },
  { key: "tesla",      era: { en: "2004 –",              zh: "2004 至今" },           name: { en: "Tesla · cars as software",                zh: "特斯拉 · 汽车作为软件" },        externalizes: { en: "Roadster → Model S → Model 3 production hell → Model Y → global volume → Autopilot.",     zh: "Roadster → Model S → Model 3 生产地狱 → Model Y → 全球量产 → Autopilot。" }, accent: "#e87aaf" },
  { key: "twitterx",   era: { en: "2022 –",              zh: "2022 至今" },           name: { en: "Twitter → X · the takeover",             zh: "推特 → X · 接管" },              externalizes: { en: "$44B acquisition, 80% staff reduction, advertiser exodus, partial recovery, political pivot.", zh: "440 亿美元收购、80% 裁员、广告主出走、部分恢复、政治转向。" },           accent: "#ff6b6b" },
  { key: "xai",        era: { en: "2023 –",              zh: "2023 至今" },           name: { en: "xAI / Neuralink / Boring · the cluster",  zh: "xAI / Neuralink / Boring · 集群" }, externalizes: { en: "Smaller in headcount, larger in cultural footprint; tighter coupling with politics.",       zh: "员工数较小，文化足迹更大；与政治耦合更紧。" },                            accent: "#cab8ff" },
  { key: "open",       era: { en: "Open",                zh: "未完待续" },             name: { en: "Open · Isaacson's question",              zh: "未解 · 艾萨克森的提问" },        externalizes: { en: "The biographer's closing question — is the demon necessary for the work? — remains open.",  zh: "传记作家的收尾之问——那恶魔是否为工作所必需？——仍然开放。" },             accent: "#86e0c8" },
];

/* ============================================================
   EXTERNALIZATIONS — what each company externalizes
   ============================================================ */
export type Externalization = { faculty: Bi; product: Bi; gloss: Bi; accent: string };
export const EXTERNALIZATIONS: Externalization[] = [
  { faculty: { en: "Local search",        zh: "本地搜索" },     product: { en: "Zip2",            zh: "Zip2" },         gloss: { en: "Maps + directories as the first ad-supported web product.",                       zh: "地图 + 目录，作为第一种广告支持的网络产品。" },                 accent: "#6fb2ff" },
  { faculty: { en: "Payment",             zh: "支付" },          product: { en: "X.com / PayPal",  zh: "X.com / PayPal" }, gloss: { en: "Email-based money transfer; the bank that lost its banking license and became infrastructure.", zh: "基于邮件的转账；那家失去银行牌照、却成了基础设施的银行。" },     accent: "#2fd4a8" },
  { faculty: { en: "Propulsion",          zh: "推进" },          product: { en: "SpaceX",          zh: "SpaceX" },        gloss: { en: "Falcon 9 returnable boosters; commercial crew; the first reusable orbital rocket.",            zh: "可返回的猎鹰 9 助推器；商业载人；第一种可重用的轨道火箭。" },        accent: "#f5a623" },
  { faculty: { en: "Energy storage",      zh: "储能" },          product: { en: "Tesla",           zh: "特斯拉" },        gloss: { en: "Lithium-ion at automotive scale; vertically integrated battery + powertrain + factory.",        zh: "汽车规模的锂离子电池；垂直整合的电池 + 动力总成 + 工厂。" },        accent: "#e87aaf" },
  { faculty: { en: "Bandwidth",           zh: "带宽" },          product: { en: "Starlink",        zh: "星链" },          gloss: { en: "Low-earth-orbit broadband; Internet routed around terrestrial infrastructure.",                   zh: "近地轨道宽带；绕开地面基础设施的互联网。" },                        accent: "#3d8bfd" },
  { faculty: { en: "Attention",           zh: "注意力" },         product: { en: "Twitter / X",     zh: "推特 / X" },     gloss: { en: "A real-time conversation network; algorithmic moderation as a political object.",                zh: "实时对话网络；作为政治对象的算法审核。" },                          accent: "#ff6b6b" },
  { faculty: { en: "AI",                  zh: "人工智能" },      product: { en: "xAI / Dojo / FSD", zh: "xAI / Dojo / FSD" }, gloss: { en: "A second-mover bet on AGI built on Twitter data and Tesla compute.",                            zh: "建立在推特数据与特斯拉算力之上的、关于 AGI 的后发赌注。" },       accent: "#cab8ff" },
  { faculty: { en: "Brain bandwidth",     zh: "脑带宽" },         product: { en: "Neuralink",       zh: "Neuralink" },     gloss: { en: "The hardware corollary of the AI bet — if you can't beat it, merge with it.",                    zh: "AI 赌注的硬件推论——若你打不过它，那就与之合并。" },                 accent: "#9b6dff" },
];

/* ============================================================
   THE ALGORITHM — Musk's 5-step engineering protocol
   (used by SoftwareStack as the "fabrication stack" of his method)
   ============================================================ */
export type SoftLayer = { key: string; name: Bi; examples: Bi; gloss: Bi; accent: string };
export const SOFT_LAYERS: SoftLayer[] = [
  { key: "question", name: { en: "1 · Question every requirement",      zh: "1 · 质疑每一项需求" },      examples: { en: "Name the human who wrote the requirement; if no one can be named, the requirement is dead",      zh: "说出写下需求那个人的名字；若无人能被说出，该需求即死掉" },                    gloss: { en: "Most requirements are inherited unchallenged. Most can be deleted.",                  zh: "大部分需求都未经挑战地被继承下来。大部分都可被删除。" },                          accent: "#3d8bfd" },
  { key: "delete",   name: { en: "2 · Delete any part or process",       zh: "2 · 删除任何部件或流程" },   examples: { en: "If you aren't adding back at least 10%, you didn't delete enough",                            zh: "若你没加回至少 10%，你删得还不够" },                                              gloss: { en: "Subtraction is the cheapest engineering move and the hardest to make.",              zh: "减法是最便宜的工程动作，也是最难做出的。" },                                       accent: "#6fb2ff" },
  { key: "simplify", name: { en: "3 · Simplify and optimize",            zh: "3 · 简化与优化" },           examples: { en: "Only after steps 1 & 2; otherwise you optimize toward what shouldn't exist",                    zh: "只在 1、2 步之后；否则你是在向『不该存在之物』优化" },                            gloss: { en: "Pre-optimization is the most common form of waste.",                                 zh: "过早优化，是最常见的浪费形态。" },                                                 accent: "#2fd4a8" },
  { key: "accelerate", name: { en: "4 · Accelerate cycle time",          zh: "4 · 加速循环时间" },         examples: { en: "Every process can run faster; the limit is almost never physical, usually procedural",          zh: "每个流程都能更快运行；极限几乎从不是物理的，通常是程序性的" },                  gloss: { en: "Speed is the meta-output. Slow processes hide everything wrong inside them.",        zh: "速度是元产出。缓慢的流程，把它内部的每一处错误都藏起来。" },                       accent: "#f5a623" },
  { key: "automate", name: { en: "5 · Automate (last, not first)",        zh: "5 · 自动化（最后，而非最先）" }, examples: { en: "Automating a bad process locks the badness in metal. Do steps 1–4 first.",                     zh: "自动化一个坏流程，把坏冻结在金属里。先做 1–4。" },                              gloss: { en: "The Cybertruck and FSD lines learned this the hard way.",                            zh: "Cybertruck 与 FSD 产线，是吃了大亏才学到。" },                                     accent: "#9b6dff" },
  { key: "idiot",    name: { en: "Corollary · the Idiot Index",           zh: "推论 · 傻瓜指数" },           examples: { en: "Finished-part price ÷ raw-material cost. High idiot index = supplier opportunity",              zh: "成品价 ÷ 原材料成本。傻瓜指数高 = 供应商机会" },                                  gloss: { en: "If the ratio is 5×, your supplier is taxing you for an inefficiency you could remove.", zh: "若比率为 5 倍，你的供应商是在为你能去除的低效率向你收税。" },                    accent: "#cab8ff" },
  { key: "fire",     name: { en: "Corollary · fire the affable stupid",    zh: "推论 · 解雇随和的愚蠢" },       examples: { en: "Comradely incompetence sinks the company quietly; remove it without ceremony.",                  zh: "随和的无能悄悄地拖垮公司；不动声色地除掉它。" },                                  gloss: { en: "Isaacson notes the human cost. Musk denies it has one.",                              zh: "艾萨克森记下了人性代价。马斯克否认它有代价。" },                                  accent: "#e87aaf" },
  { key: "skip",     name: { en: "Corollary · skip the meeting",          zh: "推论 · 跳过会议" },           examples: { en: "Walk out of any meeting that is not currently producing value. Do not apologize.",               zh: "走出任何当前不在产生价值的会议。不要道歉。" },                                    gloss: { en: "Saves the time and broadcasts the protocol.",                                         zh: "省下时间，也广播协议。" },                                                          accent: "#86e0c8" },
];

/* ============================================================
   FIRST PRINCIPLES — case decompositions
   ============================================================ */
export type NeedTier = { key: string; level: Bi; need: Bi; lack: Bi; products: Bi; accent: string };
export const NEED_TIERS: NeedTier[] = [
  { key: "rocket",  level: { en: "Rocket cost",            zh: "火箭成本" },       need: { en: "Why does a launch cost $60M?",             zh: "为何一次发射要 6000 万美元？" }, lack: { en: "Aluminum, copper, titanium, carbon fiber, kerosene at market = perhaps 2% of price.",            zh: "市场上的铝、铜、钛、碳纤维、煤油 = 价格的或许 2%。" },                products: { en: "Conclusion: rockets are mispriced. Found a company. (Isaacson ch. 14)",                     zh: "结论：火箭被错误定价。创办一家公司。（艾萨克森第 14 节）" },                          accent: "#f5a623" },
  { key: "battery", level: { en: "Battery cost / kWh",      zh: "电池每千瓦时成本" }, need: { en: "Why does a kWh cost $600 in 2008?",          zh: "为何 2008 年一千瓦时电池要 600 美元？" }, lack: { en: "Cobalt, nickel, manganese, lithium carbonate, aluminum, polymer at LME prices ≈ $80/kWh raw.",   zh: "按 LME 价格的钴、镍、锰、碳酸锂、铝、聚合物原料 ≈ 80 美元/千瓦时。" }, products: { en: "Pursue the ratio: integrate, scale, integrate again. (Gigafactory, then 4680 cells)",          zh: "追那个比率：整合、放大、再整合。（吉佳工厂，再到 4680 电池）" },                         accent: "#e87aaf" },
  { key: "tunnel",  level: { en: "Tunnel cost / mile",       zh: "每英里隧道成本" },  need: { en: "Why does a tunnel cost $1B/mi in 2016?",     zh: "为何 2016 年隧道每英里 10 亿美元？" }, lack: { en: "A pickup-sized borer running continuously without crew change ≈ a small fraction of the cost.", zh: "皮卡大小、不换班连续运行的钻机 ≈ 成本的一小部分。" },                  products: { en: "Boring Company. Not yet validated; Isaacson is cautious about the verdict.",                  zh: "Boring 公司。尚未被证实；艾萨克森对裁决保持谨慎。" },                                   accent: "#9b6dff" },
  { key: "lidar",   level: { en: "Autonomous driving",        zh: "自动驾驶" },        need: { en: "Why does Waymo need lidar?",                  zh: "为何 Waymo 需要激光雷达？" },          lack: { en: "Humans drive with vision only. Cameras + sufficient training data, in principle, can match.",       zh: "人类只用视觉开车。原则上，摄像头 + 足够的训练数据可以匹及。" },          products: { en: "FSD: cameras only. Disputed inside Tesla for years; still disputed outside.",                   zh: "FSD：只用摄像头。在特斯拉内部争议多年；外部仍有争议。" },                              accent: "#3d8bfd" },
  { key: "starship",level: { en: "Starship reuse",            zh: "星舰重复使用" },     need: { en: "Why does a rocket need landing legs?",         zh: "为何火箭需要起落架？" },                  lack: { en: "Legs are mass; mass is fuel; fuel is range. Catch the booster with the tower instead.",            zh: "起落架是质量；质量是燃料；燃料是航程。改用塔架接住助推器。" },           products: { en: "Mechazilla 'chopsticks'. Engineered into Super Heavy. (Isaacson ch. 59)",                       zh: "『机械斯拉』筷子。被纳入 Super Heavy 工程。（艾萨克森第 59 节）" },                  accent: "#6fb2ff" },
  { key: "twitter", level: { en: "Twitter compute cost",      zh: "推特算力成本" },     need: { en: "Why does Twitter pay $100M/yr for a Sacramento data center?", zh: "为何推特每年为萨克拉门托的数据中心付 1 亿美元？" }, lack: { en: "Servers can be shipped 600 mi north overnight if the question is asked rudely enough.",             zh: "若问得够粗鲁，服务器可以一夜被运到 600 英里以北。" },                       products: { en: "Christmas 2022 server raid. Took down 95% of the bill, also took down stability. (ch. 92)",       zh: "2022 年圣诞节服务器大洗劫。砍掉了 95% 的账单，也砍掉了稳定性。（第 92 节）" },        accent: "#ff6b6b" },
];

export type ValueTerm = { sym: string; name: Bi; gloss: Bi; sign: "+" | "−"; accent: string };
export const VALUE_TERMS: ValueTerm[] = [
  { sym: "I", name: { en: "Idiot index",        zh: "傻瓜指数" },    gloss: { en: "Finished price ÷ raw material cost. Higher = more room to cut.", zh: "成品价 ÷ 原材料成本。越高 = 越多可砍空间。" },                   sign: "−", accent: "#9b6dff" },
  { sym: "v", name: { en: "Cycle time",         zh: "循环时间" },    gloss: { en: "How long one iteration takes. Lower is more dangerous.",          zh: "一次迭代所需的时间。越低越危险。" },                                  sign: "−", accent: "#f5a623" },
  { sym: "ρ", name: { en: "Defect rate",         zh: "缺陷率" },      gloss: { en: "What survives the post-delete period intact.",                    zh: "在『删除后』时期内完好幸存之物。" },                                    sign: "−", accent: "#e87aaf" },
  { sym: "C", name: { en: "Cost per unit",       zh: "单件成本" },    gloss: { en: "The number Wall Street trades on.",                              zh: "华尔街用以交易的那个数。" },                                            sign: "−", accent: "#3d8bfd" },
  { sym: "S", name: { en: "Surge intensity",     zh: "狂飙强度" },    gloss: { en: "How much of normal life is suspended this quarter.",              zh: "本季度有多少『正常生活』被暂停。" },                                    sign: "+", accent: "#2fd4a8" },
  { sym: "H", name: { en: "Human cost",          zh: "人性代价" },    gloss: { en: "Marriages, sleep, lawsuits. Almost never on the dashboard.",      zh: "婚姻、睡眠、诉讼。几乎从不在仪表盘上。" },                                sign: "+", accent: "#6fb2ff" },
];

/* ============================================================
   DESIGN PRINCIPLES — what Musk's engineering looks like under the hood
   (used by InterfaceLab)
   ============================================================ */
export type DesignPrinciple = { key: string; name: Bi; bad: Bi; good: Bi; accent: string };
export const DESIGN_PRINCIPLES: DesignPrinciple[] = [
  { key: "vertical",   name: { en: "Vertical integration",         zh: "垂直整合" },           bad: { en: "Buy from suppliers who hold the margin and the schedule",                                     zh: "向掌握利润与排期的供应商购买" },                                              good: { en: "Make the cell, the pack, the motor, the inverter, the line that builds the line",                  zh: "造电芯、电池组、电机、逆变器、以及造产线的产线" },                                accent: "#3d8bfd" },
  { key: "compress",   name: { en: "Schedule compression",          zh: "进度压缩" },           bad: { en: "Plan the program; defend the timeline in committee",                                          zh: "规划计划；在委员会里捍卫时间线" },                                             good: { en: "Halve the deadline; let surfacing failure reveal the actual bottleneck",                           zh: "把最后期限砍半；让冒出来的失败揭示真正的瓶颈" },                                  accent: "#f5a623" },
  { key: "founder",    name: { en: "Founder in the room",            zh: "创始人在房间里" },     bad: { en: "Quarterly business reviews; manager chains; PowerPoint",                                       zh: "季度业务回顾；管理链条；PowerPoint" },                                          good: { en: "Founder reviews the part itself, with the engineer, weekly, sometimes hourly",                     zh: "创始人亲自审看那个零件，与工程师，每周——有时每小时" },                          accent: "#2fd4a8" },
  { key: "no-prereq",  name: { en: "No-prerequisite hiring",         zh: "无前提门槛招聘" },     bad: { en: "PhD required; 10 years experience; major OEM background",                                      zh: "必须博士；十年经验；大型 OEM 背景" },                                            good: { en: "Smart, hungry, can do the math, will move; resume length is uncorrelated",                          zh: "聪明、饥饿、能算数学、愿意搬家；简历长度无关" },                                  accent: "#9b6dff" },
  { key: "physical",   name: { en: "Floor over deck",                zh: "车间胜过演示" },       bad: { en: "Decks summarize what is happening on the line",                                                  zh: "演示总结产线上正在发生之事" },                                                 good: { en: "Walk the line. Touch the part. The deck is a lossy abstraction of the floor",                       zh: "巡视产线。触碰零件。演示是对车间的有损抽象" },                                    accent: "#6fb2ff" },
];

export type DesignDiscipline = { name: Bi; focus: Bi; accent: string };
export const DESIGN_DISCIPLINES: DesignDiscipline[] = [
  { name: { en: "Aerospace mechanical",       zh: "航空航天机械" },   focus: { en: "Welds, alloys, stress, refrigeration",            zh: "焊接、合金、应力、低温" },                accent: "#f5a623" },
  { name: { en: "Powertrain electrical",       zh: "动力总成电气" },   focus: { en: "Cells, packs, inverters, motors, thermal",        zh: "电芯、电池组、逆变器、电机、热管理" },     accent: "#e87aaf" },
  { name: { en: "Manufacturing systems",        zh: "制造系统" },        focus: { en: "Cells, fixtures, robots, the line that makes the line", zh: "工位、夹具、机器人、造产线的产线" },     accent: "#3d8bfd" },
  { name: { en: "Software platforms",          zh: "软件平台" },         focus: { en: "OTA, FSD, fleet learning, Twitter rewrites",       zh: "OTA、FSD、车队学习、推特重写" },              accent: "#2fd4a8" },
  { name: { en: "Real estate & infra",          zh: "地产与基建" },       focus: { en: "Gigafactories, Starbase, Boca Chica, Sacramento",  zh: "吉佳工厂、星际基地、博卡奇卡、萨克拉门托" }, accent: "#9b6dff" },
  { name: { en: "Capital allocation",           zh: "资本配置" },          focus: { en: "Stock margin, fundraising surges, $44B Twitter",   zh: "股票保证金、融资狂飙、440 亿美元的推特" },     accent: "#6fb2ff" },
];

/* ============================================================
   PRODUCTION ERAS — the way work happens across the companies
   ============================================================ */
export type ProductionEra = { key: string; name: Bi; era: Bi; cost: number; volume: number; gloss: Bi; accent: string };
export const PRODUCTION_ERAS: ProductionEra[] = [
  { key: "zip2",      name: { en: "Zip2 build",                   zh: "Zip2 时期" },          era: { en: "1995–99",       zh: "1995–99" },     cost: 0.40, volume: 0.10, gloss: { en: "Lean web startup; first lesson in scale and politics",                          zh: "精益网络创业；规模与政治的第一课" },                            accent: "#777a9e" },
  { key: "paypal",    name: { en: "X.com / PayPal",                zh: "X.com / PayPal" },     era: { en: "1999–2002",     zh: "1999–2002" },   cost: 0.55, volume: 0.35, gloss: { en: "Banking infra + risk + speed; ejection #2",                                      zh: "银行基础设施 + 风险 + 速度；第二次出局" },                         accent: "#6fb2ff" },
  { key: "falcon1",   name: { en: "Falcon 1 era",                  zh: "猎鹰 1 时期" },         era: { en: "2002–08",       zh: "2002–08" },     cost: 0.85, volume: 0.05, gloss: { en: "Three failures, then the fourth flight saved the company",                       zh: "三连败，第四次发射救了公司" },                                  accent: "#f5a623" },
  { key: "model-s",   name: { en: "Tesla Model S",                  zh: "特斯拉 Model S" },     era: { en: "2008–12",       zh: "2008–12" },     cost: 0.55, volume: 0.20, gloss: { en: "Beautiful sedan; rescue financing; the company survives",                         zh: "漂亮的轿车；救命融资；公司活下来" },                              accent: "#e87aaf" },
  { key: "fremont",   name: { en: "Fremont production hell",        zh: "弗里蒙特生产地狱" },     era: { en: "2017–19",       zh: "2017–19" },     cost: 0.40, volume: 0.70, gloss: { en: "Model 3 ramps; surge mode is born; manager fatality count rises",                  zh: "Model 3 量产爬坡；狂飙模式诞生；经理伤亡数上升" },                  accent: "#2fd4a8" },
  { key: "shanghai",  name: { en: "Shanghai Gigafactory",            zh: "上海吉佳工厂" },      era: { en: "2019–21",       zh: "2019–21" },     cost: 0.20, volume: 0.85, gloss: { en: "Speed civilization at work; cars roll out in months not years",                    zh: "速度文明的工作方式；汽车以月、而非年的尺度下线" },                accent: "#3d8bfd" },
  { key: "boca",      name: { en: "Boca Chica Starbase",             zh: "博卡奇卡星际基地" },   era: { en: "2020–",         zh: "2020 至今" },    cost: 0.55, volume: 0.55, gloss: { en: "Raptor revisions; chopsticks; the largest rocket in history",                       zh: "猛禽迭代；筷子；史上最大火箭" },                                 accent: "#9b6dff" },
  { key: "twitter",   name: { en: "Twitter takeover",                zh: "推特接管" },           era: { en: "2022–",         zh: "2022 至今" },    cost: 0.30, volume: 0.95, gloss: { en: "80% staff reduction; advertiser exodus; political pivot",                          zh: "80% 裁员；广告主出走；政治转向" },                              accent: "#ff6b6b" },
];

export type SupplyStage = { name: Bi; gloss: Bi; accent: string };
export const SUPPLY_STAGES: SupplyStage[] = [
  { name: { en: "Pretoria → Penn",     zh: "比勒陀利亚 → 宾大" },    gloss: { en: "Boyhood reading; the toolkit acquires its breadth",       zh: "童年的阅读；工具箱获得它的广度" },                  accent: "#777a9e" },
  { name: { en: "Penn → Stanford",      zh: "宾大 → 斯坦福" },         gloss: { en: "Two days at Stanford; out the door to internet money",     zh: "在斯坦福待了两天；出门追网络上的钱" },             accent: "#3d8bfd" },
  { name: { en: "Web → atoms",          zh: "网络 → 原子" },           gloss: { en: "From bits to rockets and cars; physical engineering returns", zh: "从比特到火箭与汽车；物理工程归来" },              accent: "#2fd4a8" },
  { name: { en: "Atoms → orbit",        zh: "原子 → 轨道" },           gloss: { en: "Reusable rockets, satellite broadband, Mars",              zh: "可重用火箭、卫星宽带、火星" },                       accent: "#f5a623" },
  { name: { en: "Orbit → attention",     zh: "轨道 → 注意力" },         gloss: { en: "Twitter takeover; platforms as political objects",          zh: "推特接管；平台作为政治对象" },                       accent: "#ff6b6b" },
  { name: { en: "Attention → AI",        zh: "注意力 → AI" },          gloss: { en: "xAI, Neuralink, the contradictions documented in ch. 94",  zh: "xAI、Neuralink、第 94 节中所记的矛盾" },              accent: "#cab8ff" },
];

/* ============================================================
   FABRICATION / ENGINEERING LOOP — Musk's daily work pattern
   ============================================================ */
export type LoopStage = { key: string; name: Bi; gloss: Bi; accent: string };
export const LOOP_STAGES: LoopStage[] = [
  { key: "obs",   name: { en: "Walk the floor",          zh: "巡视车间" },         gloss: { en: "Observe the actual process, not its abstraction",          zh: "观察实际流程，而非它的抽象" },                accent: "#3d8bfd" },
  { key: "delete", name: { en: "Delete on the spot",      zh: "当场删除" },         gloss: { en: "Approve removal of the questioned requirement, immediately", zh: "立刻批准删除那个被质疑的需求" },              accent: "#6fb2ff" },
  { key: "set",    name: { en: "Set an impossible date",  zh: "定一个不可能日期" }, gloss: { en: "Publicly commit; halve the team's planned schedule",        zh: "公开承诺；把团队规划的进度砍半" },             accent: "#2fd4a8" },
  { key: "surge",  name: { en: "Surge",                   zh: "狂飙" },             gloss: { en: "Move everyone in; replace anyone who flinches",            zh: "把所有人调进来；替换任何退缩者" },             accent: "#f5a623" },
  { key: "ship",   name: { en: "Ship · public",            zh: "发布 · 公开" },     gloss: { en: "Announce; livestream the launch or the demo",              zh: "宣布；直播发射或演示" },                       accent: "#9b6dff" },
  { key: "next",   name: { en: "Move to the next crisis",  zh: "转向下一个危机" },  gloss: { en: "Repeat. The pause between crises is, by design, short",    zh: "重复。两次危机间的停顿，按设计，极短" },         accent: "#e87aaf" },
];

export type PersuasivePattern = { name: Bi; effect: Bi; accent: string };
export const PERSUASIVE_PATTERNS: PersuasivePattern[] = [
  { name: { en: "The deadline that everyone says is impossible", zh: "人人都说不可能的最后期限" }, effect: { en: "Reveals the real bottleneck within a week",                              zh: "一周内揭示真正瓶颈" },                                     accent: "#3d8bfd" },
  { name: { en: "The all-hands midnight email",                  zh: "深夜全员邮件" },             effect: { en: "Sets the new operating tempo for the company",                            zh: "为公司设定新的运行节拍" },                                 accent: "#f5a623" },
  { name: { en: "The hardcore loyalty form",                     zh: "硬核忠诚表" },                effect: { en: "Sorts the workforce in 24 hours",                                          zh: "24 小时内为劳动力分类" },                                accent: "#ff6b6b" },
  { name: { en: "The public livestream",                         zh: "公开直播" },                 effect: { en: "Aligns the company around a single visible deliverable",                  zh: "把公司对齐到一个可见的可交付物上" },                       accent: "#2fd4a8" },
];

/* ============================================================
   COMPANIES RADAR — 8 companies × 6 axes
   ============================================================ */
export type EconAxis = { key: string; name: Bi };
export const ECON_AXES: EconAxis[] = [
  { key: "ambition",  name: { en: "Ambition",                 zh: "雄心" } },
  { key: "engineer",  name: { en: "Engineering depth",         zh: "工程深度" } },
  { key: "capital",   name: { en: "Capital intensity",         zh: "资本强度" } },
  { key: "regul",     name: { en: "Regulatory exposure",       zh: "监管暴露" } },
  { key: "culture",   name: { en: "Cultural impact",           zh: "文化影响" } },
  { key: "personal",  name: { en: "Personal cost",             zh: "个人代价" } },
];

export type MarketModel = { key: string; name: Bi; era: Bi; gloss: Bi; scores: Record<string, number>; accent: string };
export const MARKET_MODELS: MarketModel[] = [
  { key: "zip2",     name: { en: "Zip2",            zh: "Zip2" },           era: { en: "1995–99",   zh: "1995–99" },   gloss: { en: "Web directory; the warm-up",                       zh: "网络目录；预热" },                          scores: { ambition: 0.30, engineer: 0.35, capital: 0.20, regul: 0.10, culture: 0.20, personal: 0.40 }, accent: "#6fb2ff" },
  { key: "paypal",   name: { en: "X.com / PayPal",  zh: "X.com / PayPal" }, era: { en: "1999–02",   zh: "1999–02" },   gloss: { en: "Payments infra; the war chest",                     zh: "支付基础设施；战争基金" },                  scores: { ambition: 0.55, engineer: 0.55, capital: 0.45, regul: 0.55, culture: 0.45, personal: 0.55 }, accent: "#2fd4a8" },
  { key: "spacex",   name: { en: "SpaceX",          zh: "SpaceX" },          era: { en: "2002–",     zh: "2002–" },     gloss: { en: "Falcon → Starship; the mission company",            zh: "猎鹰 → 星舰；使命公司" },                  scores: { ambition: 0.98, engineer: 0.98, capital: 0.95, regul: 0.85, culture: 0.85, personal: 0.85 }, accent: "#f5a623" },
  { key: "tesla",    name: { en: "Tesla",           zh: "特斯拉" },           era: { en: "2004–",     zh: "2004–" },     gloss: { en: "Cars as software; energy as service",               zh: "汽车作为软件；能源作为服务" },              scores: { ambition: 0.90, engineer: 0.90, capital: 0.98, regul: 0.80, culture: 0.95, personal: 0.95 }, accent: "#e87aaf" },
  { key: "boring",   name: { en: "Boring Co.",      zh: "Boring 公司" },     era: { en: "2016–",     zh: "2016–" },     gloss: { en: "Tunneling at fraction-cost; jury still out",         zh: "低价钻隧；裁决未到" },                     scores: { ambition: 0.55, engineer: 0.55, capital: 0.45, regul: 0.65, culture: 0.30, personal: 0.30 }, accent: "#9b6dff" },
  { key: "neuralink",name: { en: "Neuralink",        zh: "Neuralink" },       era: { en: "2016–",     zh: "2016–" },     gloss: { en: "Brain-machine bandwidth; the AI hedge",              zh: "脑机带宽；AI 对冲" },                       scores: { ambition: 0.85, engineer: 0.80, capital: 0.50, regul: 0.95, culture: 0.55, personal: 0.50 }, accent: "#cab8ff" },
  { key: "twitter",  name: { en: "Twitter / X",      zh: "推特 / X" },          era: { en: "2022–",     zh: "2022–" },     gloss: { en: "Attention as political object; the inversion",        zh: "注意力作为政治对象；反转" },                scores: { ambition: 0.75, engineer: 0.55, capital: 0.85, regul: 0.95, culture: 0.98, personal: 0.95 }, accent: "#ff6b6b" },
  { key: "xai",      name: { en: "xAI",              zh: "xAI" },              era: { en: "2023–",     zh: "2023–" },     gloss: { en: "The contradiction made into a company",              zh: "把矛盾做成一家公司" },                      scores: { ambition: 0.90, engineer: 0.75, capital: 0.75, regul: 0.85, culture: 0.75, personal: 0.55 }, accent: "#3d8bfd" },
];

/* ============================================================
   AI DESIGN AUTONOMY LEVELS — Musk's AI arc itself, levelled
   (AIProductSim reads this as a ladder)
   ============================================================ */
export type AutonomyLevel = { key: string; level: string; name: Bi; gloss: Bi; example: Bi; accent: string };
export const AUTONOMY_LEVELS: AutonomyLevel[] = [
  { key: "L0", level: "L0", name: { en: "Anxiety, public",          zh: "公开焦虑" },         gloss: { en: "Warns AI is humanity's biggest existential threat — interviews, podcasts",            zh: "警告 AI 是人类最大的存在威胁——访谈、播客" },                          example: { en: "Joe Rogan 2018; multiple Twitter threads since 2014",                        zh: "2018 年的 Joe Rogan；2014 年起多条推文" },                                   accent: "#3d8bfd" },
  { key: "L1", level: "L1", name: { en: "Co-founding hedge",         zh: "联合创立对冲" },      gloss: { en: "OpenAI as non-profit alignment org; Musk co-founds in 2015",                            zh: "OpenAI 作为非营利对齐组织；2015 年联合创立" },                          example: { en: "Isaacson ch. 40; $50M+ early funding",                                        zh: "艾萨克森第 40 节；早期 5000 万美元以上资金" },                                accent: "#6fb2ff" },
  { key: "L2", level: "L2", name: { en: "Disagreement & exit",        zh: "分歧与退出" },        gloss: { en: "Differences over commercial vs. open path; departure from OpenAI board, 2018",         zh: "在商业 vs. 开放路径上的分歧；2018 年从 OpenAI 董事会退出" },              example: { en: "Isaacson ch. 40 — Page conversation reframed",                                zh: "艾萨克森第 40 节——重新框定的 Page 对话" },                                    accent: "#2fd4a8" },
  { key: "L3", level: "L3", name: { en: "Hardware hedge",             zh: "硬件对冲" },          gloss: { en: "Neuralink as the 'if you can't beat it, merge with it' bet",                            zh: "Neuralink 作为『打不过就合并』的赌注" },                                  example: { en: "Isaacson chs. 65–66; first human implant, 2024",                              zh: "艾萨克森第 65–66 节；2024 年首次人体植入" },                                  accent: "#9b6dff" },
  { key: "L4", level: "L4", name: { en: "Compete, internally",         zh: "内部建设竞争对手" }, gloss: { en: "Tesla AI: Autopilot, FSD, Dojo, Optimus — the largest non-pure-AI builder of AI",       zh: "特斯拉 AI：Autopilot、FSD、Dojo、Optimus——最大的非纯 AI 公司的 AI 建设者" }, example: { en: "Isaacson chs. 41, 64, 77, 93",                                                zh: "艾萨克森第 41、64、77、93 节" },                                                accent: "#f5a623" },
  { key: "L5", level: "L5", name: { en: "Compete, externally · xAI",   zh: "外部竞争 · xAI" },    gloss: { en: "Found a new company explicitly to compete with OpenAI; integrate with X data",          zh: "明确为与 OpenAI 竞争而创办新公司；与 X 数据整合" },                       example: { en: "Isaacson ch. 94; Grok launches November 2023",                                zh: "艾萨克森第 94 节；2023 年 11 月 Grok 发布" },                                  accent: "#e87aaf" },
];

/* ============================================================
   MIND ↔ MACHINE MERGE — Musk's working theory of the AI integration
   ============================================================ */
export type MergeStage = { key: string; name: Bi; distance: Bi; gloss: Bi; accent: string };
export const MERGE_STAGES: MergeStage[] = [
  { key: "outside",  name: { en: "External tool",            zh: "外部工具" },         distance: { en: "Smartphone in hand · app in browser",                       zh: "手中智能机 · 浏览器中的应用" },               gloss: { en: "Today. AI sits outside; user opts in.",                                                   zh: "今日。AI 在外部；用户选择性接入。" },                                  accent: "#3d8bfd" },
  { key: "ambient",  name: { en: "Ambient",                   zh: "弥漫式" },           distance: { en: "Smartwatch · car · home assistant",                          zh: "智能手表 · 汽车 · 家居助手" },                  gloss: { en: "AI in the environment; consent becomes implicit.",                                          zh: "AI 在环境中；同意变得隐含。" },                                          accent: "#6fb2ff" },
  { key: "wearable", name: { en: "Wearable / overlay",        zh: "可穿戴 / 叠加" },   distance: { en: "AR glasses · earpieces · always-on agent",                   zh: "AR 眼镜 · 耳机 · 常驻代理" },                  gloss: { en: "AI overlaid on perception; cognitive prosthetic.",                                          zh: "AI 叠加于感知；认知义肢。" },                                            accent: "#2fd4a8" },
  { key: "neural",   name: { en: "Neural read",                zh: "神经读取" },         distance: { en: "Non-invasive BCI · EEG agents",                              zh: "非侵入式脑机 · 脑电代理" },                    gloss: { en: "Intent decoded without surgery; bandwidth still low.",                                       zh: "无需手术，意图被解码；带宽仍低。" },                                      accent: "#f5a623" },
  { key: "implant",  name: { en: "Neural write",                zh: "神经写入" },         distance: { en: "Neuralink · invasive arrays · bidirectional",                zh: "Neuralink · 侵入式阵列 · 双向" },              gloss: { en: "Bandwidth opens. Identity question opens with it.",                                          zh: "带宽打开。身份问题随之打开。" },                                          accent: "#9b6dff" },
  { key: "merge",    name: { en: "Merge",                       zh: "合并" },             distance: { en: "Continuous · undecidable boundary",                          zh: "连续 · 边界不可决" },                          gloss: { en: "Speculative. The Codex closes here, where Isaacson stops.",                                  zh: "推测性。Codex 在此处合上，正是艾萨克森止步之处。" },                       accent: "#cab8ff" },
];

/* ============================================================
   FUTURES — the four near-term Musk arcs, as the book frames them
   ============================================================ */
export type Future = { name: Bi; horizon: Bi; desc: Bi; accent: string };
export const FUTURES: Future[] = [
  { name: { en: "Starship to LEO routinely",   zh: "星舰常规进入近地轨道" },  horizon: { en: "2024–26",        zh: "2024–26" },      desc: { en: "Reusable super-heavy lift becomes routine; satellite launch cost drops another order of magnitude.",   zh: "可重用超重型运载成为常态；卫星发射成本再降一个数量级。" },                  accent: "#f5a623" },
  { name: { en: "Tesla AI · robotaxi",          zh: "特斯拉 AI · Robotaxi" },  horizon: { en: "2025–28",        zh: "2025–28" },      desc: { en: "Vision-only FSD reaches L4 on highways; Tesla's market story becomes 'we are an AI company'.",         zh: "纯视觉 FSD 在高速公路达到 L4；特斯拉的市场叙事转为『我们是 AI 公司』。" },     accent: "#e87aaf" },
  { name: { en: "X as everything-app",          zh: "X 作为万能应用" },        horizon: { en: "2024–27 (?)",     zh: "2024–27（？）" }, desc: { en: "Twitter rebuild as WeChat-style super-app; payments, AI agents, video; advertiser story uncertain.",     zh: "推特重建为微信式超级应用；支付、AI 代理、视频；广告主故事不确定。" },        accent: "#ff6b6b" },
  { name: { en: "Crewed flight to Mars",        zh: "载人飞往火星" },           horizon: { en: "2030s+ (?)",     zh: "2030 年代+（？）" }, desc: { en: "Isaacson is cautious about dates; the mission is the consistent thread.",                                zh: "艾萨克森对日期保持谨慎；那项使命是贯穿始终的线。" },                          accent: "#cab8ff" },
];

/* ============================================================
   CODEX CAPACITIES — the eight axes the book argues Musk runs on
   ============================================================ */
export type Capacity = { sym: string; name: Bi; gloss: Bi; craft: number; industrial: number; ai: number };
export const CAPACITIES: Capacity[] = [
  { sym: "R",  name: { en: "Risk tolerance",          zh: "风险容忍" },           gloss: { en: "Margin for catastrophe in private and public life",                  zh: "在私人与公共生活中对灾难的余量" },                  craft: 0.95, industrial: 0.95, ai: 0.85 },
  { sym: "F",  name: { en: "First-principles posture", zh: "第一性原理姿态" },     gloss: { en: "Refusal to inherit cost structures or industry assumptions",        zh: "拒绝继承成本结构或行业假设" },                      craft: 0.85, industrial: 0.95, ai: 0.95 },
  { sym: "U",  name: { en: "Urgency",                  zh: "紧迫感" },             gloss: { en: "Cosmic-timescale impatience applied to weekly deliverables",         zh: "把宇宙尺度的不耐烦应用于周度交付物" },              craft: 0.55, industrial: 0.90, ai: 0.95 },
  { sym: "V",  name: { en: "Vertical depth",            zh: "垂直深度" },           gloss: { en: "Build the cell, pack, motor, vehicle, factory, network",             zh: "造电芯、电池组、电机、整车、工厂、网络" },           craft: 0.10, industrial: 0.85, ai: 0.95 },
  { sym: "C",  name: { en: "Capital command",           zh: "资本指挥力" },          gloss: { en: "Move billions on a tweet; weather a margin call by selling tesla shares", zh: "靠一条推文调动数十亿；通过卖特斯拉股份扛过保证金追缴" }, craft: 0.20, industrial: 0.75, ai: 0.95 },
  { sym: "M",  name: { en: "Mission frame",             zh: "使命框架" },            gloss: { en: "Multiplanetary species · AI for humanity · etc.",                    zh: "多行星物种 · 人工智能为人类服务 · 等" },             craft: 0.30, industrial: 0.85, ai: 0.95 },
  { sym: "S",  name: { en: "Spotlight tolerance",       zh: "聚光灯容忍度" },        gloss: { en: "Operates at maximum public scrutiny without flinching",              zh: "在最大公开审视下不动声色地运行" },                  craft: 0.20, industrial: 0.45, ai: 0.95 },
  { sym: "H",  name: { en: "Human cost · paid",         zh: "人性代价 · 已付" },     gloss: { en: "Marriages, friendships, employee mental health, regulatory goodwill",  zh: "婚姻、友谊、员工心理健康、监管善意" },               craft: 0.40, industrial: 0.85, ai: 0.95 },
];

/* ============================================================
   RECURSIVE CODEX ENGINE — the pattern at every scale
   ============================================================ */
export type RecursionLayer = { k: string; name: Bi; scale: Bi; move: Bi; color: string };
export const RECURSION_LAYERS: RecursionLayer[] = [
  { k: "self",    name: { en: "Self",                        zh: "自我" },             scale: { en: "One body, one head, scheduled in 5-minute blocks",                zh: "一具身体，一颗头脑，按 5 分钟一格排程" },           move: { en: "Tolerate the discomfort; ship anyway",                                 zh: "忍受不适；照样发布" },                              color: "#777a9e" },
  { k: "team",    name: { en: "Team",                        zh: "团队" },             scale: { en: "10 engineers at a whiteboard",                                     zh: "白板前的 10 位工程师" },                            move: { en: "Halve the deadline; replace the team member who flinches",            zh: "把最后期限砍半；替换那位退缩的成员" },             color: "#3d8bfd" },
  { k: "company", name: { en: "Company",                     zh: "公司" },             scale: { en: "10 000 employees across factories and continents",                  zh: "横跨工厂与大洲的一万名员工" },                       move: { en: "Surge the entire firm onto the bottleneck",                            zh: "把整家公司狂飙至那个瓶颈" },                       color: "#6fb2ff" },
  { k: "sector",  name: { en: "Sector",                      zh: "部门" },             scale: { en: "An entire industry — autos, launch, comms — restructures around the threat",  zh: "整个行业——汽车、发射、通信——围绕这一威胁重组" },     move: { en: "Force the incumbents to adapt or die",                                  zh: "迫使既有玩家适应或消亡" },                           color: "#2fd4a8" },
  { k: "culture", name: { en: "Culture",                     zh: "文化" },             scale: { en: "Conversation about innovation, work, and risk shifts globally",     zh: "关于创新、工作与风险的对话全球转向" },              move: { en: "Become the symbol everyone projects onto — for & against",             zh: "成为人人投射的符号——支持与反对" },                color: "#f5a623" },
  { k: "civ",     name: { en: "Civilization",                zh: "文明" },             scale: { en: "EV transition, reusable launch, satellite broadband, AI debate",     zh: "电动化、可重用发射、卫星宽带、AI 辩论" },           move: { en: "Bend the macro trajectory by being a single point of motion",         zh: "通过成为一个单一运动点，弯折宏观轨迹" },             color: "#9b6dff" },
  { k: "planet",  name: { en: "Planet",                       zh: "行星" },             scale: { en: "Carbon balance, atmospheric impact, regulatory regime under stress",  zh: "碳平衡、大气影响、承压的监管体制" },                move: { en: "Ship at scale; argue later",                                            zh: "先大规模发布；以后再争辩" },                           color: "#e87aaf" },
  { k: "interp",  name: { en: "Interplanetary",               zh: "行星际" },           scale: { en: "Multiplanetary species — Isaacson takes the goal seriously",          zh: "多行星物种——艾萨克森严肃对待该目标" },             move: { en: "The whole life is in service of this scale",                            zh: "整段人生都为这一尺度服务" },                           color: "#cab8ff" },
  { k: "open",    name: { en: "Open question",                zh: "开放问题" },         scale: { en: "Is the cost worth the output?",                                       zh: "代价是否值得那份产出？" },                          move: { en: "Read. Decide. Disagree with the Codex.",                                zh: "阅读。判断。与 Codex 不同意。" },                       color: "#86e0c8" },
];

/* ============================================================
   FABRICATION ANALYST — the multi-lens reader of the book
   ============================================================ */
export type BigQ = { q: Bi; lens: { en: string } };
export const BIG_QUESTIONS: BigQ[] = [
  { q: { en: "Is the demon necessary for the work?",                                                  zh: "那个恶魔，是工作所必需的吗？" },                              lens: { en: "Isaacson's opening question · the central thread" } },
  { q: { en: "When the founder is also the operating system, who runs the company when he's tired?",  zh: "当创始人本身就是操作系统，他疲惫之时，谁运行这家公司？" },     lens: { en: "Succession · the unanswered problem of a one-person OS" } },
  { q: { en: "Does first-principles thinking generalise, or does it require Musk's specific tolerance for being wrong in public?",     zh: "第一性原理思维能否泛化，还是它需要马斯克在公开场合『搞错』的特定容忍度？" }, lens: { en: "Method · tradition · whether the Codex is teachable" } },
  { q: { en: "What is the moral status of a company built on surges and replacements?",                zh: "一家建立在『狂飙与替换』之上的公司，其道德地位是什么？" },    lens: { en: "Labor · the human cost line item that doesn't appear on dashboards" } },
  { q: { en: "When the man building the AI also warns about it the loudest, what should we conclude?", zh: "当建造 AI 的人也最大声地警告它，我们该得出何种结论？" },        lens: { en: "Contradiction · whether the contradiction is hypocrisy or honesty" } },
];

export type AnalystLens = { key: string; role: Bi; blurb: Bi; accent: string };
export const ANALYST_LENSES: AnalystLens[] = [
  { key: "biographer",  role: { en: "Biographer",            zh: "传记作家" },         blurb: { en: "what the source text says, not what we wish it said", zh: "原文所说，而非我们希望它所说" },                accent: "#3d8bfd" },
  { key: "engineer",    role: { en: "Engineer",              zh: "工程师" },           blurb: { en: "physics, processes, the line, the part",              zh: "物理、流程、产线、零件" },                          accent: "#f5a623" },
  { key: "psychologist",role: { en: "Psychologist",          zh: "心理学家" },         blurb: { en: "trauma, drive, identification, repetition",            zh: "创伤、驱动、认同、重复" },                          accent: "#9b6dff" },
  { key: "ethicist",    role: { en: "Ethicist",              zh: "伦理学者" },         blurb: { en: "human cost, regulation, public good, consent",         zh: "人性代价、监管、公共利益、同意" },                  accent: "#2fd4a8" },
  { key: "investor",    role: { en: "Investor",              zh: "投资者" },           blurb: { en: "what does it cost, what does it return, how fast",     zh: "成本、回报、速度" },                                accent: "#6fb2ff" },
  { key: "critic",      role: { en: "Critic",                zh: "批评者" },           blurb: { en: "what the Codex omits, who the Codex hurts",            zh: "Codex 略去了什么；Codex 伤害了谁" },                accent: "#e87aaf" },
];

export type AnalystTopic = { key: string; q: Bi; views: { lens: string; text: Bi }[] };
export const ANALYST_TOPICS: AnalystTopic[] = [
  {
    key: "is-demon-needed",
    q: { en: "Is the demon necessary for the work?", zh: "那个恶魔，是工作所必需的吗？" },
    views: [
      { lens: "biographer",   text: { en: "Isaacson opens and closes the book with this question without resolving it. He is more cautious than a critic and more honest than a hagiographer. The argument the structure makes — childhood pain produces adult tolerance for chaos produces civilizational outputs and relational ruins — is offered as a pattern to consider, not a conclusion to accept. The biographer's discipline is to render the man clearly enough that the reader can decide.",                                                   zh: "艾萨克森用这个问题开篇与收尾，但并不解答。他比一位批评者更谨慎，比一位『圣徒传记作者』更诚实。结构所做的论证——童年的痛产生成年人对混乱的容忍，进而产生文明级的产出与关系上的废墟——被作为一种供人思考的模式提供，而非一项需要接受的结论。传记作家的纪律，是把这个人清晰呈现到足以让读者自己判断。" } },
      { lens: "psychologist", text: { en: "The repetition is too consistent to ignore. Errol's rage finds its formal echo in Musk's surges; Errol's withholding finds its echo in the way employees describe trying to please a boss who is never satisfied. From a clinical posture, what Musk calls 'demon mode' is closer to dissociated overcontrol than to inspiration. The question 'is it necessary' is therefore really 'is the dissociation necessary to do hard things' — and that is a harder question than the book pretends.",  zh: "重复太一致，不容忽视。埃罗尔的暴怒，在马斯克的狂飙中找到形式上的回响；埃罗尔的『不给予』，在员工们描述『努力取悦一位永不满意的老板』时，找到回响。在临床立场上看，马斯克所称的『恶魔模式』，更接近解离式的过度控制，而非灵感。所以『是否必需』这个问题，实际上是『解离对于做难事是否必需』——而这比本书所假装的，是一个更难的问题。" } },
      { lens: "ethicist",     text: { en: "Even if the demon is necessary for the outputs, the question is whether the outputs justify the harm. Civilization-scale benefits — cheaper launch, cleaner cars, satellite internet to the underserved — are real. So are the marriages broken, the employees damaged, the regulatory norms strained, and the cultural license his behavior grants to lesser imitators. The Codex's job is not to verdict; it is to keep both sides visible at once.",                                          zh: "纵使那个恶魔对产出是必要的，问题在于产出是否正当化伤害。文明级的好处——更便宜的发射、更清洁的汽车、给服务不足者的卫星互联网——是真实的。而那些破碎的婚姻、受损的员工、被绷紧的监管规范，以及他的行为给较弱模仿者所授予的文化许可证，也同样真实。Codex 的工作不是判决；而是让两端始终同时可见。" } },
      { lens: "investor",     text: { en: "On a purely financial accounting, the demon has produced equity value at a scale almost no other founder has matched. On any honest accounting, you also book the costs — burnout, litigation, regulatory headwinds, the perpetually one-tweet-away-from-disaster risk premium. Sober investors model both. Public commentary tends to model only the upside.",                                                                                                                       zh: "在纯财务核算上，那个恶魔产出了几乎无其他创始人能匹及规模的股权价值。在任何诚实的核算上，你也要计入代价——倦怠、诉讼、监管逆风、永远『距离一条灾难性推文只有一步之遥』的风险溢价。冷静的投资者两端皆建模。公开评论倾向于只对上行端建模。" } },
      { lens: "critic",       text: { en: "The demon-as-engine framing risks granting permission. If we accept that the harm is the price of the breakthrough, we license the next generation of operators — far less talented, almost as cruel — to extract a similar tax on the people around them. The biographer is careful here; the audience often is not. The honest critical posture is that the demon may or may not be necessary, but for almost everyone who imitates it, it will produce only the cruelty.", zh: "把『恶魔即引擎』作为框架，有授予许可证之险。若我们接受『伤害是突破的代价』，我们便给下一代运营者——远不那么有天赋、却几乎一样残忍——一张许可证，去对他们身边的人征收相似的税。传记作家在此处审慎；读者却常常不。诚实的批判立场是：那个恶魔或许、或许不必要，但对几乎所有模仿它的人，它将只产出残忍。" } },
    ],
  },
  {
    key: "algorithm-portable",
    q: { en: "Is the Algorithm portable to a normal organization?", zh: "那套『算法』，能否移植到一家普通的组织？" },
    views: [
      { lens: "biographer", text: { en: "Isaacson presents the Algorithm with a quiet caveat: it works most obviously in Musk's hands because Musk personally absorbs the cost of the deletes that go wrong. Most CEOs cannot afford the political damage of deleting a process and re-adding it three weeks later. The Algorithm is technically simple; organizationally it presupposes a founder who is feared enough that deletes stick.",                                                                                  zh: "艾萨克森呈现这个算法时带着一句安静的注解：它在马斯克手中最为显著地奏效，因为马斯克亲自吸收了那些『删错了』所付的代价。大多数 CEO 无法承担『删除一个流程、三周后又加回来』的政治损失。算法在技术上简单；在组织上，它预设了一位被惧怕到『删了就删了』的创始人。" } },
      { lens: "engineer",   text: { en: "The four engineering moves — question, delete, simplify, accelerate — work outside Musk's context too. They are good engineering. The fifth move (automate last) is also generalisable. What is harder to port is the willingness to act on the answers. Most engineers in most companies already know which process to delete; they don't have a CEO who will.",                                                                                                                  zh: "那四项工程动作——质疑、删除、简化、加速——在马斯克的语境之外也奏效。这是好的工程。第五项动作（最后自动化）也可推广。更难移植的，是按答案行动的意愿。大多数公司里的大多数工程师，早已知道该删除哪个流程；他们只是没有一位会动手的 CEO。" } },
      { lens: "investor",   text: { en: "Portable in form, not in spirit. Imitators get the deck without the founder's willingness to bear the consequences of bad deletes. The result is a half-applied Algorithm: deletes are proposed, escalated to committee, defanged, and the only thing that ships is the meeting. The Algorithm requires founder-equivalent authority, not the slide.",                                                                                                                            zh: "形式上可移植，精神上不可。模仿者得到了演示稿，却没有创始人承担『错误删除』后果的意愿。结果是一个半截算法：删除被提出，被上报至委员会，被去爪，最终发布的只是那场会议。算法需要创始人级别的权力，而非那张幻灯片。" } },
      { lens: "critic",     text: { en: "Half-applied is the worst case. Companies whose leadership reads Isaacson on a flight and 'institutes the Algorithm' next quarter usually skip the part where Musk also abandons sleep, family, and his board's confidence to make it work. The Algorithm absent the rest of the package is just licence to be cruel about deadlines.",                                                                                                                                       zh: "半截最糟。那些领导层在飞机上读了艾萨克森、下季度便『引入算法』的公司，通常跳过了那一部分——马斯克同时抛弃了睡眠、家庭与董事会的信任，才让它运作。没有其余配套包的算法，仅仅是一张『可以对最后期限残忍』的许可证。" } },
    ],
  },
  {
    key: "twitter-purchase",
    q: { en: "What does the Twitter takeover reveal that earlier work concealed?", zh: "推特接管暴露了什么——早期工作所遮蔽的？" },
    views: [
      { lens: "biographer",  text: { en: "Isaacson treats the Twitter chapters as the book's most exposed: the surge protocol applied to a company Musk did not build, to a workforce that did not opt in, in front of a global audience that did not contract for the experiment. Earlier surges were inside organizations where everyone had self-selected. Twitter forced the operating system into open air.",                                                                                                       zh: "艾萨克森把推特章节视作本书最暴露的部分：狂飙协议被应用于一家马斯克并非创办的公司、一支并未自愿加入的劳动力身上，并在一个并未与此实验签约的全球受众面前。早期的狂飙发生在『所有人皆自我选择』的组织内部。推特把这套操作系统逼进了露天。" } },
      { lens: "psychologist",text: { en: "The acquisition coincides with the period the book describes most explicitly as Musk's most dysregulated. The combination — an unstructured public-square ownership and unmedicated overdrive — produced a string of choices (advertiser fights, content reversals, the Sacramento raid) that look in hindsight less like strategy than like impulse formalised by power.",                                                                                                  zh: "这次收购，正好叠合于本书最明确描述为『马斯克最为失调』的那一段时期。组合——一个非结构化的公共广场所有权 + 未被医学调节的过度驱动——产生了一连串选择（与广告主互撕、内容政策反转、萨克拉门托大洗劫），事后看，那更像是被权力形式化的冲动，而非战略。" } },
      { lens: "ethicist",    text: { en: "Twitter is also where the previously private trade-off — drive versus harm — becomes everyone's. The platform's choices on speech, on safety, on amplification of political actors affect populations who had no say in the surge protocol's adoption. The earlier companies imposed costs mostly on people inside them. Twitter externalizes the cost.",                                                                                                                 zh: "推特也是那个先前的私人权衡——驱动 vs. 伤害——变成所有人的之处。该平台在言论、安全、对政治行为者放大上的选择，影响了那些对『狂飙协议被采纳』毫无发言权的人群。早期的公司，主要把代价加给其内部的人。推特则把代价外化了。" } },
      { lens: "investor",    text: { en: "The deal will be studied for decades. Whether the equity recovers or not, the case shows the financial leverage a single founder can deploy when he treats a $44B purchase as a personal project. The lesson investors should take is structural: founder-led capital allocation at that scale assumes the founder is right; if he is wrong even once, the damage compounds across the entire portfolio of his other companies.",                                            zh: "这笔交易将被研究数十年。无论股权是否回升，此案显示了：当一位创始人把 440 亿美元的收购当作个人项目来对待时，他能调动的金融杠杆有多大。投资者应从中得到的教训是结构性的：那种尺度上的『创始人主导的资本配置』，预设了这位创始人是对的；若哪怕一次他错了，损害将跨他其他公司的整个组合复利。" } },
      { lens: "critic",      text: { en: "The takeover is the strongest argument for taking the human-cost line seriously. Engineers can quit; the public cannot quit the platform without quitting a global conversation. The Codex needs to look hardest precisely at the moment of greatest power; that is where the patterns become consequential, and where critique becomes most necessary.",                                                                                                                      zh: "推特接管，是把『人性代价』一项严肃对待的最强论据。工程师可以辞职；公众无法在不退出全球对话的情况下退出这个平台。Codex 必须在权力最大的那一刻看得最仔细；那正是模式变得后果性最强、批判最为必要之处。" } },
    ],
  },
  {
    key: "ai-contradiction",
    q: { en: "How should we read Musk's AI position?", zh: "我们该如何阅读马斯克在 AI 上的立场？" },
    views: [
      { lens: "biographer",  text: { en: "Isaacson treats this as Musk's most legible internal contradiction and refuses to resolve it. The book shows the warning, the OpenAI co-founding, the split, the Tesla AI buildup, Neuralink, xAI, and lets the reader judge whether the pattern is principled or self-serving. The biographer is more interested in the structural similarity to Musk's other domains — never be a passenger — than in the verdict.",                                                       zh: "艾萨克森把这视为马斯克最为可读的内部矛盾，并拒绝解答。本书呈现警告、OpenAI 的联合创立、分裂、特斯拉的 AI 建设、Neuralink、xAI，并让读者自行判断这一模式是有原则的、还是自利的。传记作家更感兴趣于它与马斯克其他领域的结构性相似——『永不当乘客』——而非那项裁决。" } },
      { lens: "engineer",    text: { en: "From the engineering side, his bets are coherent: warn → hedge with non-profit → exit → build a hardware bridge → build a competing model → integrate via a data layer he already owns. It is a portfolio. The warning is one position in the portfolio.",                                                                                                                                                                                                                  zh: "从工程的一面看，他的赌注是连贯的：警告 → 用非营利对冲 → 退出 → 建造硬件桥 → 建造一个竞争模型 → 通过自己已拥有的数据层整合。这是一个组合。那项警告，是组合中的一个仓位。" } },
      { lens: "ethicist",    text: { en: "From an ethics seat, the position is genuinely uncomfortable. If you publicly warn that a technology is humanity-ending and then build that technology yourself, you owe the public an explanation more careful than 'someone has to build it'. The book does not press hard enough here. The Codex does.",                                                                                                                                                                  zh: "从伦理席位看，这一立场确实令人不适。若你公开警告一项技术正在『终结人类』，然后又自己去建造该技术，你对公众所欠的解释，比『总要有人来造』更要审慎。本书在此处压得不够紧。Codex 来压。" } },
      { lens: "critic",      text: { en: "Read uncharitably, the public warning is a competitive move that depressed open-source AI development long enough for proprietary actors (including the warning party) to capture commanding leads. Read charitably, the warning is genuine and the building is a reluctant hedge against worse builders. Both readings are consistent with the evidence; the book gives the reader enough to construct either.",                                                          zh: "不够宽容地读，那项公开警告是一种竞争性动作——它把开源 AI 开发压抑得足够久，让专有玩家（包括发出警告者）攫取了领先地位。宽容地读，那项警告是真诚的，而那种建造，是针对更糟建造者的勉强对冲。两种读法都与证据一致；本书给读者足够的材料构建任一种。" } },
    ],
  },
  {
    key: "how-should-we-read",
    q: { en: "How should the next generation read this book?", zh: "下一代该如何阅读这本书？" },
    views: [
      { lens: "biographer",  text: { en: "Read it slowly, twice. Once for the man and the choices; once for the patterns that survive being separated from him. The book is structured for both readings: it can be a chronological biography or a manual of an operating posture. Most fans take the second reading and skip the first; most critics take the first and skip the second. Both miss what makes the book hard.",                                                                                       zh: "慢读，两遍。一遍读那个人与那些选择；一遍读那些把他从中剥离仍能存活的模式。本书的结构服务于两种读法：既可作为按时间顺序的传记，也可作为一种『运行姿态』的手册。多数粉丝采用第二种读法而跳过第一种；多数批评者采用第一种而跳过第二种。两者都错过了本书之所以为难的地方。" } },
      { lens: "engineer",    text: { en: "Read it as a case study, not a doctrine. The Algorithm is genuinely useful; the surge protocol almost never is; the first-principles posture is portable in spirit but not in scale. Extract the technical moves; leave the cult around them.",                                                                                                                                                                                                                              zh: "读作案例研究，而非教义。算法确有用；狂飙协议几乎从不有用；第一性原理姿态在精神上可移植，但在尺度上不可。提取那些技术动作；把围绕它们的崇拜留下。" } },
      { lens: "psychologist",text: { en: "Read it as a study of a single dissociated extreme — and notice that the cost falls visibly on the people around the subject, not the subject himself. The hardest pages are not about the rockets; they are about Vivian, Justine, the engineers who burned out, and the version of Errol Musk himself that nobody seems to enjoy being.",                                                                                                                                  zh: "把它读作对一种解离极端的研究——并注意到，代价显眼地落在主体身边的人身上，而非主体本人。最难读的几页，不是关于火箭的；而是关于 Vivian、贾丝廷、被烧光的工程师们，以及马斯克本人那个『没有人乐意成为』的版本。" } },
      { lens: "ethicist",    text: { en: "Read it as an open ledger. The civilizational ledger and the personal ledger are both in the book; don't close either one too quickly. The book invites disagreement; the Codex assumes it.",                                                                                                                                                                                                                                                                              zh: "读作一份开放的总账。文明的账与个人的账，皆在书中；不要把任一边过快地结清。这本书邀请不同意；Codex 假定不同意。" } },
      { lens: "investor",    text: { en: "Read it as risk literature. The book is the clearest first-person-adjacent account of the particular volatility associated with founder-led capital. If you allocate capital toward anything founder-led, read this book and update your tolerance numbers downward.",                                                                                                                                                                                                     zh: "读作风险文学。本书是关于创始人主导资本的、那种特定波动率的、最清晰的『近第一人称』叙述。若你向任何创始人主导之物配置资本，请读这本书，并把你的容忍数字下调。" } },
      { lens: "critic",      text: { en: "Read it as the rare biography that does not fully succumb to its subject — and then disagree with even the residual sympathy where you must. The book is generous; you do not have to be.",                                                                                                                                                                                                                                                                              zh: "读作一本『没有完全屈从于其传主』的少见传记——然后在必要之处，与它残余的同情也不同意。本书慷慨；你不必如此。" } },
    ],
  },
];
