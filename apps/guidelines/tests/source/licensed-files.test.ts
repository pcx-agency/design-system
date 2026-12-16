import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import {
  isWhole,
  filesUnderLicense,
  placeFilesUnderLicense,
  storeAddressOf,
} from "../../scripts/licensed-files.ts";

import { sourceText } from "./website.ts";

// The licensed files the host reads from the private store before it builds the website: the
// list holds what the website loads, the key stays out of every message, and a broken answer
// stops the build.

// A made-up key, in the shape the store gives.
const key = "vercel_blob_rw_Sample0Store_madeUp0Secret";

const font = Buffer.from("wOF2 and the rest of a font", "latin1");
const icon = Buffer.from('{"layers":[]}');

// A store that answers every file, but for the ones given here.
const storeWith = function storeWith(others: Record<string, Response> = {}) {
  const asked: { address: string; key: string | null }[] = [];
  const request = (async (address: string, options?: RequestInit) => {
    asked.push({
      address,
      key: new Headers(options?.headers).get("authorization"),
    });
    const other = Object.entries(others).find(([name]) =>
      address.endsWith(name),
    );
    return (
      other?.[1] ??
      new Response(new Uint8Array(address.endsWith(".woff2") ? font : icon))
    );
  }) as typeof fetch;
  return { asked, request };
};

const inFolder = async function inFolder(
  body: (folder: string) => Promise<void>,
) {
  const folder = mkdtempSync(join(tmpdir(), "pcx-licensed-"));
  try {
    await body(folder);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
};

test("the list holds every weight of Gilroy the stylesheet loads, and no other", () => {
  const loaded = [
    ...sourceText("app/globals.css").matchAll(/url\("\/(fonts\/[^"]+)"\)/g),
  ].map((match) => match[1]);
  assert.ok(loaded.length > 0, "the stylesheet loads no licensed font");
  assert.deepEqual(
    filesUnderLicense.filter((name) => name.startsWith("fonts/")).toSorted(),
    loaded.toSorted(),
  );
});

test("the list holds the baked file of every motion icon the page plays, and no original", () => {
  const list = /motionIcons = \[([\s\S]*?)\] as const/.exec(
    sourceText("components/iconography-data.ts"),
  )?.[1];
  const played = [...(list ?? "").matchAll(/key: "([a-z-]+)"/g)].map(
    (match) => `motion/${match[1]}.baked.json`,
  );
  assert.ok(played.length > 0, "the page names no motion icon");
  assert.deepEqual(
    filesUnderLicense.filter((name) => name.startsWith("motion/")).toSorted(),
    played.toSorted(),
  );
});

test("the key names its store, and a key of another shape names none", () => {
  assert.equal(
    storeAddressOf(key),
    "https://sample0store.private.blob.vercel-storage.com",
  );
  assert.equal(storeAddressOf("another-key"), undefined);
  assert.equal(storeAddressOf("vercel_blob_rw_a/b_secret"), undefined);
});

test("a file is whole only when it holds what its name promises", () => {
  assert.ok(isWhole("a.woff2", font));
  assert.ok(isWhole("a.json", icon));
  assert.ok(!isWhole("a.woff2", Buffer.from("<html>")));
  assert.ok(!isWhole("a.json", Buffer.from("<html>")));
});

test("every file is read with the key and placed under its own name", async () => {
  await inFolder(async (folder) => {
    const { asked, request } = storeWith();
    assert.equal(
      await placeFilesUnderLicense({ key, folder, request }),
      filesUnderLicense.length,
    );
    assert.deepEqual(
      asked.map((one) => one.address).toSorted(),
      filesUnderLicense
        .map((name) => `${storeAddressOf(key)}/${name}`)
        .toSorted(),
    );
    assert.ok(asked.every((one) => one.key === `Bearer ${key}`));
    for (const name of filesUnderLicense) {
      assert.ok(isWhole(name, readFileSync(join(folder, name))), name);
    }
  });
});

test("a refused or a broken file stops the build, writes nothing and never shows the key", async () => {
  const broken = {
    "gilroy-bold.woff2": new Response("no", { status: 403 }),
    "search.baked.json": new Response("<html>"),
  };
  for (const [name, answer] of Object.entries(broken)) {
    await inFolder(async (folder) => {
      const { request } = storeWith({ [name]: answer });
      await assert.rejects(
        placeFilesUnderLicense({ key, folder, request }),
        (error: Error) =>
          error.message.includes(name) && !error.message.includes(key),
      );
      assert.ok(!existsSync(join(folder, "fonts")));
      assert.ok(!existsSync(join(folder, "motion")));
    });
  }
});
