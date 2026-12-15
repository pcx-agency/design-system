import { Fragment } from "react";

import { drawKitFile, kitFileKind, kitFileKinds, kitGround } from "./kit-files";
import { KitPicture } from "./kit-picture";
import { fileGrounds } from "./logo-files";
import { NoteOpening } from "./note-opening";
import { Highlight } from "./opening";
import { inWords } from "./opening-facts";

// The facts of the page: how many files of each kind, on how many grounds, in which formats,
// what they are made from, and the files the licenses keep off the page. The logo files are
// one for each ground and one for the mark alone.
const facts = [
  { term: "Logo files", detail: inWords(fileGrounds.length + 1) },
  { term: "Brand files", detail: inWords(kitFileKinds.length) },
  { term: "Grounds", detail: inWords(fileGrounds.length) },
  { term: "Formats", detail: "SVG and PNG" },
  { term: "Made from", detail: "The mark" },
  { term: "Licensed files", detail: "Not shared" },
];

// The opening figure: two of the brand files of the page, side by side at one height, each
// touching the edges of its cell, with a caption in a bar under them, as on the Migration page.
// The profile picture on Electric Blue, then the link picture on Deep Tech Purple, with the mark
// standing in its guides. Each column takes a share of the row in the proportion of its file, a
// square of 630 beside a picture of 1200 by 630.
export const FilesOpening = function FilesOpening() {
  return (
    <NoteOpening
      title="Files"
      lead={
        <Fragment>
          The files of the brand to download, each{" "}
          <Highlight>made from the mark itself</Highlight>, and where the
          typeface and the icons come from.
        </Fragment>
      }
      facts={facts}
      caption="Two of the brand files"
      figure={
        <div className="grid grid-cols-[630fr_1200fr] gap-px bg-line">
          <KitPicture
            drawing={drawKitFile(
              kitFileKind("avatar"),
              kitGround("electric-blue"),
            )}
          />
          <KitPicture
            drawing={drawKitFile(
              kitFileKind("link"),
              kitGround("deep-tech-purple"),
            )}
          />
        </div>
      }
    />
  );
};
