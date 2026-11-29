import { realpathSync } from "node:fs";
import { resolve } from "node:path";

export function smokeCodexExecutable(explicit?: string): string {
  if (explicit) return realpathSync(resolve(explicit));
  const installed = Bun.which("codex");
  if (installed) return installed;
  const bundled = "/Applications/ChatGPT.app/Contents/Resources/codex";
  if (process.platform === "darwin" && Bun.file(bundled).size > 0) return bundled;
  throw new Error("Codex executable not found. Put codex on PATH or pass its full path to the smoke script.");
}
