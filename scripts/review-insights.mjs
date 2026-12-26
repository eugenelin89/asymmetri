import { readFileSync } from "node:fs";
import { spawn } from "node:child_process";

const drafts = JSON.parse(readFileSync(process.argv[2] ?? "../phase2-review/drafts.json", "utf8"));
const child = spawn("npm", ["run", "dev:next", "--", "--webpack", "--hostname", "127.0.0.1", "--port", "4317"], {
  stdio: "inherit",
  env: { ...process.env, INSIGHTS_REVIEW: JSON.stringify(drafts) },
});
child.on("exit", code => { process.exitCode = code ?? 1; });
