import { toastMeasures as measures } from "@pcx-agency/design-system/measures/toast";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the toast already follows. The owner sets the rules.
export const ToastRules = function ToastRules() {
  const { width, edge, stack, motion, timeout, limit } = measures;
  const rules = [
    "An app places one Toaster, once, and sends a toast from anywhere with toast, toast.success, toast.warning or toast.error. The toasts are drawn by Sonner, the package ShadCN uses.",
    "A toast names its status by its sign, in a small tile in a tint of the color of the status, and by a word a screen reader hears, never by its color alone. A toast under way shows the spinner in a tile of Electric Blue, the color of what is active.",
    `The toasts stand in the bottom corner, ${edge} pixels from the edges and clear of the home bar. A toast is ${width} pixels wide, and on a phone it spans the window.`,
    `Several toasts stand as one stack, the newest in front, each older one ${stack} pixels higher. ${inWords(limit)} show at once, and an older one waits hidden.`,
    `A toast closes after ${timeout} milliseconds, and a toast with an action stays until a person closes it. The time stands still under the pointer and while the keyboard is in the toasts.`,
    `A toast comes in, moves and goes in ${motion} milliseconds, and only appears and goes with reduced motion. A swipe down or to the end closes it.`,
    "A screen reader hears each new toast once: an error at once, and any other toast when there is a pause. It reads the status and the title, the description, the action, then the close button.",
    "F6 brings the focus to the toasts and opens the stack, and Tab moves through the toasts and their buttons, the action before the close button. The stack stays open while the keyboard is in it. Escape closes the toast in focus. As a toast in focus goes, the focus moves to the toast beside it, or back to where it was.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the toast already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
