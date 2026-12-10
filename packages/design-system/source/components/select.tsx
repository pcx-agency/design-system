import { Select as SelectPrimitive } from "@base-ui/react/select";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { IconCheck, IconChevron } from "./icons.tsx";
import { inputVariants } from "./input.tsx";
import { classesForLabel } from "./label.tsx";
import { listClasses } from "./list-classes.ts";

// A select on Base UI, in parts: the select holds the value, the trigger is the field that
// opens it, and the content is its panel, with rows inside. The keyboard, the type-ahead and
// the screen reader are Base UI's: the arrows move, a letter jumps to a row, and the list is
// read as a listbox. The panel is the panel of the Menu, so the two look like one.
//
// The classes of the panel are written again from the Menu's, because `menu.tsx` doesn't
// export them, and they are not whole copies. The motion of the panel names only a panel below
// or above its trigger, where a select opens, and leaves out the sides a panel of an inner menu
// opens at. A change to a panel of the Menu must be made here too, until both take it from one
// shared place.

// A row is the row of a list, as in the Menu: ink words, an icon in the muted ink, and under
// the pointer or the keyboard the solid field in Electric Blue, whose letters its text and its
// icon take. That field is also its focus mark. It leaves out the group a row of the Menu is
// for its shortcut, because a select has no shortcut.
const rowBase = `${listClasses.row} ${listClasses.rowInk} ${listClasses.rowSolid}`;

// The panel moves in from the side of its trigger, and fades. With reduced motion it only appears.
const motionPanel =
  "transition-[opacity,translate] duration-motion motion-reduce:transition-none data-starting-style:opacity-0 data-ending-style:opacity-0 data-[side=bottom]:data-starting-style:-translate-y-1 data-[side=bottom]:data-ending-style:-translate-y-1 data-[side=top]:data-starting-style:translate-y-1 data-[side=top]:data-ending-style:translate-y-1";

// What a select trigger adds to the look of a field. It is a button, so it takes the pointer
// cursor and the touch target of the button: an unseen box, never smaller than 44 pixels high.
// The value stands at the start and the chevron at the end. A chevron carries air inside its
// own box, so beside one the padding at the end is smaller than at the start, as in a button:
// 12 pixels, one unit of space less than the 16 at the start.
//
// A select is pressed like a button, so its letters take the weight of a button, semi-bold: the
// value in the trigger and the rows of its list have one weight. The size and the spacing of
// the letters stay the field's.
//
// Without a value, the placeholder is in the muted ink. An error from a `Field` reaches the
// trigger as `data-invalid`, and as `aria-invalid` after it has been checked. The look of the
// field turns the line to the error ink for both, as it does for an input.
const triggerOwn =
  "relative font-semi-bold pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:-translate-1/2 flex cursor-pointer items-center justify-between gap-2 pr-3 text-left whitespace-nowrap select-none data-placeholder:text-muted-ink";

export type SelectProps<
  Value,
  Multiple extends boolean | undefined = false,
> = SelectPrimitive.Root.Props<Value, Multiple>;

// The select itself. It draws nothing: it holds the value, and takes `multiple` for a select
// of many values, `items` to show the label of the chosen row, and `name` to join a form.
export const Select = function Select<
  Value,
  Multiple extends boolean | undefined = false,
>(props: SelectProps<Value, Multiple>) {
  return <SelectPrimitive.Root {...props} />;
};

// A mark the `Field` reads without importing the select. The trigger is a button, so a native
// label would press it and open the panel: a field around a select draws a label that isn't a
// native one. A caller who wraps `Select` in a component of their own sets the same mark on it.
Select.nativeLabel = false;

export type PropsForSelectLabel = ClassNamed<SelectPrimitive.Label.Props>;

// The label of the whole select, in the look of every label. It is Base UI's own: it is a `div`,
// not a native label, so a press on it moves the focus to the trigger and never opens the
// panel, and it names the trigger for a screen reader. It must stand inside the `Select`.
// Inside a `Field`, the field draws the label, so this one is not used there.
export const SelectLabel = function SelectLabel({
  className,
  ...props
}: PropsForSelectLabel) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={classNames(classesForLabel, className)}
      {...props}
    />
  );
};

export type SelectTriggerProps = ClassNamed<SelectPrimitive.Trigger.Props>;

// The field that opens the select, with a chevron at its end. It is a button, so it needs a
// name: a `SelectLabel` inside the `Select`, or an `aria-label`. Inside a `Field`, the field
// names it. Put a `SelectValue` inside it. An error outside a `Field` is shown with `aria-invalid`.
export const SelectTrigger = function SelectTrigger({
  className,
  children,
  ...props
}: SelectTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={classNames(inputVariants(), triggerOwn, className)}
      {...props}>
      {children}
      <SelectPrimitive.Icon
        data-slot="select-icon"
        className="flex shrink-0 text-muted-ink">
        <IconChevron className="size-4 rotate-90" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
};

export type SelectValueProps = ClassNamed<SelectPrimitive.Value.Props>;

// The value inside the trigger: the label of the chosen row, or the placeholder. A long value
// is cut with an ellipsis, so the chevron keeps its place.
export const SelectValue = function SelectValue({
  className,
  ...props
}: SelectValueProps) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={classNames("min-w-0 flex-1 truncate", className)}
      {...props}
    />
  );
};

export type SelectContentProps = ClassNamed<SelectPrimitive.Popup.Props> &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "collisionAvoidance"
  > &
  Pick<SelectPrimitive.Portal.Props, "container">;

// The arrows that scroll a long list while the pointer rests on them. They stand over the
// first and the last row, at the corner of a row, and only while there is more to reach.
const arrowBase =
  "z-10 flex h-6 cursor-default items-center justify-center rounded-control-in-1 bg-ground text-muted-ink";

const SelectArrowUp = function SelectArrowUp() {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-arrow-up"
      className={classNames(arrowBase, "inset-x-1 top-1")}>
      <IconChevron className="size-4 -rotate-90" />
    </SelectPrimitive.ScrollUpArrow>
  );
};

const SelectArrowDown = function SelectArrowDown() {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-arrow-down"
      className={classNames(arrowBase, "inset-x-1 bottom-1")}>
      <IconChevron className="size-4 rotate-90" />
    </SelectPrimitive.ScrollDownArrow>
  );
};

// The panel of the select, the panel of the Menu: at least as wide as its trigger and never
// narrower than the Menu's panel, 192 pixels, a hairline
// in the strong line, and the ground at 82 percent with a blur. It opens under its trigger and
// never over it, 8 pixels away, and keeps 8 pixels from the edge of the window. It has no
// shadow. A list taller than the room scrolls, and an arrow at each end scrolls it too.
// `container` moves it from the end of the page into another element, which must stand at a
// position of its own. `collisionAvoidance` says what the panel does where the window has no
// room: by default it turns to the other side, and a caller can hold it in place.
export const SelectContent = function SelectContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 8,
  collisionAvoidance,
  container,
  className,
  children,
  ...props
}: SelectContentProps) {
  return (
    <SelectPrimitive.Portal container={container}>
      <SelectPrimitive.Positioner
        data-slot="select-positioner"
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={false}
        side={side}
        sideOffset={sideOffset}
        collisionAvoidance={collisionAvoidance}
        collisionPadding={8}>
        <SelectPrimitive.Popup
          data-slot="select-content"
          className={classNames(
            "relative flex max-h-(--available-height) min-w-[max(var(--anchor-width),--spacing(48))] origin-(--transform-origin) flex-col overflow-hidden rounded-control border border-strong-line bg-ground/82 backdrop-blur-[14px] outline-none",
            motionPanel,
            className,
          )}
          {...props}>
          <SelectArrowUp />
          <SelectPrimitive.List className="min-h-0 flex-1 overflow-y-auto p-1 outline-none">
            {children}
          </SelectPrimitive.List>
          <SelectArrowDown />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
};

export type SelectGroupProps = SelectPrimitive.Group.Props;

// Rows that belong together. It renders a group, with no look of its own: a `SelectGroupLabel`
// inside it names the group.
export const SelectGroup = function SelectGroup(props: SelectGroupProps) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
};

export type PropsForSelectGroupLabel =
  ClassNamed<SelectPrimitive.GroupLabel.Props>;

// The heading of a group, as the Menu's. It must stand inside a `SelectGroup`, which it names.
export const SelectGroupLabel = function SelectGroupLabel({
  className,
  ...props
}: PropsForSelectGroupLabel) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-group-label"
      className={classNames(listClasses.label, className)}
      {...props}
    />
  );
};

export type SelectItemProps = ClassNamed<SelectPrimitive.Item.Props>;

// A row of the select. Where the Menu's check box row shows its check, the chosen row shows a
// check, in a column at the start, so the words of every row line up. Its `value` is what the
// select holds. A disabled row is half as strong and takes no pointer. The arrow keys still
// reach it, as Base UI moves them, and it can't be chosen.
export const SelectItem = function SelectItem({
  className,
  children,
  ...props
}: SelectItemProps) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={classNames(rowBase, className)}
      {...props}>
      <span className={listClasses.columnMark} data-slot="select-item-mark">
        <SelectPrimitive.ItemIndicator>
          <IconCheck />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText className="min-w-0 flex-1 truncate">
        {children}
      </SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
};

export type SelectSeparatorProps = ClassNamed<SelectPrimitive.Separator.Props>;

// A hairline that reaches both edges of the panel, with 4 pixels above and below.
export const SelectSeparator = function SelectSeparator({
  className,
  ...props
}: SelectSeparatorProps) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={classNames(listClasses.separator, className)}
      {...props}
    />
  );
};
