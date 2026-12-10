import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";

// The seven colors of the parts. A color gives the avatar one value, its ink: the color of the
// letter, of its field (the ink at 10 percent) and of the point of a badge. The ink of every
// color is held to AA against the ground, so the letter and the point are found in both themes.
// The two inks that stay the same in every theme read only on a field of their own, as they do
// on the Badge.
const colors = {
  "deep-tech-purple": "[--avatar-ink:var(--role-deep-tech-purple-ink)]",
  "electric-blue": "[--avatar-ink:var(--role-electric-blue-ink)]",
  "digital-pink": "[--avatar-ink:var(--role-digital-pink-ink)]",
  "innovation-yellow": "[--avatar-ink:var(--role-innovation-yellow-ink)]",
  // The ink of the theme: light in the dark theme, dark in the light one.
  "ink": "[--avatar-ink:var(--role-ink)]",
  // The two inks that stay the same in every theme, for an avatar on a color field.
  "dark-ink": "[--avatar-ink:var(--role-dark-ink)]",
  "light-ink": "[--avatar-ink:var(--role-light-ink)]",
} as const;

// The hairline around the field. An avatar in a brand color takes the ink of that color for its
// line too, so the color stands at its edge as it does in its letter. An avatar in an ink keeps
// the quiet line, Slate, as a field at rest does.
const colorLine = "border-(color:--avatar-ink)";
const quietLine = "border-field-line";

// The color of an avatar: its ink, and the line that goes with it.
const avatarColors = {
  "deep-tech-purple": `${colors["deep-tech-purple"]} ${colorLine}`,
  "electric-blue": `${colors["electric-blue"]} ${colorLine}`,
  "digital-pink": `${colors["digital-pink"]} ${colorLine}`,
  "innovation-yellow": `${colors["innovation-yellow"]} ${colorLine}`,
  "ink": `${colors.ink} ${quietLine}`,
  "dark-ink": `${colors["dark-ink"]} ${quietLine}`,
  "light-ink": `${colors["light-ink"]} ${quietLine}`,
} as const;

// The look of an avatar, as classes. The heights are the Button's, a multiple of the unit of
// space each, and the avatar is as wide as it is tall. A hairline stands around the field: in
// the ink of a brand color where the avatar takes one, and in the quiet line otherwise. The
// field, the ink at 10 percent, is drawn by the avatar itself under its line, so its corner is
// the corner of the line and no sliver of the ground shows between the two. A picture covers
// it. The pieces inside read the size from `data-size` on the root.
//
// The field is the ink mixed at 10 percent into what stands behind the avatar. Alone, that is
// nothing, so the field lets its ground through, whatever the ground is. In a group it is the
// color of the ground, which the group names in `--avatar-ground`: there the field is solid, so
// an avatar hides the part of the one under it, and no line shows through its field.
export const avatarVariants = cva(
  "group/avatar relative inline-flex shrink-0 items-center justify-center border bg-[color-mix(in_oklab,var(--avatar-ink)_var(--opacity-quiet),var(--avatar-ground,transparent))] align-middle select-none",
  {
    variants: {
      color: avatarColors,
      size: {
        small: "size-8",
        default: "size-10",
        large: "size-12",
      },
      shape: {
        circle: "rounded-pill",
        square: "rounded-control",
      },
    },
    defaultVariants: {
      // The ink, not Electric Blue as on an action: a person is not an action.
      color: "ink",
      size: "default",
      shape: "circle",
    },
  },
);

// The letter and the count of a group share one weight and one ink, on the field of the avatar.
const toneClasses = "font-semi-bold text-(color:--avatar-ink)";

// One letter has the whole field to itself, so it stands large: a little under half as tall as
// the avatar, at 14, 18 and 22 pixels. The sizes are steps of the type scale.
const letterClasses =
  "text-sub-heading group-data-[size=large]/avatar:text-heading group-data-[size=small]/avatar:text-small";

// A count holds a sign and one or two digits, so it stands smaller than a letter: the small
// style, and the label style at 32.
const countClasses = "text-small data-[size=small]:text-label";

export type AvatarProps = Omit<
  AvatarPrimitive.Root.Props,
  "className" | "color"
> &
  VariantProps<typeof avatarVariants> & {
    // Classes from outside win over the avatar's own.
    className?: string;
    // The name of the person. With it the avatar is a picture with that name, and the letter
    // is hidden from a screen reader. Without it the whole avatar is hidden from one.
    name?: string;
  };

// A person's picture or letter, on Base UI: the picture where it loads, and the first letter of
// the name where it fails or where none is given. A caller must choose one of two things. Give
// `name`, and the avatar is a picture (`role="img"`) with that name, so a screen reader says the
// name and passes over the letter, and over everything inside, a badge too: say what the badge
// says in the name, such as "Lama Matar, active now". Or leave `name` out, where the name stands
// beside the avatar in words, and the whole avatar is hidden from a screen reader so the name
// is never said twice. The color is the ink by default and not Electric Blue, because a person
// is not an action. It stands in the avatar as a custom property, which every piece reads.
export const Avatar = function Avatar({
  className,
  color,
  size,
  shape,
  name,
  ...props
}: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size ?? "default"}
      role={name === undefined ? undefined : "img"}
      aria-label={name}
      aria-hidden={name === undefined ? true : undefined}
      className={classNames(avatarVariants({ color, size, shape }), className)}
      {...props}
    />
  );
};

// The picture takes no `keepMounted`: with it, Base UI keeps the picture in the page while it
// loads and after it fails, beside the letter, and a broken picture would show.
export type AvatarImageProps = Omit<
  AvatarPrimitive.Image.Props,
  "className" | "keepMounted"
> & {
  // Classes from outside win over the picture's own.
  className?: string;
};

// The picture of the person. Base UI loads it off-screen and puts it in only once it has
// loaded, so the letter stands until then and stays if it fails. Its text for a screen reader
// is empty by default, because the avatar names the person; a caller who uses it alone passes
// `alt`. It takes the corner of the avatar whole, its radius and its shape: where the browser
// draws a squircle, a square avatar has a larger radius, and a picture that took that radius
// alone would be drawn nearly round inside it.
export const AvatarImage = function AvatarImage({
  className,
  ...props
}: AvatarImageProps) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      alt=""
      className={classNames(
        "aspect-square size-full rounded-[inherit] object-cover [corner-shape:inherit]",
        className,
      )}
      {...props}
    />
  );
};

export type PropsForAvatarFallback = Omit<
  AvatarPrimitive.Fallback.Props,
  "className"
> & {
  // Classes from outside win over the letter's own.
  className?: string;
};

// The letter of the person, which the caller writes: one letter, the first of the name, as a
// capital, such as "L". One letter reads at every size, and two crowd a circle of 32 pixels. It
// stands in the middle of the field of the avatar, the ink at 10 percent, which holds it at AA
// in both themes. It is hidden from a screen reader, which hears the name of the avatar instead.
// It takes the corner of the avatar whole, its radius and its shape, as the picture does.
export const AvatarFallback = function AvatarFallback({
  className,
  ...props
}: PropsForAvatarFallback) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      aria-hidden="true"
      className={classNames(
        "flex size-full items-center justify-center rounded-[inherit] [corner-shape:inherit]",
        letterClasses,
        toneClasses,
        className,
      )}
      {...props}
    />
  );
};

// The look of the point of a badge, as classes: the ink of its color as its fill, and a line of
// 2 pixels in the color of the ground around it. It is 8 pixels at the two small sizes and 12
// at the large one. The line is an outline, never a ring drawn with a shadow.
export const avatarBadgeVariants = cva(
  "absolute end-0 bottom-0 z-10 block rounded-pill bg-(color:--avatar-ink) outline-2 outline-ground group-data-[size=default]/avatar:size-2 group-data-[size=large]/avatar:size-3 group-data-[size=small]/avatar:size-2",
  {
    variants: { color: colors },
    defaultVariants: { color: "electric-blue" },
  },
);

export type AvatarBadgeProps = Omit<
  ComponentProps<"span">,
  "className" | "color" | "children"
> &
  VariantProps<typeof avatarBadgeVariants> & {
    // Classes from outside win over the point's own.
    className?: string;
  };

// A point at the bottom end corner of an avatar, for a fact about the person such as "active
// now". It takes its size from the avatar it stands in, so it belongs inside one. It has no word
// of its own, because a screen reader never reaches it: an avatar with a `name` is a picture,
// which hides what is inside it, and an avatar without one is hidden whole. So a caller says the
// fact in words, in the `name` of the avatar ("Lama Matar, active now") or beside it, and never
// by the point alone.
export const AvatarBadge = function AvatarBadge({
  className,
  color,
  ...props
}: AvatarBadgeProps) {
  return (
    <span
      data-slot="avatar-badge"
      aria-hidden="true"
      className={classNames(avatarBadgeVariants({ color }), className)}
      {...props}
    />
  );
};

export type AvatarGroupProps = Omit<ComponentProps<"div">, "className"> & {
  // Classes from outside win over the group's own.
  className?: string;
  // The name of the group for a screen reader, such as "Team of the project". A group must
  // have one.
  label: string;
};

// Avatars that overlap by 8 pixels, the last one on top, as a team stands in a row. Each has a
// line of 2 pixels in the color of the ground around it, which cuts it from the one under it,
// and a solid field, which hides the part of that one it covers. The group names the color of
// the ground once, in `--avatar-ground`, and the line and the field both read it. It is a group
// with a `label`. Give each avatar its own `name`, and end with an `AvatarGroupCount` where
// more people stand than the row shows. A group on a color field names that color in
// `--avatar-ground`, from outside.
export const AvatarGroup = function AvatarGroup({
  className,
  label,
  ...props
}: AvatarGroupProps) {
  return (
    <div
      data-slot="avatar-group"
      role="group"
      aria-label={label}
      className={classNames(
        "flex items-center [--avatar-ground:var(--color-ground)] *:outline-2 *:outline-(color:--avatar-ground) *:not-first:-ms-2",
        className,
      )}
      {...props}
    />
  );
};

export type AvatarGroupCountProps = Omit<
  ComponentProps<"div">,
  "className" | "color"
> &
  VariantProps<typeof avatarVariants> & {
    // Classes from outside win over the count's own.
    className?: string;
    // What the count says, for a screen reader, such as "Two more people". The letters of the
    // count are hidden from one.
    label: string;
  };

// The last circle of a group, with the count of the people the row doesn't show, such as "+2".
// It takes the same `size`, `shape` and `color` as the avatars beside it, so the three agree.
// Its `label` is its name for a screen reader, which hears the label and not the sign.
export const AvatarGroupCount = function AvatarGroupCount({
  className,
  color,
  size,
  shape,
  label,
  ...props
}: AvatarGroupCountProps) {
  return (
    <div
      data-slot="avatar-group-count"
      data-size={size ?? "default"}
      role="img"
      aria-label={label}
      className={classNames(
        avatarVariants({ color, size, shape }),
        countClasses,
        toneClasses,
        className,
      )}
      {...props}
    />
  );
};
