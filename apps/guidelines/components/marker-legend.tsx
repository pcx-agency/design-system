import {
  markerColors,
  markerSurface,
} from "@pcx.agency/design-system/components/marker";
import type { MarkerColor } from "@pcx.agency/design-system/components/marker";

export type ItemForMarkerLegend = {
  label: string;
  color: MarkerColor;
  // The ink of the label, where it takes the color of its marker.
  ink?: string;
};

type PropsForMarkerLegend = {
  items: readonly ItemForMarkerLegend[];
  className?: string;
};

// The legend of a sentence in Markers: each color of marker, small, beside the name of what it
// marks. The Brand core page reads its sentences with it.
export const MarkerLegend = function MarkerLegend({
  items,
  className = "",
}: PropsForMarkerLegend) {
  return (
    <ul className={`flex flex-wrap gap-x-7 gap-y-3 ${className}`}>
      {items.map((item) => (
        <li
          key={item.label}
          className={`flex items-center gap-2.5 label ${item.ink ?? ""}`}>
          <i
            className={`h-4 w-6 rounded-sm ${markerSurface} ${markerColors[item.color]}`}
            aria-hidden="true"
          />
          {item.label}
        </li>
      ))}
    </ul>
  );
};
