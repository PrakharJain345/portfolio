import type { Metadata } from "next";
import { Sora, Courier_Prime, Caveat } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import DockNav from "@/components/DockNav";
import Preloader from "@/components/Preloader";
import CommandPalette from "@/components/CommandPalette";
import ScrollProgress from "@/components/ScrollProgress";
import TerminalDrawer from "@/components/TerminalDrawer";
import { Analytics } from "@vercel/analytics/react";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const courierPrime = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-courier-prime",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prakhar Jain | Full-Stack Developer & Product Builder",
  description:
    "Portfolio of Prakhar Jain — Computer Science undergraduate building full-stack applications and open-source contributions.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sora.variable} ${courierPrime.variable} ${caveat.variable} min-h-screen antialiased bg-background scrollbar-hide`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js");try{if(sessionStorage.getItem("prakhar_preloaded")==="true"){document.documentElement.dataset.preloaderSeen="true";}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col justify-between selection:bg-neutral-800 selection:text-white bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <ScrollProgress />
          <div className="noise-overlay" />
          <Preloader />
          <CommandPalette />
          <TerminalDrawer />
          <main className="w-full flex justify-center font-sans items-start">
            <div className="w-full">{children}</div>
          </main>
          <DockNav />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
