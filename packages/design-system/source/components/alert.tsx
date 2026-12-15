import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";

import { Button } from "./button.tsx";
import type { ButtonProps } from "./button.tsx";
import { IconClose } from "./icons.tsx";
import { statusMarks } from "./status-marks.tsx";
import type { StatusName } from "./status-marks.tsx";
import { StatusTile } from "./status-tile.tsx";

// The heading tags a title can take.
const headings = { 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" } as const;

// The root: one shape in the color of its status. The status sets the current color, and the
// field (the ink at 10 percent) and the hairline (the ink at 24 percent) are drawn from it, so
// the statuses are one shape in four inks. The corner is the corner of a control. The pieces
// stand in a row that wraps: the tile, the title and the close button share the first line, and
// the description and the actions take a line each under it. The alert has no motion, so
// reduced motion changes nothing.
const classesForRoot =
  "flex flex-wrap items-start gap-x-3 rounded-control border border-current/24 bg-current/quiet p-5";

// A warning is drawn as the other statuses are, in the ink of its role. In the light theme
// that ink is the amber of Innovation Yellow, the dark tone that words can be read in, so the
// field is a beige and the sign an amber, the warning the Color page shows. In the dark theme
// the ink is yellow itself.

export type AlertProps = Omit<ComponentProps<"div">, "className"> & {
  // The status of the message: a note unless it says otherwise.
  status?: StatusName;
  // True for the one error a person must act on now. It makes the alert interrupt.
  isUrgent?: boolean;
  // Classes from outside win over the alert's own.
  className?: string;
};

// A message that stands in the page, about the page. It is not the Alert dialog, which asks for
// an answer in a layer. The status gives the shape its ink, and the sign and an unseen word say
// the status too, so it never leans on color alone. Put an `AlertTitle` first, then an
// `AlertDescription`, then an `AlertAction` with one or two small buttons, and an `AlertClose`
// where a person may close it. The order on the screen is set by the alert, not by the caller.
//
// What a screen reader hears: by default the alert is `role="status"`, which waits for a pause
// in the speech. `isUrgent` makes it `role="alert"`, which interrupts. Only an error that a
// person must act on now is urgent. An alert that is in the page when it loads is not
// announced at all. One whose words change is read, so a caller keeps the alert in the page
// and changes its words. An urgent alert is also read when it is put into the page.
export const Alert = function Alert({
  status = "note",
  isUrgent = false,
  className,
  children,
  ...props
}: AlertProps) {
  const { ink } = statusMarks[status];
  return (
    <div
      data-slot="alert"
      data-status={status}
      role={isUrgent ? "alert" : "status"}
      className={classNames(classesForRoot, ink, className)}
      {...props}>
      <StatusTile status={status} className="order-1" />
      {children}
    </div>
  );
};

export type AlertTitleProps = Omit<ComponentProps<"p">, "className" | "ref"> & {
  // The level of a heading, where the title names a block of the page. Without it the title is
  // a paragraph.
  level?: keyof typeof headings;
  className?: string;
};

// The name of the message, in the sub-heading style at the bold weight, in the ink of the page:
// the words are the loud part of an alert, and the color stays in the tile, the field and the
// line. It is a paragraph, and a real heading where `level` is set, so the outline of the page
// keeps its order. It has 2 pixels above and below, so one line is as tall as the tile and
// centered on it, and a title of two lines keeps its first line on the middle of the tile.
export const AlertTitle = function AlertTitle({
  level,
  className,
  ...props
}: AlertTitleProps) {
  const Title = level === undefined ? "p" : headings[level];
  return (
    <Title
      data-slot="alert-title"
      className={classNames(
        "order-2 min-w-0 flex-1 py-0.5 text-sub-heading font-bold text-pretty text-ink",
        className,
      )}
      {...props}
    />
  );
};

export type AlertDescriptionProps = Omit<ComponentProps<"div">, "className"> & {
  className?: string;
};

// The words under the title, 4 pixels below it, in the body style in the ink of the page. They
// start where the title starts, past the tile and its 12 pixels, and on a phone they take the
// whole width under the tile, so nothing is squeezed. The block takes the whole line, so it
// always starts under the title, and the words inside it stop at 640 pixels, so a line stays
// easy to read. A link in it is semi-bold and underlined, and keeps its words on one line, so
// that on a touch screen an unseen box drawn from its `::after` gives it a press of 44 pixels
// in height, as the Button has. Its focus outline is the one the base styles of the page give
// every link in running words: the description itself never takes the focus.
export const AlertDescription = function AlertDescription({
  className,
  children,
  ...props
}: AlertDescriptionProps) {
  return (
    <div
      data-slot="alert-description"
      className={classNames(
        "order-4 basis-full ps-10 pt-1 text-body text-pretty text-ink max-phone:ps-0 [&_a]:relative [&_a]:font-semi-bold [&_a]:whitespace-nowrap [&_a]:text-ink [&_a]:underline [&_a]:decoration-strong-line [&_a]:underline-offset-4 [&_a]:hover:decoration-highlight [&_a]:pointer-coarse:after:absolute [&_a]:pointer-coarse:after:inset-x-0 [&_a]:pointer-coarse:after:top-1/2 [&_a]:pointer-coarse:after:min-h-11 [&_a]:pointer-coarse:after:-translate-y-1/2",
        className,
      )}
      {...props}>
      <div className="max-w-160">{children}</div>
    </div>
  );
};

export type AlertActionProps = Omit<ComponentProps<"div">, "className"> & {
  className?: string;
};

// The actions, on a line of their own under the words, 16 pixels below them: one or two small
// Buttons, a second action in the ghost look first and the main action last, in the color of
// the status, as on every surface. They start where the words start, at every width, so a
// narrow window never squeezes them.
export const AlertAction = function AlertAction({
  className,
  ...props
}: AlertActionProps) {
  return (
    <div
      data-slot="alert-action"
      className={classNames(
        "order-5 flex basis-full flex-wrap gap-2 ps-10 pt-4 max-phone:ps-0",
        className,
      )}
      {...props}
    />
  );
};

export type AlertCloseProps = Omit<
  ButtonProps,
  "variant" | "size" | "color" | "children"
> & {
  // The name a screen reader says, because the cross has no words.
  label?: string;
};

// The close button: a small ghost Button with a cross, at the end of the first line. It is taken
// up and out by 8 pixels, so it stands 12 pixels in from the top and from the end of the alert,
// as the close button of a layer does: its cross stands on the padding, level with the top of
// the tile and with the end of the description, and clear above the description. The alert does
// not hide itself: the caller keeps whether it is shown, and moves the focus to a sensible
// place when it goes, because the button that had it leaves the page.
export const AlertClose = function AlertClose({
  label = "Close",
  className,
  ...props
}: AlertCloseProps) {
  return (
    <Button
      data-slot="alert-close"
      variant="ghost"
      color="ink"
      size="icon-small"
      aria-label={label}
      className={classNames("order-3 -me-2 -mt-2", className)}
      {...props}>
      <IconClose />
    </Button>
  );
};
