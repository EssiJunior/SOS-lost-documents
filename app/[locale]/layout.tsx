import type { Metadata } from "next";
import { Chonburi, Domine, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { NotificationProvider } from "@/components/ui/notifications";
import { ThemeProvider, ThemeScript } from "@/components/ui/theme";
import "../globals.css";
import "@/components/ui/design/design.css";

/** Titles (h1–h6, t-display, t-h*). Chonburi only exists in 400. */
const chonburi = Chonburi({
  variable: "--font-chonburi",
  weight: "400",
  subsets: ["latin"],
});

/** Body text (variable font, 400–700). */
const domine = Domine({
  variable: "--font-domine",
  subsets: ["latin"],
});

/** Labels, dates, numbers. */
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale, namespace: "metadata" });
  return {
    title: { default: t("title"), template: `%s | ${t("title")}` },
    description: t("description"),
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    // data-theme is set before paint by ThemeScript, so React must not complain about it.
    <html lang={locale} suppressHydrationWarning className={`${chonburi.variable} ${domine.variable} ${geistMono.variable} h-full`}>
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider>
          <ThemeProvider>
            <NotificationProvider>{children}</NotificationProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
