import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "지수거래 수익률 | 광화문투자그룹",
  description: "광화문투자그룹의 지수거래 월별 투자 수익률입니다.",
  alternates: { canonical: "/portfolio/index" },
  openGraph: { title: "지수거래 수익률 | 광화문투자그룹", description: "광화문투자그룹의 지수거래 월별 투자 수익률입니다." },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
