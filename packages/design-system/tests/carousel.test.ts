import assert from "node:assert/strict";
import { readFileSync, realpathSync } from "node:fs";
import { test } from "node:test";

import { contrastRatio } from "../source/color-math.ts";
import { buttonMeasures } from "../source/components/button-measures.ts";
import { measuresForCarousel as measures } from "../source/components/carousel-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// This test was written against embla-carousel-react 8.6.0, which brings embla-carousel 8.6.0.
// The classes of the carousel are read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/carousel.tsx", import.meta.url),
  "utf8",
);

// The installed package, and the core it stands on, which sits beside it in the store.
const folderForReact = realpathSync(
  new URL("../node_modules/embla-carousel-react", import.meta.url),
);
const packageFile = function packageFile(path: string) {
  return readFileSync(`${folderForReact}/${path}`, "utf8");
};
const core = packageFile("../embla-carousel/esm/embla-carousel.esm.js");

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

test("the package is the version this test was written against", () => {
  const react = JSON.parse(packageFile("package.json")) as {
    version: string;
  };
  const embla = JSON.parse(packageFile("../embla-carousel/package.json")) as {
    version: string;
  };
  assert.equal(react.version, "8.6.0");
  assert.equal(embla.version, "8.6.0");
  // The package is named in this file only.
  assert.match(source, /from "embla-carousel-react"/);
  assert.doesNotMatch(source, /from "embla-carousel"/);
});

test("the measures hold the gap between two slides, the room under them and the button", () => {
  // The room stands at the start of each slide, and the track reaches back as far.
  const step = measures.gap / measures.unit;
  const track = partSource("ContentForCarousel").split(/[\s"]+/);
  const item = partSource("ItemForCarousel").split(/[\s"]+/);
  assert.ok(track.includes(`-ms-${step}`) && track.includes(`-mt-${step}`));
  assert.ok(item.includes(`ps-${step}`) && item.includes(`pt-${step}`));
  assert.equal(measures.gap % measures.unit, 0);
  // The room under the slides is the gap of the region, between its children.
  const region = partSource("Carousel").split(/[\s"]+/);
  assert.ok(region.includes(`gap-${measures.room / measures.unit}`));
  assert.equal(measures.room % measures.unit, 0);
  assert.equal(measures.button, buttonMeasures.heights.default);
  assert.equal(measures.touch, buttonMeasures.touch);
  assert.equal(measures.unit, buttonMeasures.unit);
});

test("the carousel is a named region, and its slides are named groups with their place", () => {
  const carousel = partSource("Carousel");
  assert.match(carousel, /role="region"/);
  assert.match(carousel, /aria-roledescription="carousel"/);
  assert.match(carousel, /aria-label=\{label\}/);
  assert.match(source, /label: string;/);
  const item = partSource("ItemForCarousel");
  assert.match(item, /role="group"/);
  assert.match(item, /aria-roledescription="slide"/);
  assert.match(item, /\$\{index \+ 1\} of \$\{count\}/);
});

test("a slide that is out of view is inert, and the package reports the slides in view", () => {
  const item = partSource("ItemForCarousel");
  assert.match(item, /inert=\{isOutside\}/);
  assert.match(item, /slidesInView !== undefined &&/);
  assert.match(item, /!slidesInView\.includes\(index\)/);
  // The package measures with an observer of intersections, and says so with an event.
  assert.match(core, /new IntersectionObserver/);
  assert.match(core, /eventHandler\.emit\('slidesInView'\)/);
  assert.match(source, /api\.on\("slidesInView", update\)/);
});

test("the caller hears the place once the package has started, then only when it changes", () => {
  const carousel = partSource("Carousel");
  // The latest callback is kept in a ref, so a new one is no move. The hook React made for this
  // is newer than the oldest React the package allows, so the part never names it.
  assert.match(carousel, /const report = useRef\(onIndexChange\);/);
  // A layout effect refreshes it, before the effect of Embla that starts the carousel again.
  assert.match(
    carousel,
    /useLayoutEffect\(\(\) => \{\n\s+report\.current = onIndexChange;\n\s+\}, \[onIndexChange\]\);/,
  );
  assert.doesNotMatch(source, /useEffectEvent/);
  assert.doesNotMatch(carousel, /\[currentIndex, onIndexChange\]/);
  assert.match(carousel, /if \(index !== lastIndex\) \{/);
  // The callback is told from the updates of the package, never from the first snapshot.
  assert.match(carousel, /report\.current\?\.\(index\);/);
  assert.doesNotMatch(carousel, /onIndexChange\?\.\(/);
});

test("the region takes no focus: its buttons do, and it hears the arrows pressed on them", () => {
  const carousel = partSource("Carousel");
  // No place in the tab order, no outline and no corner of its own: it is no stop for Tab.
  assert.doesNotMatch(carousel, /tabIndex/);
  assert.doesNotMatch(
    carousel,
    /buttonClasses|focus-visible|outline-|rounded-/,
  );
  assert.match(carousel, /onKeyDown=\{handleKeyDown\}/);
  // A disabled button at an end calls no handler of its own, so the region hears the key.
  assert.match(
    source,
    /\[data-slot='carousel-previous'\]\[aria-disabled='true'\]/,
  );
  assert.match(carousel, /event\.defaultPrevented && !isButtonAtEnd/);
});

test("the arrows move the slides from the buttons, never in a slide or a field", () => {
  const carousel = partSource("Carousel");
  for (const key of ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]) {
    assert.ok(carousel.includes(`"${key}"`), key);
  }
  assert.match(source, /selectorForSlide = "\[data-slot='carousel-item'\]"/);
  assert.match(source, /input, textarea, select, \[contenteditable\]/);
  for (const modifier of ["altKey", "ctrlKey", "metaKey", "shiftKey"]) {
    assert.ok(carousel.includes(`event.${modifier}`), modifier);
  }
  assert.match(carousel, /event\.defaultPrevented/);
  assert.match(carousel, /orientation === "vertical"/);
});

test("vertical, the track grows by the room of a slide, so the next one never shows", () => {
  const content = partSource("ContentForCarousel");
  assert.ok(content.includes('isVertical ? "flex flex-col" : ""'));
  assert.ok(content.includes('"-mt-4 h-full grow touch-pan-x flex-col"'));
});

test("the slides take a drag and the page still scrolls the other way", () => {
  const content = partSource("ContentForCarousel");
  assert.ok(content.includes("touch-pinch-zoom"));
  assert.ok(content.includes("touch-pan-y"));
  assert.ok(content.includes("touch-pan-x"));
  assert.ok(content.includes("overflow-hidden"));
});

test("with reduced motion a slide jumps into place, and the package is told how", () => {
  const carousel = partSource("Carousel");
  assert.match(
    source,
    /const queryForMotion = "\(prefers-reduced-motion: reduce\)"/,
  );
  assert.match(carousel, /\[queryForMotion\]: \{[^}]*duration: 0,/);
  // The package reads a query of the window from its breakpoints, and a duration of nothing
  // moves a slide at once.
  assert.match(core, /ownerWindow\.matchMedia\(media\)\.matches/);
  assert.match(core, /const isInstant = !scrollDuration;/);
  // A glide after a drag has its own time, so the slide it is bound for jumps there instead.
  assert.match(core, /eventHandler\.emit\('pointerUp'\)/);
  assert.match(carousel, /api\.scrollTo\(api\.selectedScrollSnap\(\), true\)/);
  assert.match(
    packageFile("../embla-carousel/esm/components/EmblaCarousel.d.ts"),
    /scrollTo: \(index: number, jump\?: boolean\) => void;/,
  );
});

test("nothing touches the window while the module loads, and nothing plays by itself", () => {
  assert.ok(source.indexOf("window.") > source.indexOf("const settle"));
  assert.doesNotMatch(source, /autoplay|setInterval|plugins/i);
});

test("the buttons are the ghost look of the button in the ink, 40 pixels, with the chevron turned", () => {
  for (const name of ["PreviousForCarousel", "NextForCarousel"]) {
    const button = partSource(name);
    assert.match(button, /variant="ghost"/, name);
    assert.match(button, /color="ink"/, name);
    assert.match(button, /size="icon"/, name);
    assert.match(button, /focusableWhenDisabled/, name);
    assert.match(button, /<IconChevron/, name);
  }
  assert.match(partSource("PreviousForCarousel"), /"rotate-180"/);
  assert.match(partSource("PreviousForCarousel"), /"-rotate-90"/);
  assert.match(partSource("NextForCarousel"), /"rotate-90"/);
  assert.match(partSource("PreviousForCarousel"), /label = "Previous slide"/);
  assert.match(partSource("NextForCarousel"), /label = "Next slide"/);
  assert.match(
    partSource("PreviousForCarousel"),
    /disabled=\{!canGoToPrevious\}/,
  );
  assert.match(partSource("NextForCarousel"), /disabled=\{!canGoToNext\}/);
});

test("the buttons take their size, the focus outline and the touch target from the button", () => {
  // The Button draws its own outline and target, so this file types neither.
  assert.match(source, /<Button\b/);
  for (const name of [
    "outline-focus",
    "pointer-coarse:after:min-h-11",
    "data-disabled:opacity-50",
  ]) {
    assert.ok(!source.includes(name), name);
  }
});

test("nothing stands outside the box of the carousel", () => {
  assert.doesNotMatch(source, /\b-?(?:left|right|top|bottom)-(?:\d|-)/);
  assert.doesNotMatch(source, /\babsolute\b/);
  assert.match(partSource("Carousel"), /relative flex min-w-0 flex-col/);
});

test("the status is a polite one in the small style, muted, with tabular figures", () => {
  const status = partSource("StatusForCarousel");
  assert.match(status, /role=\{isKnown \? "status" : undefined\}/);
  assert.match(status, /aria-live=\{isKnown \? "polite" : undefined\}/);
  assert.match(status, /aria-atomic=\{isKnown \? "true" : undefined\}/);
  // The line keeps its height before the count is known, so nothing moves when it is.
  assert.match(status, /min-h-5 text-small/);
  assert.match(status, /text-small text-muted-ink tabular-nums/);
  assert.match(status, /\$\{currentIndex \+ 1\} of \$\{count\}/);
});

test("a carousel that starts at a later slide is drawn there before the package moves it", () => {
  const content = partSource("ContentForCarousel");
  assert.match(source, /const startIndex = options\?\.startIndex \?\? 0;/);
  // Each slide stands moved back by as many slides as the start, until the package writes its
  // move into the style of the track. The package measures with the offsets of the slides,
  // which a translate leaves alone.
  assert.match(content, /\$\{startIndex \* 100\}%/);
  // Never past the last place: the end of the last slide meets the end of the track.
  assert.match(
    content,
    /max\(-\$\{before\}, calc\(\$\{length\} - \$\{all\}\)\)/,
  );
  assert.ok(content.includes('"@container [&:not'));
  assert.ok(content.includes('"@container-size [&:not'));
  assert.ok(
    content.includes(
      "[&:not([style*=transform])>*]:translate-x-(--start-of-carousel)",
    ),
  );
  assert.ok(
    content.includes(
      "[&:not([style*=transform])>*]:translate-y-(--start-of-carousel)",
    ),
  );
  assert.match(core, /offsetLeft,/);
  assert.match(core, /containerStyle\.transform = translate\(newTarget\);/);
});

test("every piece carries its slot", () => {
  for (const slot of [
    "carousel",
    "carousel-content",
    "carousel-track",
    "carousel-item",
    "carousel-previous",
    "carousel-next",
    "carousel-status",
  ]) {
    assert.ok(source.includes(`data-slot="${slot}"`), slot);
  }
});

test("the measures count the exported parts, and the hook is exported by name", () => {
  const pieces = (source.match(/^export const /gm) ?? []).length;
  assert.equal(pieces + 1, measures.parts);
  assert.match(source, /^export \{ useCarousel \};$/m);
});

test("the status reaches AA and the chevron reaches three to one, on the ground, in each theme", () => {
  assert.ok(themes.length > 0);
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const muted = resolveColor(document, "role.muted-ink").hex;
    const ink = resolveColor(document, "role.ink").hex;
    assert.ok(contrastRatio(muted, ground) >= 4.5, `${theme} status`);
    assert.ok(contrastRatio(ink, ground) >= 3, `${theme} chevron`);
  }
});
