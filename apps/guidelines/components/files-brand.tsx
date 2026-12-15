"use client";

import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx.agency/design-system/components/toggle-group";
import { useState } from "react";

import { FileCard } from "./files-card";
import { Download, Downloads } from "./files-download";
import { kitFileKind, kitPngName, kitSvgName, drawKitFile } from "./kit-files";
import type { KitFileKey } from "./kit-files";
import { KitPicture } from "./kit-picture";
import { fileGrounds } from "./logo-files";
import type { LogoFileGround } from "./logo-files";
import { Section } from "./section";

// The rows of the files. The files of a row stand side by side at one height, so each column
// takes a share of the row in the proportion of its file: a square of 630 beside a link picture
// of 1200 by 630, and so on. Below the phone width every file takes the full width.
const rows: readonly { columns: string; files: readonly KitFileKey[] }[] = [
  { columns: "phone:grid-cols-[630fr_1200fr]", files: ["avatar", "link"] },
  {
    columns: "phone:grid-cols-[54fr_32fr]",
    files: ["x-header", "youtube-banner"],
  },
  { columns: "", files: ["linkedin-cover"] },
  { columns: "phone:grid-cols-[20fr_18fr]", files: ["desktop", "laptop"] },
];

// The ground the files open on: Deep Tech Purple, the first brand color.
const firstGround = fileGrounds.find(
  (ground) => ground.key === "deep-tech-purple",
);
if (!firstGround) {
  throw new Error("The files have no ground of Deep Tech Purple.");
}

type FileItemProps = { fileKey: KitFileKey; ground: LogoFileGround };

// One file on the chosen ground, in the card of the page: the file whole, touching the edges of
// the card, its name with its size at the end of the line, what it is for, and its downloads.
const FileItem = function FileItem({ fileKey, ground }: FileItemProps) {
  const kind = kitFileKind(fileKey);
  return (
    <FileCard
      preview={<KitPicture drawing={drawKitFile(kind, ground)} />}
      name={kind.name}
      detail={`${String(kind.width)} by ${String(kind.height)}`}
      text={kind.use}
      action={
        <Downloads name={kind.name}>
          <Download name={kitSvgName(kind, ground)} words="SVG" />
          {kind.pictureWidths.map((width) => (
            <Download
              key={width}
              name={kitPngName(kind, ground, width)}
              words={`PNG ${String(width)}`}
            />
          ))}
        </Downloads>
      }
    />
  );
};

// The brand files: a profile picture, a link picture, three covers and two desktop pictures, on
// the ground chosen in the head of the section. The grounds stand in a column with their names,
// so they fit every width, and on a wide screen they stay in view beside the files. Each row is
// 44 pixels high, the least a finger needs, where a stacked item of the group is 32. Each dot
// has a ring in the strong line, so the darkest and the lightest ground show on either theme;
// on the chosen row the ring takes the ink of the pill, thicker and close to the dot, so a dot
// near the color of the pill still stands out. Every file of every ground is made when the
// website is built, so the choice only changes what the page shows and which files it saves.
export const FilesForBrand = function FilesForBrand() {
  const [ground, setGround] = useState<LogoFileGround>(firstGround);

  return (
    <Section
      id="brand-files"
      title="Brand files"
      text="The mark in its guides, on one ground of the brand, at the size in pixels each network asks for. Choose a ground, and every file takes it."
      head={
        <ToggleGroup
          value={[ground.key]}
          onValueChange={(next) => {
            const chosen = fileGrounds.find((entry) => entry.key === next[0]);
            // A second press on the ground that is on would leave none: the ground stays.
            if (chosen) {
              setGround(chosen);
            }
          }}
          orientation="vertical"
          aria-label="Ground of the files"
          className="mt-7 w-full max-w-72">
          {fileGrounds.map((entry) => (
            <ToggleGroupItem
              key={entry.key}
              value={entry.key}
              className="min-h-11 justify-start gap-3 text-body">
              <i
                className="size-4 flex-none rounded-full outline outline-offset-2 outline-strong-line in-data-pressed:outline-2 in-data-pressed:outline-offset-0 in-data-pressed:outline-current"
                style={{ backgroundColor: entry.code }}
                aria-hidden="true"
              />
              {entry.name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      }
      isFlush>
      <div className="grid grow gap-px bg-line">
        {rows.map((row) => (
          <ul
            key={row.files.join("-")}
            className={`grid grid-cols-1 gap-px ${row.columns}`}>
            {row.files.map((fileKey) => (
              <FileItem key={fileKey} fileKey={fileKey} ground={ground} />
            ))}
          </ul>
        ))}
      </div>
    </Section>
  );
};
