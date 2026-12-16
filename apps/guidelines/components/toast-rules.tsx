import { toastMeasures as measures } from "@pcx.agency/design-system/measures/toast";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of the toast, in words.
export const ToastRules = function ToastRules() {
  const { width, edge, stack, motion, timeout, limit } = measures;
  const rules = [
    "The caller places one `Toaster` in the app and sends a toast from anywhere, with `toast`, `toast.success`, `toast.warning` or `toast.error`. Work under way takes `toast.promise`, which waits and then says how it ended, and `toast.dismiss` closes a toast from code.",
    `The toasts stand in the bottom corner, ${edge} pixels from the edges and clear of the home bar. A toast is ${width} pixels wide, and on a phone it spans the window.`,
    `Several toasts stand as one stack, the newest in front, each older one ${stack} pixels higher. ${inWords(limit)} show at once, and an older one waits hidden.`,
    "A status is never said by color alone: a mark in a small tile shows it, and a screen reader hears its word. A toast under way shows the Spinner in a tile of Electric Blue, the color of what is active.",
    "A warning takes the ink of its role, as the other statuses do. In the light theme Innovation Yellow is its amber on a beige tile, and in the dark theme it is yellow itself.",
    `A toast closes after ${timeout} milliseconds, and a toast with an action stays until a person closes it. The time stands still under the pointer and while the keyboard is in the toasts.`,
    `A toast comes in, moves and goes in ${motion} milliseconds. With reduced motion it only appears and goes. A swipe down or to the end closes it.`,
    "F6 brings the focus to the toasts and opens the stack, and Tab moves through the toasts and their buttons, the action before the close button. The stack stays open while the keyboard is in it.",
    "Escape closes the toast in focus. As a toast in focus goes, the focus moves to the toast beside it, or back to where it was.",
    "A screen reader hears each new toast once: an error at once, and any other toast when there is a pause. It reads the status and the title, the description, the action, then the close button.",
  ];

  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
