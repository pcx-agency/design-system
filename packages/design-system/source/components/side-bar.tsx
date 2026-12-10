"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import {
  Fragment,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { ComponentProps, ReactNode } from "react";

import { layout } from "../../generated/layout.ts";
import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { Button } from "./button.tsx";
import type { ButtonProps } from "./button.tsx";
import { Hint, HintContent, HintTrigger } from "./hint.tsx";
import { IconChevron, IconMore, IconPanel } from "./icons.tsx";
import { Sheet, SheetContent, SheetTitle } from "./sheet.tsx";
import { textClasses } from "./text-classes.ts";

// The navigation of a tool, at the side of the window, in parts: the provider holds whether the
// side bar is open, the side bar is a `nav` with a head, a body of groups and a foot, and the
// inset is the page beside it. Rows are links (`SideBarLink`) or buttons (`SideBarButton`) in a
// list. The part writes no cookie and takes no key unless `hasShortcut` asks for it.
//
// Below the tablet width the side bar is our Sheet at its side, opened by the trigger. From the
// tablet width it is a column of a flex row that keeps to the top while the page scrolls, so it
// also works inside a box of fixed height. The server draws the wide column, hidden below the
// tablet width by a class, so nothing flashes on a phone.

export type SideBarSide = "left" | "right";
export type SideBarCollapsible = "offcanvas" | "icon" | "none";

// Below this width the side bar is a sheet: the widest window of the tablet in the layout tokens,
// the same width the `max-tablet` classes read.
const phoneWidest =
  layout.breakpoints.find((breakpoint) => breakpoint.key === "tablet")?.upTo ??
  960;
const phoneQuery = `(max-width: ${phoneWidest}px)`;

// Whether the window is narrower than the tablet width. The server knows no window, so it says
// no, and the first paint is the wide column. It listens to the list of the media query, never
// to the window.
const subscribeToPhone = function subscribeToPhone(onChange: () => void) {
  const query = window.matchMedia(phoneQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const phoneNow = function phoneNow() {
  return window.matchMedia(phoneQuery).matches;
};
const phoneOnServer = function phoneOnServer() {
  return false;
};

type SideBarState = {
  // Whether the wide side bar is open. Closed, it slides away or narrows to its marks.
  open: boolean;
  setOpen: (open: boolean) => void;
  // Whether the window is narrower than the tablet width, and whether the sheet is open there.
  isPhone: boolean;
  isOpenOnPhone: boolean;
  setOpenOnPhone: (open: boolean) => void;
  // Opens or closes the side bar: the sheet on a phone, the column on a wider window.
  toggle: () => void;
  // The IDs of the wide `nav` and of the sheet, which the trigger controls.
  navigationId: string;
  sheetId: string;
};

const SideBarContext = createContext<SideBarState | null>(null);

const useSideBarState = function useSideBarState(): SideBarState {
  const state = useContext(SideBarContext);
  if (state === null) {
    throw new Error("A piece of the side bar must stand in a SideBarProvider.");
  }
  return state;
};

// Where a row stands: in the wide column narrowed to its marks, in the sheet of a phone, or
// neither. The side says where the hint of a narrowed row opens.
type SideBarPlace = {
  isNarrowed: boolean;
  isInSheet: boolean;
  side: SideBarSide;
};

const SideBarPlaceContext = createContext<SideBarPlace>({
  isNarrowed: false,
  isInSheet: false,
  side: "left",
});

// The state of the side bar, for a piece of the caller inside the provider: whether it is open
// ("open" or "closed"), whether the window is a phone's, and the functions that change it.
const useSideBar = function useSideBar() {
  const { open, setOpen, isPhone, isOpenOnPhone, setOpenOnPhone, toggle } =
    useSideBarState();
  return {
    state: open ? ("open" as const) : ("closed" as const),
    open,
    setOpen,
    isPhone,
    isOpenOnPhone,
    setOpenOnPhone,
    toggle,
  };
};

export { useSideBar };

// Whether a key goes to a field or to anything editable, where the shortcut never fires.
const isTyping = function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target.closest("input, textarea, select, [contenteditable]") !== null)
  );
};

export type SideBarProviderProps = ComponentProps<"div"> & {
  // Whether the side bar starts open, when the provider holds the state itself.
  defaultOpen?: boolean;
  // Whether the side bar is open, when the caller holds the state.
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  // Control or Command with the letter B opens and closes the side bar. Off by default.
  hasShortcut?: boolean;
};

// The provider holds the state of one side bar, and is the flex row it stands in with its
// inset. It writes no cookie. A page that remembers the state keeps it in `onOpenChange`, reads
// it on the server and passes it as `defaultOpen`, so the first paint is already right. The row
// has no height of its own: a page gives it `min-h-dvh`, and an example a fixed height.
//
// With `hasShortcut`, Control or Command with B opens and closes the side bar. It never fires
// while a person types in a field or in anything editable, and it is the only listener the part
// puts on the window, so give it to one side bar of a page at most.
export const SideBarProvider = function SideBarProvider({
  defaultOpen = true,
  open: openGiven,
  onOpenChange,
  hasShortcut = false,
  className,
  children,
  ...props
}: SideBarProviderProps) {
  const [openOwn, setOpenOwn] = useState(defaultOpen);
  const open = openGiven ?? openOwn;
  const setOpen = useCallback(
    (next: boolean) => {
      if (openGiven === undefined) {
        setOpenOwn(next);
      }
      onOpenChange?.(next);
    },
    [openGiven, onOpenChange],
  );
  const isPhone = useSyncExternalStore(
    subscribeToPhone,
    phoneNow,
    phoneOnServer,
  );
  const [isOpenOnPhone, setOpenOnPhone] = useState(false);
  // A window that grows past the tablet width forgets the open sheet, so it never opens again
  // by itself when the window narrows. React redraws the provider at once, before it paints.
  const [wasPhone, setWasPhone] = useState(isPhone);
  if (wasPhone !== isPhone) {
    setWasPhone(isPhone);
    if (!isPhone) {
      setOpenOnPhone(false);
    }
  }
  const toggle = useCallback(() => {
    if (isPhone) {
      setOpenOnPhone((value) => !value);
    } else {
      setOpen(!open);
    }
  }, [isPhone, open, setOpen]);
  const navigationId = useId();
  const sheetId = useId();

  useEffect(() => {
    if (!hasShortcut) {
      return undefined;
    }
    const onKey = function onKey(event: KeyboardEvent) {
      if (
        event.key.toLowerCase() !== "b" ||
        !(event.ctrlKey || event.metaKey) ||
        event.altKey ||
        event.shiftKey ||
        event.defaultPrevented ||
        isTyping(event.target)
      ) {
        return;
      }
      event.preventDefault();
      toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hasShortcut, toggle]);

  const state = useMemo(
    () => ({
      open,
      setOpen,
      isPhone,
      // The sheet shows only on a phone, so a window that grows past the tablet width closes it.
      isOpenOnPhone: isPhone && isOpenOnPhone,
      setOpenOnPhone,
      toggle,
      navigationId,
      sheetId,
    }),
    [open, setOpen, isPhone, isOpenOnPhone, toggle, navigationId, sheetId],
  );

  return (
    <SideBarContext value={state}>
      <div
        data-slot="side-bar-provider"
        className={classNames("flex w-full min-w-0", className)}
        {...props}>
        {children}
      </div>
    </SideBarContext>
  );
};

// The wide column: the solid ground, with the strong line only on the edge that faces the page,
// as the Sheet at an edge has. No fill of its own, no corner and no shadow. It is 256 pixels
// wide, through a variable a caller can set with a class (`[--side-bar-width:--spacing(72)]`).
// It keeps to the top while the page scrolls, as tall as the window, and never taller than the
// row it stands in, so a box of fixed height holds it. The width moves over 140 milliseconds,
// the one motion here that is not opacity or translate, and it jumps with reduced motion.
const classesForColumn =
  "sticky top-0 h-dvh max-h-full w-(--side-bar-width) shrink-0 self-start overflow-hidden border-strong-line bg-ground text-ink transition-[width] duration-motion [--side-bar-width:--spacing(64)] motion-reduce:transition-none";

// What each kind does when it closes. Away, the column is no width and no line, and its `nav`,
// as wide as when it was open, slides out past the edge of the window. Narrowed, it is 64
// pixels: a square row of 40 with the room of the side bar, 12 pixels, at each side. A side
// bar that can't close stands on every screen, as ShadCN's does, so it needs no sheet and no
// trigger.
const classesForKind = {
  offcanvas: "hidden tablet:flex data-closed:w-0 data-closed:border-0",
  icon: "hidden tablet:flex data-closed:w-16",
  none: "flex",
} as const satisfies Record<SideBarCollapsible, string>;

// The line stands on the edge that faces the page. At the left the `nav` keeps to the end of
// the column, so it slides out at the start as the column narrows.
const classesForSide = {
  left: "justify-end border-r",
  right: "border-l",
} as const satisfies Record<SideBarSide, string>;

// The `nav` inside the column. It keeps the width of the open side bar while the column slides
// away, and narrows with the column when it narrows to its marks.
const classesForNavigation = "group/side-bar flex h-full shrink-0 flex-col";

export type SideBarProps = ComponentProps<"div"> & {
  // The name of the `nav` for a screen reader, and the unseen title of its sheet on a phone.
  label?: string;
  // The edge of the window it stands at. At the right, put it after the inset in the markup,
  // so the order of the focus follows the eye.
  side?: SideBarSide;
  // What it does when it closes: it slides away, it narrows to its marks, or it can't close.
  collapsible?: SideBarCollapsible;
};

// The side bar: a `nav`, named by `label` ("Main" by default), in its column. Narrowed to its
// marks, a row shows only its mark, its words stay in the page for a screen reader, and a Hint
// shows them beside the row on hover and on focus. A row without a mark can't be narrowed, so
// give every row a mark in a side bar that narrows. A group label and an inner list hide. A side
// bar that slides away takes no focus while it is away.
export const SideBar = function SideBar({
  label = "Main",
  side = "left",
  collapsible = "offcanvas",
  className,
  children,
  ...props
}: SideBarProps) {
  const { open, isOpenOnPhone, setOpenOnPhone, navigationId, sheetId } =
    useSideBarState();
  const isOpen = collapsible === "none" || open;
  const isNarrowed = collapsible === "icon" && !open;
  const isAway = collapsible === "offcanvas" && !open;
  const place = useMemo(
    () => ({ isNarrowed, isInSheet: false, side }),
    [isNarrowed, side],
  );
  const placeInSheet = useMemo(
    () => ({ isNarrowed: false, isInSheet: true, side }),
    [side],
  );

  return (
    <Fragment>
      <div
        data-slot="side-bar"
        data-side={side}
        data-collapsible={collapsible}
        data-open={isOpen ? "" : undefined}
        data-closed={isOpen ? undefined : ""}
        className={classNames(
          classesForColumn,
          classesForKind[collapsible],
          classesForSide[side],
          className,
        )}
        {...props}>
        <SideBarPlaceContext value={place}>
          <nav
            id={navigationId}
            aria-label={label}
            data-slot="side-bar-navigation"
            data-narrowed={isNarrowed ? "" : undefined}
            inert={isAway || undefined}
            className={classNames(
              classesForNavigation,
              collapsible === "icon" ? "w-full" : "w-(--side-bar-width)",
            )}>
            {children}
          </nav>
        </SideBarPlaceContext>
      </div>
      {collapsible === "none" ? null : (
        <Sheet open={isOpenOnPhone} onOpenChange={setOpenOnPhone}>
          <SheetContent
            id={sheetId}
            side={side}
            hasCloseButton={false}
            className="gap-0 px-0">
            <SheetTitle className="sr-only">{label}</SheetTitle>
            <SideBarPlaceContext value={placeInSheet}>
              <nav
                aria-label={label}
                data-slot="side-bar-navigation"
                className={classNames(classesForNavigation, "w-full flex-1")}>
                {children}
              </nav>
            </SideBarPlaceContext>
          </SheetContent>
        </Sheet>
      )}
    </Fragment>
  );
};

export type SideBarTriggerProps = Omit<ButtonProps, "children"> & {
  // The name of the button for a screen reader: "Side bar" by default.
  label?: string;
};

// The button that opens and closes the side bar: our Button in the ghost look in the ink, with
// the mark of a panel. It says whether the side bar is open (`aria-expanded`) and which element
// it opens (`aria-controls`). On a phone it opens the sheet, and the focus comes back to it when
// the sheet closes. Open is the rest state of a side bar, so the button keeps no wash while it
// is open, as a button that opens a menu does. A side bar that can't close needs no trigger.
export const SideBarTrigger = function SideBarTrigger({
  label = "Side bar",
  variant = "ghost",
  color = "ink",
  size = "icon-small",
  className,
  onClick,
  ...props
}: SideBarTriggerProps) {
  const { open, isPhone, isOpenOnPhone, toggle, navigationId, sheetId } =
    useSideBarState();
  const isExpanded = isPhone ? isOpenOnPhone : open;
  return (
    <Button
      data-slot="side-bar-trigger"
      variant={variant}
      color={color}
      size={size}
      aria-label={label}
      className={classNames(
        "aria-expanded:not-hover:bg-transparent",
        className,
      )}
      {...props}
      aria-expanded={isExpanded}
      aria-controls={
        isPhone ? (isOpenOnPhone ? sheetId : undefined) : navigationId
      }
      onClick={(event) => {
        onClick?.(event);
        toggle();
      }}>
      <IconPanel />
    </Button>
  );
};

export type SideBarInsetProps = Omit<ComponentProps<"main">, "ref"> & {
  // The inset is the `main` of the page. Turned off, it is a `div`.
  isMain?: boolean;
};

// The page beside the side bar: a `main` by default, which takes the rest of the row. A page
// holds one `main` only, so where the page has its own, such as an example on a page of these
// guidelines, pass `isMain={false}` and it is a `div`. It takes no press and no focus.
export const SideBarInset = function SideBarInset({
  isMain = true,
  className,
  ...props
}: SideBarInsetProps) {
  const Element = isMain ? "main" : "div";
  return (
    <Element
      data-slot="side-bar-inset"
      className={classNames("flex min-w-0 flex-1 flex-col", className)}
      {...props}
    />
  );
};

export type SideBarHeaderProps = ComponentProps<"div">;

// The head of the side bar, above its groups: the tool or the workspace, as a large
// `SideBarButton` with a tile, a name and a second line, which opens a Menu to switch. It keeps
// the room of the side bar, 12 pixels, around what it holds and stays put while the body
// scrolls. It draws no line: room parts it from the groups.
export const SideBarHeader = function SideBarHeader({
  className,
  ...props
}: SideBarHeaderProps) {
  return (
    <div
      data-slot="side-bar-header"
      className={classNames("flex shrink-0 flex-col gap-1 p-3", className)}
      {...props}
    />
  );
};

export type SideBarContentProps = ComponentProps<"div">;

// The body of the side bar: its groups, with 12 pixels of room at its sides and 24 between two
// groups, so the rows of a group stand close and the groups stand clearly apart. It scrolls
// inside itself when the groups are taller than the room, so the head and the foot stay put. A
// group that belongs at the foot of the body, such as the settings, takes `mt-auto`.
export const SideBarContent = function SideBarContent({
  className,
  ...props
}: SideBarContentProps) {
  return (
    <div
      data-slot="side-bar-content"
      className={classNames(
        "flex min-h-0 flex-1 flex-col gap-6 overflow-x-hidden overflow-y-auto overscroll-contain p-3",
        className,
      )}
      {...props}
    />
  );
};

export type SideBarFooterProps = ComponentProps<"div">;

// The foot of the side bar, under its groups: the person, as a large `SideBarButton` with an
// Avatar, the name, a second line such as the role, and a Menu of the person. It stands at the
// bottom of the side bar, with the room of the side bar around it.
export const SideBarFooter = function SideBarFooter({
  className,
  ...props
}: SideBarFooterProps) {
  return (
    <div
      data-slot="side-bar-footer"
      className={classNames("flex shrink-0 flex-col gap-1 p-3", className)}
      {...props}
    />
  );
};

// The ID the group makes for its label, and the way the label tells the group the ID it has:
// this one, or the caller's own, so the group always points at the label in the page.
type SideBarGroupState = {
  ownNameId: string;
  setNameId: (nameId: string | undefined) => void;
};

const SideBarGroupContext = createContext<SideBarGroupState | null>(null);

export type SideBarGroupProps = ComponentProps<"div">;

// Rows that belong together, as a group for a screen reader. A `SideBarGroupLabel` inside it
// names the group.
export const SideBarGroup = function SideBarGroup({
  className,
  ...props
}: SideBarGroupProps) {
  const ownNameId = useId();
  const [nameId, setNameId] = useState<string | undefined>(undefined);
  const group = useMemo(() => ({ ownNameId, setNameId }), [ownNameId]);
  return (
    <SideBarGroupContext value={group}>
      <div
        role="group"
        aria-labelledby={nameId}
        data-slot="side-bar-group"
        className={classNames("flex min-w-0 flex-col", className)}
        {...props}
      />
    </SideBarGroupContext>
  );
};

export type PropsForSideBarGroupLabel = ComponentProps<"div">;

// The name of a group, over its rows, in the label style of the system: small capitals in the
// muted ink, 32 pixels tall, its words on the line of the words of the rows. It names its group
// for a screen reader. Narrowed to marks, it hides from the eye and still names it. A caller's
// own `id` stays, and the group points at it.
export const SideBarGroupLabel = function SideBarGroupLabel({
  id: callerId,
  className,
  ...props
}: PropsForSideBarGroupLabel) {
  const group = useContext(SideBarGroupContext);
  const id = callerId ?? group?.ownNameId;
  useEffect(() => {
    group?.setNameId(id);
    return () => group?.setNameId(undefined);
  }, [group, id]);
  return (
    <div
      id={id}
      data-slot="side-bar-group-label"
      className={classNames(
        textClasses.capitals,
        "flex h-8 shrink-0 items-center px-3 text-muted-ink group-data-narrowed/side-bar:sr-only",
        className,
      )}
      {...props}
    />
  );
};

export type SideBarListProps = ComponentProps<"ul">;

// The rows of a group, as a list, with 4 pixels between two rows.
export const SideBarList = function SideBarList({
  className,
  ...props
}: SideBarListProps) {
  return (
    <ul
      data-slot="side-bar-list"
      className={classNames("flex min-w-0 flex-col gap-1", className)}
      {...props}
    />
  );
};

// An item whose row has an action (`SideBarAction`). The action stands in the box of the count
// at the end of the row, and shows under the pointer, with the focus anywhere in the item and
// while its menu is open; the count gives way to it there. On a touch screen there is no
// pointer to rest on the row, so the action always shows, and the row makes room for both. A
// row with an action and no count keeps the room of the action, so its words never run under
// it. Under the pointer on the action, the row keeps its wash, as one row.
const classesForActionItem = classNames(
  "[&:has(>[data-slot=side-bar-action]):is(:hover,:focus-within)>[data-slot=side-bar-link]_[data-slot=side-bar-end]]:opacity-0",
  "[&:has(>[data-slot=side-bar-action][data-popup-open])>[data-slot=side-bar-link]_[data-slot=side-bar-end]]:opacity-0",
  "pointer-coarse:[&:has(>[data-slot=side-bar-action])>[data-slot=side-bar-link]_[data-slot=side-bar-end]]:opacity-100",
  "pointer-coarse:[&:has(>[data-slot=side-bar-action])>[data-slot=side-bar-link]]:pe-10",
  "[&:has(>[data-slot=side-bar-action])>[data-slot=side-bar-link]:not(:has([data-slot=side-bar-end]))]:pe-10",
  "[&:has(>[data-slot=side-bar-action]:is(:hover,[data-popup-open]))>[data-slot=side-bar-link]:not([aria-current=page])]:bg-ink/faint",
  "[&:has(>[data-slot=side-bar-action]:is(:hover,[data-popup-open]))>[data-slot=side-bar-link]]:text-ink",
);

export type SideBarItemProps = ComponentProps<"li">;

// One item of a list: a row, the action at its end where it has one, and the inner list under
// it where it has one. Narrowed to marks, the panel of an inner list hides with its rows. The
// panel and the list take no press themselves, only their rows do, so neither covers the touch
// box of the row that opens them.
export const SideBarItem = function SideBarItem({
  className,
  ...props
}: SideBarItemProps) {
  return (
    <li
      data-slot="side-bar-item"
      className={classNames(
        "group/side-bar-item relative min-w-0 [&_[data-slot=collapsible-content]]:pointer-events-none group-data-narrowed/side-bar:[&_[data-slot=collapsible-content]]:hidden",
        classesForActionItem,
        className,
      )}
      {...props}
    />
  );
};

// A row is 40 pixels tall, with 12 pixels of room at its sides, in the small style at the
// semi-bold weight, in the muted ink. It is a shape with the inner corner, and the body of the
// side bar keeps 12 pixels of room around it, so a wash never fills the side bar from edge to
// edge. Under the pointer it takes the ink on a wash of the ink at 6 percent, and pressed, a
// wash at 10 percent. Rows stand 4 pixels apart, so the touch box of the button, 44 pixels,
// reaches the middle of the room between two rows and never covers the next one. The body of
// the side bar scrolls and an inner list clips, so the focus outline stands inside the edge of
// the row, where nothing cuts it and it never lies over a neighbor. The touch box, the outline
// and the look of a row that can't be used are the button's own. Narrowed to marks, the row is
// a square with its mark alone in its middle.
const classesForRow = classNames(
  buttonClasses.touch,
  buttonClasses.focus,
  buttonClasses.disabled,
  "flex h-10 w-full min-w-0 items-center gap-2 rounded-control-in-1 px-3 text-start text-small font-semi-bold text-muted-ink transition-colors duration-motion select-none hover:bg-ink/faint hover:text-ink focus-visible:outline-offset-focus-in-2 active:bg-ink/quiet active:text-ink data-popup-open:bg-ink/faint data-popup-open:text-ink motion-reduce:transition-none group-data-narrowed/side-bar:justify-center group-data-narrowed/side-bar:gap-0 group-data-narrowed/side-bar:px-0 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
);

// The large row of the head and the foot: 48 pixels tall, for a tile or an Avatar of 32 and two
// lines of words. The tile stands 4 pixels from the start, so its middle is the middle of the
// marks of the rows under it, and the column of marks runs straight from the head to the foot.
// Its name is in the ink: it names the tool or the person, and is never quiet. Narrowed to
// marks, it is the tile or the Avatar alone.
const classesForLarge =
  "h-12 gap-3 ps-1 pe-3 text-ink group-data-narrowed/side-bar:ps-0 group-data-narrowed/side-bar:pe-0";

// The current page is a filled shape: a wash of Electric Blue at 10 percent, with its words and
// its mark in the ink of Electric Blue. It is told at one look, and not by color alone: it is
// the one row with a field at rest, and it says so to a screen reader too.
const classesForCurrent =
  "aria-[current=page]:bg-electric-blue-ink/quiet aria-[current=page]:text-electric-blue-ink aria-[current=page]:hover:bg-electric-blue-ink/quiet aria-[current=page]:hover:text-electric-blue-ink aria-[current=page]:active:bg-electric-blue-ink/strong";

// The box at the end of a row, where a count, an action or a chevron stands: 28 pixels, 8 from
// the end of the row, so the three line up down the side bar, whichever a row has.
const classesForEnd =
  "-me-1 ms-auto flex h-7 min-w-7 shrink-0 items-center justify-center group-data-narrowed/side-bar:hidden";

type PropsForRowInside = {
  mark?: ReactNode;
  end?: ReactNode;
  // The second line of a large row.
  detail?: ReactNode;
  // The chevron of a row that opens an inner list, or a menu.
  chevron?: "list" | "menu";
  children?: ReactNode;
};

// What a row holds: its mark, its words, and what stands at its end. Narrowed to marks, the
// words stay in the page for a screen reader, unseen, and the end hides. The chevron of an
// inner list points to the end and turns down while the list is open. The chevron of a menu
// points down in the head and up in the foot, toward where its menu opens.
const RowInside = function RowInside({
  mark,
  end,
  detail,
  chevron,
  children,
}: PropsForRowInside) {
  return (
    <Fragment>
      {mark}
      {detail === undefined ? (
        <span
          data-slot="side-bar-words"
          className="min-w-0 flex-1 truncate group-data-narrowed/side-bar:sr-only">
          {children}
        </span>
      ) : (
        <span
          data-slot="side-bar-words"
          className="grid min-w-0 flex-1 group-data-narrowed/side-bar:sr-only">
          <span className="truncate">{children}</span>
          <span className="truncate font-medium text-muted-ink">{detail}</span>
        </span>
      )}
      {end === undefined ? null : (
        <span data-slot="side-bar-end" className={classesForEnd}>
          {end}
        </span>
      )}
      {chevron === undefined ? null : (
        <span data-slot="side-bar-chevron" className={classesForEnd}>
          <IconChevron
            className={
              chevron === "list"
                ? "text-muted-ink transition-transform duration-motion group-aria-expanded/side-bar-row:rotate-90 motion-reduce:transition-none"
                : "rotate-90 text-muted-ink in-data-[slot=side-bar-footer]:-rotate-90"
            }
          />
        </span>
      )}
    </Fragment>
  );
};

// Where the hint of a narrowed row opens: away from the edge of the window.
const sideForHint = {
  left: "right",
  right: "left",
} as const satisfies Record<SideBarSide, SideBarSide>;

export type PropsForSideBarLink = useRender.ComponentProps<"a"> & {
  // A mark of 16 pixels at the start of the row.
  mark?: ReactNode;
  // Something small at the end of the row: a `SideBarCount`.
  end?: ReactNode;
  // The row is the page a person is on.
  isCurrent?: boolean;
};

// A row that is a real link. `isCurrent` marks the page a person is on: it writes
// `aria-current="page"`, and the row takes the field of the current page. In the sheet of a
// phone, a press on it closes the sheet. Narrowed to marks, a Hint shows its words beside it, so
// its words must be plain text. A link of a router passes its element to `render`, such as
// `render={<NextLink href="/color" />}`, so a press moves to the page without loading it again.
export const SideBarLink = function SideBarLink({
  mark,
  end,
  isCurrent = false,
  render,
  className,
  children,
  ...props
}: PropsForSideBarLink) {
  const { isNarrowed, isInSheet, side } = useContext(SideBarPlaceContext);
  const { setOpenOnPhone } = useSideBarState();
  // In the sheet of a phone, the link closes the sheet after the handler of the caller.
  const closesSheet = {
    onClick: () => {
      if (isInSheet) {
        setOpenOnPhone(false);
      }
    },
  };
  // The row is an element, not a function, so Base UI merges the ref of the caller, which the
  // element keeps, with the ref of the hint. `mergeProps` keeps only the last ref, and the hint
  // would lose its row.
  const row = useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(props, closesSheet, {
      "aria-current": isCurrent ? "page" : undefined,
      "className": classNames(classesForRow, classesForCurrent, className),
      "children": (
        <RowInside mark={mark} end={end}>
          {children}
        </RowInside>
      ),
    }),
    state: { slot: "side-bar-link" },
  });
  return (
    <Hint disabled={!isNarrowed}>
      <HintTrigger render={row} />
      <HintContent side={sideForHint[side]}>{children}</HintContent>
    </Hint>
  );
};

export type SideBarButtonProps = ClassNamed<ButtonPrimitive.Props> & {
  // A mark of 16 pixels at the start of the row, or a tile or an Avatar of 32 in a large row.
  mark?: ReactNode;
  // Something small at the end of the row: a `SideBarCount`.
  end?: ReactNode;
  // The large row of the head and the foot, with a second line under its name.
  size?: "default" | "large";
  // The second line of a large row, such as the role of a person.
  detail?: ReactNode;
};

// A row that is a button. It opens an inner list through our Collapsible: pass it to the
// trigger, `<CollapsibleTrigger render={<SideBarButton mark={…} />}>`, and put the
// `SideBarInnerList` in the `CollapsibleContent` beside it, inside one `SideBarItem`. Such a row
// ends with a chevron, which turns down while its list is open. Narrowed to marks, the inner
// list hides, so a press on the row opens the side bar with the list open.
//
// It also opens a Menu, as the trigger of the head or of the foot: `size="large"` with a tile or
// an Avatar as its mark and a `detail` under its name. Such a row ends with the chevron of a
// menu, and keeps its wash while the menu is open. Narrowed to marks, a Hint shows its name.
export const SideBarButton = function SideBarButton({
  mark,
  end,
  size = "default",
  detail,
  className,
  children,
  onClick,
  ...props
}: SideBarButtonProps) {
  const { isNarrowed, side } = useContext(SideBarPlaceContext);
  const { setOpen } = useSideBarState();
  const expanded = props["aria-expanded"];
  const hasMenu = props["aria-haspopup"] === "menu";
  const hasList = expanded !== undefined && !hasMenu;
  const isListOpen = expanded === true || expanded === "true";
  const chevron = hasMenu ? "menu" : hasList ? "list" : undefined;
  return (
    <Hint disabled={!isNarrowed}>
      <HintTrigger
        render={
          <ButtonPrimitive
            className={classNames(
              "group/side-bar-row",
              classesForRow,
              size === "large" ? classesForLarge : "",
              className,
            )}
            onClick={(event) => {
              if (isNarrowed && hasList) {
                setOpen(true);
                if (isListOpen) {
                  return;
                }
              }
              onClick?.(event);
            }}
            {...props}
            // The slot of the row stands after the props, so a trigger that renders the row,
            // such as the one of a Collapsible or a Menu, never names it with its own.
            data-slot="side-bar-button"
            data-size={size}
          />
        }>
        <RowInside mark={mark} end={end} detail={detail} chevron={chevron}>
          {children}
        </RowInside>
      </HintTrigger>
      <HintContent side={sideForHint[side]}>{children}</HintContent>
    </Hint>
  );
};

export type SideBarActionProps = ClassNamed<ButtonPrimitive.Props> & {
  // The name of the action for a screen reader, with the row it acts on, such as "More for
  // Studio website".
  label: string;
};

// An action at the end of a row, such as "More" on a project, which opens a Menu: pass it to
// the trigger, `<MenuTrigger render={<SideBarAction label="…" />} />`, beside the
// `SideBarLink` in one `SideBarItem`. It is a square of 28 with the mark of three dots, in the
// box of the count, 8 pixels from the end of the row. It shows under the pointer, with the
// focus and while its menu is open, and always on a touch screen, so it is reachable by the
// keyboard and by touch alike: Tab reaches it after its row. Narrowed to marks, it hides.
export const SideBarAction = function SideBarAction({
  label,
  className,
  ...props
}: SideBarActionProps) {
  return (
    <ButtonPrimitive
      aria-label={label}
      className={classNames(
        buttonClasses.touch,
        buttonClasses.focus,
        buttonClasses.disabled,
        "absolute end-2 top-1.5 flex size-7 items-center justify-center rounded-control-in-2 text-muted-ink opacity-0 transition-[opacity,background-color,color] duration-motion group-focus-within/side-bar-item:opacity-100 group-hover/side-bar-item:opacity-100 group-data-narrowed/side-bar:hidden hover:bg-ink/quiet hover:text-ink focus-visible:outline-offset-focus-in-2 data-popup-open:bg-ink/quiet data-popup-open:text-ink data-popup-open:opacity-100 motion-reduce:transition-none pointer-coarse:opacity-100 [&_svg]:pointer-events-none [&_svg]:size-4",
        className,
      )}
      {...props}
      // After the props, so the trigger of the Menu never names the action with its own slot.
      data-slot="side-bar-action">
      <IconMore />
    </ButtonPrimitive>
  );
};

export type SideBarCountProps = ComponentProps<"span">;

// A count at the end of a row, such as the tasks still open: its number in the small style at
// the semi-bold weight, with figures of one width, in the ink of its row, so it is quiet at
// rest and takes the ink of the current page on its row. It has no field, so a column of
// counts reads as numbers, not as buttons. Say what it counts to a screen reader inside it,
// with a word in `sr-only`.
export const SideBarCount = function SideBarCount({
  className,
  ...props
}: SideBarCountProps) {
  return (
    <span
      data-slot="side-bar-count"
      className={classNames(
        "text-small font-semi-bold tabular-nums",
        className,
      )}
      {...props}
    />
  );
};

export type SideBarInnerListProps = ComponentProps<"ul">;

// The rows under a row: 24 pixels deeper than the rows above, so their words start on the line
// of the words of the row that opens them. A quiet hairline runs down at their start, under the
// middle of the mark of that row. Its rows are `SideBarItem` with a `SideBarLink` each, as in
// any list, and they take no mark.
export const SideBarInnerList = function SideBarInnerList({
  className,
  ...props
}: SideBarInnerListProps) {
  return (
    <ul
      data-slot="side-bar-inner-list"
      className={classNames(
        "pointer-events-none relative flex min-w-0 flex-col gap-1 py-1 ps-6 *:pointer-events-auto before:pointer-events-none before:absolute before:inset-y-1 before:start-5 before:w-px before:bg-line",
        className,
      )}
      {...props}
    />
  );
};
