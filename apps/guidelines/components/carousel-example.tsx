import {
  Carousel,
  ContentForCarousel,
} from "@pcx.agency/design-system/components/carousel";
import type { OptionsForCarousel } from "@pcx.agency/design-system/components/carousel";

import { ControlsForCarousel } from "./carousel-controls";
import type { ShapeForSlide } from "./carousel-data";
import { projectsForCarousel } from "./carousel-data";
import { SlideForCarousel } from "./carousel-slide";

type PropsForExampleForCarousel = {
  // The name of the carousel, for a screen reader.
  label: string;
  // The class of each slide that sets its width. Left out, a slide takes the full width.
  width?: string;
  // The shape of the picture of each slide.
  shape?: ShapeForSlide;
  orientation?: "horizontal" | "vertical";
  options?: OptionsForCarousel;
  // The classes of the window, where the carousel is vertical and needs a height.
  windowClasses?: string;
  // The classes of the carousel itself, where its example sets its room.
  className?: string;
  // Classes for the next button, where an example holds it in a state, such as the focus.
  classesForNext?: string;
};

// A carousel of the five projects with its row of buttons under it, which every section of the
// page takes as its example, so the sections differ in what they set and in nothing else. It
// is as wide as its column, and 8 pixels under it add to the 24 of the row, so 32 pixels stand
// between the buttons and the name of the row.
export const ExampleForCarousel = function ExampleForCarousel({
  label,
  width,
  shape,
  orientation,
  options,
  windowClasses,
  className = "w-full pb-2",
  classesForNext,
}: PropsForExampleForCarousel) {
  return (
    <Carousel
      label={label}
      orientation={orientation}
      options={options}
      className={className}>
      <ContentForCarousel className={windowClasses}>
        {projectsForCarousel.map((project, index) => (
          <SlideForCarousel
            key={project.name}
            project={project}
            index={index}
            width={width}
            shape={shape}
          />
        ))}
      </ContentForCarousel>
      <ControlsForCarousel classesForNext={classesForNext} />
    </Carousel>
  );
};
