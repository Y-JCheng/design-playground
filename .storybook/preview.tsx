import addonA11y from "@storybook/addon-a11y";
import { definePreview } from "@storybook/nextjs-vite";
import { Figtree, Geist_Mono, Noto_Sans_TC } from "next/font/google";
import "../src/app/globals.css";

// Same fonts as src/app/layout.tsx; theme.css reads these CSS variables.
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], style: ["normal", "italic"] });
const notoSansTC = Noto_Sans_TC({ variable: "--font-noto-sans-tc", preload: false });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Mirrors next-themes' class strategy: toggles `.dark` on <html>.
export default definePreview({
  addons: [addonA11y()],
  globalTypes: {
    theme: {
      description: "Color theme",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: ["light", "dark"],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  decorators: [
    (Story, context) => {
      document.documentElement.classList.add(figtree.variable, notoSansTC.variable, geistMono.variable, "antialiased");
      document.documentElement.classList.toggle("dark", context.globals.theme === "dark");
      return <Story />;
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
