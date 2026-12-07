import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Cormorant, JetBrains_Mono, Manrope, Noto_Serif_SC } from "next/font/google";
import { routing, type Locale } from "@/i18n/routing";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import "../globals.css";

const display = Cormorant({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const song = Noto_Serif_SC({
  weight: ["500", "600"],
  subsets: ["latin"],
  variable: "--font-song",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

type Props = {
  children: React.ReactNode;
  params: { locale: string };
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#f1ece2",
};

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const site = "https://kupez.company";

  return {
    metadataBase: new URL(site),
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      siteName: "Kupez Trade",
      images: [{ url: "/images/port.jpg", width: 1800, height: 1200 }],
      locale,
      type: "website",
    },
  };
}

export default async function LocaleLayout({ children, params: { locale } }: Props) {
  if (!routing.locales.includes(locale as Locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${display.variable} ${song.variable} ${sans.variable} ${mono.variable} min-h-[100dvh] bg-paper font-sans text-ink antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          <SmoothScroll />
          <Header />
          <main>{children}</main>
          <Footer />
          <div aria-hidden className="grain" />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
