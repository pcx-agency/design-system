import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

// The files of the website that a license keeps out of the repository: the weights of Gilroy
// and the baked motion icons from Iconly. The host builds the website from the repository, so
// its build reads them first from a private store of PCX, with the key only the host holds. A
// test holds the list to the weights the stylesheet loads and the icons the page plays.

export const filesUnderLicense = [
  "fonts/gilroy/gilroy-medium.woff2",
  "fonts/gilroy/gilroy-semi-bold.woff2",
  "fonts/gilroy/gilroy-bold.woff2",
  "fonts/gilroy/gilroy-extra-bold.woff2",
  "motion/success.baked.json",
  "motion/error.baked.json",
  "motion/warning.baked.json",
  "motion/upload.baked.json",
  "motion/download.baked.json",
  "motion/search.baked.json",
] as const;

// The address of the private store. Its key names the store: `vercel_blob_rw_`, then the name
// of the store, then the secret.
export const storeAddressOf = function storeAddressOf(key: string) {
  const store = /^vercel_blob_rw_([A-Za-z0-9]+)_[A-Za-z0-9_]+$/.exec(key)?.[1];
  return store === undefined
    ? undefined
    : `https://${store.toLowerCase()}.private.blob.vercel-storage.com`;
};

// Whether a file holds what its name promises: a font opens with the mark of WOFF2, and the
// file of an icon is JSON. An error page the store might answer with is neither.
export const isWhole = function isWhole(name: string, content: Buffer) {
  if (name.endsWith(".woff2")) {
    return content.subarray(0, 4).toString("latin1") === "wOF2";
  }
  try {
    JSON.parse(content.toString("utf8"));
    return true;
  } catch {
    return false;
  }
};

// Reads every licensed file from the store and places it in the public folder of the website.
// Nothing is written unless every file came whole, so no page goes out with half of them.
export const placeFilesUnderLicense = async function placeFilesUnderLicense({
  key,
  folder,
  request = fetch,
}: {
  key: string;
  folder: string;
  request?: typeof fetch;
}) {
  const store = storeAddressOf(key);
  if (store === undefined) {
    throw new Error("The key of the private store has another shape.");
  }
  const contents = await Promise.all(
    filesUnderLicense.map(async (name) => {
      const response = await request(`${store}/${name}`, {
        headers: { authorization: `Bearer ${key}` },
        signal: AbortSignal.timeout(60_000),
      });
      if (!response.ok) {
        throw new Error(`The store answered ${response.status} for ${name}.`);
      }
      const content = Buffer.from(await response.arrayBuffer());
      if (!isWhole(name, content)) {
        throw new Error(`The store gave a broken file for ${name}.`);
      }
      return { name, content };
    }),
  );
  for (const { name, content } of contents) {
    const file = path.join(folder, name);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
  return contents.length;
};
