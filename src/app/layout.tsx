import type { Metadata } from "next";
import { Figtree, Geist_Mono, Noto_Sans_TC } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/design-system/theme/ThemeProvider";
import { PlaygroundNav } from "@/design-system/components/PlaygroundNav";

// Variable font: every weight 300–900, plus true italics
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// Traditional Chinese for platforms without PingFang TC (Windows, Android).
// Variable 100–900; Google slices it by unicode-range, so browsers download
// only the slices a page uses. preload: false — the CJK slices are too many
// to preload, and Mac/iOS use PingFang TC before reaching this font.
const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Design System + Playground",
  description: "Design system and prototyping playground built on shadcn/ui",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: next-themes sets the class on <html> before hydration
    <html
      lang="en"
      suppressHydrationWarning
      className={`${figtree.variable} ${notoSansTC.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <PlaygroundNav />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
