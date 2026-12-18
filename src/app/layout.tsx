import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SITE_URL, SITE_DESCRIPTION } from "@/utils/siteConfig";
import "./globals.css";
import Header from "../component/Header";
import Footer from "../component/Footer";
import ScrollToTop from "@/component/ScrollToTop";
import WhatsHotBar from "@/component/WhatsHotBar";
import { allArticles } from "@/utils/newsData";
import { getSortedNews } from "@/utils/newsUtils";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "PR Promotion Hub | PR, Finance, Tech & Leadership", template: "%s" },
  description: SITE_DESCRIPTION,
  verification: {
    google: "UgoR9dTSJNmoUi3Qa8k5P5TolstRHM_8B5G9iC8HHpY",
  },
  openGraph: {
    title: "PR Promotion Hub",
    description: SITE_DESCRIPTION,
    siteName: "PR Promotion Hub",
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/prpromotionhub-logo.webp", alt: "PR Promotion Hub" }],
  },
  twitter: { card: "summary_large_image", title: "PR Promotion Hub", description: SITE_DESCRIPTION },
  authors: [{ name: "PR Promotion Hub" }],
  publisher: "PR Promotion Hub",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sortedHot = getSortedNews([allArticles]);
  const latestHot = sortedHot[0];
  const fallbackHot = sortedHot[1];

  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body
        className="antialiased font-sans"
        style={{ fontFamily: "var(--font-inter, var(--font-primary))" }}
      >
        <Header />
        <WhatsHotBar data={latestHot} fallback={fallbackHot} />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}