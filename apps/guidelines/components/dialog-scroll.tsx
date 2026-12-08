import { Button } from "@pcx-agency/design-system/components/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@pcx-agency/design-system/components/dialog";
import { dialogMeasures as measures } from "@pcx-agency/design-system/measures/dialog";

import {
  dialogName,
  historyEntries,
  historyMonths,
  historyShown,
  historyWords,
} from "./dialog-data";
import type { HistoryEntry } from "./dialog-data";
import { ScreenHead } from "./screen";
import { Section } from "./section";

type PropsForChange = { entry: HistoryEntry };

// One change of the history: what changed, with who made it under it, and the day at the end,
// on the middle line of the two. It reads the same on the screen and in the dialog.
const Change = function Change({ entry }: PropsForChange) {
  return (
    <li className="flex items-center justify-between gap-6 py-3">
      <div className="min-w-0">
        <p className="text-body text-ink">{entry.change}</p>
        <p className="text-small text-muted-ink">{entry.person}</p>
      </div>
      <span className="shrink-0 text-small text-muted-ink">{entry.date}</span>
    </li>
  );
};

// The history of a project in the sample tool: the screen shows the latest changes, and its
// button opens all of them in a dialog. In the dialog the changes stand under the month they
// fall in, so a long list still reads at a glance. The list is longer than the dialog, so it
// stands in the body, which scrolls between the head and the action. The name of the dialog,
// its close button and its action keep their place, and the page behind it stays where it is.
// The body is kept to 320 pixels here, so it scrolls in a tall window too.
export const DialogScroll = function DialogScroll() {
  return (
    <Section
      id="scroll"
      title="Scroll"
      text={`A dialog is never taller than the window less ${measures.windowRoom} pixels at each edge. A long list goes in its body, which scrolls between the name and the actions, so both stay in reach.`}>
      <ScreenHead
        title={historyWords.heading}
        text={`The latest changes to ${dialogName}. The dialog holds all ${historyEntries.length} of them, month by month.`}>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" color="ink" />}>
            {historyWords.trigger}
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{historyWords.title}</DialogTitle>
              <DialogDescription>{historyWords.description}</DialogDescription>
            </DialogHeader>
            <DialogBody className="max-h-80">
              {historyMonths.map((group) => (
                <section
                  key={group.month}
                  aria-label={group.month}
                  className="not-first:mt-6">
                  <h3 className="pb-1 label">{group.month}</h3>
                  <ul className="dash-between">
                    {group.entries.map((entry) => (
                      <Change key={entry.change} entry={entry} />
                    ))}
                  </ul>
                </section>
              ))}
            </DialogBody>
            <DialogFooter>
              <DialogClose render={<Button />}>{historyWords.done}</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </ScreenHead>
      <ul className="dash-between dash-top">
        {historyEntries.slice(0, historyShown).map((entry) => (
          <Change key={entry.change} entry={entry} />
        ))}
      </ul>
    </Section>
  );
};
