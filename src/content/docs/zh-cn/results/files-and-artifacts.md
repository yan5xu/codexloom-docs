---
page_id: results.files-and-artifacts
locale: zh-CN
logical_path: /results/files-and-artifacts/
title: 文件、图片与 Artifact
nav_title: 文件与 Artifact
description: 区分本机文件、Loom Artifact、Turn 附件和外部发送，并在每一层核验实际状态。
nav_group: results
nav_order: 23
doc_type: how-to
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: continuous-work.control-and-recovery
next_page_id: results.audit-work
related_page_ids:
  - agents.thread-and-context
---

<a id="four-states"></a>
## 先区分四种状态

1. **文件在磁盘上**：只是本机路径中的当前内容；
2. **文件成为 Loom Artifact**：Loom 已保存不可变快照、metadata 与 SHA-256；
3. **Artifact 进入当前 Turn**：Artifact ID 随 Turn 被 Codex 接受；
4. **文件通过 Integration 发送**：Outbox 已执行 provider 发送并返回结果。

前三种状态都不能推出第四种。

<a id="attach"></a>
## 把文件交给 Agent

WebUI 可以用回形针、拖放或粘贴。CLI 示例：

```sh
./bin/loom thread send research "分析这份报告" \
  --attachment /absolute/path/report.pdf
```

CLI 会先上传文件形成 Agent 所有的 Artifact 快照，再启动 Turn。命令显示 dispatched 只证明 Turn 被接受，不证明分析完成。

图片可以成为原生视觉输入；其他格式仍取决于 Agent 的工具和文件格式，不能保证任意二进制都能自动理解。

<a id="publish"></a>
## 把最终文件发布回受管 Thread

```sh
./bin/loom artifact publish \
  --from research \
  --file /absolute/path/report.pdf
```

这里的 publish 是发布到 CodexLoom 受管 Thread，形成稳定 Artifact ID/URL。它不是公开互联网发布，也不会自动发送到飞书、Slack 或 Parall。

<a id="path-vs-artifact"></a>
## 直接路径与 Artifact 的区别

直接读取路径：

- 读取当时的 live bytes，文件变化后内容可能不同；
- 受 Sandbox、Approval、操作系统权限和路径影响；
- 没有稳定 ID、checksum、下载 URL 或 Agent ownership。

Artifact：

- 在上传或 publish 时形成不可变快照；
- 适合需要“本 Turn 准确看到这一版”、预览、下载、引用或交接的文件；
- 会持久进入 Loom data directory，敏感文件必须上传前审查。

Artifact 存在不表示之后每个 Turn 都会自动重新读取它。只在文字里写 `art_...` 也不会自动注入文件。

<a id="external"></a>
## 外部发送是另一条受治理链路

只有通过允许的 Conversation Membership 创建 Outbox，并核验 provider 结果，文件才进入外部发送链。

Artifact publish、Turn completed 或本地 staging 都不能证明文件已外发。Provider receipt 也只证明 provider 返回了发送结果，不证明对方已读、内容正确或业务已获授权。

<a id="safety"></a>
## 上传前的最小安全检查

- exact Agent 与文件版本是否正确；
- 是否为完成工作所需的最小内容；
- 是否包含 secret、个人数据、生产数据或未确认材料；
- 是否真的需要进入外部发送链。

优先制作去敏副本。不要直接附加 `.env`、SSH key、云凭证、整个 Home、生产数据库导出或未确认合同。

<a id="limits"></a>
## 当前限制

Artifact ownership 与 checksum 是完整性和逻辑所有权检查，不是远程 ACL 或加密保险箱。当前普通 Hub API 没有统一认证，不要把 4870 暴露到不受信网络。

文件数量、大小、类型与 provider 限制会随当前产品合同变化；发送前查看当页版本与 provider 规则。

Feishu／Lark 群入站 image message 当前只保存并暴露 image_key，没有受管二进制下载给 Agent。出站受管附件是另一项已经交付的能力；两种方向不能互相推导。
