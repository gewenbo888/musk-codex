import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Musk Codex · An Analytical Companion to Walter Isaacson's Elon Musk";
const TITLE_ZH =
  "马斯克 · 解码 · 沃尔特·艾萨克森《埃隆·马斯克传》的分析性伴读";
const DESC =
  "A bilingual analytical companion to Walter Isaacson's 2023 biography Elon Musk — ten chapters reading Musk's life as a pattern from childhood trauma to the Algorithm, first-principles thinking, the companies, the surge protocol, family architecture, the Mars imperative, the AI contradiction, and Isaacson's open question. Original commentary, never reproduces the book's text.";

export const metadata: Metadata = {
  metadataBase: new URL("https://musk-codex.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "Elon Musk", "Walter Isaacson", "Elon Musk biography", "Musk codex", "the algorithm",
    "first principles thinking", "SpaceX", "Tesla", "Starship", "Falcon 9", "X.com", "PayPal",
    "Twitter X", "Neuralink", "xAI", "OpenAI", "demon mode", "production hell", "Fremont",
    "Shanghai Gigafactory", "Boca Chica", "the idiot index", "surge mode", "hardcore",
    "Errol Musk", "Maye Musk", "Justine Musk", "Talulah Riley", "Grimes", "Vivian Musk",
    "Multiplanetary species", "Mars colonization", "AI safety", "biography analysis",
    "埃隆·马斯克", "马斯克传", "艾萨克森", "马斯克", "算法", "第一性原理思维", "SpaceX",
    "特斯拉", "星舰", "猎鹰 9", "推特", "X", "Neuralink", "xAI", "OpenAI", "恶魔模式",
    "生产地狱", "弗里蒙特", "上海吉佳工厂", "博卡奇卡", "傻瓜指数", "狂飙模式", "硬核",
    "埃罗尔·马斯克", "梅耶·马斯克", "贾丝廷", "妲露拉", "格莱姆斯", "多行星物种",
    "火星殖民", "AI 安全", "传记分析",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    title: TITLE_EN,
    description:
      "Ten chapters · five Codex questions · six lenses · eight companies × six axes · a nine-scale recursive engine. Analytical commentary on Isaacson's biography. Bilingual EN+中文.",
    url: "https://musk-codex.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Demon · Algorithm · First Principles · Companies · Hardcore · Family · Mars · AI · Pattern. A bilingual Codex of Isaacson's Musk.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0a0e1a" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@300;400;500&family=Noto+Serif+SC:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://musk-codex.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
              about: {
                "@type": "Book",
                name: "Elon Musk",
                author: { "@type": "Person", name: "Walter Isaacson" },
                publisher: { "@type": "Organization", name: "Simon & Schuster" },
                datePublished: "2023",
              },
            }),
          }}
        />
      </head>
      <body className="bg-ink-950 text-ghost-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
