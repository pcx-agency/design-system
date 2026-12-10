"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { IconCheck, IconChevron, IconClose } from "./icons.tsx";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "./input-group.tsx";
import { inputVariants } from "./input.tsx";
import { layerClasses } from "./layer.ts";

// A combo box on Base UI, in parts: a field a person types in to find one choice of a list, or
// several. The combo box holds the value, the input is the field, and the content is its panel,
// with rows inside. The keyboard and the screen reader are Base UI's: typing filters, the arrows
// move through the rows while the focus stays in the field, and the list is read as a listbox.
//
// The row and its mark column are written again from the Select's, because `select.tsx` doesn't
// export them. The one change is the row under the pointer or the keyboard: here it takes the
// wash of the ink, so the field above it stays the strongest thing in sight. A change to a row of
// the Select must be made here too, until both take it from one shared place.

// A row is 40 pixels tall on every screen, with no press nudge. It doesn't grow on a touch
// screen, because rows stand stacked with no room between them. An icon in it is 16 pixels, and
// its words are in the small style at the semi-bold weight, as the Select's rows are. The row
// under the pointer or the keyboard has the wash of the ink, which is its focus mark too.
const rowBase =
  "relative flex h-10 cursor-default items-center gap-2 rounded-control-in-1 px-3 text-small font-semi-bold text-ink outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg]:text-muted-ink data-highlighted:bg-ink/10";

// The mark column of a row: 16 pixels wide, at the start, so the words of every row line up
// whether it is chosen or not. It is the Select's column.
const columnMark = "flex size-4 shrink-0 items-center justify-center";

export type ComboBoxProps<
  Value,
  Multiple extends boolean | undefined = false,
> = ComboboxPrimitive.Root.Props<Value, Multiple>;

// The combo box itself. It draws nothing: it holds the value and the words typed, and takes
// `multiple` for several choices, `items` for the choices, and `name` to join a form. Give it
// `items` whenever it has a `ComboBoxEmpty`, because Base UI only knows that nothing was found
// when it filters the items itself. A combo box needs a name: stand it inside a `Field`.
export const ComboBox = function ComboBox<
  Value,
  Multiple extends boolean | undefined = false,
>(props: ComboBoxProps<Value, Multiple>) {
  return <ComboboxPrimitive.Root data-slot="combo-box" {...props} />;
};

// The `size` of HTML, a width in characters, is left out: a width comes from a class.
export type ComboBoxInputProps = Omit<
  ClassNamed<ComboboxPrimitive.Input.Props>,
  "size"
> & {
  // The chevron at the end that opens the list. It is there by default, named by
  // `triggerLabel` for a screen reader ("Open the list" by default).
  hasTrigger?: boolean;
  triggerLabel?: string;
  // A button at the end that clears the choice and the words typed. It shows only while there
  // is something to clear, and it needs `clearLabel`, its name for a screen reader.
  hasClearButton?: boolean;
  clearLabel?: string;
};

// The field of a combo box with one choice: the Input group, 40 pixels tall as the Input is, with
// the input, the chevron that opens the list and, where it is asked for, a button that clears the
// choice. It has no size. It is the anchor of the panel, so the panel is as wide as the whole line.
// The chevron and the clear button take no Tab stop of their own: the input is the one stop. Both
// carry a name all the same, because on the server Base UI first draws the chevron as the combo box
// itself, until the input stands in the page. They take the touch target of the button, and the
// field takes a press anywhere on its line, as the Input group does. An error is set on the `Field`
// around it, or with `aria-invalid` on this input, and the group draws it.
export const ComboBoxInput = function ComboBoxInput({
  hasTrigger = true,
  triggerLabel = "Open the list",
  hasClearButton = false,
  clearLabel = "Clear",
  className,
  ...props
}: ComboBoxInputProps) {
  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combo-box-input"
      className={className}
      render={(groupProps, state) => (
        <InputGroup {...groupProps} disabled={state.disabled} />
      )}>
      <ComboboxPrimitive.Input render={<InputGroupInput />} {...props} />
      {hasTrigger || hasClearButton ? (
        <InputGroupAddon align="inline-end">
          {hasClearButton ? (
            <ComboboxPrimitive.Clear
              data-slot="combo-box-clear"
              aria-label={clearLabel}
              render={
                <InputGroupButton size="icon" variant="ghost" color="ink" />
              }>
              <IconClose className="size-4" />
            </ComboboxPrimitive.Clear>
          ) : null}
          {hasTrigger ? (
            <ComboboxPrimitive.Trigger
              data-slot="combo-box-trigger"
              aria-label={triggerLabel}
              render={
                <InputGroupButton size="icon" variant="ghost" color="ink" />
              }>
              <IconChevron className="size-4 rotate-90 text-muted-ink" />
            </ComboboxPrimitive.Trigger>
          ) : null}
        </InputGroupAddon>
      ) : null}
    </ComboboxPrimitive.InputGroup>
  );
};

export type ComboBoxContentProps = ClassNamed<ComboboxPrimitive.Popup.Props> &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    | "align"
    | "alignOffset"
    | "side"
    | "sideOffset"
    | "collisionAvoidance"
    | "anchor"
  > &
  Pick<ComboboxPrimitive.Portal.Props, "container">;

// The panel of the combo box, the panel of the Menu: a hairline in the strong line, and the
// ground at 82 percent with a blur. It is as wide as the field, opens 8 pixels under it, keeps 8
// pixels from the edge of the window, and is never taller than the room the window leaves. It
// has no shadow. Put a `ComboBoxEmpty` and a `ComboBoxList` inside it. `container` moves it into
// an element of the caller, which must stand at a position of its own. `collisionAvoidance`
// says what it does where the window has no room: by default it turns to the other side.
// `anchor` puts it under another element than the field, which only a picture needs.
export const ComboBoxContent = function ComboBoxContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 8,
  collisionAvoidance,
  anchor,
  container,
  className,
  ...props
}: ComboBoxContentProps) {
  return (
    <ComboboxPrimitive.Portal container={container}>
      <ComboboxPrimitive.Positioner
        data-slot="combo-box-positioner"
        className={layerClasses.positioner}
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionAvoidance={collisionAvoidance}
        anchor={anchor}
        collisionPadding={8}>
        <ComboboxPrimitive.Popup
          data-slot="combo-box-content"
          className={classNames(
            layerClasses.panel,
            layerClasses.motion,
            "flex max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) flex-col overflow-hidden",
            className,
          )}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
};

export type ComboBoxListProps = ClassNamed<ComboboxPrimitive.List.Props>;

// The rows of the panel. It scrolls inside the panel where the rows are taller than the room,
// with 4 pixels of padding, so a separator reaches the edges of the panel. Its children may be a
// function of each item, or of each group of items, that Base UI calls with the items it found.
export const ComboBoxList = function ComboBoxList({
  className,
  ...props
}: ComboBoxListProps) {
  return (
    <ComboboxPrimitive.List
      data-slot="combo-box-list"
      className={classNames(
        "min-h-0 flex-1 scroll-py-1 overflow-y-auto overscroll-contain p-1 outline-none data-empty:p-0",
        className,
      )}
      {...props}
    />
  );
};

export type ComboBoxItemProps = ClassNamed<ComboboxPrimitive.Item.Props>;

// A row of the combo box, the row of the Select. The chosen row shows a check in a column at the
// start, so the words of every row line up. Its `value` is what the combo box holds. A disabled
// row is half as strong and takes no pointer, and it can't be chosen.
export const ComboBoxItem = function ComboBoxItem({
  className,
  children,
  ...props
}: ComboBoxItemProps) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combo-box-item"
      className={classNames(rowBase, className)}
      {...props}>
      <span className={columnMark} data-slot="combo-box-item-mark">
        <ComboboxPrimitive.ItemIndicator>
          <IconCheck />
        </ComboboxPrimitive.ItemIndicator>
      </span>
      <span className="min-w-0 flex-1 truncate">{children}</span>
    </ComboboxPrimitive.Item>
  );
};

export type ComboBoxGroupProps = ClassNamed<ComboboxPrimitive.Group.Props>;

// Rows that belong together, with no look of their own: a `ComboBoxGroupLabel` inside names the
// group. With grouped `items` on the root, its rows are the items of the group Base UI found.
export const ComboBoxGroup = function ComboBoxGroup(props: ComboBoxGroupProps) {
  return <ComboboxPrimitive.Group data-slot="combo-box-group" {...props} />;
};

export type PropsForComboBoxGroupLabel =
  ClassNamed<ComboboxPrimitive.GroupLabel.Props>;

// The heading of a group, as the Menu's and the Select's. It must stand inside a
// `ComboBoxGroup`, which it names for a screen reader.
export const ComboBoxGroupLabel = function ComboBoxGroupLabel({
  className,
  ...props
}: PropsForComboBoxGroupLabel) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combo-box-group-label"
      className={classNames(
        "flex h-8 items-center px-3 text-label text-muted-ink uppercase",
        className,
      )}
      {...props}
    />
  );
};

export type ComboBoxEmptyProps = ClassNamed<ComboboxPrimitive.Empty.Props>;

// The words that say nothing was found. It stays in the page and only takes its words when the
// list is empty, so a screen reader hears them: never hide it or leave it out. It needs `items`
// on the root. Empty, it takes no room. With its words it is 48 pixels tall, as tall as a list of
// one row, and they start where the words typed in the field start.
export const ComboBoxEmpty = function ComboBoxEmpty({
  className,
  ...props
}: ComboBoxEmptyProps) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combo-box-empty"
      className={classNames(
        "flex shrink-0 items-center px-4 text-small text-muted-ink not-empty:h-12",
        className,
      )}
      {...props}
    />
  );
};

export type ComboBoxSeparatorProps =
  ClassNamed<ComboboxPrimitive.Separator.Props>;

// A hairline between two groups that reaches both edges of the panel, with 4 pixels above and
// below, as the Select's.
export const ComboBoxSeparator = function ComboBoxSeparator({
  className,
  ...props
}: ComboBoxSeparatorProps) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combo-box-separator"
      className={classNames(
        "-mx-1 my-1 h-(--line-hairline) bg-line",
        className,
      )}
      {...props}
    />
  );
};

// What the field of several choices adds to the look of a field. It holds its chips and its
// input on lines that wrap, so it grows down with its chips and never scrolls sideways. Inside
// its line it has 8 pixels of room at each side and 4 above and under, and it is at least as
// tall as an input, 40 pixels, so one line of chips stands in the middle of it. The focus
// outline goes around the whole field while the input inside has the keyboard, as the Input
// group draws it, and an error on the input turns the line to the error ink, from
// `aria-invalid` and from `data-invalid` alike.
const chipsLook =
  "flex h-auto min-h-10 cursor-text flex-wrap items-center gap-2 px-2 py-1 has-[[data-slot=combo-box-chips-input]:focus-visible]:outline-(length:--line-strong) has-[[data-slot=combo-box-chips-input]:focus-visible]:outline-offset-3 has-[[data-slot=combo-box-chips-input][aria-invalid=true]]:border-error-ink has-[[data-slot=combo-box-chips-input][data-invalid]]:border-error-ink";

export type ComboBoxChipsProps = ClassNamed<ComboboxPrimitive.Chips.Props>;

// The field of a combo box with several choices (`multiple`): a `ComboBoxChip` for each choice,
// then a `ComboBoxChipsInput`. It is the anchor of the panel, so the panel is as wide as the
// field. A press anywhere on it moves the focus to the input and opens the list. It has no size:
// it grows with its chips.
export const ComboBoxChips = function ComboBoxChips({
  className,
  ...props
}: ComboBoxChipsProps) {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combo-box-chips"
      render={<ComboboxPrimitive.InputGroup />}
      className={classNames(inputVariants(), chipsLook, className)}
      {...props}
    />
  );
};

export type ComboBoxChipProps = ClassNamed<ComboboxPrimitive.Chip.Props> & {
  // The name of the button that removes the chip, for a screen reader. By default it is
  // "Remove" and the words of the chip, so give it where the chip holds more than plain words.
  removeLabel?: string;
};

// One choice in the field of several: 24 pixels tall, in the small style, with a quiet hairline
// in Slate and the corner of a control. The button at its end removes it. The arrow keys reach
// the chips from the start of the input, and Backspace or Delete removes the one with the focus,
// so the chip shows the focus outline of the button. The button takes no Tab stop of its own.
export const ComboBoxChip = function ComboBoxChip({
  removeLabel,
  className,
  children,
  ...props
}: ComboBoxChipProps) {
  const name =
    removeLabel ??
    (typeof children === "string" ? `Remove ${children}` : "Remove");
  return (
    <ComboboxPrimitive.Chip
      data-slot="combo-box-chip"
      className={classNames(
        "flex h-6 max-w-full min-w-0 items-center gap-1 rounded-control border border-field-line ps-2 pe-0.5 text-small text-ink",
        buttonClasses.focus,
        className,
      )}
      {...props}>
      <span className="min-w-0 truncate">{children}</span>
      <ComboboxPrimitive.ChipRemove
        data-slot="combo-box-chip-remove"
        aria-label={name}
        className={classNames(
          "flex size-5 shrink-0 items-center justify-center rounded-control-in-1 text-muted-ink transition-colors duration-motion hover:bg-ink/10 hover:text-ink motion-reduce:transition-none",
          buttonClasses.touch,
          buttonClasses.focus,
          buttonClasses.disabled,
        )}>
        <IconClose className="size-3" />
      </ComboboxPrimitive.ChipRemove>
    </ComboboxPrimitive.Chip>
  );
};

export type ComboBoxChipsInputProps = ClassNamed<ComboboxPrimitive.Input.Props>;

// The input inside the field of several choices, after the chips. It takes the rest of the line,
// and at least 64 pixels, or it moves to a line of its own. Its letters start where the letters
// of an input start: past the line, the 8 pixels of room of the field and 8 of its own. The
// field draws its focus outline and its error, so it draws neither.
export const ComboBoxChipsInput = function ComboBoxChipsInput({
  className,
  ...props
}: ComboBoxChipsInputProps) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combo-box-chips-input"
      className={classNames(
        "h-6 min-w-16 flex-1 bg-transparent ps-2 text-body text-ink outline-none placeholder:text-muted-ink",
        className,
      )}
      {...props}
    />
  );
};
