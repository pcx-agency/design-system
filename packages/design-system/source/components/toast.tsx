"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Toaster as Sonner, toast as sonnerToast } from "sonner";
import type {
  Action,
  ExternalToast,
  ToastT,
  ToasterProps as SonnerProps,
} from "sonner";

import { classNames } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { buttonVariants } from "./button.tsx";
import { IconClose } from "./icons.tsx";
import { closeButtonLook, layerClasses } from "./layer.ts";
import { StatusTile, WaitingTile } from "./status-tile.tsx";
import { toastMeasures as measures } from "./toast-measures.ts";

// What a toast holds, as Sonner takes it, narrowed to what this system draws: a description
// under the title and one action, with the ID, the time, the toaster and the close of Sonner.
export type ToastOptions = Pick<
  ExternalToast,
  "id" | "description" | "duration" | "toasterId" | "onDismiss"
> & {
  // One action, a small button under the words: `{ label, onClick }`. A press closes the
  // toast, unless it calls `event.preventDefault()`.
  action?: Action;
};

// The pieces of a toast, as classes. Sonner draws them, and its own look is off, so every
// class here is the system's.
const pieces = {
  // A toast is the panel of the Menu on the solid ground, so the toasts behind it in the stack
  // never show through. It is padded 20 pixels, and 60 at the start, where the tile stands. It
  // is a stop of the keyboard, with the focus outline of the button. In the closed stack, the
  // toasts behind the front one show only their edge: their insides are hidden, as Sonner's
  // own look hides them.
  toast: classNames(
    layerClasses.panel,
    "bg-ground backdrop-blur-none",
    buttonClasses.focus,
    "outline-solid outline-0 flex w-(--width) flex-col items-start gap-4 p-5 ps-15 text-ink data-[expanded=false]:data-[front=false]:*:opacity-0",
  ),
  // The tile stands in the top start corner, on the first line of the title.
  icon: "absolute start-5 top-5 flex size-7 items-center justify-center",
  // The words stand beside the tile and are at least as tall as it. The title has a pixel above
  // and below its line of 26, so its first line is as tall as the tile and stands on its middle,
  // with a description or without one, as the title of the Alert does. The description stands
  // close under the title, with no gap. The words keep 32 pixels clear at their end, the title
  // and the description alike, so the close button stands in a column of its own, as the tile
  // does at the start: no word runs under the cross, and the nearest one ends 16 pixels before it.
  content: "flex min-h-7 min-w-0 flex-col justify-center self-stretch pe-8",
  title: "py-px text-body font-bold text-ink",
  description: "text-small text-pretty text-muted-ink",
};

// The two buttons of a toast, which this part draws itself, after the words.
const buttons = {
  // The action is the small button of the ink in the outline look, under the words.
  actionButton: buttonVariants({
    variant: "outline",
    color: "ink",
    size: "small",
  }),
  // The close button of the layers, in the place of the layers: 12 pixels in from the top and
  // from the end. Its cross stands on the padding of the toast, level with the top of the tile
  // and with the end of the description, and clear above the description.
  closeButton: classNames(buttonVariants(closeButtonLook), layerClasses.close),
};

export type ToastButtonsProps = {
  // The action of the toast, if it has one.
  action?: Action;
  // Closes the toast, and says whether its action did it.
  close: (isAction: boolean) => void;
};

// The action and the close button of a toast, in Sonner's place for an action, so they come
// after the words: a screen reader and Tab meet the status and the title, the description, the
// action, then the close button, which still stands in the top end corner. Sonner draws its own
// close button before the title, so its own is off. A press of the action closes the toast,
// unless the action calls `event.preventDefault()`, as in Sonner.
const ToastButtons = function ToastButtons({
  action,
  close,
}: ToastButtonsProps) {
  return (
    <Fragment>
      {action ? (
        <button
          type="button"
          data-slot="toast-action"
          data-button
          data-action
          className={buttons.actionButton}
          onClick={(event) => {
            action.onClick(event);
            if (!event.defaultPrevented) {
              close(true);
            }
          }}>
          {action.label}
        </button>
      ) : null}
      <button
        type="button"
        data-slot="toast-close"
        data-close-button
        aria-label="Close toast"
        className={buttons.closeButton}
        onClick={() => {
          close(false);
        }}>
        <IconClose />
      </button>
    </Fragment>
  );
};

// Closes the toast with this ID, once Sonner has given one.
const closeById = function closeById(id: string | number | undefined) {
  if (id !== undefined) {
    sonnerToast.dismiss(id);
  }
};

// The rule of this part over Sonner: a toast with an action never closes on its own, because
// a person may need longer to reach the action. A caller who sets the time keeps their own.
const settled = function settled(options: ToastOptions = {}): ExternalToast {
  const isKept = options.action !== undefined && options.duration === undefined;
  return isKept ? { ...options, duration: Number.POSITIVE_INFINITY } : options;
};

type Send = (
  title: string,
  options?: ExternalToast,
) => ReturnType<typeof sonnerToast.success>;

// One way of sending, with the rule above and the buttons of the part. A press of the action
// closes the toast as Sonner's own action does, without `onDismiss`.
const sendingOf = function sendingOf(deliver: Send) {
  return function send(title: string, options: ToastOptions = {}) {
    let isActed = false;
    const { action, onDismiss } = options;
    const id = deliver(title, {
      ...settled(options),
      action: (
        <ToastButtons
          action={action}
          close={(isAction) => {
            isActed = isAction;
            closeById(id);
          }}
        />
      ),
      onDismiss:
        onDismiss &&
        ((closed) => {
          if (!isActed) {
            onDismiss(closed);
          }
        }),
    });
    return id;
  };
};

type PromiseArguments<Data> = Parameters<typeof sonnerToast.promise<Data>>;

// What `toast.promise` takes: Sonner's words for the work under way, its success and its
// error, with the time and the toaster. The words under way are needed: the toast that waits
// is the one that turns, and it holds the close button.
export type ToastPromiseOptions<Data> = Omit<
  NonNullable<PromiseArguments<Data>[1]>,
  "action" | "loading"
> & {
  loading: ReactNode;
};

// The ID Sonner gives a promise, which it returns as an object with `unwrap`.
const sentId = function sentId(sent: ReturnType<typeof sonnerToast.promise>) {
  const value: unknown = sent.valueOf();
  return typeof value === "string" || typeof value === "number"
    ? value
    : undefined;
};

// Sonner's own promise, with the close button of the part. Sonner shows no close button while
// the work is under way, and the components sheet hides this one then too.
const promise = function promise<Data>(
  work: PromiseArguments<Data>[0],
  options: ToastPromiseOptions<Data>,
) {
  const sent = sonnerToast.promise(work, {
    ...options,
    action: (
      <ToastButtons
        close={() => {
          closeById(sentId(sent));
        }}
      />
    ),
  });
  return sent;
};

// What a caller sends toasts with, from anywhere, also outside React, as with Sonner: `toast`
// sends a note, and `toast.success`, `toast.warning` and `toast.error` the other statuses. Each
// takes a title and its options, and returns the ID of the toast, which `toast.dismiss` takes
// to close it. `toast.promise` is Sonner's own: one toast that waits with the spinner, then
// turns into a success or an error as the work ends.
export const toast = Object.assign(sendingOf(sonnerToast.info), {
  success: sendingOf(sonnerToast.success),
  warning: sendingOf(sonnerToast.warning),
  error: sendingOf(sonnerToast.error),
  promise,
  dismiss: sonnerToast.dismiss,
});

// The marks Sonner draws for each type, in place of its own: the tile of the status, the one
// the Alert draws, so a status is one small tile in a tint of its color on both. Sonner names
// the note "info". A toast under way takes the tile of work under way, with the spinner.
const icons: SonnerProps["icons"] = {
  info: <StatusTile status="note" />,
  success: <StatusTile status="success" />,
  warning: <StatusTile status="warning" />,
  error: <StatusTile status="error" />,
  loading: <WaitingTile />,
};

// The toasts of the list, while the list itself holds the focus, as after F6: each shows the
// focus outline, so the keyboard always shows where it is.
const listClasses =
  "focus-visible:*:outline-(length:--line-strong) focus-visible:*:outline-offset-focus";

// The width of a toast, and at most the room it stands in.
const width = `min(${String(measures.width)}px, 100%)`;

// The app's toaster stands 16 pixels from the edges of the window, and clear of the home bar.
const edge = {
  top: measures.edge,
  right: measures.edge,
  left: measures.edge,
  bottom: `calc(${String(measures.edge)}px + env(safe-area-inset-bottom))`,
};

// F6 brings the focus to the toasts of the app's toaster and opens the stack.
const hotkey = ["F6"];

// Escape closes the toast in focus with its own close button, so it goes as it does for a
// press. A key held down closes one toast, not the whole stack: the repeats of the key are left
// alone. A toast under way has no close button to press, so Escape leaves it too.
const closeOnEscape = function closeOnEscape(event: KeyboardEvent) {
  const isFirstPress = event.key === "Escape" && !event.repeat;
  if (!isFirstPress || !(event.target instanceof HTMLElement)) {
    return;
  }
  event.target
    .closest('[data-sonner-toast]:not([data-type="loading"])')
    ?.querySelector<HTMLElement>("[data-close-button]")
    ?.click();
};

// The toast beside one that goes, if it stays.
const besideOf = function besideOf(item: HTMLElement) {
  return [item.nextElementSibling, item.previousElementSibling].find(
    (element): element is HTMLElement =>
      element instanceof HTMLElement && element.dataset.removed === "false",
  );
};

// Sonner keeps the element the focus came from as it enters the toasts, and gives the focus
// back to it as soon as the focus leaves them, by Tab too. So Tab past the last toast went back
// to the element before the toasts, and a keyboard could never get past a toast that stays.
// Sonner reads where the focus came from after the region does, so the region takes it out of
// the event: Sonner then keeps nothing, and Tab goes on through the page. The region keeps it
// itself, for the toast that goes.
const hideOrigin = function hideOrigin(event: FocusEvent) {
  Object.defineProperty(event, "relatedTarget", { value: null });
};

// The keyboard in the toasts of one region. Sonner opens the stack only under the pointer, and
// lets the focus fall to the top of the page when the toast in focus goes. So this follows the
// region. It says whether the keyboard is in the toasts, so the stack opens for it as for the
// pointer and no toast in focus hides behind another. And as a toast in focus goes, by a press,
// by Escape or by its time, it moves the focus to the toast beside it, or back to where it was
// before the toasts. It returns what stops it.
const followKeyboard = function followKeyboard(
  region: HTMLElement,
  setHasKeyboard: (value: boolean) => void,
) {
  let origin: HTMLElement | null = null;

  const onFocusIn = function onFocusIn(event: FocusEvent) {
    const { relatedTarget } = event;
    if (
      relatedTarget instanceof HTMLElement &&
      !region.contains(relatedTarget)
    ) {
      origin = relatedTarget;
      hideOrigin(event);
    }
    setHasKeyboard(region.querySelector(":focus-visible") !== null);
  };

  const onFocusOut = function onFocusOut({ relatedTarget }: FocusEvent) {
    if (!(relatedTarget instanceof Node) || !region.contains(relatedTarget)) {
      setHasKeyboard(false);
    }
  };

  // Sonner marks a toast that goes with `data-removed`, a moment before it takes it away.
  const observer = new MutationObserver((records) => {
    for (const { target } of records) {
      const isLeaving =
        target instanceof HTMLElement &&
        target.dataset.removed === "true" &&
        target.contains(document.activeElement);
      if (isLeaving) {
        (besideOf(target) ?? origin)?.focus();
      }
    }
  });
  observer.observe(region, {
    attributes: true,
    attributeFilter: ["data-removed"],
    subtree: true,
  });
  region.addEventListener("keydown", closeOnEscape);
  region.addEventListener("focusin", onFocusIn);
  region.addEventListener("focusout", onFocusOut);

  return function stop() {
    observer.disconnect();
    region.removeEventListener("keydown", closeOnEscape);
    region.removeEventListener("focusin", onFocusIn);
    region.removeEventListener("focusout", onFocusOut);
  };
};

// The toasts of one toaster that Sonner still shows, with all they hold.
const toastsOf = function toastsOf(toasterId: string | undefined) {
  return sonnerToast
    .getToasts()
    .filter(
      (each): each is ToastT =>
        !("dismiss" in each) && each.toasterId === toasterId,
    );
};

// The ways of sending a toast again, by its status. A toast with no status goes as a note does.
const resenders = {
  info: sonnerToast.info,
  success: sonnerToast.success,
  warning: sonnerToast.warning,
  error: sonnerToast.error,
};

// Sends a toast again, in place, by its ID, with only its time changed. Sonner keeps all else.
const resend = function resend(each: ToastT, duration: number | undefined) {
  const type = each.type ?? "info";
  const deliver =
    type in resenders
      ? resenders[type as keyof typeof resenders]
      : sonnerToast.message;
  deliver(each.title, { id: each.id, duration });
};

// The time of the toasts of one region, which stands still while the keyboard is in them, as
// it does under the pointer. Sonner holds it only under the pointer and after F6, and lets it
// run out under a toast that Tab reached. So as the keyboard comes in, each toast that closes
// on its own is sent again in place with no time, and so is one that comes or ends its work
// while the keyboard is in. As the keyboard leaves, each gets its own time back, in full.
// Sonner shows no change, and a screen reader hears nothing new. It returns what stops it.
const keepTime = function keepTime(
  region: HTMLElement,
  toasterId: string | undefined,
) {
  // The time each held toast had, by its ID.
  const held = new Map<string | number, number | undefined>();
  let isHolding = false;

  const hold = function hold() {
    if (!isHolding) {
      return;
    }
    for (const each of toastsOf(toasterId)) {
      const isTimed =
        each.type !== "loading" && each.duration !== Number.POSITIVE_INFINITY;
      if (isTimed && !held.has(each.id)) {
        held.set(each.id, each.duration);
        resend(each, Number.POSITIVE_INFINITY);
      }
    }
  };

  const release = function release() {
    const shown = new Map(toastsOf(toasterId).map((each) => [each.id, each]));
    for (const [id, duration] of held) {
      const each = shown.get(id);
      if (each) {
        resend(each, duration);
      }
    }
    held.clear();
  };

  const onFocusIn = function onFocusIn() {
    if (!isHolding && region.querySelector(":focus-visible") !== null) {
      isHolding = true;
      hold();
    }
  };

  const onFocusOut = function onFocusOut({ relatedTarget }: FocusEvent) {
    const isLeaving =
      !(relatedTarget instanceof Node) || !region.contains(relatedTarget);
    if (isHolding && isLeaving) {
      isHolding = false;
      release();
    }
  };

  // A toast that comes, or that turns from work under way into its status.
  const observer = new MutationObserver(hold);
  observer.observe(region, {
    childList: true,
    attributes: true,
    attributeFilter: ["data-type"],
    subtree: true,
  });
  region.addEventListener("focusin", onFocusIn);
  region.addEventListener("focusout", onFocusOut);

  return function stop() {
    observer.disconnect();
    region.removeEventListener("focusin", onFocusIn);
    region.removeEventListener("focusout", onFocusOut);
  };
};

// What a screen reader hears of a toast: the word of its status with the title, the
// description and the action, as the toast reads them.
const wordsOf = function wordsOf(item: HTMLElement) {
  const textOf = function textOf(selector: string) {
    const text = item.querySelector(selector)?.textContent ?? "";
    return text.replace(/\s+/g, " ").trim();
  };
  return [
    `${textOf("[data-icon]")} ${textOf("[data-title]")}`.trim(),
    textOf("[data-description]"),
    textOf("[data-action]"),
  ].filter((words) => words !== "");
};

// What a screen reader is told of a toast, at once for an error and at a pause for the rest.
type Line = {
  key: number;
  isUrgent: boolean;
  words: readonly string[];
};

// The voice of the toasts of one region. Sonner's region tells every toast at a pause, an error
// too, so it is turned off, and this tells each toast once in one of two unseen lines of the
// toaster: an error in the urgent one, which a screen reader says at once, and the rest in the
// quiet one, which it says at a pause. A toast is told again only when its words change, as
// when work under way ends, and its words leave the line a moment later, so they are not met
// twice on the page. It returns what stops it.
const voiceOf = function voiceOf(
  region: HTMLElement,
  setLines: (change: (lines: readonly Line[]) => readonly Line[]) => void,
) {
  const told = new WeakMap<HTMLElement, string>();
  const timers = new Set<ReturnType<typeof setTimeout>>();
  let count = 0;

  const tell = function tell() {
    const items = region.querySelectorAll<HTMLElement>("[data-sonner-toast]");
    for (const item of items) {
      const words = wordsOf(item);
      const heard = words.join(" ");
      const isTold = heard === "" || told.get(item) === heard;
      if (item.dataset.removed === "true" || isTold) {
        continue;
      }
      told.set(item, heard);
      count += 1;
      const key = count;
      const isUrgent = item.dataset.type === "error";
      setLines((lines) => [...lines, { key, isUrgent, words }]);
      const timer = setTimeout(() => {
        timers.delete(timer);
        setLines((lines) => lines.filter((line) => line.key !== key));
      }, measures.spoken);
      timers.add(timer);
    }
  };

  region.setAttribute("aria-live", "off");
  const observer = new MutationObserver(tell);
  observer.observe(region, {
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["data-type"],
    subtree: true,
  });

  return function stop() {
    observer.disconnect();
    for (const timer of timers) {
      clearTimeout(timer);
    }
  };
};

// The lines of one voice of the toaster.
const linesOf = function linesOf(lines: readonly Line[], isUrgent: boolean) {
  return lines
    .filter((line) => line.isUrgent === isUrgent)
    .map((line) => (
      <div key={line.key}>
        {line.words.map((words) => (
          <p key={words}>{words}</p>
        ))}
      </div>
    ));
};

export type ToasterProps = {
  // The name of the region of the toasts, which a screen reader says. "Notifications" by
  // default.
  label?: string;
  // A second toaster, which shows only the toasts sent with this `toasterId`. It stands in the
  // bottom end corner of the element that holds it, which needs `relative`, and answers no key.
  id?: string;
  // True to hold the stack open, as under the pointer.
  isExpanded?: boolean;
};

// The place of the toasts: put one in an app, once, and send toasts with `toast`. A toast says
// how something went in a few words, and it goes after 4000 milliseconds, so a person must be
// able to find what it says again elsewhere. The toasts stand as one stack, the newest in
// front, and the stack opens into a column under the pointer, with F6, and while the keyboard is
// in the toasts, and the time stands still while it is open. A screen reader hears a new toast
// once: an error at once, and the rest when there is a pause. Escape closes the toast in focus.
export const Toaster = function Toaster({
  label = "Notifications",
  id,
  isExpanded = false,
}: ToasterProps) {
  const region = useRef<HTMLElement>(null);
  // True while the keyboard is in the toasts.
  const [hasKeyboard, setHasKeyboard] = useState(false);
  // What a screen reader is being told of the toasts.
  const [lines, setLines] = useState<readonly Line[]>([]);
  const isSecond = id !== undefined;

  useEffect(() => {
    const element = region.current;
    if (!element) {
      return undefined;
    }
    const stops = [
      followKeyboard(element, setHasKeyboard),
      keepTime(element, id),
      voiceOf(element, setLines),
    ];
    return function stop() {
      for (const each of stops) {
        each();
      }
    };
  }, [id]);

  // Sonner's own look is off, and its theme only picks Sonner's own colors, so the toasts take
  // the roles of the theme of the page, in both themes. A second toaster stands in its element,
  // with no room around it.
  const style = {
    "--width": width,
    ...(isSecond ? { position: "absolute" } : {}),
  } as CSSProperties;

  return (
    <div data-slot="toaster" className="contents">
      <Sonner
        ref={region}
        id={id}
        theme="light"
        position="bottom-right"
        gap={measures.stack}
        expand={isExpanded || hasKeyboard}
        closeButton={false}
        hotkey={isSecond ? [] : hotkey}
        containerAriaLabel={label}
        customAriaLabel={isSecond ? label : undefined}
        offset={isSecond ? 0 : edge}
        mobileOffset={isSecond ? 0 : edge}
        icons={icons}
        className={listClasses}
        style={style}
        toastOptions={{ unstyled: true, classNames: pieces }}
      />
      <div
        data-slot="toaster-voice"
        role="status"
        aria-live="polite"
        aria-atomic="false"
        className="sr-only">
        {linesOf(lines, false)}
      </div>
      <div
        data-slot="toaster-voice"
        role="alert"
        aria-live="assertive"
        aria-atomic="false"
        className="sr-only">
        {linesOf(lines, true)}
      </div>
    </div>
  );
};
