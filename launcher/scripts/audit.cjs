// electron-builder pins @electron/asar 3, whose glob 7 callback API is incompatible
// with glob 14. Only this build-time ignore-pattern advisory is excluded.
// Packaging uses fixed paths and the tool is absent from the installed app.
const { spawnSync } = require("node:child_process");

const BUILD_TOOL_ONLY = [
  // glob 7.2.3 via @electron/asar 3.4.1 and rimraf 2.6.3.
  "GHSA-c6wh-w8c3-cv3g",
];

const result = spawnSync(process.execPath, ["audit", ...BUILD_TOOL_ONLY.map(id => `--ignore=${id}`)], {
  cwd: require("node:path").resolve(__dirname, ".."),
  stdio: "inherit",
});
process.exit(result.status ?? 1);
