import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Teams Webhook 테스트",
  description: "Teams Webhook 테스트 애플리케이션",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
