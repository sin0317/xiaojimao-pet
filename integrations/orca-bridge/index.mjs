/**
 * xiaojimao-orca-bridge — 把 Orca 的 agent 状态事件写成小鸡毛桌宠能读的状态文件。
 *
 * 只做一件事：监听 Orca 的 agent.status.changed，把 working / blocked / waiting / done
 * 转成和 Claude 风格钩子同构的 JSON，落到 ~/.xiaojimao/workbuddy-events/Orca/。
 * 桌宠那边每 0.8 秒消费一次，不监听端口、不联网。
 *
 * 所有写入都包在 try/catch 里：插件出错绝不能拖累 Orca。
 */

import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const AGENT = "Orca";

function eventDir() {
  return join(homedir(), ".xiaojimao", "workbuddy-events", AGENT);
}

function emit(payload) {
  try {
    const dir = eventDir();
    mkdirSync(dir, { recursive: true });
    const stamp = Date.now();
    const unique = `${process.pid}-${Math.floor(Math.random() * 1_000_000)}`;
    const tmpPath = join(dir, `.tmp-${stamp}-${unique}`);
    const filePath = join(dir, `${stamp}-${unique}.json`);
    writeFileSync(tmpPath, JSON.stringify(payload), "utf8");
    // 先写临时文件再改名，桌宠不会读到半截 JSON
    renameSync(tmpPath, filePath);
  } catch {
    // 落盘失败就算了，不能影响 Orca
  }
}

/** workspace 的路径/名字：路径让桌宠显示项目名，名字在事件没带标题时当标题。读不到就空着。 */
let workspaces = new Map();
let pathsAt = 0;
let pathsLoading = null;

function refreshWorkspacePaths(orca) {
  if (pathsLoading || Date.now() - pathsAt < 30_000) return;
  pathsLoading = orca.host
    .call("workspace.list", {})
    .then((reply) => {
      const map = new Map();
      for (const workspace of reply?.workspaces ?? []) {
        if (workspace?.id) {
          map.set(workspace.id, { path: workspace.path ?? "", name: workspace.name ?? "" });
        }
      }
      workspaces = map;
      pathsAt = Date.now();
    })
    .catch(() => {
      pathsAt = Date.now();
    })
    .finally(() => {
      pathsLoading = null;
    });
}

/** 同一会话的同一状态只写一次，避免 Orca 连发重复事件。 */
const lastState = new Map();

function handle(orca, event) {
  if (!event || typeof event !== "object") return;
  const state = event.state;
  if (state !== "working" && state !== "blocked" && state !== "waiting" && state !== "done") return;

  const sessionId = String(event.sessionId ?? event.paneKey ?? "").trim();
  if (!sessionId) return;
  if (lastState.get(sessionId) === state) return;
  lastState.set(sessionId, state);

  const workspaceId = String(event.workspaceListId ?? event.workspaceId ?? "");
  refreshWorkspacePaths(orca);
  const workspace = workspaceId ? workspaces.get(workspaceId) : undefined;
  const cwd = workspace?.path ?? "";
  const title =
    typeof event.title === "string" && event.title ? event.title : (workspace?.name ?? "");

  const base = {
    session_id: sessionId,
    cwd,
    agent: AGENT,
    client: AGENT,
    orca_pane_key: event.paneKey
  };

  if (state === "working") {
    emit({ ...base, hook_event_name: "UserPromptSubmit", prompt: title });
    return;
  }

  if (state === "blocked" || state === "waiting") {
    // 复用询问工具的事件名，桌宠那边就能识别成「等你选」
    emit({
      ...base,
      hook_event_name: "PreToolUse",
      tool_name: "AskUserQuestion",
      reason: title
    });
    return;
  }

  if (state === "done") {
    emit({
      ...base,
      hook_event_name: "Stop",
      last_assistant_message: title
    });
  }
}

/** @param {import("orca/worker").OrcaWorkerApi} orca */
export default async function activate(orca) {
  // 加载标记：桌宠只看 .json，这个文件用来确认插件真的被加载了
  try {
    const dir = eventDir();
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, ".plugin-loaded"), new Date().toISOString(), "utf8");
  } catch {
    // 标记写不了不影响功能
  }

  orca.events.on("agent.status.changed", (event) => {
    try {
      handle(orca, event);
    } catch {
      // 任何异常都吞掉，插件不能把宿主带崩
    }
  });
}
