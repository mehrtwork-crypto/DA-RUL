import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mehrnush.tvkli"),
  title: {
    default: "مهرنوش توکلی | آموزش زبان آلمانی و مشاوره مسیر آلمان",
    template: "%s | مهرنوش توکلی",
  },
  description:
    "آموزش زبان آلمانی از A1 تا C1، آمادگی آزمون‌های Goethe و ÖSD و مشاوره مسیر تحصیل و مهاجرت به آلمان.",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "Mehrnush Deutsch",
    title: "مهرنوش توکلی | از اولین کلمه تا آینده‌ای در آلمان",
    description:
      "دوره‌های زبان آلمانی، آمادگی آزمون و مشاوره مسیر تحصیلی و مهاجرت به آلمان.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
