"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { toast } from "@pcx.agency/design-system/components/toast";
import { useId } from "react";

import { Row } from "./row";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";
import type { ToastMoment } from "./toast-data";
import { statusesWords as words, waitForWork } from "./toast-data";
import { toastTo, ToastScreen } from "./toast-held";

// Sends the toast of a row to the toaster of the screen. The row of the brief waits for some
// work that takes a moment, with one toast that turns into a success when the work ends.
const send = function send(toasterId: string, moment: ToastMoment) {
  if (moment.key !== "loading") {
    toastTo(toasterId, moment.toast);
    return;
  }
  const work = new Promise<void>((resolve) => {
    setTimeout(resolve, waitForWork);
  });
  toast.promise(work, {
    toasterId,
    loading: words.uploading.title,
    description: words.uploading.description,
    success: {
      message: moment.toast.title,
      description: moment.toast.description,
    },
    error: words.failed,
  });
};

// The statuses of a toast as moments of one screen of the sample tool: each row of the project
// has its button, and each button sends its toast to the bottom corner of the screen.
export const ToastStatuses = function ToastStatuses() {
  const id = useId();
  return (
    <Section
      id="statuses"
      title="Statuses"
      text="The four statuses of the system, and a promise for work under way. Press a button of the screen to send its toast.">
      <ul>
        <Row
          width="full"
          name={words.name}
          description={words.description}
          code={words.code}>
          <ToastScreen
            id={id}
            label="Toasts of the project"
            room="h-36 max-phone:h-48"
            hint={words.hint}>
            <ScreenHead title={words.title} text={words.line} />
            <ScreenList>
              {words.moments.map((moment) => (
                <ScreenRow key={moment.key}>
                  <div className="min-w-0">
                    <p className="text-body font-semi-bold text-ink">
                      {moment.name}
                    </p>
                    <p className="mt-0.5 text-small text-pretty text-muted-ink">
                      {moment.line}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    color="ink"
                    size="small"
                    onClick={() => send(id, moment)}>
                    {moment.send}
                  </Button>
                </ScreenRow>
              ))}
            </ScreenList>
          </ToastScreen>
        </Row>
      </ul>
    </Section>
  );
};
