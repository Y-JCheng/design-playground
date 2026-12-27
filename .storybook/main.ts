import { defineMain } from '@storybook/nextjs-vite/node';

export default defineMain({
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/nextjs-vite",
  // Allow previewing through a Cloudflare quick tunnel (Storybook validates the Host header).
  core: { allowedHosts: [".trycloudflare.com"] },
  // Next.js compiles Tailwind through its own plugin; Storybook runs on Vite, so add the Vite one.
  viteFinal: async (config) => {
    const { default: tailwindcss } = await import("@tailwindcss/vite");
    return { ...config, plugins: [...(config.plugins ?? []), tailwindcss()] };
  },
  "staticDirs": [
    "../public"
  ]
});