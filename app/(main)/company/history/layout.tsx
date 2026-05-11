import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "연혁 | 광화문투자그룹",
  description: "광화문투자그룹의 설립부터 현재까지의 주요 연혁입니다.",
  alternates: { canonical: "/company/history" },
  openGraph: { title: "연혁 | 광화문투자그룹", description: "광화문투자그룹의 설립부터 현재까지의 주요 연혁입니다." },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
