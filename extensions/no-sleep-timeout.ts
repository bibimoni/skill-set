import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

// Matches `sleep` / `timeout` only where a shell would run them as a command:
// start of line, after ; & | ( newline, after then/do, or behind sudo/env/xargs/nice/time.
const WRAPPERS = String.raw`(?:sudo|env|xargs|nice|time|command|exec)\s+`;
const CMD_POS = String.raw`(?:^|[;&|(\n]|\bthen\b|\bdo\b|\belse\b)\s*(?:${WRAPPERS})*`;
const FORBIDDEN = new RegExp(String.raw`${CMD_POS}(?:g?timeout|sleep)\b`, "m");

export function findForbidden(command: string): string | undefined {
  const m = FORBIDDEN.exec(command);
  if (!m) return undefined;
  return /sleep/.test(m[0]) ? "sleep" : "timeout";
}

const REASON = (what: string) =>
  `Blocked: do not use ${what} in foreground bash. ` +
  `Start the command with the bg_run tool instead (name + command), then keep working. ` +
  `Or using the monitor to watch, then keep working` +
  `You are woken automatically when it finishes; read output with bg_logs / bg_result, ` +
  `list tasks with bg_status, and stop one with bg_kill. ` +
  `Do not wait with sleep and do not wrap commands in timeout; ` +
  `if a limit is needed, pass timeoutSeconds to bg_run.`;

export default function (pi: ExtensionAPI) {
  pi.on("tool_call", async (event) => {
    if (event.toolName !== "bash") return;
    const input = event.input as { command?: string; timeout?: number };

    const hit = input.command ? findForbidden(input.command) : undefined;
    if (hit) return { block: true, reason: REASON(`\`${hit}\``) };

    // The bash tool's own `timeout` parameter is the same smell.
    if (typeof input.timeout === "number") {
      return { block: true, reason: REASON("the bash timeout parameter") };
    }
  });
}

