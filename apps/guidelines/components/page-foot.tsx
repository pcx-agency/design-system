import { Logo, heights } from "./logo";

export const PageFoot = function PageFoot() {
  return (
    <footer className="rule flex items-center justify-between gap-4 px-frame-padding py-7">
      <Logo heightInLine={heights.foot} className="text-muted-ink" />
      <p className="label">Draft, not final</p>
    </footer>
  );
};
