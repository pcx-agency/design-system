// What the Carousel pages say about the carousel. The classes live with the part, and every
// number comes from its measures. The words are those of the sample project: the slides are its
// projects, each with its type and the day it is due.

import { aspectRatioMeasures } from "@pcx.agency/design-system/measures/aspect-ratio";

import { inWords } from "./opening-facts";
import { storyCounts, storyProjects, typeName } from "./project-story";

export type ProjectForCarousel = {
  name: string;
  type: string;
  due: string;
  // A sentence on what the project is.
  line: string;
};

// The line of each slide. A slide has room for a line of its own, longer than the sentence of
// the story, so the slides keep their lines and each line keeps to the facts of the story.
const slideLines: Record<string, string> = {
  studio: `${inWords(storyCounts.pages.value)} pages that show the work of the team and take new requests.`,
  coffee: "An online store where a coffee shop sells beans and brewing gear.",
  clinic: "A booking tool where patients pick a time with their doctor.",
  travel: "A journal for the notes, places and days of every trip.",
  recipe: "A library of family recipes that anyone can search and save.",
};

// The five slides of every example: the five projects due first, the one due first at the
// start.
export const projectsForCarousel: readonly ProjectForCarousel[] =
  Object.entries(storyProjects)
    .slice(0, 5)
    .map(([key, project]) => ({
      name: project.name,
      type: typeName(project.type),
      due: project.due,
      line: slideLines[key] ?? project.about,
    }));

// The label of the figure, which names its carousel for a screen reader.
export const figureLabel = "Projects of the team";

// The shapes of the picture of a slide, as the Aspect ratio takes them: the wide one where a
// slide fills the carousel, the standard one where two stand side by side, and a short banner,
// four wide for each high, where only the state of the buttons is the point.
const { wide, standard } = aspectRatioMeasures.ratios;
export const shapesForSlide = {
  wide: wide.width / wide.height,
  standard: standard.width / standard.height,
  banner: 4,
} as const;

export type ShapeForSlide = keyof typeof shapesForSlide;

export type SpanForCarousel = {
  key: "one" | "two" | "peek";
  name: string;
  description: string;
  // The class of the slide that sets its width, which the row copies.
  code: string;
  label: string;
  // The shape of the picture of each slide.
  shape: ShapeForSlide;
};

// The widths of a slide, in the order of the page. The class of a slide is its width, a plain
// fraction: the 16 pixels between two slides stand inside each slide, at its start.
export const widthsForCarousel: readonly SpanForCarousel[] = [
  {
    key: "one",
    name: "One in view",
    description:
      "A slide takes the full width, so the carousel shows one project at a time. It is the width a slide has without a class, and the one a phone always has.",
    code: "basis-full",
    label: "Projects, one in view",
    shape: "wide",
  },
  {
    key: "two",
    name: "Two in view",
    description:
      "From the tablet width two slides stand side by side, each taking half of the room. Below the tablet width a slide takes the full width.",
    code: "tablet:basis-1/2",
    label: "Projects, two in view",
    shape: "standard",
  },
  {
    key: "peek",
    name: "The next one peeking",
    description:
      "From the narrow width a slide takes four fifths of the room and leaves the start of the next one in view, which tells a person there is more. On a phone a slide takes the full width.",
    code: "narrow:basis-4/5",
    label: "Projects, the next one peeking",
    shape: "wide",
  },
];

// The classes of a slide for each width. Each is written out in full, so Tailwind finds it.
export const classesForWidth = {
  one: "basis-full",
  two: "basis-full tablet:basis-1/2",
  peek: "basis-full narrow:basis-4/5",
} as const;

export type StateForCarousel = {
  key: "first" | "last" | "focus";
  name: string;
  description: string;
  code: string;
  label: string;
};

// The states of the carousel, in the order of the page: at each end, and from the keyboard.
export const statesForCarousel: readonly StateForCarousel[] = [
  {
    key: "first",
    name: "First slide",
    description:
      "At the first slide the previous button is half as strong and takes no press. It stays in the tab order, so the focus is never lost there.",
    code: "PreviousForCarousel",
    label: "Projects, first slide",
  },
  {
    key: "last",
    name: "Last slide",
    description:
      "This example starts at its last slide, drawn there from the first paint, so the next button is half as strong. The previous button moves back.",
    code: "NextForCarousel",
    label: "Projects, last slide",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "Tab stops on the two buttons and never on the carousel itself. While a button holds the focus, the left and right arrow keys move the slides too.",
    code: "outline-focus",
    label: "Projects, focus",
  },
];

// The words of the screen in use, over the carousel.
export const wordsForScreen = {
  title: "Projects due",
  line: `The ${inWords(projectsForCarousel.length).toLowerCase()} projects due first, of the ${storyCounts.projects.words} your team runs.`,
  action: "New project",
  label: "Projects due",
  readout: "Project in view",
} as const;

// The words of the vertical example.
export const wordsForVertical = {
  name: "One slide at a time",
  description:
    "The slides move up and down in a window as tall as one whole slide, which the caller sets. The buttons turn their chevrons, and the up and down arrow keys do the work.",
  code: 'orientation="vertical"',
  label: "Projects, vertical",
} as const;
