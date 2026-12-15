"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { useState } from "react";

import { platformWords, shortcutWords, shortcuts } from "./key-data";
import type { Platform } from "./key-data";
import { ShortcutKeys } from "./key-shortcut";
import { Readout } from "./readout";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

// The shortcuts of the studio's tool as a list, each with its keys at the end of its row. A
// button switches the keys between a Mac keyboard and a Windows keyboard: the signs of a Mac
// become words, and each sign carries its name for a screen reader. The keyboard shown is read
// out beside the list.
export const KeyInUse = function KeyInUse() {
  const [platform, setPlatform] = useState<Platform>("mac");
  const other: Platform = platform === "mac" ? "windows" : "mac";

  return (
    <Section
      id="in-use"
      title="In use"
      text="The shortcuts of a project, with the keys at the end of each row. A person on a Windows keyboard reads words where a Mac keyboard has signs."
      head={
        <Readout label={platformWords.label} className="mt-7">
          {platformWords[platform].name}
        </Readout>
      }>
      <ScreenHead title={shortcutWords.title} text={shortcutWords.line}>
        <Button
          variant="outline"
          color="ink"
          size="small"
          onClick={() => setPlatform(other)}>
          {platformWords[platform].action}
        </Button>
      </ScreenHead>
      <ScreenList>
        {shortcuts.map((shortcut) => (
          <ScreenRow key={shortcut.id}>
            <span className="grid min-w-0 gap-1">
              <span className="text-body text-ink">{shortcut.name}</span>
              <span className="text-small text-muted-ink">
                {shortcut.detail}
              </span>
            </span>
            <ShortcutKeys
              shortcut={shortcut}
              platform={platform}
              className="shrink-0"
            />
          </ScreenRow>
        ))}
      </ScreenList>
    </Section>
  );
};
