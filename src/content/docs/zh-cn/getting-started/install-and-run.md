---
page_id: install.build-and-run
locale: zh-CN
logical_path: /getting-started/install-and-run/
title: 从源码构建并启动 CodexLoom
nav_title: 安装与启动
description: 安装并登录 Codex CLI，从公开源码构建 CodexLoom，启动并核验本地实例。
nav_group: getting-started
nav_order: 2
doc_type: tutorial
status: experimental
verified_against: "codexloom@bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8"
last_reviewed: "2026-08-07"
prerequisites:
  - macOS arm64
  - Git
  - Make
  - "Go >= 1.25（首版推荐 1.25.x）"
  - "Node.js ^20.19.0 or >=22.12.0"
  - npm
  - "Codex CLI（clean-run 使用 0.144.1；仓库未固定最低版本）"
  - "默认 OpenAI 路径：ChatGPT 登录；custom Provider 路径：对应 Provider 凭据"
previous_page_id: docs.index
next_page_id: install.troubleshooting
related_page_ids:
  - install.troubleshooting
---

<a id="what-you-will-do"></a>
## 你将完成什么

这篇教程会带你完成一条可核验的安装路径：

1. 安装并登录 Codex CLI；
2. 检查构建工具；
3. 获取已经核验的 CodexLoom 源码版本；
4. 构建并以前台方式启动 CodexLoom；
5. 检查 WebUI、健康状态、运行版本和数据目录；
6. 正常停止或重新启动进程。

完成后，你会得到一个本地可访问、版本和数据目录都经过核对的 CodexLoom 实例。本教程不创建 Agent，也不验证 Agent 是否能正确完成工作。

<a id="current-support"></a>
## 当前支持边界

macOS arm64 已在本机实测；本教程当前基线 bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8 尚未重新记录一次全新 clone 的端到端验证。

- 其他 macOS 架构、Linux、WSL 与 Native Windows：目前均未验证，也没有公开支持合同；
- 安装方式：当前只有源码构建，没有稳定 release、预编译二进制、Homebrew 包或官方安装器；
- 硬件：当前没有最低或推荐配置。

如果你的环境不属于 macOS arm64，可以参考源码自行尝试，但不要把“能够编译”理解为 CodexLoom 已正式支持该平台。

<a id="install-codex-first"></a>
## 1. 安装并登录 Codex CLI

CodexLoom 通过本机 Codex Runtime 工作，因此 Codex CLI 是硬依赖。

先确认 Node.js 和 npm 可用：

```sh
node --version
npm --version
```

Node.js 版本需要满足当前构建依赖的下限：`^20.19.0 || >=22.12.0`。也就是 Node 20 至少要用 20.19.0，Node 22 至少要用 22.12.0；更新的兼容版本也可以。

按 OpenAI 官方 npm 入口安装 Codex CLI：

```sh
npm i -g @openai/codex
codex --version
```

默认 OpenAI 路径首次使用时，通过 ChatGPT 身份登录：

```sh
codex login
```

命令会引导你在浏览器中完成登录。完成后验证认证状态：

```sh
codex login status
```

继续默认路径前，请确认输出表示已经登录。这篇教程不会要求或收集你的 OpenAI API key。若随后在 CodexLoom 中选择 requires_openai_auth=false 的 custom Provider，则实际 Turn 使用该 Provider 自己的凭据，不需要再提供一份 OpenAI 登录；但 Codex CLI／app-server 仍必须可用。

<a id="toolchain-prerequisites"></a>
## 2. 检查构建工具

运行：

```sh
git --version
make --version
go version
node --version
npm --version
codex --version
codex login status
```

逐项确认：

- Git、Make 和 npm 能被当前 shell 找到；仓库没有声明它们的最低版本；
- Go 至少为 1.25；本轮 clean-run 使用 1.25.8，首版推荐沿用 1.25.x，更新版本未纳入本轮验证；
- Node.js 满足 `^20.19.0 || >=22.12.0`；
- `codex --version` 正常返回；公开仓库当前没有固定最低 Codex CLI 版本；
- 默认 OpenAI 路径中，`codex login status` 表示已经通过 ChatGPT 身份登录；custom Provider 路径改为核验对应 Provider 凭据。

“已经安装”不等于当前 shell 能运行。例如 Go 可能已经存在于磁盘上，但没有加入 `PATH`。以上命令必须实际成功，才能继续。

<a id="get-the-source"></a>
## 3. 获取经过核验的源码

克隆公开仓库，并切换到本教程核验的提交：

```sh
git clone https://github.com/yan5xu/codexloom.git
cd codexloom
git checkout --detach bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8
git rev-parse HEAD
```

最后一条命令应输出：

```text
bf7c2017cc8669bf8d3383773c48d0a6edfeb8a8
```

这里使用 detached checkout，是为了让构建结果和本教程的核验基线一致。以后如果改成跟随最新 `main`，请以 `git rev-parse HEAD` 的实际结果为准，不要再假定自己运行的是本页版本。

<a id="build"></a>
## 4. 构建 CodexLoom

在仓库根目录运行：

```sh
make build
```

这个命令会构建 WebUI 和 Go binaries，并检查最终 binary 是否嵌入了当前 WebUI 资产。完成后应看到：

```text
bin/codex-loom
bin/loom
```

新文档统一使用 `make build`。仓库 README 中的 `make release` 当前只是兼容 alias；不要把它理解为创建稳定 release。也不要用裸 `go build ./cmd/codex-loom` 代替，因为它可能把旧的 WebUI 资产嵌入新 binary。

如果 `npm install` 显示 audit warning，但 `make build` 最终成功，不需要为了完成本教程运行 `npm audit fix`。后者会改变锁定依赖，偏离当前核验基线。

<a id="start"></a>
## 5. 启动 CodexLoom

在仓库根目录以前台方式启动：

```sh
./bin/codex-loom
```

保持这个终端窗口打开。默认入口为：

- WebUI：`http://localhost:4870`
- CLI endpoint：`http://127.0.0.1:4870`
- 数据目录：`~/.codex-loom`

如果需要使用其他端口或数据目录，可以运行：

```sh
./bin/codex-loom -port 14870 -data /path/to/loom-data
```

也可以使用环境变量 `CODEX_LOOM_PORT` 和 `CODEX_LOOM_DATA`。

> 安全提醒：普通模式实际监听所有网络接口。不要把 4870 端口直接暴露到公网、局域网或隧道（tunnel）；当前 HTTP API 没有统一认证。日志中出现 `localhost` 不等于服务只监听本机。

<a id="verify"></a>
## 6. 验证运行实例

打开第二个终端，在同一仓库目录完成以下检查。

### 6.1 打开 WebUI

浏览器访问：

```text
http://localhost:4870
```

页面能打开只证明 HTTP 和 WebUI 资产可用，还不能证明 Codex 已登录，也不能证明 Agent 能正确完成工作。

### 6.2 检查健康状态和运行版本

```sh
curl -fsS http://127.0.0.1:4870/api/health
curl -fsS http://127.0.0.1:4870/api/version
```

检查以下内容：

- `/api/health` 返回 HTTP 200，并包含 `"ok": true`；
- `/api/version` 中的版本为 `0.1.0-dev`；
- commit 与 checkout／build 的 `bf7c2017cc86...` 一致；
- `dataDir` 是你预期使用的目录；
- `pid`、`startedAt`、`os` 和 `arch` 与当前进程和环境一致。

health 中的 Agent 或 Session 数量是本机状态，没有固定的“正确数量”。

### 6.3 用 CLI 检查 binary 与服务是否匹配

```sh
./bin/loom version
./bin/loom version --running
./bin/loom doctor
```

`./bin/loom doctor` 应确认本地 CLI 与运行服务的 version／commit 匹配，并能读取 version 和 health。

如果使用了非默认端口，例如 14870：

```sh
CODEX_LOOM_URL=http://127.0.0.1:14870 ./bin/loom doctor
```

### 6.4 再次确认默认 OpenAI 路径的 Codex 登录

```sh
codex login status
```

这一步和前面的健康检查回答的是不同问题：健康检查证明 CodexLoom 进程和本地存储已打开；`codex login status` 证明默认 OpenAI 路径有可用登录。custom Provider 路径应改为核验对应 Provider 的凭据与真实 Turn。任何一种检查通过，都不代表某次 Agent Turn 或业务结果一定正确。

<a id="stop-and-restart"></a>
## 7. 停止和重新启动

回到运行 `./bin/codex-loom` 的终端，按 Ctrl-C。进程会处理 SIGINT，停止 HTTP 服务、关闭长连接并关闭 Hub。

不要把关闭浏览器当作停止服务，也不要把以下命令当作正常停止方式：

- `kill -9`
- `pkill codex-loom`
- `loom kill`

确认旧进程已经退出后，再运行：

```sh
./bin/codex-loom
```

重新执行：

```sh
./bin/loom version --running
./bin/loom doctor
```

新的 `pid` 和 `startedAt` 应发生变化，version、commit 和 dataDir 应保持与你预期一致。

<a id="where-data-lives"></a>
## 8. 数据保存在哪里

默认 Loom 数据目录是：

```text
~/.codex-loom
```

不要为了“重新安装”随意删除这个目录。它包含 CodexLoom 的本地状态。

`-data` 或 `CODEX_LOOM_DATA` 只会改变 Loom 数据目录。Codex 的登录信息和 Thread 历史属于 Codex Runtime／`CODEX_HOME` 的另一条边界；临时 Loom dataDir 不是完整的 Codex 账号或历史沙箱。

<a id="next-step"></a>
## 安装完成

当以下条件都成立时，可以认为这一版的安装目标已经完成：

- `codex login status` 表示已经登录；
- WebUI 可以访问；
- health 返回 `ok:true`；
- running version 的 commit 与本教程核验版本一致；
- dataDir 是预期目录；
- `./bin/loom doctor` 确认 CLI 与运行服务匹配。

如果某一步没有通过，请进入[安装与启动排障](/getting-started/troubleshooting/)，从失败所在层开始检查。
