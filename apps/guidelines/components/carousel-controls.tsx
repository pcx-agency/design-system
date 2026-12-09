import {
  NextForCarousel,
  PreviousForCarousel,
  StatusForCarousel,
} from "@pcx-agency/design-system/components/carousel";

type PropsForControlsForCarousel = {
  // Classes for the next button, where an example holds it in a state, such as the focus.
  classesForNext?: string;
};

// The row under the slides in every example: the place at the start, in the small style, and
// the two buttons at the end, on one middle line. It stands inside the carousel, so nothing of
// it reaches outside the box.
export const ControlsForCarousel = function ControlsForCarousel({
  classesForNext,
}: PropsForControlsForCarousel) {
  return (
    <div className="flex items-center justify-between gap-4">
      <StatusForCarousel />
      <div className="flex items-center gap-2">
        <PreviousForCarousel />
        <NextForCarousel className={classesForNext} />
      </div>
    </div>
  );
};
