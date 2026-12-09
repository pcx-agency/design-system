"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Carousel,
  ContentForCarousel,
} from "@pcx-agency/design-system/components/carousel";
import { useState } from "react";

import { ControlsForCarousel } from "./carousel-controls";
import {
  classesForWidth,
  projectsForCarousel,
  wordsForScreen,
} from "./carousel-data";
import { SlideForCarousel } from "./carousel-slide";
import { Readout } from "./readout";
import { ScreenHead } from "./screen";
import { Section } from "./section";

// The projects due, in the sample tool: a head with its action at the end, and the five
// projects as slides, two in view from the tablet width, each a picture with its words under
// it, and the row of buttons under them.
// The project at the start of the view is read out beside the carousel.
export const InUseForCarousel = function InUseForCarousel() {
  const [index, setIndex] = useState(0);
  const current = projectsForCarousel[index];

  return (
    <Section
      id="in-use"
      title="In use"
      text="The projects due, one place at a time. The buttons stand under the slides, so a person who can't drag reaches every project."
      head={
        <Readout label={wordsForScreen.readout} className="mt-7">
          {current?.name}
        </Readout>
      }>
      <ScreenHead title={wordsForScreen.title} text={wordsForScreen.line}>
        <Button size="small">{wordsForScreen.action}</Button>
      </ScreenHead>
      <Carousel
        label={wordsForScreen.label}
        onIndexChange={setIndex}
        className="dash-top pt-6">
        <ContentForCarousel>
          {projectsForCarousel.map((project, place) => (
            <SlideForCarousel
              key={project.name}
              project={project}
              index={place}
              width={classesForWidth.two}
              shape="standard"
            />
          ))}
        </ContentForCarousel>
        <ControlsForCarousel />
      </Carousel>
    </Section>
  );
};
