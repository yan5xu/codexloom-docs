import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { unified } from "@astrojs/markdown-remark";
import localeLinks from "./src/remark/locale-links.mjs";

export default defineConfig({
  site: "https://docs.codexloom.ai",
  trailingSlash: "always",
  output: "static",
  markdown: {
    processor: unified({ remarkPlugins: [localeLinks] }),
  },
  integrations: [
    starlight({
      title: "CodexLoom Docs",
      description:
        "Bilingual product documentation for understanding and using CodexLoom.",
      logo: {
        src: "./src/assets/codexloom-mark.png",
        alt: "CodexLoom",
      },
      favicon: "/codexloom-mark.png",
      defaultLocale: "en",
      locales: {
        en: {
          label: "English",
          lang: "en",
        },
        "zh-cn": {
          label: "简体中文",
          lang: "zh-CN",
        },
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/yan5xu/codexloom",
        },
        {
          icon: "x.com",
          label: "X",
          href: "https://x.com/yan5xu",
        },
      ],
      sidebar: [
        {
          label: "Getting started",
          translations: {
            "zh-cn": "开始使用",
          },
          items: [
            {
              slug: "getting-started/install-and-run",
            },
            {
              slug: "getting-started/troubleshooting",
            },
            {
              slug: "getting-started/what-is-codexloom",
            },
            {
              slug: "getting-started/create-first-agent",
            },
            {
              slug: "getting-started/first-real-work",
            },
            {
              slug: "getting-started/continue-and-review",
            },
          ],
        },
      ],
      customCss: ["./src/styles/docs.css"],
      components: {
        PageTitle: "./src/components/PageTitle.astro",
      },
      lastUpdated: false,
    }),
  ],
});
