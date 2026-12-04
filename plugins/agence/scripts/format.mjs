// Hook PostToolUse : formate avec Prettier le fichier que Claude vient de modifier,
// si le projet a Prettier installé. Ne bloque jamais.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

let input = "";
process.stdin.on("data", (c) => (input += c));
process.stdin.on("end", () => {
  try {
    const data = JSON.parse(input);
    const filePath = data?.tool_input?.file_path;
    const cwd = data?.cwd || process.cwd();
    if (!filePath) process.exit(0);
    if (!/\.(astro|tsx?|jsx?|mjs|css|scss|json|md|mdx|html)$/.test(filePath)) process.exit(0);
    const prettier = join(cwd, "node_modules", ".bin", process.platform === "win32" ? "prettier.cmd" : "prettier");
    if (!existsSync(prettier)) process.exit(0);
    spawnSync(prettier, ["--write", "--log-level", "silent", filePath], { cwd, stdio: "ignore", shell: process.platform === "win32" });
  } catch {
    // on ignore : le formatage ne doit jamais casser la session
  }
  process.exit(0);
});
