import { spawn } from "node:child_process";
import path from "node:path";

import { runOnWebsite, say, website } from "../../scripts/serve.ts";

import { openBrowser } from "./chrome.ts";

// Runs the checks of the rendered pages. With PAGES_URL set, they measure the website at that
// address, such as a development server, and nothing is started. Without it, the built website
// is started on a free port, measured and stopped. The run ends with the code of the checks.

// Fails at once, in one sentence, where Chrome is missing, before a server is started.
const hasChrome = async function hasChrome() {
  try {
    const browser = await openBrowser();
    await browser.close();
    return true;
  } catch (error) {
    say(error instanceof Error ? error.message : String(error));
    return false;
  }
};

const runChecks = function runChecks(address: string) {
  return new Promise<number>((resolve) => {
    const checks = spawn(
      process.execPath,
      ["--test", path.join("tests", "rendered", "*.check.ts")],
      {
        cwd: website,
        stdio: "inherit",
        env: { ...process.env, PAGES_URL: address },
      },
    );
    checks.on("exit", (code) => {
      resolve(code ?? 1);
    });
  });
};

const main = async function main() {
  if (!(await hasChrome())) return 1;
  return runOnWebsite(runChecks);
};

process.exitCode = await main();
