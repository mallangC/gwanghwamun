import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto-sans-kr",
  display: "swap",
});

export const metadata: Metadata = {
  title: "광화문투자그룹",
  description: "광화문투자그룹 공식 홈페이지. 글로벌 흐름 위에서 기준을 제시합니다. 국내주식, 미국주식, 지수거래 전문 투자 그룹.",
  metadataBase: new URL("https://gwanghwainvest.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "광화문투자그룹",
    description: "광화문투자그룹 공식 홈페이지. 글로벌 흐름 위에서 기준을 제시합니다. 국내주식, 미국주식, 지수거래 전문 투자 그룹.",
    url: "https://gwanghwainvest.com",
    siteName: "광화문투자그룹",
    locale: "ko_KR",
    type: "website",
  },
  verification: {
    google: "iWaGq-UkJG7TEs48b_BbxlZilpprN9b1VjkwDl6YkLc",
    other: {
      "naver-site-verification": "f563e7bcb8742f7c3288c8791abdd6a299454f97",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSansKR.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased font-[--font-noto-sans-kr]">{children}</body>
    </html>
  );
}
