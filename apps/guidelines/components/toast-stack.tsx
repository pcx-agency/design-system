"use client";

import { Badge } from "@pcx-agency/design-system/components/badge";
import { Button } from "@pcx-agency/design-system/components/button";
import { useEffect, useId, useRef, useState } from "react";

import { Row } from "./row";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";
import { pagesToPublish as words, toastForPage } from "./toast-data";
import { toastTo, ToastScreen } from "./toast-held";

type PageKey = (typeof words.pages)[number]["key"];

// The pages of the website, each a draft until it is published. "Publish all" publishes them
// one after another, and each sends its toast as it goes live, so four toasts come in, one
// over the other, and stand as one stack in the corner of the screen.
export const ToastStack = function ToastStack() {
  const id = useId();
  const [live, setLive] = useState<readonly PageKey[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  // A publish still under way when the page goes is dropped with it.
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const publish = function publish() {
    timers.current.forEach(clearTimeout);
    setLive([]);
    timers.current = words.pages.map((page, index) =>
      setTimeout(
        () => {
          setLive((current) => [...current, page.key]);
          toastTo(id, toastForPage(page.name));
        },
        words.pause * (index + 1),
      ),
    );
  };

  return (
    <Section
      id="stack"
      title="Stack"
      text="Several toasts stand as one stack, the newest in front. Hold the pointer on the stack, and it opens into a column.">
      <ul>
        <Row
          width="full"
          name={words.name}
          description={words.description}
          code={words.code}>
          <ToastScreen
            id={id}
            label="Toasts of the pages"
            room="h-36 max-phone:h-48"
            hint={words.hint}>
            <ScreenHead title={words.title} text={words.line}>
              <Button size="small" onClick={publish}>
                {words.publish}
              </Button>
            </ScreenHead>
            <ScreenList>
              {words.pages.map((page) => {
                const isLive = live.includes(page.key);
                return (
                  <ScreenRow key={page.key}>
                    <div className="min-w-0">
                      <p className="text-body font-semi-bold text-ink">
                        {page.name}
                      </p>
                      <p className="mt-0.5 text-small text-pretty text-muted-ink">
                        {page.line}
                      </p>
                    </div>
                    <Badge
                      color={isLive ? "electric-blue" : "ink"}
                      variant={isLive ? "soft" : "outline"}
                      point>
                      {isLive ? words.live : words.draft}
                    </Badge>
                  </ScreenRow>
                );
              })}
            </ScreenList>
          </ToastScreen>
        </Row>
      </ul>
    </Section>
  );
};
