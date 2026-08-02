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
        {
          label: "Agents",
          translations: {
            "zh-cn": "长期 Agent",
          },
          items: [
            {
              slug: "agents/long-lived-agent",
            },
            {
              slug: "agents/profile",
            },
            {
              slug: "agents/workspace-and-runtime",
            },
            {
              slug: "agents/thread-and-context",
            },
            {
              slug: "agents/durable-knowledge",
            },
            {
              slug: "agents/model-and-provider",
            },
          ],
        },
        {
          label: "Agent Team",
          translations: {
            "zh-cn": "最小 Team",
          },
          items: [
            {
              slug: "team/add-a-second-agent",
            },
            {
              slug: "team/organization-and-collaboration",
            },
            {
              slug: "team/first-collaboration",
            },
            {
              slug: "team/messages-and-topics",
            },
            {
              slug: "team/needs-you",
            },
            {
              slug: "team/owner-role",
            },
          ],
        },
        {
          label: "Continuous work",
          translations: {
            "zh-cn": "持续工作",
          },
          items: [
            {
              slug: "continuous-work/goals",
            },
            {
              slug: "continuous-work/schedules-and-triggers",
            },
            {
              slug: "continuous-work/control-and-recovery",
            },
          ],
        },
        {
          label: "Results",
          translations: {
            "zh-cn": "结果与证据",
          },
          items: [
            {
              slug: "results/files-and-artifacts",
            },
            {
              slug: "results/audit-tools-and-results",
            },
          ],
        },
        {
          label: "Observe",
          translations: {
            "zh-cn": "观察与调整",
          },
          items: [
            {
              slug: "observe/overview",
            },
          ],
        },
        {
          label: "External",
          translations: {
            "zh-cn": "External 接入",
          },
          items: [
            {
              slug: "external/when-to-integrate",
            },
            {
              slug: "external/conversation-model",
            },
            {
              slug: "external/feishu",
            },
            {
              slug: "external/slack",
            },
            {
              slug: "external/parall",
            },
          ],
        },
        {
          label: "Operations",
          translations: {
            "zh-cn": "安全与运维",
          },
          items: [
            {
              slug: "operations/security-and-remote",
            },
            {
              slug: "operations/data-and-backup",
            },
            {
              slug: "operations/update-and-platform",
            },
          ],
        },
        {
          label: "Troubleshooting",
          translations: {
            "zh-cn": "排障",
          },
          items: [
            {
              slug: "troubleshooting",
            },
            {
              slug: "troubleshooting/agent-and-runtime",
            },
            {
              slug: "troubleshooting/external",
            },
          ],
        },
        {
          label: "Reference",
          translations: {
            "zh-cn": "参考",
          },
          items: [
            {
              slug: "reference/glossary",
            },
            {
              slug: "reference/cli",
            },
            {
              slug: "reference/current-limitations",
            },
            {
              slug: "reference/faq",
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
