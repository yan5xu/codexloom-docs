---
page_id: install.troubleshooting
locale: zh-CN
logical_path: /getting-started/troubleshooting/
title: 安装与启动排障
nav_title: 安装排障
description: 按 Codex、构建工具、源码、进程、WebUI 和版本层级排查 CodexLoom 安装与启动问题。
nav_group: getting-started
nav_order: 3
doc_type: troubleshooting
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
previous_page_id: install.build-and-run
next_page_id: start.what-is-codexloom
related_page_ids:
  - install.build-and-run
---

<a id="start-with-symptom"></a>
## 先确认失败发生在哪一层

不要一遇到错误就删除 `~/.codex-loom`、重复重装或用 root 权限运行。先找到第一个失败的检查：

| 症状 | 先检查 |
| --- | --- |
| `codex` 找不到或不能登录 | Codex CLI 安装、PATH 和认证 |
| `make build` 失败 | Go、Node、npm、网络和源码 commit |
| binary 已生成但服务不能启动 | 端口、数据目录权限和启动日志 |
| WebUI 打不开 | 进程、HTTP endpoint 和端口 |
| 页面能开但版本不对 | 旧进程、旧 binary 或错误 checkout |
| health 正常但 Codex 工作失败 | Codex 登录和 Runtime；这已经超出单纯 HTTP 健康检查 |

从最早失败的一层开始，修复后再回到主教程复核。

<a id="codex-cli-not-found"></a>
## Codex CLI 找不到或版本异常

运行：

```sh
codex --version
command -v codex
```

如果命令不存在，按首版支持路径重新安装：

```sh
npm i -g @openai/codex
codex --version
```

如果 npm 表示安装成功，但当前 shell 仍找不到 `codex`，检查 npm 的全局 binary 目录是否在 `PATH` 中。不要用 `sudo npm` 作为默认解决办法；先修正用户级安装位置或 PATH。

公开 CodexLoom main 目前没有声明最低 Codex CLI 版本。如果 `codex --version` 能返回，但后续 Runtime 仍失败，请记录实际版本并提交问题，不要自行假设任意旧版本都受支持。

<a id="codex-authentication-failures"></a>
## Codex 没有登录

运行：

```sh
codex login status
```

如果没有登录，执行：

```sh
codex login
```

完成浏览器中的 ChatGPT 登录流程后，再运行 `codex login status`。首版文档不要求你提供 OpenAI API key，也不要把 token、认证缓存或登录日志原文发到公开 Issue 或群聊。

如果浏览器登录无法完成，请先按 Codex CLI 输出处理登录问题。确认 `codex login status` 成功后，再回到 CodexLoom；CodexLoom 的 health endpoint 不能替代这项检查。

<a id="toolchain-prerequisite-failures"></a>
## 构建工具不满足要求

逐项运行：

```sh
git --version
make --version
go version
node --version
npm --version
```

当前关键边界：

- 仓库要求 Go 至少为 1.25；本轮 clean-run 使用 1.25.8，首版推荐沿用 1.25.x，更新版本未纳入本轮验证；
- Node.js 需要满足 `^20.19.0 || >=22.12.0`；
- Git、Make 和 npm 必须能被当前 shell 找到，仓库没有声明最低版本。

如果工具已经安装，但命令仍不存在，先检查 `PATH`。例如 Go 可能安装在 `/usr/local/go/bin/go`，但当前 shell 没有包含 `/usr/local/go/bin`。只有 `go version` 在当前终端成功，才算通过前置检查。

<a id="clone-and-build-failures"></a>
## Clone 或构建失败

先确认当前目录和 commit：

```sh
pwd
git status --short
git rev-parse HEAD
```

本页核验的 commit 是：

```text
bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8
```

然后重新运行：

```sh
make build
```

常见原因包括：

- 无法访问 GitHub、npm registry 或 Go module source；
- Node 低于当前 Vite 的 engine 下限；
- Go 不在 PATH 或版本低于 1.25；
- 工作树已有修改，实际构建内容不再等于核验 commit；
- `npm install` 或 Go 下载依赖时网络中断。

`npm install` 的 audit warning 不等于构建失败。只要 `make build` 最终成功，就不要为了完成安装运行 `npm audit fix`。也不要改用裸 `go build ./cmd/codex-loom` 绕过 WebUI 构建，它可能生成嵌入旧 WebUI 的 binary。

<a id="hub-will-not-start"></a>
## Hub 无法启动

先直接以前台方式运行并读取第一段错误：

```sh
./bin/codex-loom
```

### 端口被占用

macOS 可以检查 4870 是否已有监听进程：

```sh
lsof -nP -iTCP:4870 -sTCP:LISTEN
```

不要直接 `pkill` 一个无法确认身份的进程。若当前已有你需要保留的服务，可以临时使用其他端口和独立 Loom 数据目录：

```sh
./bin/codex-loom -port 14870 -data /path/to/loom-data
```

然后在另一个终端验证：

```sh
CODEX_LOOM_URL=http://127.0.0.1:14870 ./bin/loom doctor
```

### 数据目录不可写

默认数据目录是 `~/.codex-loom`。检查父目录和现有目录的所有者与权限，不要用 root 启动或执行 `sudo make build` 来绕过问题。

如果你显式使用 `-data`，确认目标路径是你准备保存 Loom 状态的位置。不要把临时 dataDir 当作 Codex 登录和 Thread 历史的完整隔离环境。

<a id="webui-will-not-open"></a>
## WebUI 打不开

依次检查：

```sh
curl -i http://127.0.0.1:4870/
curl -i http://127.0.0.1:4870/api/health
```

- 两者都连接失败：进程没有运行、端口不同，或已退出；
- root 失败但 health 正常：可能是 WebUI 资产或错误 binary；重新确认使用 `make build` 生成的 `./bin/codex-loom`；
- curl 正常但浏览器异常：确认浏览器访问的是同一端口，再尝试无缓存刷新；
- 使用了非默认端口：浏览器、curl 和 `CODEX_LOOM_URL` 必须全部指向同一端口。

关闭浏览器不会停止 Hub。另外，页面曾经打开过，也不代表当前进程仍在运行。

<a id="version-does-not-match"></a>
## 运行版本与构建版本不一致

运行：

```sh
git rev-parse HEAD
./bin/loom version
./bin/loom version --running
./bin/loom doctor
```

比较 checkout、本地 CLI binary 和运行服务的 commit／version。

不一致通常表示：

- 旧的 CodexLoom 进程仍在占用端口；
- 你从一个仓库目录构建，却从另一个目录启动；
- 修改或切换源码后没有重新运行 `make build`；
- 浏览器连接到了另一端口上的实例。

回到旧进程所在终端按 Ctrl-C，确认它退出，再从预期仓库目录启动 `./bin/codex-loom`。不要用 `kill -9` 或模糊的 `pkill` 作为正常修复方式。

<a id="codex-runtime-failures"></a>
## Health 正常，但 Codex Runtime 仍失败

`/api/health` 返回 `ok:true` 只证明 CodexLoom 进程、HTTP 路由和 Loom store 已打开。它不证明：

- Codex CLI 已登录；
- 模型调用可用；
- 外部网络可达；
- 某次 Agent Turn 或业务结果正确。

先重新运行：

```sh
codex --version
codex login status
```

如果这两项没有通过，先修复 Codex CLI。若它们通过但 Runtime 仍失败，记录 Codex CLI 版本、CodexLoom running version、失败时间和相关错误，再提交问题；不要把完整认证日志或 token 公开出去。

<a id="safe-stop-points"></a>
## 什么时候应该停止重试

出现以下情况时，先保留现场并收集证据，不要继续做破坏性操作：

- 准备删除或覆盖 `~/.codex-loom`；
- 准备用 root／sudo 运行 CodexLoom；
- 不清楚 4870 上运行的是哪个进程；
- 当前 checkout 有未保存修改；
- 需要把端口暴露到公网、局域网或 tunnel 才能继续；
- 错误涉及认证缓存、token、私有仓库或其他敏感信息。

CodexLoom 当前普通 HTTP API 没有统一认证，且正常模式实际监听所有网络接口。不要为了远程访问直接公开 4870。

<a id="collect-evidence"></a>
## 提交问题前收集最小证据

请记录：

- 发生时间和时区；
- 操作系统和 CPU 架构；
- `git rev-parse HEAD`；
- `go version`、`node --version`、`npm --version`、`codex --version`；
- `./bin/loom version` 和 `./bin/loom version --running`；
- `./bin/loom doctor`；
- 失败步骤、期望结果和实际结果；
- 与错误直接相关的少量日志。

公开前删除或替换：

- API key、access token、Cookie 和认证缓存；
- 私有仓库内容；
- 不必要的用户名、绝对本地路径和个人信息；
- 与问题无关的完整日志或数据文件。

不要只写“页面打不开”，也不要只提供命令 exit 0。请说明你在哪一步看到什么，以及下一项检查的结果。

<a id="ask-for-help"></a>
## 获取帮助

- [提交 GitHub Issue](https://github.com/yan5xu/codexloom/issues)
- [返回安装与启动教程](/getting-started/install-and-run/)

如果问题涉及未公开数据或凭证，请不要直接发布；先提供经过清理的最小复现信息。

<a id="provider-auth-branches"></a>
## Provider 与认证分支

默认 OpenAI 路径需要 Codex 认证；`requires_openai_auth=false` 的 custom Provider 使用自己的凭据，不需要另一份 OpenAI 登录。创建对话框只显示已配置且凭据就绪的 Provider。若 custom Provider 返回 no-channel 或 model-not-found，Loom 只会在错误精确引用当前大小写敏感 model ID、且 Provider 不属于受管目录时，把它投影为本地配置错误；managed／builtin Provider 保留原始 Provider 错误。
