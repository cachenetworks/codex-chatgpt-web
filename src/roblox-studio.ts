import { statSync } from "node:fs";
import { join } from "node:path";
import { runChecked } from "./process";

const SERVER_NAME = "Roblox_Studio";

function registration(): { name: string; enabled: boolean } | undefined {
  const { stdout } = runChecked("codex", ["mcp", "list", "--json"]);
  const servers = JSON.parse(stdout) as Array<{ name: string; enabled: boolean }>;
  return servers.find(server => server.name === SERVER_NAME);
}

export function configureRobloxStudio(action: "status" | "connect") {
  const existing = registration();
  if (existing || action === "status") {
    return { registered: Boolean(existing), enabled: existing?.enabled ?? false, changed: false };
  }
  if (process.platform !== "win32" || !process.env.LOCALAPPDATA) {
    throw new Error("Automatic Roblox Studio registration requires Windows. Use Studio's MCP setup to register Roblox_Studio in Codex.");
  }
  const launcher = join(process.env.LOCALAPPDATA, "Roblox", "mcp.bat");
  if (!statSync(launcher, { throwIfNoEntry: false })?.isFile()) {
    throw new Error("Roblox Studio's MCP launcher is missing. Enable the MCP server in Studio and retry.");
  }
  // Use Studio's launcher so registration survives version directory changes.
  runChecked("codex", ["mcp", "add", SERVER_NAME, "--", "cmd.exe",
    "/c", "cd /d %LOCALAPPDATA%\\Roblox && .\\mcp.bat"]);
  const installed = registration();
  if (!installed?.enabled) throw new Error("Codex did not enable the Roblox Studio MCP registration");
  return { registered: true, enabled: true, changed: true };
}
