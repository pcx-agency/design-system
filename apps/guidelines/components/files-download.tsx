import { buttonVariants } from "@pcx.agency/design-system/components/button";
import { ButtonGroup } from "@pcx.agency/design-system/components/button-group";
import { Children } from "react";
import type { ReactNode } from "react";

import { fileAddress } from "./logo-files";

const classesForLink = buttonVariants({
  color: "ink",
  variant: "outline",
  size: "small",
});

type DownloadingProps = { name: string; words: string };

// A link that saves one file of the Files page, drawn as a small outlined button, as one item
// of the group of its card. Its name says the file, so a screen reader hears which one each
// button saves.
export const Download = function Download({ name, words }: DownloadingProps) {
  return (
    <a
      data-slot="button"
      href={fileAddress(name)}
      download={name}
      className={classesForLink}
      aria-label={`Download ${words}, ${name}`}>
      {words}
    </a>
  );
};

type DownloadsProps = { name: string; children: ReactNode };

// The width under which a group stands in a column, by its count of buttons: about the width of
// its row, so a row that fits stays a row. One button never needs to.
const columnUnder = ["", "", "@max-[150px]:hidden", "@max-[240px]:hidden"];
const rowUnder = ["", "", "@min-[150px]:hidden", "@min-[240px]:hidden"];

// The downloads of one file, as one group: a button for each format, joined into one shape by
// the Button group of the package. In a card too narrow for the row the group stands in a
// column at the full width instead. Only one of the two shows at a time, so a screen reader
// meets the buttons once.
export const Downloads = function Downloads({
  name,
  children,
}: DownloadsProps) {
  const count = Children.count(children);
  return (
    <div className="@container">
      <ButtonGroup
        aria-label={`Download ${name}`}
        className={columnUnder[count] ?? ""}>
        {children}
      </ButtonGroup>
      {count > 1 ? (
        <ButtonGroup
          orientation="vertical"
          aria-label={`Download ${name}`}
          className={`w-full ${rowUnder[count] ?? ""}`}>
          {children}
        </ButtonGroup>
      ) : null}
    </div>
  );
};
