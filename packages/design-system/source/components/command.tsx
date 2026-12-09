"use client";

import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete";
import type { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import {
  createContext,
  Fragment,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ComponentProps, ComponentType, ReactNode } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "./dialog.tsx";
import type { DialogContentProps, DialogProps } from "./dialog.tsx";
import { IconSearch } from "./icons.tsx";
import type { IconProps } from "./icons.tsx";
import { layerClasses } from "./layer.ts";
import { MenuShortcut } from "./menu.tsx";
import type { MenuShortcutProps } from "./menu.tsx";

// A list of actions a person searches with the keyboard, in parts: the command holds the
// actions and the search, the input takes the words, and the list shows the actions that match
// them, in groups or flat. It stands on Base UI's autocomplete, shown inline, so the focus stays
// in the input while the arrows move the highlight through the rows, and the list is read as a
// listbox. The command takes the actions as data, because its filter and the words that say
// nothing was found need them. It binds no key: a page that opens it with a key binds that key.
//
// The search is Base UI's own: it finds the typed words anywhere in the label or in a keyword
// of an action, whatever their case or their accents. The rows keep the order the caller gave.
//
// The label of a group, the row and the separator are written again from the Menu's, because
// `menu.tsx` doesn't export them, and they are not whole copies: the highlighted row here has
// the wash of the ink, where the row of the Menu takes the Electric Blue field. A change to a
// row or a label of the Menu must be made here too, until both take them from one shared place.

// One action of the command: its words, what it does, and what else finds it.
export type ActionForCommand = {
  // A key of its own, unique in the command.
  id: string;
  // The words of the row, which the search reads.
  label: string;
  // What the action does, when a person presses its row or presses Enter on it.
  run: () => void;
  // Other words that find the action, such as the type of a project. They are not shown.
  keywords?: readonly string[];
  // The keys that run the action elsewhere in the page, as they are shown, such as "⌘N", and
  // as a screen reader names them, such as "Meta+N". The command only shows them.
  shortcut?: string;
  shortcutNamed?: string;
  // An action that can't run now: its row is half as strong and does nothing.
  isDisabled?: boolean;
  // The mark at the start of the row, such as `IconShare`, drawn at 16 pixels in the muted ink.
  // It only helps the eye: a screen reader never hears it, so the label names the action. Give
  // every row of a list a mark, or none, so the words of all rows start on one line.
  icon?: ComponentType<IconProps>;
};

// Actions that belong together, under a label.
export type ActionGroupForCommand = {
  label: string;
  items: readonly ActionForCommand[];
};

// The actions of a command: flat, or in groups.
export type ActionsForCommand =
  readonly ActionForCommand[] | readonly ActionGroupForCommand[];

// What a dialog tells the command inside it: whether it is open, and how to close it.
type DialogStateForCommand = { isOpen: boolean; close: () => void };

const DialogContextForCommand = createContext<
  DialogStateForCommand | undefined
>(undefined);

// The words Base UI reads from an action, for the input and the screen reader.
const textOf = function textOf(action: ActionForCommand): string {
  return action.label;
};

// A row is 40 pixels tall, as the row of the Menu, with its padding, its gap, its mark of 16
// pixels in the muted ink and its words in the small style at the semi-bold weight. Rows stand
// stacked with no room between them, so they keep their height on a touch screen. The row under
// the pointer or the keyboard has the wash of the ink at 10 percent: the two share one
// highlight, and that wash is the focus mark of the row, since the focus itself stays in the
// input. A disabled row is half as strong and takes no pointer. The arrows still reach it, as
// they reach a disabled row of the Menu (Base UI keeps both in reach), and Enter on it does
// nothing.
const row =
  "relative flex h-10 cursor-default items-center gap-2 rounded-control-in-1 px-3 text-small font-semi-bold text-ink outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-ink/10 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg]:text-muted-ink";

// The command standing in the page: the solid ground in a frame of the strong line, with the
// corner of a control. The focus sits in its input, so the outline of the button goes around
// the whole command while the input has the focus from the keyboard.
const standing =
  "flex min-h-0 flex-col overflow-hidden rounded-control border border-strong-line bg-ground text-ink outline-focus has-focus-visible:outline-(length:--line-strong) has-focus-visible:outline-offset-3";

// The command inside its dialog: the dialog is its frame, and the focus is in it by force.
const inDialog = "flex min-h-0 flex-col text-ink";

// The column of the mark at the start of a row: 16 pixels wide, as the mark column of the Menu,
// so the words of every row with a mark start on one line.
const columnMark = "flex size-4 shrink-0 items-center justify-center";

export type PropsForCommand = ClassNamed<
  Omit<ComponentProps<"div">, "defaultValue">
> &
  Pick<
    AutocompletePrimitive.Root.Props<ActionForCommand>,
    "defaultValue" | "value" | "onValueChange" | "autoHighlight"
  > & {
    items: ActionsForCommand;
  };

// The command itself: it holds the actions and the search, and draws the box its input, its
// list and its words for nothing found stand in. Standing in a page, it has a frame of its
// own. Inside a `DialogForCommand`, the dialog is its frame, and the command closes the dialog
// when an action runs. The first row that matches is highlighted (`autoHighlight`), so Enter
// runs it at once. `defaultValue` puts words in the search from the start.
export const Command = function Command({
  items,
  defaultValue,
  value,
  onValueChange,
  autoHighlight = "always",
  className,
  ...props
}: PropsForCommand) {
  const dialog = useContext(DialogContextForCommand);
  const collator = AutocompletePrimitive.useFilter();
  const filter = useCallback(
    (action: ActionForCommand, query: string) =>
      collator.contains(action.label, query, String) ||
      (action.keywords ?? []).some((keyword) =>
        collator.contains(keyword, query, String),
      ),
    [collator],
  );
  return (
    <AutocompletePrimitive.Root
      // Base UI reads flat and grouped items alike, and its types take one form at a time.
      items={items as readonly ActionForCommand[]}
      filter={filter}
      itemToStringValue={textOf}
      inline
      open={dialog?.isOpen ?? true}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          dialog?.close();
        }
      }}
      defaultValue={defaultValue}
      value={value}
      onValueChange={onValueChange}
      autoHighlight={autoHighlight}>
      <div
        data-slot="command"
        className={classNames(
          dialog === undefined ? standing : inDialog,
          className,
        )}
        {...props}
      />
    </AutocompletePrimitive.Root>
  );
};

export type PropsForDialogForCommand = Omit<
  DialogProps,
  "actionsRef" | "modal" | "children"
> &
  Pick<DialogContentProps, "container"> & {
    // The `Command` the dialog holds.
    children: ReactNode;
    // The name of the dialog and the words under it, for a screen reader. Neither is shown.
    title: string;
    description: string;
    className?: string;
  };

// The command in our Dialog, which a button or a key opens. Its top stands one third down the
// window, it is at most 544 pixels wide, and it has no padding and no close button: Escape and
// a press outside close it, and the focus goes back where it was. Its name and the words under
// it stand inside it, unseen, so a screen reader says them when it opens. Put a `Command`
// inside it. The command opens fresh each time, its search empty, and it closes the dialog
// when an action runs.
export const DialogForCommand = function DialogForCommand({
  title,
  description,
  className,
  container,
  open,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}: PropsForDialogForCommand) {
  const [isOpenOwn, setIsOpenOwn] = useState(defaultOpen);
  const isOpen = open ?? isOpenOwn;
  const actionsRef = useRef<DialogPrimitive.Root.Actions | null>(null);
  const state = useMemo(
    () => ({ isOpen, close: () => actionsRef.current?.close() }),
    [isOpen],
  );
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(isOpenNext, details) => {
        onOpenChange?.(isOpenNext, details);
        if (!details.isCanceled) {
          setIsOpenOwn(isOpenNext);
        }
      }}
      actionsRef={actionsRef}
      {...props}>
      <DialogContent
        hasCloseButton={false}
        container={container}
        className={classNames(
          "top-1/3 bottom-auto max-h-2/3 max-w-136 gap-0 overflow-hidden p-0",
          className,
        )}>
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">{description}</DialogDescription>
        <DialogContextForCommand value={state}>
          {children}
        </DialogContextForCommand>
      </DialogContent>
    </Dialog>
  );
};

export type PropsForInputForCommand =
  ClassNamed<AutocompletePrimitive.Input.Props> & {
    // The name of the input for a screen reader, such as "Search actions". It is not shown.
    label: string;
  };

// The input of the command: a row 48 pixels tall with the search mark at its start and no
// frame of its own, over a quiet hairline. Its words are in the body style, never under 16
// pixels, so a phone doesn't zoom the page. It needs a `label`, which names it.
export const InputForCommand = function InputForCommand({
  label,
  className,
  ...props
}: PropsForInputForCommand) {
  return (
    <div
      data-slot="command-input-row"
      className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-4 text-muted-ink">
      <IconSearch className="size-4 shrink-0" />
      <AutocompletePrimitive.Input
        data-slot="command-input"
        aria-label={label}
        className={classNames(
          "h-full min-w-0 flex-1 bg-transparent text-body text-ink outline-none placeholder:text-muted-ink",
          className,
        )}
        {...props}
      />
    </div>
  );
};

export type PropsForListForCommand = ClassNamed<
  Omit<AutocompletePrimitive.List.Props, "children">
> & {
  // The name of the list for a screen reader, such as "Actions". It is not shown.
  label: string;
  // Draws one action or one group, for rows of the caller's own. Left out, each group is drawn
  // with its label, a separator stands between two groups, and each action is a plain row.
  children?: (
    entry: ActionForCommand | ActionGroupForCommand,
    index: number,
  ) => ReactNode;
};

// The rows of the actions that match, flat or in groups, for a list with no rows of its own.
const rowsOf = function rowsOf(
  entry: ActionForCommand | ActionGroupForCommand,
  index: number,
) {
  if ("items" in entry) {
    return (
      <Fragment key={entry.label}>
        {index > 0 ? <SeparatorForCommand /> : null}
        <GroupForCommand group={entry} />
      </Fragment>
    );
  }
  return <ItemForCommand key={entry.id} action={entry} />;
};

// The list of the actions that match, at most 320 pixels tall, which scrolls inside itself. It
// has 4 pixels of room around its rows, so the corner of a row is the corner of a control less
// those 4 pixels. When nothing matches, it takes no room. It needs a `label`, which names the
// listbox it is.
export const ListForCommand = function ListForCommand({
  label,
  className,
  children,
  ...props
}: PropsForListForCommand) {
  return (
    <AutocompletePrimitive.List
      data-slot="command-list"
      aria-label={label}
      className={classNames(
        "max-h-80 min-h-0 scroll-py-1 overflow-y-auto overscroll-contain p-1 outline-none data-empty:p-0",
        className,
      )}
      {...props}>
      {children ?? rowsOf}
    </AutocompletePrimitive.List>
  );
};

export type PropsForGroupForCommand = ClassNamed<
  Omit<AutocompletePrimitive.Group.Props, "items" | "children">
> & {
  group: ActionGroupForCommand;
  // Draws one action of the group, for rows of the caller's own.
  children?: (action: ActionForCommand, index: number) => ReactNode;
};

// The rows of a group that have no look of their own.
const itemOf = function itemOf(action: ActionForCommand) {
  return <ItemForCommand key={action.id} action={action} />;
};

// A group of actions with its label, the label of a group of the Menu, which names it for a
// screen reader. A group with no action that matches leaves the list.
export const GroupForCommand = function GroupForCommand({
  group,
  className,
  children,
  ...props
}: PropsForGroupForCommand) {
  return (
    <AutocompletePrimitive.Group
      data-slot="command-group"
      items={group.items}
      className={className}
      {...props}>
      <AutocompletePrimitive.GroupLabel
        data-slot="command-group-label"
        className="flex h-8 items-center px-3 text-label text-muted-ink uppercase">
        {group.label}
      </AutocompletePrimitive.GroupLabel>
      <AutocompletePrimitive.Collection>
        {children ?? itemOf}
      </AutocompletePrimitive.Collection>
    </AutocompletePrimitive.Group>
  );
};

export type PropsForItemForCommand = ClassNamed<
  Omit<AutocompletePrimitive.Item.Props, "value" | "disabled">
> & {
  action: ActionForCommand;
};

// The row of one action: its mark at the start where it has one, its label, and its shortcut at
// the end where it has one. A press on the row, or Enter while it is highlighted, runs the
// action. Children take the place of the mark, the label and the shortcut, for a row of the
// caller's own.
export const ItemForCommand = function ItemForCommand({
  action,
  className,
  children,
  onClick,
  ...props
}: PropsForItemForCommand) {
  const Mark = action.icon;
  return (
    <AutocompletePrimitive.Item
      data-slot="command-item"
      value={action}
      disabled={action.isDisabled}
      aria-keyshortcuts={action.shortcutNamed}
      className={classNames(row, className)}
      onClick={(event) => {
        onClick?.(event);
        if (action.isDisabled !== true) {
          action.run();
        }
      }}
      {...props}>
      {children ?? (
        <Fragment>
          {Mark === undefined ? null : (
            <span
              data-slot="command-item-mark"
              aria-hidden="true"
              className={columnMark}>
              <Mark />
            </span>
          )}
          <span className="min-w-0 flex-1 truncate">{action.label}</span>
          {action.shortcut === undefined ? null : (
            <ShortcutForCommand>{action.shortcut}</ShortcutForCommand>
          )}
        </Fragment>
      )}
    </AutocompletePrimitive.Item>
  );
};

export type PropsForEmptyForCommand =
  ClassNamed<AutocompletePrimitive.Empty.Props>;

// The words that say nothing matches, in the look of the words under the name of a layer. They
// stand in the middle of the room under the search, from top to bottom and from side to side,
// with at least 24 pixels above and under them: in a command of a set height they fill the room
// the rows leave, and in a dialog that room is their own. It stays in the page and only its words
// come and go, so a screen reader says them when the list empties. While rows match, it is empty
// and takes no room of its own.
export const EmptyForCommand = function EmptyForCommand({
  className,
  ...props
}: PropsForEmptyForCommand) {
  return (
    <AutocompletePrimitive.Empty
      data-slot="command-empty"
      className={classNames(
        "flex flex-1 items-center justify-center px-4 py-6 text-center empty:p-0",
        layerClasses.description,
        className,
      )}
      {...props}
    />
  );
};

export type PropsForSeparatorForCommand =
  ClassNamed<AutocompletePrimitive.Separator.Props>;

// A hairline between two groups that reaches both edges of the list, with 4 pixels above and
// below, as the separator of the Menu.
export const SeparatorForCommand = function SeparatorForCommand({
  className,
  ...props
}: PropsForSeparatorForCommand) {
  return (
    <AutocompletePrimitive.Separator
      data-slot="command-separator"
      className={classNames(
        "-mx-1 my-1 h-(--line-hairline) bg-line",
        className,
      )}
      {...props}
    />
  );
};

export type PropsForShortcutForCommand = MenuShortcutProps;

// The keys of an action at the end of its row, drawn as the shortcut of the Menu: the code
// type in the muted ink. It is only shown: the command binds no key. It is hidden from screen
// readers, so the row names its keys with `aria-keyshortcuts`, from `shortcutNamed`.
export const ShortcutForCommand = function ShortcutForCommand(
  props: PropsForShortcutForCommand,
) {
  return <MenuShortcut data-slot="command-shortcut" {...props} />;
};
