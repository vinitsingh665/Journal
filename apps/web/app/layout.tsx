import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { PresenceTracker } from "@/components/PresenceTracker";
import StickyNotesLayer from "@/components/notes/StickyNotesLayer";
import { TopLoader } from "@/components/TopLoader";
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
                // Intercept and silence hydration mismatch warnings/errors caused by browser extensions
                var origError = console.error;
                console.error = function() {
                  var args = Array.prototype.slice.call(arguments);
                  var str = "";
                  for (var i = 0; i < args.length; i++) {
                    try {
                      if (typeof args[i] === "string") {
                        str += args[i] + " ";
                      } else if (args[i] && typeof args[i] === "object") {
                        str += (args[i].message || args[i].stack || JSON.stringify(args[i])) + " ";
                      } else {
                        str += String(args[i]) + " ";
                      }
                    } catch (e) {
                      str += String(args[i]) + " ";
                    }
                  }
                  if (
                    str.indexOf("bis_skin_checked") !== -1 ||
                    str.indexOf("__processed_") !== -1 ||
                    str.indexOf("fdprocessedid") !== -1 ||
                    str.indexOf("cz-shortcut-listen") !== -1
                  ) {
                    return;
                  }
                  return origError.apply(console, args);
                };

                // Remove attributes injected by browser extensions before React hydrators inspect them
                function isExtAttr(name) {
                  if (!name || typeof name !== "string") return false;
                  return (
                    name.indexOf("bis_") === 0 ||
                    name.indexOf("__processed_") === 0 ||
                    name === "fdprocessedid" ||
                    name === "cz-shortcut-listen" ||
                    name.indexOf("data-gr-") === 0 ||
                    name.indexOf("data-new-gr-") === 0
                  );
                }

                function cleanNode(node) {
                  if (!node || !node.attributes) return;
                  for (var i = node.attributes.length - 1; i >= 0; i--) {
                    var a = node.attributes[i];
                    if (a && isExtAttr(a.name)) {
                      node.removeAttribute(a.name);
                    }
                  }
                }

                if (typeof MutationObserver !== "undefined") {
                  var obs = new MutationObserver(function(mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                      var m = mutations[i];
                      if (m.type === "attributes") {
                        var n = m.attributeName;
                        if (n && isExtAttr(n) && m.target && m.target.hasAttribute && m.target.hasAttribute(n)) {
                          m.target.removeAttribute(n);
                        }
                      } else if (m.type === "childList") {
                        for (var j = 0; j < m.addedNodes.length; j++) {
                          var node = m.addedNodes[j];
                          if (node.nodeType === 1) {
                            cleanNode(node);
                            if (node.querySelectorAll) {
                              var desc = node.querySelectorAll("*");
                              for (var k = 0; k < desc.length; k++) {
                                cleanNode(desc[k]);
                              }
                            }
                          }
                        }
                      }
                    }
                  });

                  obs.observe(document.documentElement, {
                    attributes: true,
                    subtree: true,
                    childList: true
                  });
                }

                if (typeof window !== "undefined") {
                  window.addEventListener("DOMContentLoaded", function() {
                    cleanNode(document.body);
                    if (document.body && document.body.querySelectorAll) {
                      var desc = document.body.querySelectorAll("*");
                      for (var k = 0; k < desc.length; k++) {
                        cleanNode(desc[k]);
                      }
                    }
                  });
                }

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
          <TopLoader color="#10b981" showSpinner={false} />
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

