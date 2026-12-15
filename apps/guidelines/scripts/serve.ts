import { spawn } from "node:child_process";
import type { ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

// What the checks of the pages and the PDF edition share: the website to open. With PAGES_URL
// set, they use the website at that address, such as a development server, and nothing is
// started. Without it, the built website is started on a free port and stopped at the end.

export const website = fileURLToPath(new URL("../", import.meta.url));

export const say = function say(text: string) {
  process.stderr.write(`${text}\n`);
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

// Runs `task` with the address of the website, and returns the code it returns. A website this
// started is stopped afterward, and on a signal too.
export const runOnWebsite = async function runOnWebsite(
  task: (address: string) => Promise<number>,
): Promise<number> {
  const given = process.env.PAGES_URL;
  if (given !== undefined && given !== "")
    return task(given.replace(/\/$/, ""));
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
    return await task(address);
  } finally {
    await stop(server);
  }
};
