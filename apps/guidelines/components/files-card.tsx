import type { ReactNode } from "react";

type PropsForFileCard = {
  // The picture of the file, touching the edges of the card. A source has none.
  preview?: ReactNode;
  // A badge over the name, such as the license of a source.
  badge?: ReactNode;
  name: string;
  // One short fact on its own line under the name, such as the code of a ground or the size
  // of a file.
  detail?: ReactNode;
  // What this card holds that no other does, in a sentence. Left out when the name says it.
  text?: ReactNode;
  // The downloads of the file, or the link to the page of a source, at the foot of the card.
  action: ReactNode;
};

// The card of the Files page, one for every section: the picture of the file touching its
// edges, a line under it, then the name with its one fact on its own line under it, on every
// card at every width, the sentence of the card when it has one, and its action at the foot.
// The cards of a row share its height, so their actions stand on one line.
export const FileCard = function FileCard({
  preview,
  badge,
  name,
  detail,
  text,
  action,
}: PropsForFileCard) {
  return (
    <li className="flex flex-col bg-ground">
      {preview}
      <div
        className={`flex grow flex-col px-frame-padding pb-8 ${preview ? "border-t border-line pt-6" : "pt-8"}`}>
        {badge ? <p className="mb-5">{badge}</p> : null}
        <h3 className="text-heading text-ink">{name}</h3>
        {detail ? (
          <p className="mt-1 label-large tabular-nums">{detail}</p>
        ) : null}
        {text ? (
          <p className="mt-3 max-w-[34em] text-reading text-pretty text-muted-ink">
            {text}
          </p>
        ) : null}
        <div className="mt-auto pt-6">{action}</div>
      </div>
    </li>
  );
};
