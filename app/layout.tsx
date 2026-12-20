import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/prata/400.css";
import "./globals.css";
import { profile } from "@/lib/config";

const title = profile.brand + " — сайты, скрипты, парсеры и Telegram-боты";
const description =
  "Создаю быстрые адаптивные сайты для бизнеса, брендов и экспертов. Посмотрите проекты, сравните форматы разработки и обсудите со мной ваш сайт.";
const origin = process.env.SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(origin || "http://localhost:3000"),
  title,
  description,
  ...(origin && { alternates: { canonical: "/" } }),
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ru_RU",
    siteName: profile.brand,
    url: origin,
    images: [{ url: "/portfolio.jpg", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/portfolio.jpg"] },
};
export const viewport: Viewport = { themeColor: "#f7f7f8", colorScheme: "light" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
