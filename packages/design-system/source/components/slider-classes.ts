// The look of the Slider, as classes, in a file with no "use client": a server component can call
// them, which it can't do with what a client module exports. The slider reads them here.

import { cva } from "class-variance-authority";

// A color gives the slider four values: the fill inside the thumb, that fill under the pointer
// and while the thumb is dragged, the ink, which draws the line of the thumb and the filled part
// of the track, and the empty part of the track. The ink of every color is held to AA against
// the ground, so the thumb and the filled part are found on any ground, in both themes. The
// first three are the button's roles, so a slider and a button of one color stand in one fill.
//
// The empty part of the track is quiet, so the filled part reaches three to one against it, in
// both themes and in every color: where the two meet is the value, and a person must see it.
// The empty part needs no three to one against the ground, because the thumb shows the value
// and how far it can go. A color of the theme stands on the ground of the theme, and takes the
// quiet line of the system. An ink that stays the same in every theme stands on a field of its
// own, where a role of the theme can be lost, so it draws the empty part from itself, as a wash
// of a fifth.
//
// In an error the value turns to the error color: the filled part, the line of the thumb, its
// fill and its fill under the pointer take the roles of an error. The empty part stays the
// quiet line it is at rest. The owner's rule of 2026-12-07: a red filled part over a red track
// is poor, so the track never takes the error color, and the filled part reads against it, at
// three to one or more, as it does at rest.
//
// The look answers `data-invalid` on the root, which Base UI sets where a field marks the
// slider. Outside a field a caller sets `aria-invalid` on the slider, as on any control, and
// the slider turns it into `data-invalid` on the root and `aria-invalid` on the input of
// every thumb: the root is a group, where a screen reader never says it.
export const sliderVariants = cva(
  "data-invalid:[--slider-fill:var(--role-error-fill)] data-invalid:[--slider-fill-strong:var(--role-error-fill-strong)] data-invalid:[--slider-ink:var(--role-error-ink)]",
  {
    variants: {
      color: {
        "deep-tech-purple":
          "[--slider-fill:var(--role-deep-tech-purple-fill)] [--slider-fill-strong:var(--role-deep-tech-purple-fill-strong)] [--slider-ink:var(--role-deep-tech-purple-ink)] [--slider-track:var(--role-line)]",
        "electric-blue":
          "[--slider-fill:var(--role-electric-blue-fill)] [--slider-fill-strong:var(--role-electric-blue-fill-strong)] [--slider-ink:var(--role-electric-blue-ink)] [--slider-track:var(--role-line)]",
        "digital-pink":
          "[--slider-fill:var(--role-digital-pink-fill)] [--slider-fill-strong:var(--role-digital-pink-fill-strong)] [--slider-ink:var(--role-digital-pink-ink)] [--slider-track:var(--role-line)]",
        "innovation-yellow":
          "[--slider-fill:var(--role-innovation-yellow-fill)] [--slider-fill-strong:var(--role-innovation-yellow-fill-strong)] [--slider-ink:var(--role-innovation-yellow-ink)] [--slider-track:var(--role-line)]",
        // The ink of the theme: light in the dark theme, dark in the light one.
        "ink":
          "[--slider-fill:var(--role-ink)] [--slider-fill-strong:var(--role-ink-strong)] [--slider-ink:var(--role-ink)] [--slider-track:var(--role-line)]",
        // The two inks that stay the same in every theme, for a slider on a color field. The
        // empty part of their track is a wash of the ink itself, so it follows the field.
        "dark-ink":
          "[--slider-fill:var(--role-dark-ink)] [--slider-fill-strong:var(--role-dark-ink-strong)] [--slider-ink:var(--role-dark-ink)] [--slider-track:color-mix(in_srgb,var(--role-dark-ink)_20%,transparent)]",
        "light-ink":
          "[--slider-fill:var(--role-light-ink)] [--slider-fill-strong:var(--role-light-ink-strong)] [--slider-ink:var(--role-light-ink)] [--slider-track:color-mix(in_srgb,var(--role-light-ink)_20%,transparent)]",
      },
    },
    defaultVariants: {
      color: "electric-blue",
    },
  },
);
