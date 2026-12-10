"use client";

import { StatesSection } from "./states-section";
import { toastStates, toastsInStates } from "./toast-data";
import { ToastHeld } from "./toast-held";

// The focus outline every part draws from the keyboard, held on the front toast of the open
// picture, as the keyboard would set it.
const focusHeld =
  "[&_[data-sonner-toast][data-index='0']]:outline-(length:--line-strong) [&_[data-sonner-toast][data-index='0']]:outline-offset-focus";

// The two states of the stack, each a toaster held still with the same four toasts: closed, at
// rest, and open, as under the pointer, with the front toast in focus. In both, the oldest of the
// four waits hidden, past the limit.
export const ToastStates = function ToastStates() {
  return (
    <StatesSection
      text="What the stack shows as a person meets it. Each picture is a real toaster, held still, with its time stopped."
      width="full"
      states={toastStates}>
      {(state) =>
        state.key === "closed" ? (
          <ToastHeld toasts={toastsInStates} className="h-40 max-phone:h-52" />
        ) : (
          <ToastHeld
            toasts={toastsInStates}
            isExpanded
            className={`h-100 max-phone:h-136 ${focusHeld}`}
          />
        )
      }
    </StatesSection>
  );
};
