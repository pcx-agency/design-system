"use client";

import { useEffect, useRef, useState } from "react";
import type { HTMLAttributes } from "react";

import { classNames } from "../class-names.ts";

import { isMotionIconData, lastFrameOf } from "./motion-icon-data.ts";
import type { MotionIconData } from "./motion-icon-data.ts";

export type MotionIconProps = Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children" | "className" | "role"
> & {
  // The animation: a Lottie file as data, or the address of one. Data is read when the icon
  // first draws, so pass the same object each time, or an address.
  source: MotionIconData | string;
  // What a screen reader hears. Without it the icon is hidden from a screen reader, as an icon
  // beside words that already say what happened.
  label?: string;
  // When it plays: once it comes into view, by default, or as soon as it is drawn, for an icon
  // that appears at the moment it marks, such as the success of an action.
  start?: "in-view" | "at-once";
  // Each change of this number, to any other number, plays the icon once more, from its first
  // frame. A change while the file still loads plays it once, as soon as it is drawn.
  plays?: number;
  // Classes from outside win over the icon's own. A `size-*` class sets its size, 24 pixels at
  // least.
  className?: string;
};

// The size of the icon when nothing sets one, the large size of an icon, which is also its least
// size: a smaller size class from outside can't shrink it below. The class `motion-icon` is the
// stylesheet's: it gives its line the color of its words and the weight of the large size.
const motionIconClasses =
  "motion-icon inline-block size-6 min-h-6 min-w-6 shrink-0";

// The media query of a person who asked for less motion.
const queryForMotion = "(prefers-reduced-motion: reduce)";

// How much of the icon is in view before it plays.
const shareInView = 0.5;

// Whether the person asks for less motion now. It is read at each moment the icon would play,
// so a preference turned on after the icon was drawn still holds.
const isMotionReduced = function isMotionReduced() {
  return window.matchMedia(queryForMotion).matches;
};

// The player of Lottie, loaded only when an icon draws, so a page with no Motion icon loads
// nothing of it. Its light build in SVG runs no expression, so a script policy without eval
// holds. A file whose motion rests on expressions, as the spring of an icon from Iconly does,
// is baked into plain keyframes first, with the bake script of the website.
const playerLoaded = async function playerLoaded() {
  const player = await import("lottie-web/build/player/lottie_light");
  return player.default;
};

// The animation of a Lottie file, read from its address or taken as it is.
const sourceRead = async function sourceRead(source: MotionIconData | string) {
  if (typeof source !== "string") return source;
  const response = await fetch(source);
  if (!response.ok) throw new Error(`${source} answered ${response.status}`);
  const data: unknown = await response.json();
  if (!isMotionIconData(data)) throw new Error(`${source} is no Lottie file`);
  return data;
};

type Player = Awaited<ReturnType<typeof playerLoaded>>;
type Animation = ReturnType<Player["loadAnimation"]>;

// An icon that moves once for a moment: an empty place, the success or the error of an action,
// the large icon of a page. Never a control: buttons, menus and fields keep their still icons.
// It plays once, when it comes into view or as soon as it is drawn, then rests on its last
// frame. Nothing loops. With reduced motion it shows its last frame and never plays. It draws a
// Lottie file in SVG, with no expression, whose lines take the color of the words around it. It
// is hidden from a screen reader unless it has a `label`. If the file can't be read, or a layer
// of it draws an effect such as a shadow, it draws nothing at all.
export const MotionIcon = function MotionIcon({
  source,
  label,
  start = "in-view",
  plays = 0,
  className,
  ...props
}: MotionIconProps) {
  const box = useRef<HTMLSpanElement>(null);
  const animation = useRef<Animation | null>(null);
  // A play asked for while the file still loads, played once as soon as it is drawn.
  const isPlayPending = useRef(false);
  // The count of plays last seen, so any change of it, to zero too, plays once more.
  const lastPlays = useRef(plays);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const container = box.current;
    if (container === null) return undefined;
    let isGone = false;
    let item: Animation | null = null;
    let observer: IntersectionObserver | null = null;
    // When the person turns on less motion, the icon stops on its last frame at once.
    const motion = window.matchMedia(queryForMotion);
    let rest: (() => void) | null = null;
    const onMotionChange = function onMotionChange() {
      if (motion.matches) rest?.();
    };
    motion.addEventListener("change", onMotionChange);

    const draw = async function draw() {
      try {
        const [data, player] = await Promise.all([
          sourceRead(source),
          playerLoaded(),
        ]);
        if (isGone) return;
        const loaded = player.loadAnimation({
          container,
          renderer: "svg",
          loop: false,
          autoplay: false,
          // The player writes into the data it is given, so it takes a copy.
          animationData: structuredClone(data),
        });
        item = loaded;
        const restOnLastFrame = function restOnLastFrame() {
          loaded.goToAndStop(lastFrameOf(data), true);
        };
        rest = restOnLastFrame;
        loaded.addEventListener("DOMLoaded", () => {
          animation.current = loaded;
          setState("ready");
          if (isMotionReduced()) {
            isPlayPending.current = false;
            restOnLastFrame();
            return;
          }
          loaded.goToAndStop(0, true);
          // A play asked for while the file loaded stands for the first play, so it plays once.
          if (isPlayPending.current || start === "at-once") {
            isPlayPending.current = false;
            loaded.play();
            return;
          }
          observer = new IntersectionObserver(
            (entries) => {
              const isInView = entries.some(
                (entry) =>
                  entry.isIntersecting &&
                  entry.intersectionRatio >= shareInView,
              );
              if (!isInView) return;
              observer?.disconnect();
              if (isMotionReduced()) {
                restOnLastFrame();
                return;
              }
              loaded.play();
            },
            { threshold: shareInView },
          );
          observer.observe(container);
        });
      } catch {
        if (!isGone) setState("failed");
      }
    };
    void draw();

    return () => {
      isGone = true;
      motion.removeEventListener("change", onMotionChange);
      observer?.disconnect();
      item?.destroy();
      animation.current = null;
    };
  }, [source, start]);

  // A new count plays it once more, unless the person asks for less motion. Before the file is
  // drawn, the play waits for it.
  useEffect(() => {
    if (plays === lastPlays.current) return;
    lastPlays.current = plays;
    if (isMotionReduced()) return;
    const item = animation.current;
    if (item === null) {
      isPlayPending.current = true;
      return;
    }
    item.goToAndPlay(0, true);
  }, [plays]);

  const isNamed = label !== undefined && label !== "";
  return (
    <span
      ref={box}
      data-slot="motion-icon"
      data-state={state}
      role={isNamed ? "img" : undefined}
      aria-label={isNamed ? label : undefined}
      aria-hidden={isNamed ? undefined : true}
      hidden={state === "failed"}
      className={classNames(motionIconClasses, className)}
      {...props}
    />
  );
};
