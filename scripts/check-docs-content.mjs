import { readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { posix, resolve } from "node:path";
import { parse } from "yaml";

const root = resolve(import.meta.dirname, "..");
const docsRoot = resolve(root, "src/content/docs");
const locales = [
  { directory: "en", frontmatter: "en" },
  { directory: "zh-cn", frontmatter: "zh-CN" },
];
const errors = [];
const currentProductBaseline =
  "codexloom@7aeed3a7184aeb62234162a5a997b796348b999f";
const externalProductBaseline =
  "codexloom@0d835e419388e71e49a44e79bfb8511d26072912";
const installationProductBaseline =
  "codexloom@218dc4bf5c95b4c514475e471bc1acf3c0e31ab7";

const expectedPages = new Map([
  [
    "index.md",
    {
      pageId: "docs.index",
      navOrder: 1,
      sectionCount: 7,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: null,
      next: "install.build-and-run",
      batch1: true,
    },
  ],
  [
    "getting-started/install-and-run.md",
    {
      pageId: "install.build-and-run",
      navOrder: 2,
      sectionCount: 11,
      codeFenceLines: 38,
      verifiedAgainst: installationProductBaseline,
      previous: "docs.index",
      next: "install.troubleshooting",
      batch1: false,
    },
  ],
  [
    "getting-started/troubleshooting.md",
    {
      pageId: "install.troubleshooting",
      navOrder: 3,
      sectionCount: 12,
      codeFenceLines: 30,
      verifiedAgainst: installationProductBaseline,
      previous: "install.build-and-run",
      next: "start.what-is-codexloom",
      batch1: false,
    },
  ],
  [
    "getting-started/what-is-codexloom.md",
    {
      pageId: "start.what-is-codexloom",
      navOrder: 4,
      sectionCount: 8,
      codeFenceLines: 0,
      verifiedAgainst: currentProductBaseline,
      previous: "install.troubleshooting",
      next: "start.create-first-agent",
      batch1: true,
    },
  ],
  [
    "getting-started/create-first-agent.md",
    {
      pageId: "start.create-first-agent",
      navOrder: 5,
      sectionCount: 9,
      codeFenceLines: 6,
      verifiedAgainst: currentProductBaseline,
      previous: "start.what-is-codexloom",
      next: "start.first-real-work",
      batch1: true,
    },
  ],
  [
    "getting-started/first-real-work.md",
    {
      pageId: "start.first-real-work",
      navOrder: 6,
      sectionCount: 6,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "start.create-first-agent",
      next: "start.continue-and-review",
      batch1: true,
    },
  ],
  [
    "getting-started/continue-and-review.md",
    {
      pageId: "start.continue-and-review",
      navOrder: 7,
      sectionCount: 8,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "start.first-real-work",
      next: "agents.long-lived-agent",
      batch1: true,
    },
  ],
  [
    "agents/long-lived-agent.md",
    {
      pageId: "agents.long-lived-agent",
      navOrder: 8,
      sectionCount: 6,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "start.continue-and-review",
      next: "agents.profile",
      batch2: true,
    },
  ],
  [
    "agents/profile.md",
    {
      pageId: "agents.profile",
      navOrder: 9,
      sectionCount: 8,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "agents.long-lived-agent",
      next: "agents.workspace-and-runtime",
      batch2: true,
    },
  ],
  [
    "agents/workspace-and-runtime.md",
    {
      pageId: "agents.workspace-and-runtime",
      navOrder: 10,
      sectionCount: 8,
      codeFenceLines: 6,
      verifiedAgainst: currentProductBaseline,
      previous: "agents.profile",
      next: "agents.thread-and-context",
      batch2: true,
    },
  ],
  [
    "agents/thread-and-context.md",
    {
      pageId: "agents.thread-and-context",
      navOrder: 11,
      sectionCount: 6,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "agents.workspace-and-runtime",
      next: "agents.durable-knowledge",
      batch2: true,
    },
  ],
  [
    "agents/durable-knowledge.md",
    {
      pageId: "agents.durable-knowledge",
      navOrder: 12,
      sectionCount: 8,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "agents.thread-and-context",
      next: "agents.model-provider",
      batch2: true,
    },
  ],
  [
    "agents/model-and-provider.md",
    {
      pageId: "agents.model-provider",
      navOrder: 13,
      sectionCount: 8,
      codeFenceLines: 4,
      verifiedAgainst: currentProductBaseline,
      previous: "agents.durable-knowledge",
      next: "team.add-second-agent",
      batch2: true,
    },
  ],
  [
    "team/add-a-second-agent.md",
    {
      pageId: "team.add-second-agent",
      navOrder: 14,
      sectionCount: 6,
      codeFenceLines: 0,
      verifiedAgainst: currentProductBaseline,
      previous: "agents.model-provider",
      next: "team.organization-and-collaboration",
      batch3: true,
    },
  ],
  [
    "team/organization-and-collaboration.md",
    {
      pageId: "team.organization-and-collaboration",
      navOrder: 15,
      sectionCount: 6,
      codeFenceLines: 6,
      verifiedAgainst: currentProductBaseline,
      previous: "team.add-second-agent",
      next: "team.first-collaboration",
      batch3: true,
    },
  ],
  [
    "team/first-collaboration.md",
    {
      pageId: "team.first-collaboration",
      navOrder: 16,
      sectionCount: 6,
      codeFenceLines: 4,
      verifiedAgainst: currentProductBaseline,
      previous: "team.organization-and-collaboration",
      next: "team.messages-and-topics",
      batch3: true,
    },
  ],
  [
    "team/messages-and-topics.md",
    {
      pageId: "team.messages-and-topics",
      navOrder: 17,
      sectionCount: 7,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "team.first-collaboration",
      next: "team.needs-you",
      batch3: true,
    },
  ],
  [
    "team/needs-you.md",
    {
      pageId: "team.needs-you",
      navOrder: 18,
      sectionCount: 9,
      codeFenceLines: 0,
      verifiedAgainst: currentProductBaseline,
      previous: "team.messages-and-topics",
      next: "team.owner-role",
      batch3: true,
    },
  ],
  [
    "team/owner-role.md",
    {
      pageId: "team.owner-role",
      navOrder: 19,
      sectionCount: 6,
      codeFenceLines: 0,
      verifiedAgainst: currentProductBaseline,
      previous: "team.needs-you",
      next: "continuous-work.goals",
      batch3: true,
    },
  ],
  [
    "continuous-work/goals.md",
    {
      pageId: "continuous-work.goals",
      navGroup: "continuous-work",
      navOrder: 20,
      sectionCount: 7,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "team.owner-role",
      next: "continuous-work.schedules-and-triggers",
      batch4: true,
    },
  ],
  [
    "continuous-work/schedules-and-triggers.md",
    {
      pageId: "continuous-work.schedules-and-triggers",
      navGroup: "continuous-work",
      navOrder: 21,
      sectionCount: 7,
      codeFenceLines: 2,
      verifiedAgainst: currentProductBaseline,
      previous: "continuous-work.goals",
      next: "continuous-work.control-and-recovery",
      batch4: true,
    },
  ],
  [
    "continuous-work/control-and-recovery.md",
    {
      pageId: "continuous-work.control-and-recovery",
      navGroup: "continuous-work",
      navOrder: 22,
      sectionCount: 7,
      codeFenceLines: 6,
      verifiedAgainst: currentProductBaseline,
      previous: "continuous-work.schedules-and-triggers",
      next: "results.files-and-artifacts",
      batch4: true,
    },
  ],
  [
    "results/files-and-artifacts.md",
    {
      pageId: "results.files-and-artifacts",
      navGroup: "results",
      navOrder: 23,
      sectionCount: 7,
      codeFenceLines: 4,
      verifiedAgainst: currentProductBaseline,
      previous: "continuous-work.control-and-recovery",
      next: "results.audit-work",
      batch4: true,
    },
  ],
  [
    "results/audit-tools-and-results.md",
    {
      pageId: "results.audit-work",
      navGroup: "results",
      navOrder: 24,
      sectionCount: 7,
      codeFenceLines: 4,
      verifiedAgainst: currentProductBaseline,
      previous: "results.files-and-artifacts",
      next: "observe.overview",
      batch4: true,
    },
  ],
  [
    "observe/overview.md",
    {
      pageId: "observe.overview",
      navGroup: "observe",
      navOrder: 25,
      sectionCount: 6,
      codeFenceLines: 0,
      verifiedAgainst: currentProductBaseline,
      previous: "results.audit-work",
      next: "external.when-to-integrate",
      batch4: true,
    },
  ],
  [
    "external/when-to-integrate.md",
    {
      pageId: "external.when-to-integrate",
      navGroup: "external",
      navOrder: 26,
      sectionCount: 7,
      codeFenceLines: 0,
      verifiedAgainst: externalProductBaseline,
      previous: "observe.overview",
      next: "external.conversation-model",
      batch5a: true,
    },
  ],
  [
    "external/conversation-model.md",
    {
      pageId: "external.conversation-model",
      navGroup: "external",
      navOrder: 27,
      sectionCount: 8,
      codeFenceLines: 8,
      verifiedAgainst: externalProductBaseline,
      previous: "external.when-to-integrate",
      next: "external.feishu",
      batch5a: true,
    },
  ],
  [
    "external/feishu.md",
    {
      pageId: "external.feishu",
      navGroup: "external",
      navOrder: 28,
      sectionCount: 8,
      codeFenceLines: 4,
      verifiedAgainst: externalProductBaseline,
      previous: "external.conversation-model",
      next: "external.slack",
      batch5a: true,
    },
  ],
  [
    "external/slack.md",
    {
      pageId: "external.slack",
      navGroup: "external",
      navOrder: 29,
      sectionCount: 7,
      codeFenceLines: 4,
      verifiedAgainst: externalProductBaseline,
      previous: "external.feishu",
      next: "external.parall",
      batch5a: true,
    },
  ],
  [
    "external/parall.md",
    {
      pageId: "external.parall",
      navGroup: "external",
      navOrder: 30,
      sectionCount: 8,
      codeFenceLines: 8,
      verifiedAgainst: externalProductBaseline,
      previous: "external.slack",
      next: "operations.security-and-remote",
      batch5a: true,
    },
  ],
  [
    "operations/security-and-remote.md",
    {
      pageId: "operations.security-and-remote",
      navGroup: "operations",
      navOrder: 31,
      sectionCount: 7,
      codeFenceLines: 2,
      verifiedAgainst: externalProductBaseline,
      previous: "external.parall",
      next: "operations.data-and-backup",
      batch5b: true,
    },
  ],
  [
    "operations/data-and-backup.md",
    {
      pageId: "operations.data-and-backup",
      navGroup: "operations",
      navOrder: 32,
      sectionCount: 7,
      codeFenceLines: 10,
      verifiedAgainst: externalProductBaseline,
      previous: "operations.security-and-remote",
      next: "operations.update-and-platform",
      batch5b: true,
    },
  ],
  [
    "operations/update-and-platform.md",
    {
      pageId: "operations.update-and-platform",
      navGroup: "operations",
      navOrder: 33,
      sectionCount: 7,
      codeFenceLines: 6,
      verifiedAgainst: externalProductBaseline,
      previous: "operations.data-and-backup",
      next: "troubleshooting.index",
      batch5b: true,
    },
  ],
  [
    "troubleshooting/index.md",
    {
      pageId: "troubleshooting.index",
      navGroup: "troubleshooting",
      navOrder: 34,
      sectionCount: 7,
      codeFenceLines: 4,
      verifiedAgainst: externalProductBaseline,
      previous: "operations.update-and-platform",
      next: "troubleshooting.agent-runtime",
      batch5c: true,
    },
  ],
  [
    "troubleshooting/agent-and-runtime.md",
    {
      pageId: "troubleshooting.agent-runtime",
      navGroup: "troubleshooting",
      navOrder: 35,
      sectionCount: 9,
      codeFenceLines: 10,
      verifiedAgainst: externalProductBaseline,
      previous: "troubleshooting.index",
      next: "troubleshooting.external",
      batch5c: true,
    },
  ],
  [
    "troubleshooting/external.md",
    {
      pageId: "troubleshooting.external",
      navGroup: "troubleshooting",
      navOrder: 36,
      sectionCount: 9,
      codeFenceLines: 8,
      verifiedAgainst: externalProductBaseline,
      previous: "troubleshooting.agent-runtime",
      next: "reference.glossary",
      batch5c: true,
    },
  ],
  [
    "reference/glossary.md",
    {
      pageId: "reference.glossary",
      navGroup: "reference",
      navOrder: 37,
      sectionCount: 7,
      codeFenceLines: 0,
      verifiedAgainst: externalProductBaseline,
      previous: "troubleshooting.external",
      next: "reference.cli",
      batch5d: true,
    },
  ],
  [
    "reference/cli.md",
    {
      pageId: "reference.cli",
      navGroup: "reference",
      navOrder: 38,
      sectionCount: 11,
      codeFenceLines: 28,
      verifiedAgainst: externalProductBaseline,
      previous: "reference.glossary",
      next: "reference.current-limitations",
      batch5d: true,
    },
  ],
  [
    "reference/current-limitations.md",
    {
      pageId: "reference.current-limitations",
      navGroup: "reference",
      navOrder: 39,
      sectionCount: 10,
      codeFenceLines: 0,
      verifiedAgainst: externalProductBaseline,
      previous: "reference.cli",
      next: "reference.faq",
      batch5d: true,
    },
  ],
  [
    "reference/faq.md",
    {
      pageId: "reference.faq",
      navGroup: "reference",
      navOrder: 40,
      sectionCount: 15,
      codeFenceLines: 6,
      verifiedAgainst: externalProductBaseline,
      previous: "reference.current-limitations",
      next: null,
      batch5d: true,
    },
  ],
]);

const frozenHashes = new Map([
  [
    "en/index.md",
    "1c5eaf880e805f6d146ca5fe5b3b258c0ce6514821ed0c3ddd40998a2487fb22",
  ],
  [
    "en/getting-started/install-and-run.md",
    "ab382e73dcc33f28a431943681e7f86f47d385b00a1b332f849f88ff73018107",
  ],
  [
    "en/getting-started/troubleshooting.md",
    "69ddf14fdbb7dbaa746b2c2fe0a9d3ca0ac8ee346ff03ac2d425849b1a7b26a8",
  ],
  [
    "en/getting-started/what-is-codexloom.md",
    "95662f10961d8e59c192d1b82dedec713cd90ef41d975b194d139874e22d8b8e",
  ],
  [
    "en/getting-started/create-first-agent.md",
    "9b519ec30c815972a6c0ef02ac56436b6e4a6ed7ac34df8df2ac2ef4465b61e1",
  ],
  [
    "en/getting-started/first-real-work.md",
    "c55bc54efc3a80b4bd9cf5c605b8c81e5952a38cf28a33e2056912b1e567225e",
  ],
  [
    "en/getting-started/continue-and-review.md",
    "2ad8b67f3d317515c1609460b99552c240038ed66493baa9b3ec5b2ae2a0f842",
  ],
  [
    "en/agents/long-lived-agent.md",
    "02f163708820111f7189f152dee76f247695ed7c6aeaeb92d1d25bf5b840b885",
  ],
  [
    "en/agents/profile.md",
    "90344db0c0526b3029d44fbf166f7f9f41e670274243b84874e4fd407be24110",
  ],
  [
    "en/agents/workspace-and-runtime.md",
    "6300652007d770dcd8544b1310e3cad06059506674747cf9d5c9515ef4981ad1",
  ],
  [
    "en/agents/thread-and-context.md",
    "41acc1e8875fac51272cfcbff5c05a88ffe68eae7058b27db1206544c778a3c6",
  ],
  [
    "en/agents/durable-knowledge.md",
    "78283a76f4719e98601911b1a2aaccb1789e4a62b99c608147b14e5b7d8cda02",
  ],
  [
    "en/agents/model-and-provider.md",
    "3a253bc53e9bb6d57508859abba2833120d68c4a683cf0e3e6e3a306c66ac375",
  ],
  [
    "en/team/add-a-second-agent.md",
    "16e3d1d1a913b93ccfe2def2e49dd221c321931b4ee9661ef5ec049d4c633459",
  ],
  [
    "en/team/organization-and-collaboration.md",
    "6f3a52ce77d9f338179280596f3864efea24a398e920f4fbeec83a9f1455b803",
  ],
  [
    "en/team/first-collaboration.md",
    "bd0b57bce71827e3407e1a3f0f3fd59f23e5847aa914996c71725b9399f88637",
  ],
  [
    "en/team/messages-and-topics.md",
    "3cec24408709b314cb94533967683ed856d02f6159dce7cb0c4a5ee3a9def435",
  ],
  [
    "en/team/needs-you.md",
    "575ce38a4ee6770a2e5de042fed5513efcc26a09b83e2c9fb5d1cd81af8c26ac",
  ],
  [
    "en/team/owner-role.md",
    "30e61170b153cbefa4403707672f39c984ce8586d254d8908425e0363f3e1504",
  ],
  [
    "en/continuous-work/goals.md",
    "dd8b507516e9c3c160780ba3933477a7e4da81b9ee0a9b6e3c5554c69743ac75",
  ],
  [
    "en/continuous-work/schedules-and-triggers.md",
    "173aa70e9fb287d9991d9a614d4c8b6b508efc15146b14baf1f9c54aadf9a735",
  ],
  [
    "en/continuous-work/control-and-recovery.md",
    "898bb5d0f0f18c908ec9a28c6e0c209099f2e338444173fe3193a0a72553e784",
  ],
  [
    "en/results/files-and-artifacts.md",
    "f6c5fe4e3aec6042f44a95f85df5d66e4a3ae090d36b9f2b4c8456cad3fb3355",
  ],
  [
    "en/results/audit-tools-and-results.md",
    "9725e5cf87c6ca91b0a017f75dde6aaa1f91cdd9d74820ed9fb1ee034bfb0326",
  ],
  [
    "en/observe/overview.md",
    "a003967e2a1a954b61656a48fdb5bdad702c2b4b3e57a17f2f0d1b1c13283328",
  ],
  [
    "en/external/when-to-integrate.md",
    "1934f139e97ef52847867543dc74f8b797c9bca339269ac6a3cf9e3a90009a40",
  ],
  [
    "en/external/conversation-model.md",
    "0a23662ea0834efb97c1fc167a0b5853e63683ff6fc8802f0c529d17c9c2cc99",
  ],
  [
    "en/external/feishu.md",
    "b071a4fa2973cf678830694607ebb85d27f18102e9d4abd17d7a6cb6c1fe53a7",
  ],
  [
    "en/external/slack.md",
    "c3cadb1635bf6a86958500e65dc17c3c4282cd3a32f2aa972be39a54b0d4c16f",
  ],
  [
    "en/external/parall.md",
    "7187606bd81ca7e10da49b0c82d7b4c8aa6f497d6379e467f6e51ae7ac6db64d",
  ],
  [
    "en/operations/security-and-remote.md",
    "9f13d5c841e15333a39627c1454a710f236efa5cde8ca8f6369a5dbd72fbcce2",
  ],
  [
    "en/operations/data-and-backup.md",
    "e8285a4265e018f5adf9584579b1325eec3624dfc1c71a0eea7bcd38fc000a6f",
  ],
  [
    "en/operations/update-and-platform.md",
    "fed5d0a928c3cd3d82c5b4249ff02fa88047f745c5b6fcc12e04e8f04d41f4d9",
  ],
  [
    "en/troubleshooting/index.md",
    "b7ccf170a2136f1efe9abbc1dd88445b15a5f9fcb664edf79a5d4b2dd918ecc4",
  ],
  [
    "en/troubleshooting/agent-and-runtime.md",
    "065784a80b3545891c247b2fa2fd50550f7a7ae6edddc185f42db7fed4f18945",
  ],
  [
    "en/troubleshooting/external.md",
    "880151010c7f358a06f89109ae46582bee9fc1c47f6523f2689c940de8a89cef",
  ],
  [
    "en/reference/glossary.md",
    "d276c0bf00d1685ca720efa26e9b830aef26b811db82886e612e88d98b782542",
  ],
  [
    "en/reference/cli.md",
    "acf4f5de5f628b80d6c14c82a5802d25125d6da6f25df9f142099f163cd45146",
  ],
  [
    "en/reference/current-limitations.md",
    "dc43080ed7335478281edefe11bd15b6d597565dd7e3b2e0eb5d9013c6bc28a3",
  ],
  [
    "en/reference/faq.md",
    "4884e25983693a2af2bba6a088d0199d529879826c550309a35432fa0d0727b3",
  ],
  [
    "zh-cn/index.md",
    "c40b2cf3ab8408941750486946176e64b4e4346b1c48d8883a389de6b45fba34",
  ],
  [
    "zh-cn/getting-started/install-and-run.md",
    "6107600eec7d05eb3dcaacfd19726aced813c67b5b640452dd634e668131b6b4",
  ],
  [
    "zh-cn/getting-started/troubleshooting.md",
    "a23afd88045d7074139b3062d3d8a2953e72001a694f6c5008e974f9b762e010",
  ],
  [
    "zh-cn/getting-started/what-is-codexloom.md",
    "7653be85a53f31228def5b6753c9aea7bafa4f001aa155416da1ec7efd821575",
  ],
  [
    "zh-cn/getting-started/create-first-agent.md",
    "abac692ebb6897dd47650297b2e74840bfdd5d6fbe0037d964cc3be3d9d80ac4",
  ],
  [
    "zh-cn/getting-started/first-real-work.md",
    "3f9ce6b86502ca86111335df045341b57e4a31f1f73249de2907a2db1a1e3899",
  ],
  [
    "zh-cn/getting-started/continue-and-review.md",
    "d8e4af59441207309697d40a6ad3b3d4374dfa168c42bf48de3673b2d1794201",
  ],
  [
    "zh-cn/agents/long-lived-agent.md",
    "81a2890a491a142d4e824b060e8faa40c6d3ccdb2be0e642f639031ebfae006e",
  ],
  [
    "zh-cn/agents/profile.md",
    "bf5f7831fb4b192f613aebacadebbac1f1d28d8e28842f4fb27d957f51b17eba",
  ],
  [
    "zh-cn/agents/workspace-and-runtime.md",
    "fb86ea0e428bb978eb6291bb2c570e6684273f07bc6c27b0433ebe2bc3d92cfc",
  ],
  [
    "zh-cn/agents/thread-and-context.md",
    "762779f0752c97270389a07132ed7e0fa4dc629c3337bf25b50a6ab9b7df71e5",
  ],
  [
    "zh-cn/agents/durable-knowledge.md",
    "81f1485cfb12fed5c76f4d7e8a31052b2fb61d05f3f2e64f0ff3ce5d19c96e6d",
  ],
  [
    "zh-cn/agents/model-and-provider.md",
    "2ed67b5d4c193b6dcad8bc916a42f975cad4e7053e7328c259ef6e4483f565a2",
  ],
  [
    "zh-cn/team/add-a-second-agent.md",
    "21bc09b4c0a50eef5d89985a65969c87754abb9c59bf994fd92600e1a5f3a470",
  ],
  [
    "zh-cn/team/organization-and-collaboration.md",
    "f34f45425d564369bcd672f3c272a4ce3d2dddb178973ad88d85314a5a64ba8e",
  ],
  [
    "zh-cn/team/first-collaboration.md",
    "330d72112ce6f33d3f193973636e7a82dcf8274287c697944919a9c72a6a54b9",
  ],
  [
    "zh-cn/team/messages-and-topics.md",
    "dcbdfb1e03c1b10b850b71b917fd91acc367a07c1ba3c934ad04a747221b97b5",
  ],
  [
    "zh-cn/team/needs-you.md",
    "5fb051b3cf8a987c34792d61c7193348dc6923330a28af4fcc2e745a9e7ef694",
  ],
  [
    "zh-cn/team/owner-role.md",
    "f9f528e07a82400846f0d7b55406b6264677846a147b823c2a992b793d39c7f5",
  ],
  [
    "zh-cn/continuous-work/goals.md",
    "28d4f5d56c0d08ff97ac44383eeee02e42242f585439d8cdedbeb3d88d4784c6",
  ],
  [
    "zh-cn/continuous-work/schedules-and-triggers.md",
    "602791239061eb3fa6518ea1992a228ed3d0bae8d83729b77765d65a527386dc",
  ],
  [
    "zh-cn/continuous-work/control-and-recovery.md",
    "545658128da2078cccd9a3122028c5fcf548145b0790a378f455a1e237a1cfef",
  ],
  [
    "zh-cn/results/files-and-artifacts.md",
    "e05721222077d1abd6a9fd61aa2609ae5aa50f8b70f70ee8fc6e565ee4d1803b",
  ],
  [
    "zh-cn/results/audit-tools-and-results.md",
    "818fec28a7b975b7205d4444dedcacf5d8712af8f412389537049282d3c09ac2",
  ],
  [
    "zh-cn/observe/overview.md",
    "22429ff08f45ae8165f71ad0fe36284fef97df8aa2c1eeb5039bd0a233a23418",
  ],
  [
    "zh-cn/external/when-to-integrate.md",
    "51a7ad1a672d5a71d0dbdb119ba26ec9b4f80e7b528c7f9e70275f97885203cd",
  ],
  [
    "zh-cn/external/conversation-model.md",
    "130a33b4fcb3c9b8dae9f319a687db9b9d75236b8c62ff41f863bd40db5a5cd0",
  ],
  [
    "zh-cn/external/feishu.md",
    "bda9b9cb6912dbdf330d6ea737d79fe46708982f000c20ce8071aac2905a40de",
  ],
  [
    "zh-cn/external/slack.md",
    "98ebcb2201992f7ca945dcfc785f762db934107808803e8561562f5608f72089",
  ],
  [
    "zh-cn/external/parall.md",
    "348dce036d67688e040bef99a779fb0924a4a90047f3abf27b9af226cee11a1a",
  ],
  [
    "zh-cn/operations/security-and-remote.md",
    "f757a58c7f3fd5ffd3145e44e5e72f0b99154059cb33111e9966acbc6fe45272",
  ],
  [
    "zh-cn/operations/data-and-backup.md",
    "e4f28e2b383bc8473edeec001a00e944067d6c5b787771a5ff48c40ad6963117",
  ],
  [
    "zh-cn/operations/update-and-platform.md",
    "c52104b544fa74a05fb03e13fac64fa75306b74fcfc0889493b7fe43c97e9a49",
  ],
  [
    "zh-cn/troubleshooting/index.md",
    "a6de04c6f2c6cd7d1020aa4aa09fb8e9efde783795cef04cee5fca81b84f9ee0",
  ],
  [
    "zh-cn/troubleshooting/agent-and-runtime.md",
    "3fa79d08700d4ce6433da8cb15041ce2e59e4942da637c86c71c65a2bb5dbb4e",
  ],
  [
    "zh-cn/troubleshooting/external.md",
    "49172466750cfaa37ee4838890371d104fea433e69a792b02e8ebb49231a65ed",
  ],
  [
    "zh-cn/reference/glossary.md",
    "5a3c6ffb1e3c5b8e10d9f7d14137bc740a40171c3b0e54f5e1d642ef619dd779",
  ],
  [
    "zh-cn/reference/cli.md",
    "40b356d73051e2ea926891e3bf3e56244263d7957c590c906d88ca28ca2babdf",
  ],
  [
    "zh-cn/reference/current-limitations.md",
    "29cc71cc0275a77e71b086dcd7be91d87c28e1a0fa656dc035c86ba2d9136953",
  ],
  [
    "zh-cn/reference/faq.md",
    "7c24129b38ff5f39ee56a959f03a356709101cb167bea64c718e6c5618f44298",
  ],
]);

async function walk(directory, prefix = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const relative = posix.join(prefix, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(resolve(directory, entry.name), relative)));
    } else if (/\.mdx?$/.test(entry.name)) {
      files.push(relative);
    }
  }
  return files.sort();
}

function readFrontmatter(source, file) {
  const match = source.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!match) {
    errors.push(file + ": missing YAML frontmatter");
    return {};
  }
  try {
    return parse(match[1]) ?? {};
  } catch (error) {
    errors.push(file + ": invalid YAML (" + error.message + ")");
    return {};
  }
}

function logicalPathFor(relative) {
  const withoutExtension = relative.replace(/\.mdx?$/, "");
  if (withoutExtension === "index") return "/";
  if (withoutExtension.endsWith("/index")) {
    return "/" + withoutExtension.slice(0, -"/index".length) + "/";
  }
  return "/" + withoutExtension + "/";
}

function sectionIdsFor(source) {
  return [...source.matchAll(/<a\s+id="([a-z0-9-]+)"><\/a>/g)].map(
    (match) => match[1],
  );
}

function codeFenceLinesFor(source) {
  const marker = String.fromCharCode(96).repeat(3);
  return source.split("\n").filter((line) => line.startsWith(marker)).length;
}

const pagesByLocale = new Map();

for (const locale of locales) {
  const directory = resolve(docsRoot, locale.directory);
  const files = await walk(directory);
  const pages = new Map();

  for (const relative of files) {
    const file = resolve(directory, relative);
    const source = await readFile(file, "utf8");
    const frontmatter = readFrontmatter(source, file);
    const expectedPath = logicalPathFor(relative);
    const key = posix.join(locale.directory, relative);
    const actualHash = createHash("sha256").update(source).digest("hex");
    const expectedHash = frozenHashes.get(key);
    const expectedPage = expectedPages.get(relative);
    const sectionIds = sectionIdsFor(source);
    const codeFenceLines = codeFenceLinesFor(source);

    if (!expectedPage || !expectedHash) {
      errors.push(file + ": not listed in the frozen forty-page baseline");
    } else {
      if (actualHash !== expectedHash) {
        errors.push(
          file + ": SHA-256 differs from frozen baseline (" + actualHash + ")",
        );
      }
      if (frontmatter.page_id !== expectedPage.pageId) {
        errors.push(file + ": page_id differs from frozen page map");
      }
      const expectedNavGroup =
        expectedPage.navGroup ??
        (expectedPage.batch3
          ? "team"
          : expectedPage.batch2
            ? "agents"
            : "getting-started");
      if (frontmatter.nav_group !== expectedNavGroup) {
        errors.push(file + ": nav_group must be " + expectedNavGroup);
      }
      if (frontmatter.nav_order !== expectedPage.navOrder) {
        errors.push(file + ": nav_order differs from frozen page map");
      }
      if (frontmatter.status !== "experimental") {
        errors.push(file + ": status must be experimental");
      }
      if (frontmatter.verified_against !== expectedPage.verifiedAgainst) {
        errors.push(file + ": verified_against differs from frozen page map");
      }
      if ((frontmatter.previous_page_id ?? null) !== expectedPage.previous) {
        errors.push(file + ": previous_page_id differs from frozen page map");
      }
      if ((frontmatter.next_page_id ?? null) !== expectedPage.next) {
        errors.push(file + ": next_page_id differs from frozen page map");
      }
      if (sectionIds.length !== expectedPage.sectionCount) {
        errors.push(
          file +
            ": expected " +
            expectedPage.sectionCount +
            " stable section ids, found " +
            sectionIds.length,
        );
      }
      if (codeFenceLines !== expectedPage.codeFenceLines) {
        errors.push(
          file +
            ": expected " +
            expectedPage.codeFenceLines +
            " code fence lines, found " +
            codeFenceLines,
        );
      }
    }

    if (sectionIds.length !== new Set(sectionIds).size) {
      errors.push(file + ": duplicate stable section id");
    }
    if (/^#\s/m.test(source.replace(/^---\n[\s\S]*?\n---\n/, ""))) {
      errors.push(file + ": body must not contain an H1");
    }
    if (frontmatter.locale !== locale.frontmatter) {
      errors.push(
        file +
          ": locale must be " +
          locale.frontmatter +
          ", found " +
          frontmatter.locale,
      );
    }
    if (frontmatter.logical_path !== expectedPath) {
      errors.push(
        file +
          ": logical_path must be " +
          expectedPath +
          ", found " +
          frontmatter.logical_path,
      );
    }
    if (/(?:\/api\/agents\/|\/Users\/|art_[a-f0-9]{8})/.test(source)) {
      errors.push(file + ": private or temporary source reference found");
    }
    pages.set(relative, { file, frontmatter, sectionIds, codeFenceLines });
  }
  pagesByLocale.set(locale.directory, pages);
}

const english = pagesByLocale.get("en");
const chinese = pagesByLocale.get("zh-cn");
const allPaths = new Set([...english.keys(), ...chinese.keys()]);

for (const relative of [...allPaths].sort()) {
  const en = english.get(relative);
  const zh = chinese.get(relative);
  if (!en || !zh) {
    errors.push(
      relative + ": missing " + (en ? "zh-cn" : "en") + " locale counterpart",
    );
    continue;
  }
  for (const field of [
    "page_id",
    "logical_path",
    "nav_group",
    "nav_order",
    "doc_type",
    "status",
    "verified_against",
  ]) {
    if (en.frontmatter[field] !== zh.frontmatter[field]) {
      errors.push(relative + ": " + field + " differs between locales");
    }
  }
  for (const field of [
    "previous_page_id",
    "next_page_id",
    "related_page_ids",
  ]) {
    if (
      JSON.stringify(en.frontmatter[field] ?? null) !==
      JSON.stringify(zh.frontmatter[field] ?? null)
    ) {
      errors.push(relative + ": " + field + " differs between locales");
    }
  }
  if (JSON.stringify(en.sectionIds) !== JSON.stringify(zh.sectionIds)) {
    errors.push(relative + ": section_ids differ between locales");
  }
  if (en.codeFenceLines !== zh.codeFenceLines) {
    errors.push(relative + ": code fence counts differ between locales");
  }
}

for (const relative of expectedPages.keys()) {
  if (!english.has(relative) || !chinese.has(relative)) {
    errors.push(relative + ": frozen page missing from one or both locales");
  }
}

for (const [label, pages] of [
  ["en", english],
  ["zh-cn", chinese],
]) {
  const batch1Pages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch1,
  );
  const sectionCount = batch1Pages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const codeFenceLines = batch1Pages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch1Pages.length !== 5 ||
    sectionCount !== 38 ||
    codeFenceLines !== 12
  ) {
    errors.push(
      label +
        ": Batch 1 must contain 5 pages, 38 section ids, and 12 code fence lines",
    );
  }

  const batch2Pages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch2,
  );
  const batch2SectionCount = batch2Pages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch2CodeFenceLines = batch2Pages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch2Pages.length !== 6 ||
    batch2SectionCount !== 44 ||
    batch2CodeFenceLines !== 18
  ) {
    errors.push(
      label +
        ": Batch 2 must contain 6 pages, 44 section ids, and 18 code fence lines",
    );
  }

  const batch3Pages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch3,
  );
  const batch3SectionCount = batch3Pages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch3CodeFenceLines = batch3Pages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch3Pages.length !== 6 ||
    batch3SectionCount !== 40 ||
    batch3CodeFenceLines !== 12
  ) {
    errors.push(
      label +
        ": Batch 3 must contain 6 pages, 40 section ids, and 12 code fence lines",
    );
  }

  const batch4Pages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch4,
  );
  const batch4SectionCount = batch4Pages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch4CodeFenceLines = batch4Pages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch4Pages.length !== 6 ||
    batch4SectionCount !== 41 ||
    batch4CodeFenceLines !== 18
  ) {
    errors.push(
      label +
        ": Batch 4 must contain 6 pages, 41 section ids, and 18 code fence lines",
    );
  }

  const batch5aPages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch5a,
  );
  const batch5aSectionCount = batch5aPages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch5aCodeFenceLines = batch5aPages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch5aPages.length !== 5 ||
    batch5aSectionCount !== 38 ||
    batch5aCodeFenceLines !== 24
  ) {
    errors.push(
      label +
        ": Batch 5A must contain 5 pages, 38 section ids, and 24 code fence lines",
    );
  }

  const batch5bPages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch5b,
  );
  const batch5bSectionCount = batch5bPages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch5bCodeFenceLines = batch5bPages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch5bPages.length !== 3 ||
    batch5bSectionCount !== 21 ||
    batch5bCodeFenceLines !== 18
  ) {
    errors.push(
      label +
        ": Batch 5B must contain 3 pages, 21 section ids, and 18 code fence lines",
    );
  }

  const batch5cPages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch5c,
  );
  const batch5cSectionCount = batch5cPages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch5cCodeFenceLines = batch5cPages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch5cPages.length !== 3 ||
    batch5cSectionCount !== 25 ||
    batch5cCodeFenceLines !== 22
  ) {
    errors.push(
      label +
        ": Batch 5C must contain 3 pages, 25 section ids, and 22 code fence lines",
    );
  }

  const batch5dPages = [...pages.entries()].filter(
    ([relative]) => expectedPages.get(relative)?.batch5d,
  );
  const batch5dSectionCount = batch5dPages.reduce(
    (total, [, page]) => total + page.sectionIds.length,
    0,
  );
  const batch5dCodeFenceLines = batch5dPages.reduce(
    (total, [, page]) => total + page.codeFenceLines,
    0,
  );
  if (
    batch5dPages.length !== 4 ||
    batch5dSectionCount !== 43 ||
    batch5dCodeFenceLines !== 34
  ) {
    errors.push(
      label +
        ": Batch 5D must contain 4 pages, 43 section ids, and 34 code fence lines",
    );
  }
}

if (
  allPaths.size !== expectedPages.size ||
  frozenHashes.size !== expectedPages.size * locales.length
) {
  errors.push("frozen combined baseline must contain 40 paired pages");
}

if (errors.length > 0) {
  console.error(errors.map((error) => "- " + error).join("\n"));
  process.exit(1);
}

console.log(
  "Docs content contract OK: " +
    allPaths.size +
    " paired logical pages, 2 locales; Batch 1 = 5 pages / 38 section ids / 12 code fence lines; Batch 2 = 6 pages / 44 section ids / 18 code fence lines; Batch 3 = 6 pages / 40 section ids / 12 code fence lines; Batch 4 = 6 pages / 41 section ids / 18 code fence lines; Batch 5A = 5 pages / 38 section ids / 24 code fence lines; Batch 5B = 3 pages / 21 section ids / 18 code fence lines; Batch 5C = 3 pages / 25 section ids / 22 code fence lines; Batch 5D = 4 pages / 43 section ids / 34 code fence lines per locale.",
);
