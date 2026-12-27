# Orca 接入

Orca 没有 Claude 那样的 hooks 配置文件，但它有插件系统：`trusted-worker` 插件可以监听
`agent.status.changed` 事件。这个桥接插件只做一件事：把 Orca 里 agent 的状态变化写成和钩子同构的 JSON，
落到 `~/.xiaojimao/workbuddy-events/Orca/`，桌宠照常消费。

## 安装

用 Orca 自己的 CLI 装（别手工复制到 `%APPDATA%\orca\plugins`，那样 Orca 不会登记和加载）：

```powershell
orca plugin install "<本目录的绝对路径>"
# 第一次会返回 approval_required 和一个 Fingerprint；确认后按提示再来一次：
orca plugin install "<本目录的绝对路径>" --approve <Fingerprint>
```

插件需要 `agent:read` 和 `workspace:read` 两个能力：前者收状态事件，后者把 workspace 的路径/名字带进事件里（让桌宠显示项目名）。

升级本目录后重新 `orca plugin install` 一次（还是 0.1.0 版本的本地插件会重新审批），再 `orca plugin restart local.xiaojimao-orca-bridge` 让新代码生效。

验证是否加载：事件目录下会出现 `.plugin-loaded`（桌宠只读 `.json`，不会误读这个文件）。

## 包里有什么

| 文件 | 作用 |
| --- | --- |
| `orca-plugin.json` | 插件清单：`trusted-worker`，`contributes.events` 订阅 `agent.status.changed`，申请 `agent:read` + `workspace:read` |
| `index.mjs` | 插件本体：`export default async function activate(orca)`，监听状态事件并落盘 |

## 事件映射

| Orca 状态 | 写成 | 桌宠看到 |
| --- | --- | --- |
| `working` | `UserPromptSubmit` | 任务中 |
| `blocked` / `waiting`（都要人） | `PreToolUse` + `tool_name: AskUserQuestion` | 等你选 |
| `done` | `Stop` | 已完成 |

- 会话 id 用事件里的 `sessionId`，没有就用 `paneKey`
- 同一会话的同一状态只写一次（Orca 会连发重复事件）
- 事件没带 `title` 时，用 workspace 的名字当标题

## 卸载

```powershell
orca plugin uninstall local.xiaojimao-orca-bridge
```

再删掉 `~/.xiaojimao/workbuddy-events/Orca/`。

## 注意

- 插件全程 try/catch，落盘失败不会影响 Orca
- 只写本地文件，不联网、不监听端口
- 这是社区桥接，不是 Orca 官方接口；Orca 改事件名时改 `index.mjs` 里的 `handle()` 即可
