import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/design-system/theme/ThemeProvider";
import { PlaygroundNav } from "@/design-system/components/PlaygroundNav";

// Fonts (Figtree, Noto Sans TC, Geist Mono) are self-hosted: the files and their @font-face rules live in
// src/design-system/fonts and tokens/fonts.css, which globals.css imports.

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
      className="h-full antialiased"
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
