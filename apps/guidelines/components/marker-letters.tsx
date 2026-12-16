import { Marker } from "@pcx.agency/design-system/components/marker";

// The three letters of PCX, each in a square of its own color: the square form of the Marker at
// its largest. The Marker page and the Typography page show the same letters.
export const MarkerLetters = function MarkerLetters() {
  return (
    <div className="flex gap-4 text-[clamp(72px,8vw,120px)] font-extra-bold text-ink">
      <Marker color="digital-pink" form="square">
        P
      </Marker>
      <Marker color="electric-blue" form="square">
        C
      </Marker>
      <Marker color="deep-tech-purple" form="square">
        X
      </Marker>
    </div>
  );
};
