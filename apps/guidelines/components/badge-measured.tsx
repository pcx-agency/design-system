"use client";

import { Badge } from "@pcx-agency/design-system/components/badge";
import type { BadgeProps } from "@pcx-agency/design-system/components/badge";
import { useEffect, useRef, useState } from "react";

type ReadingBadgeProps = Pick<BadgeProps, "size" | "point"> & {
  // What the badge says.
  text: string;
  // Told once the badge is on the page, and again when its height changes.
  onMeasure: (height: number) => void;
};

// A badge that reads its own height from the page, so a number shown beside it is the one
// the browser draws, never one typed beside the code.
export const ReadingBadge = function ReadingBadge({
  size,
  point,
  text,
  onMeasure,
}: ReadingBadgeProps) {
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const badge = holder.current?.firstElementChild;
    if (!badge) {
      return undefined;
    }
    const read = function read() {
      onMeasure(badge.getBoundingClientRect().height);
    };
    read();
    const observer = new ResizeObserver(read);
    observer.observe(badge);
    return () => observer.disconnect();
  }, [onMeasure]);

  return (
    <div ref={holder} className="flex">
      <Badge size={size} point={point}>
        {text}
      </Badge>
    </div>
  );
};

// The height of the badge at a size, read from the page. Until the page has measured it, the
// height is not known, so the read-out stays empty.
export const useHeightReading = function useHeightReading() {
  const [height, setHeight] = useState<number | null>(null);
  return { height, setHeight };
};
