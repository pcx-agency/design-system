import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";

export type SkeletonProps = ComponentProps<"div">;

// The place of something that is still on its way: a flat field in the ink at 10 percent, with
// the corner of a control. It has no size and no shape of its own, so a caller gives it the
// size of what it stands for, with classes such as `h-5 w-48` for a line of words or `size-10
// rounded-pill` for the place of a picture: when the content arrives, nothing may jump. It
// pulses slowly, and with reduced motion it stands still. It is hidden from a screen reader,
// so a row of empty fields is never read: put the fields in a `SkeletonGroup`, which says one
// word for all. Never show a skeleton alone: it is the place of a real thing.
export const Skeleton = function Skeleton({
  className,
  ...props
}: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={classNames(
        "animate-pulse rounded-control bg-ink/quiet motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
};

export type SkeletonGroupProps = ComponentProps<"div"> & {
  // The one word a screen reader says for the whole group.
  label?: string;
};

// What wraps everything that is loading, so a screen reader hears one word, once, and not a
// row of empty fields: the group is a status with an unseen `label`, which is "Loading" unless
// a caller says more, such as "Loading the projects". It is not marked busy: a screen reader may
// hold back what a busy region says until it is busy no more, and this group leaves the page
// before then. Show the group when the wait begins and take it away when the content arrives.
// A wait too short to notice shows nothing at all: a flash of fields is worse than none, so a
// caller shows the group only after a short moment.
export const SkeletonGroup = function SkeletonGroup({
  label = "Loading",
  className,
  children,
  ...props
}: SkeletonGroupProps) {
  return (
    <div
      data-slot="skeleton-group"
      role="status"
      className={className}
      {...props}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
};
