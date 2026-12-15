import type { Metadata } from "next";
import { Noto_Sans_JP, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";
import { ADSENSE_PUBLISHER_ID } from "@/config/monetization";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { A8BannerStrip } from "@/components/A8BannerStrip";

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name}｜${SITE_CONFIG.tagline}`,
    template: `%s｜${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "車 乗り換え 乗り続け シミュレーション",
    "タイヤ 外径 計算 車検",
    "タイヤサイズ 互換",
    "残クレ 銀行ローン 比較 シミュレーション",
    "ハイブリッド ガソリン 元が取れる 年数",
    "車検 13年 重課 自動車税",
  ],
  alternates: {
    canonical: "/",
  },
  verification:
    SITE_CONFIG.googleSiteVerifications.length > 0
      ? { google: [...SITE_CONFIG.googleSiteVerifications] }
      : undefined,
  other: ADSENSE_PUBLISHER_ID
    ? { "google-adsense-account": ADSENSE_PUBLISHER_ID }
    : undefined,
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name}｜${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name}｜${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${notoSansJp.variable} ${plusJakarta.variable} h-full`}
    >
      <head>
        {ADSENSE_PUBLISHER_ID && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_PUBLISHER_ID}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <A8BannerStrip />
        <SiteFooter />
      </body>
    </html>
  );
}
