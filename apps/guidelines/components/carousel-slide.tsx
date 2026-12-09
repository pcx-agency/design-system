import { AspectRatio } from "@pcx-agency/design-system/components/aspect-ratio";
import { ItemForCarousel } from "@pcx-agency/design-system/components/carousel";

import type { ProjectForCarousel, ShapeForSlide } from "./carousel-data";
import { shapesForSlide } from "./carousel-data";
import { Cover, coverColorAt } from "./cover";

type PropsForSlideForCarousel = {
  project: ProjectForCarousel;
  // The place of the slide in its carousel, which picks the color of its picture.
  index: number;
  // The class of the slide that sets its width.
  width?: string;
  // The shape of the picture.
  shape?: ShapeForSlide;
};

// One slide of the examples: a picture of a project of the sample team, with words under it.
// The picture is a tint of a brand color at a fixed shape. At its top stand the type of the
// project, at the start, and the day it is due, at the end, and where the picture is too
// narrow for both on one line, the day moves under the type. At its foot stands the name of the
// project in big, thick type. Two neighbors never share a color. Under the picture, 16 pixels
// down, stands the sentence on the project and nothing else, so the words of two slides side
// by side never run into each other.
export const SlideForCarousel = function SlideForCarousel({
  project,
  index,
  width,
  shape = "wide",
}: PropsForSlideForCarousel) {
  return (
    <ItemForCarousel className={width}>
      <AspectRatio ratio={shapesForSlide[shape]} className="rounded-control">
        <Cover
          color={coverColorAt(index)}
          className="flex flex-col justify-between p-6 max-narrow:p-5">
          <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-label uppercase">
            <span>{project.type}</span>
            <span className="tabular-nums">Due {project.due}</span>
          </p>
          <p className="text-title text-balance">{project.name}</p>
        </Cover>
      </AspectRatio>
      <p className="mt-4 text-body text-pretty text-muted-ink">
        {project.line}
      </p>
    </ItemForCarousel>
  );
};
