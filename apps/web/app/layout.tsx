import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { PresenceTracker } from "@/components/PresenceTracker";
import StickyNotesLayer from "@/components/notes/StickyNotesLayer";
import NextTopLoader from "nextjs-toploader";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: '--font-sans' });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.traderlabs.in"),
  title: {
    default: "TraderLabs — Plan. Execute. Review. Improve.",
    template: "%s | TraderLabs",
  },
  description:
    "A premium trading journal for Indian equity, crypto, and swing traders. Track trades, analyze performance, calculate risk, and improve your trading systematically.",
  keywords: [
    "trading journal",
    "best trading journal india",
    "trade tracker",
    "stock trading log",
    "swing trading journal",
    "crypto trading tracker",
    "Indian equity",
    "Nifty and BankNifty tracker",
    "FnO trading journal",
    "trade analysis software",
    "R-multiple calculator",
    "risk reward calculator",
    "trading psychology",
    "overtrading solution",
    "risk management tool",
    "TraderLabs"
  ],
  authors: [{ name: "TraderLabs" }],
  creator: "TraderLabs",
  publisher: "TraderLabs",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://www.traderlabs.in",
  },
  openGraph: {
    title: "TraderLabs — Your Ultimate Trading Journal",
    description: "Track trades, analyze performance, and improve your edge with our premium trading journal.",
    url: "https://www.traderlabs.in",
    siteName: "TraderLabs",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TraderLabs — Premium Trading Journal for Indian Traders",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TraderLabs — Your Ultimate Trading Journal",
    description: "Track trades, analyze performance, and improve your edge.",
    creator: "@TraderLabs",
    images: ["/og-image.png"],
  },
  verification: {
    google: "6lVkmBYmvNlsNtkw6uCbljw7ct5Nhs00TUk3xPBrLjk",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var theme = localStorage.getItem('theme-preference') || 'system';
                var effectiveTheme = theme;
                if (theme === 'system') {
                  effectiveTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                }
                if (effectiveTheme === 'dark') {
                  document.documentElement.setAttribute('data-theme', 'dark');
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.removeAttribute('data-theme');
                  document.documentElement.classList.remove('dark');
                }
                
                var accent = localStorage.getItem('accent-preference') || 'blue';
                document.documentElement.setAttribute('data-accent', accent);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans`} suppressHydrationWarning>
        <Suspense fallback={null}>
          <NextTopLoader color="#10b981" showSpinner={false} />
        </Suspense>
        <ThemeProvider>
          <PresenceTracker />
          <StickyNotesLayer />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

