import { spawn } from "node:child_process";
import type { ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { openBrowser } from "./chrome.ts";

// Runs the checks of the rendered pages. With PAGES_URL set, they measure the website at that
// address, such as a development server, and nothing is started. Without it, the built website
// is started on a free port, measured and stopped. The run ends with the code of the checks.

const website = fileURLToPath(new URL("../../", import.meta.url));

const say = function say(text: string) {
  process.stderr.write(`${text}\n`);
};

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

const freePort = function freePort() {
  return new Promise<number>((resolve, reject) => {
    const server = createServer();
    server.on("error", reject);
    server.listen(0, () => {
      const address = server.address();
      const port =
        typeof address === "object" && address !== null ? address.port : 0;
      server.close(() => {
        resolve(port);
      });
    });
  });
};

// A process that ended by a signal has no exit code, so both are read.
const hasEnded = function hasEnded(server: ChildProcess) {
  return server.exitCode !== null || server.signalCode !== null;
};

// Waits until the website answers, for a minute at the most. A request that hangs ends with
// the minute too.
const waitForWebsite = async function waitForWebsite(
  address: string,
  server: ChildProcess,
) {
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    if (hasEnded(server)) return false;
    try {
      const response = await fetch(`${address}/color`, {
        signal: AbortSignal.timeout(Math.max(1, deadline - Date.now())),
      });
      if (response.ok) return true;
    } catch {
      // The server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  return false;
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

const stop = function stop(server: ChildProcess) {
  return new Promise<void>((resolve) => {
    if (hasEnded(server)) {
      resolve();
      return;
    }
    server.on("exit", () => {
      resolve();
    });
    server.kill("SIGTERM");
  });
};

const main = async function main() {
  if (!(await hasChrome())) return 1;
  const given = process.env.PAGES_URL;
  if (given !== undefined && given !== "") return runChecks(given);
  if (!existsSync(path.join(website, ".next", "BUILD_ID"))) {
    say("The website is not built. Run pnpm run build first.");
    return 1;
  }
  const port = await freePort();
  const address = `http://localhost:${port}`;
  const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
  const server = spawn(
    process.execPath,
    [next, "start", "--port", String(port)],
    {
      cwd: website,
      stdio: ["ignore", "ignore", "inherit"],
    },
  );
  const stopOnSignal = () => {
    void stop(server).then(() => process.exit(1));
  };
  process.on("SIGINT", stopOnSignal);
  process.on("SIGTERM", stopOnSignal);
  try {
    if (!(await waitForWebsite(address, server))) {
      say(`The built website did not start on port ${port}.`);
      return 1;
    }
    return await runChecks(address);
  } finally {
    await stop(server);
  }
};

process.exitCode = await main();
