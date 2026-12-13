"use client";

import useEmblaCarousel from "embla-carousel-react";
import type { UseEmblaCarouselType } from "embla-carousel-react";
import {
  Children,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  ComponentProps,
  CSSProperties,
  KeyboardEvent,
  ReactNode,
} from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { Button } from "./button.tsx";
import type { ButtonProps } from "./button.tsx";
import { IconChevron } from "./icons.tsx";

// This is the only file that names the outside package, `embla-carousel-react`, so a change of
// package stays here. The Carousel was written against version 8.6.0. Its types leave this
// file under names of our own.
export type ApiForCarousel = NonNullable<UseEmblaCarouselType[1]>;
export type OptionsForCarousel = NonNullable<
  Parameters<typeof useEmblaCarousel>[0]
>;

type DirectionForCarousel = "horizontal" | "vertical";

// What the carousel knows once the package has started, which the pieces inside it read. The
// count is the number of places the slides can stop at: with two slides in view, one fewer than
// there are slides. The slides in view stay unknown until the package has measured them.
type SnapshotForCarousel = {
  currentIndex: number;
  count: number;
  canGoToPrevious: boolean;
  canGoToNext: boolean;
  slidesInView: number[] | undefined;
};

type StateForCarousel = SnapshotForCarousel & {
  orientation: DirectionForCarousel;
  // The place the slides start at, and whether they run from right to left.
  startIndex: number;
  isBackwards: boolean;
  viewportRef: UseEmblaCarouselType[0];
  api: ApiForCarousel | undefined;
  goToPrevious: () => void;
  goToNext: () => void;
};

const ContextForCarousel = createContext<StateForCarousel | undefined>(
  undefined,
);

// The place of one slide among its brothers, which `ContentForCarousel` hands to each.
const SlidePlace = createContext({ index: 0, count: 0 });

// What the carousel shows before the package has started, which the server draws: the button
// for the slide before is disabled at the first slide, and the one for the slide after is not,
// so the buttons don't change when the package starts. The count is known only then.
const snapshotAtStart = function snapshotAtStart(
  startIndex: number,
): SnapshotForCarousel {
  return {
    currentIndex: startIndex,
    count: 0,
    canGoToPrevious: startIndex > 0,
    canGoToNext: true,
    slidesInView: undefined,
  };
};

// A person who asks for less motion gets slides that jump into place. The package reads this
// query itself, and starts again when it changes.
const queryForMotion = "(prefers-reduced-motion: reduce)";

// Where a press of the arrow keys is left alone: in a slide, which may hold a field or a link
// of its own, and in any field.
const selectorForSlide = "[data-slot='carousel-item']";
const selectorForField =
  "input, textarea, select, [contenteditable]:not([contenteditable='false'])";

// A button at an end is disabled and keeps the focus, and Base UI marks every key pressed on it
// as handled, and calls no handler of the button itself. So the carousel listens for the arrow
// keys around its buttons, and still moves the slides from there.
const selectorForButtonAtEnd =
  "[data-slot='carousel-previous'][aria-disabled='true'], [data-slot='carousel-next'][aria-disabled='true']";

// What the pieces of a carousel read: its slides, its place and the moves. A piece of the
// carousel reads it, so it has to stand inside a `Carousel`. It is exported by name at the end
// of the file, not as a part, because it draws nothing.
const useCarousel = function useCarousel(): StateForCarousel {
  const state = useContext(ContextForCarousel);
  if (state === undefined) {
    throw new Error("A piece of the carousel has to stand inside a Carousel.");
  }
  return state;
};

export type PropsForCarousel = Omit<
  ClassNamed<ComponentProps<"div">>,
  "role" | "aria-label" | "aria-roledescription"
> & {
  // The name of the carousel, which a screen reader says with the region.
  label: string;
  // The way the slides move. In a vertical carousel the up and down arrow keys move them.
  orientation?: DirectionForCarousel;
  // The options of the package. The axis comes from `orientation`, and the slides start at the
  // start of the carousel unless `align` says another. A carousel never plays by itself: it
  // takes no plugin.
  options?: OptionsForCarousel;
  // Called with the place the slides stand at, once when the carousel has started and after each
  // move to a new place, never twice for the same place, so a page can read it out.
  onIndexChange?: (index: number) => void;
};

// A set of slides that move one place at a time, as a named region. The pieces stand in this
// order: a `ContentForCarousel` holds an `ItemForCarousel` for each slide, and the buttons and
// the status stand where the caller puts them inside the carousel, never outside its box, so a
// narrow window never scrolls sideways. The region itself takes no focus, as in ShadCN and the
// carousel pattern of the W3C: its two buttons do, and the arrow keys move the slides while the
// focus is on one of them, never in a slide, where a field has them for itself. The caller must
// give each carousel its own `label`, and a viewport of a height of its own when it is
// vertical. 24 pixels stand between the slides and what the caller puts under them. With
// reduced motion a slide jumps into place.
export const Carousel = function Carousel({
  label,
  orientation = "horizontal",
  options,
  onIndexChange,
  onKeyDown,
  className,
  children,
  ...props
}: PropsForCarousel) {
  const [viewportRef, api] = useEmblaCarousel({
    align: "start",
    // A slide counts as in view once an eighth of it shows. The room at the start of the next
    // slide touches the edge of the window, and touching is not showing.
    inViewThreshold: 0.125,
    ...options,
    axis: orientation === "vertical" ? "y" : "x",
    breakpoints: {
      ...options?.breakpoints,
      [queryForMotion]: {
        ...options?.breakpoints?.[queryForMotion],
        duration: 0,
      },
    },
  });
  const [snapshot, setSnapshot] = useState(() =>
    snapshotAtStart(options?.startIndex ?? 0),
  );
  // The caller's latest callback, kept in a ref and read when the place changes, so a new
  // function at each render of the caller is no move and calls nothing. It is a ref because the
  // package also runs on releases of React that are older than the hook React made for this.
  // The ref is refreshed in a layout effect, which runs before the effect of Embla that starts
  // the carousel again, so a callback and a start that change together meet in one report.
  const report = useRef(onIndexChange);
  useLayoutEffect(() => {
    report.current = onIndexChange;
  }, [onIndexChange]);

  useEffect(() => {
    if (api === undefined) {
      return;
    }
    // The place last told to the caller. The first update tells it once, when the package has
    // started, and after that only a new place does.
    let lastIndex: number | undefined;
    const update = function update() {
      const inView = api.slidesInView();
      const index = api.selectedScrollSnap();
      setSnapshot({
        currentIndex: index,
        count: api.scrollSnapList().length,
        canGoToPrevious: api.canScrollPrev(),
        canGoToNext: api.canScrollNext(),
        // Before the package has measured, no slide is in view: that is not known yet.
        slidesInView: inView.length > 0 ? inView : undefined,
      });
      if (index !== lastIndex) {
        lastIndex = index;
        report.current?.(index);
      }
    };
    // A drag ends with a glide the package draws itself. With reduced motion, the slide it
    // is bound for jumps into place at once.
    const settle = function settle() {
      if (window.matchMedia(queryForMotion).matches) {
        api.scrollTo(api.selectedScrollSnap(), true);
      }
    };
    update();
    api.on("reInit", update);
    api.on("select", update);
    api.on("slidesInView", update);
    api.on("pointerUp", settle);
    return () => {
      api.off("reInit", update);
      api.off("select", update);
      api.off("slidesInView", update);
      api.off("pointerUp", settle);
    };
  }, [api]);

  const startIndex = options?.startIndex ?? 0;
  const isBackwards = options?.direction === "rtl";

  // The two moves stay the same functions while the package does, so the buttons that call
  // them don't draw again for nothing.
  const goToPrevious = useCallback(() => {
    api?.scrollPrev();
  }, [api]);
  const goToNext = useCallback(() => {
    api?.scrollNext();
  }, [api]);
  // One object while what it holds stays the same, so every slide and button under the
  // carousel draws again only when something it reads has changed.
  const context = useMemo(
    () => ({
      ...snapshot,
      orientation,
      startIndex,
      isBackwards,
      viewportRef,
      api,
      goToPrevious,
      goToNext,
    }),
    [
      snapshot,
      orientation,
      startIndex,
      isBackwards,
      viewportRef,
      api,
      goToPrevious,
      goToNext,
    ],
  );

  const handleKeyDown = function handleKeyDown(
    event: KeyboardEvent<HTMLDivElement>,
  ) {
    onKeyDown?.(event);
    const { target } = event;
    const isButtonAtEnd =
      target instanceof Element && target.matches(selectorForButtonAtEnd);
    if (
      (event.defaultPrevented && !isButtonAtEnd) ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      (target instanceof Element &&
        (target.closest(selectorForSlide) !== null ||
          target.closest(selectorForField) !== null))
    ) {
      return;
    }
    const [previousKey, nextKey] =
      orientation === "vertical"
        ? ["ArrowUp", "ArrowDown"]
        : isBackwards
          ? ["ArrowRight", "ArrowLeft"]
          : ["ArrowLeft", "ArrowRight"];
    if (event.key === previousKey) {
      event.preventDefault();
      goToPrevious();
    } else if (event.key === nextKey) {
      event.preventDefault();
      goToNext();
    }
  };

  return (
    <ContextForCarousel value={context}>
      {/* The region takes no focus and no press. It hears the arrow keys pressed on its buttons,
          which reach it as they rise, because a disabled button at an end calls no handler. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        data-slot="carousel"
        data-orientation={orientation}
        onKeyDown={handleKeyDown}
        className={classNames(
          "relative flex min-w-0 flex-col gap-6",
          className,
        )}
        {...props}>
        {children}
      </div>
    </ContextForCarousel>
  );
};

export type PropsForContentForCarousel = ClassNamed<ComponentProps<"div">>;

// Hands a slide its place, one object while the place and the count stay the same, so a slide
// draws again only when its place or the count of slides changes.
const SlideInPlace = function SlideInPlace({
  index,
  count,
  children,
}: {
  index: number;
  count: number;
  children: ReactNode;
}) {
  const place = useMemo(() => ({ index, count }), [index, count]);
  return <SlidePlace value={place}>{children}</SlidePlace>;
};

// The window the slides move in, which clips them. Its children are the slides, each an
// `ItemForCarousel` that stands right inside it, never inside a fragment or another element,
// because the package reads the slides from its children and a slide finds its place from them.
// In a vertical carousel the caller gives the window a height with a class, the height of one
// whole slide. A drag moves the slides, and the page still scrolls the other way. The 16
// pixels between two slides are room at the start of each slide, and the track reaches back as
// far, so a width of a slide is a plain fraction. In a vertical carousel the track grows by
// those 16 pixels, as it does sideways, so the room of the next slide never shows under the
// one in view. A focus outline of a piece inside a slide stands inside the slide, because this
// window clips what stands outside it. A carousel that starts at a later slide is drawn there
// from the first paint: until the package moves the track, each slide stands moved back by as
// many slides, but never past the last place, so nothing moves when it starts. That is exact
// while the slides of one carousel share one width.
export const ContentForCarousel = function ContentForCarousel({
  className,
  children,
  ...props
}: PropsForContentForCarousel) {
  const { orientation, startIndex, isBackwards, viewportRef } = useCarousel();
  const slides = Children.toArray(children);
  const isVertical = orientation === "vertical";
  // The package writes its move into the style of the track. Until it has, each slide stands
  // moved back by as many slides as the start, in parts of its own width, and never past the
  // place where the last slide meets the end of the track, which is the last place the package
  // stops at. The track is a container, so the move reads its length.
  const before = `${startIndex * 100}%`;
  const all = `${slides.length * 100}%`;
  const length = isVertical ? "100cqb" : "100cqi";
  const atStart =
    startIndex > 0
      ? ({
          "--start-of-carousel":
            isBackwards && !isVertical
              ? `min(${before}, calc(${all} - ${length}))`
              : `max(-${before}, calc(${length} - ${all}))`,
        } as CSSProperties)
      : undefined;
  return (
    <div
      ref={viewportRef}
      data-slot="carousel-content"
      className={classNames(
        "overflow-hidden",
        isVertical ? "flex flex-col" : "",
        className,
      )}
      {...props}>
      <div
        data-slot="carousel-track"
        style={atStart}
        className={classNames(
          "flex touch-pinch-zoom",
          isVertical
            ? "-mt-4 h-full grow touch-pan-x flex-col"
            : "-ms-4 touch-pan-y",
          atStart === undefined
            ? ""
            : isVertical
              ? "@container-size [&:not([style*=transform])>*]:translate-y-(--start-of-carousel)"
              : "@container [&:not([style*=transform])>*]:translate-x-(--start-of-carousel)",
        )}>
        {Children.map(slides, (slide, index) => (
          <SlideInPlace index={index} count={slides.length}>
            {slide}
          </SlideInPlace>
        ))}
      </div>
    </div>
  );
};

export type PropsForItemForCarousel = ClassNamed<ComponentProps<"div">>;

// One slide: a group named by its place, such as "2 of 5", which the part works out itself. Its
// width is the caller's class, a basis such as `basis-1/2`, and the room between two slides
// stands inside it, at its start. A slide out of view is inert, so its links and fields leave
// the tab order and a screen reader passes it by, and it comes back when it is in view.
export const ItemForCarousel = function ItemForCarousel({
  className,
  ...props
}: PropsForItemForCarousel) {
  const { orientation, slidesInView } = useCarousel();
  const { index, count } = useContext(SlidePlace);
  const isOutside = slidesInView !== undefined && !slidesInView.includes(index);
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={count > 0 ? `${index + 1} of ${count}` : undefined}
      inert={isOutside}
      data-slot="carousel-item"
      className={classNames(
        "shrink-0 grow-0 basis-full",
        orientation === "vertical" ? "min-h-0 pt-4" : "min-w-0 ps-4",
        className,
      )}
      {...props}
    />
  );
};

export type PropsForPreviousForCarousel = Omit<
  ButtonProps,
  "children" | "color" | "variant" | "size" | "disabled" | "aria-label"
> & {
  // The name of the button, which a screen reader says.
  label?: string;
};

// The button for the slide before: the ghost look of the button in the ink, 40 pixels, with the
// chevron turned to point back, or up when the carousel is vertical. At the first slide it is
// disabled, and it stays in the tab order, so the focus is not lost where a press ends it. It
// stands where the caller puts it inside the carousel.
export const PreviousForCarousel = function PreviousForCarousel({
  label = "Previous slide",
  onClick,
  ...props
}: PropsForPreviousForCarousel) {
  const { orientation, canGoToPrevious, goToPrevious } = useCarousel();
  return (
    <Button
      data-slot="carousel-previous"
      variant="ghost"
      color="ink"
      size="icon"
      aria-label={label}
      disabled={!canGoToPrevious}
      focusableWhenDisabled
      onClick={(event) => {
        onClick?.(event);
        goToPrevious();
      }}
      {...props}>
      <IconChevron
        className={orientation === "vertical" ? "-rotate-90" : "rotate-180"}
      />
    </Button>
  );
};

export type PropsForNextForCarousel = PropsForPreviousForCarousel;

// The button for the slide after: the same look as the one before, with the chevron turned to
// point on, or down when the carousel is vertical. At the last slide it is disabled.
export const NextForCarousel = function NextForCarousel({
  label = "Next slide",
  onClick,
  ...props
}: PropsForNextForCarousel) {
  const { orientation, canGoToNext, goToNext } = useCarousel();
  return (
    <Button
      data-slot="carousel-next"
      variant="ghost"
      color="ink"
      size="icon"
      aria-label={label}
      disabled={!canGoToNext}
      focusableWhenDisabled
      onClick={(event) => {
        onClick?.(event);
        goToNext();
      }}
      {...props}>
      <IconChevron
        className={orientation === "vertical" ? "rotate-90" : undefined}
      />
    </Button>
  );
};

export type PropsForStatusForCarousel = Omit<
  ClassNamed<ComponentProps<"p">>,
  "children"
>;

// The place the slides stand at, such as "2 of 5", in the small style in the muted ink with
// tabular figures. It is a polite status, so a screen reader says it after each move. The count
// is known once the package has started: until then the line keeps its height, so nothing
// moves, and it is no status yet, so no empty status stands in the page.
export const StatusForCarousel = function StatusForCarousel({
  className,
  ...props
}: PropsForStatusForCarousel) {
  const { currentIndex, count } = useCarousel();
  const isKnown = count > 0;
  return (
    <p
      role={isKnown ? "status" : undefined}
      aria-live={isKnown ? "polite" : undefined}
      aria-atomic={isKnown ? "true" : undefined}
      data-slot="carousel-status"
      className={classNames(
        "min-h-5 text-small text-muted-ink tabular-nums",
        className,
      )}
      {...props}>
      {isKnown ? `${currentIndex + 1} of ${count}` : null}
    </p>
  );
};

export { useCarousel };
