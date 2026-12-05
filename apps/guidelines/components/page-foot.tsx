import { Logo } from "./logo";

export const PageFoot = function PageFoot() {
  return (
    <footer className="rule flex items-center justify-between gap-4 px-(--pad) py-7">
      <Logo className="h-4 text-muted-ink" />
      <p className="label">Draft, not final</p>
    </footer>
  );
};
