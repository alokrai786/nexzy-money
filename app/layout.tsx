import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { InputSanitizer } from "@/components/InputSanitizer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://nexzy.online"),
  title: {
    default: "NexzyMoney | Make Smarter Money Moves — Indian Financial Calculators & Tools",
    template: "%s | NexzyMoney",
  },
  description:
    "Calculate. Compare. Optimize. Grow. Explore 45 Indian personal finance calculators for SIP, loans, income tax, retirement, GST, and credit card intelligence.",
  alternates: { canonical: "https://nexzy.online" },
  openGraph: {
    title: "NexzyMoney — Make smarter money moves.",
    description: "Calculate. Compare. Optimize. Grow. Smart Indian financial calculators, credit card intelligence, and personal finance tools.",
    url: "https://nexzy.online",
    siteName: "NexzyMoney",
    type: "website",
  },
  other: {
    "google-adsense-account": "ca-pub-2556256127109861",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F5F7FB] text-[#17243B]">
        {(process.env.NEXT_PUBLIC_GA_ID || "G-9X9CPCV25Y") && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID || "G-9X9CPCV25Y"}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${(process.env.NEXT_PUBLIC_GA_ID || "G-9X9CPCV25Y")}', { page_path: window.location.pathname });`}
          </Script>
        </>
      )}
      <Script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2556256127109861" crossOrigin="anonymous" strategy="afterInteractive" />
      <InputSanitizer />
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
