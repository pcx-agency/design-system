import path from "node:path";

import { placeFilesUnderLicense } from "./licensed-files.ts";
import { say, website } from "./serve.ts";

// Runs on the host before it builds the website, as `vercel.json` says. The host gives the key
// of the private store in BLOB_READ_WRITE_TOKEN. Without the key or a file the build stops, so
// the website never goes online in the system font.

const key = process.env.BLOB_READ_WRITE_TOKEN?.trim() ?? "";

if (key === "") {
  say(
    "No key for the private store: BLOB_READ_WRITE_TOKEN is empty. The host sets it, and a Mac of the team places the files by hand.",
  );
  process.exitCode = 1;
} else {
  try {
    const placed = await placeFilesUnderLicense({
      key,
      folder: path.join(website, "public"),
    });
    say(`${placed} licensed files placed in the public folder.`);
  } catch (error) {
    say(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
