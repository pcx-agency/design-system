"use client";

import type { ToastOptions } from "@pcx.agency/design-system/components/toast";
import { toast, Toaster } from "@pcx.agency/design-system/components/toast";
import { useEffect, useId } from "react";
import type { ReactNode } from "react";

// A toast of an example: its status, its title and the rest of what it holds.
export type ToastInExample = ToastOptions & {
  status: "note" | "success" | "warning" | "error";
  title: string;
};

// The way each status is sent.
const senders = {
  note: toast,
  success: toast.success,
  warning: toast.warning,
  error: toast.error,
} as const;

// Sends a toast of an example to the toaster with the given ID.
export const toastTo = function toastTo(
  toasterId: string,
  { status, title, ...options }: ToastInExample,
) {
  return senders[status](title, { ...options, toasterId });
};

// The room of time before a closed toast of a kept toaster comes back, in milliseconds.
const returnTime = 1200;

// Sends the toasts of a toaster held still, once it stands in the page, the oldest first, so the
// last one stands in front. Each keeps its own ID and no time, so it never closes on its own,
// and a second send changes it in place. They close as the toaster goes. With `isKept`, a toast
// a person closes comes back a moment later, so the toaster is never empty.
export const useToastsHeld = function useToastsHeld(
  toasterId: string,
  toasts: readonly ToastInExample[],
  isKept = false,
) {
  useEffect(() => {
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const ids = toasts.map((_, index) => `${toasterId}-${String(index)}`);
    const send = function send(index: number) {
      const held = toasts[index];
      const id = ids[index];
      if (held === undefined || id === undefined) {
        return;
      }
      toastTo(toasterId, {
        ...held,
        id,
        duration: Number.POSITIVE_INFINITY,
        onDismiss: isKept
          ? () => {
              const timer = setTimeout(() => {
                timers.delete(timer);
                send(index);
              }, returnTime);
              timers.add(timer);
            }
          : undefined,
      });
    };
    for (const index of toasts.keys()) {
      send(index);
    }
    return () => {
      for (const timer of timers) {
        clearTimeout(timer);
      }
      for (const id of ids) {
        toast.dismiss(id);
      }
    };
  }, [toasterId, toasts, isKept]);
};

type PropsForToastHeld = {
  // The toasts of the picture, the oldest first. A list that stays the same between renders.
  toasts: readonly ToastInExample[];
  // True to hold the stack open, as under the pointer.
  isExpanded?: boolean;
  // The height of the box, as classes: the toasts stand in its bottom end corner. It is as
  // wide as a toast.
  className?: string;
};

// A toaster held still for a picture: a second toaster of the part in an inert box, its toasts
// sent once with no time. A screen reader passes it by, and it takes no press and no focus. The
// toasts are real toasts of the part, so the picture is the part itself.
export const ToastHeld = function ToastHeld({
  toasts,
  isExpanded = false,
  className = "",
}: PropsForToastHeld) {
  const id = useId();
  useToastsHeld(id, toasts);
  return (
    <div
      inert
      aria-hidden
      className={`relative isolate w-96 max-w-full ${className}`}>
      <Toaster id={id} isExpanded={isExpanded} label="Picture of toasts" />
    </div>
  );
};

type PropsForToastScreen = {
  // The ID of the toaster of the screen, which its buttons send to.
  id: string;
  // The name of the region of its toasts, which a screen reader says.
  label: string;
  // The height of the room under the rows, as classes: as tall as the closed stack of the
  // tallest toast the screen sends.
  room: string;
  // The sentence in the middle of the room while it holds no toast, which says what comes there.
  hint: string;
  // The screen: its head and its rows.
  children: ReactNode;
};

// A screen of the sample tool with a toaster of its own, as the window of the tool. Its toasts
// come in at the bottom end corner of the screen, in the room under its rows, so they never
// cover the button that sent them, and the stack opens upward over the rows. While the room
// holds no toast, a quiet sentence in its middle says what comes there.
export const ToastScreen = function ToastScreen({
  id,
  label,
  room,
  hint,
  children,
}: PropsForToastScreen) {
  return (
    <div className="group/screen relative isolate w-full">
      {children}
      <div
        className={`flex items-center justify-center dash-top px-6 transition-opacity duration-motion group-has-data-sonner-toast/screen:opacity-0 motion-reduce:transition-none ${room}`}>
        <p className="text-center text-small text-pretty text-muted-ink">
          {hint}
        </p>
      </div>
      <Toaster id={id} label={label} />
    </div>
  );
};
