import type { ReactNode } from "react";

import { ComponentStage } from "./component-stage";

type MenuSpecimenProps = {
  // What the stage shows and does, in a sentence.
  note: string;
  children: ReactNode;
};

// One menu on its guides, with a note under it. The trigger stands on the guides, and its
// panel opens over the page, so the note stays out of its way.
export const MenuSpecimen = function MenuSpecimen({
  note,
  children,
}: MenuSpecimenProps) {
  return (
    <div className="flex grow flex-col">
      <ComponentStage size="h-[240px] w-full">{children}</ComponentStage>
      <p className="border-t border-line px-frame-padding py-6 text-small text-muted-ink">
        {note}
      </p>
    </div>
  );
};
