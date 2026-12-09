import { Key, KeyGroup } from "@pcx-agency/design-system/components/key";

import { keyShown } from "./key-data";
import type { Platform, Shortcut } from "./key-data";

type PropsForShortcutKeys = {
  shortcut: Shortcut;
  platform?: Platform;
  // The room around the keys, as classes, where an example sets it.
  className?: string;
};

// The keys of a shortcut for one keyboard: a key alone where the shortcut has one key, and a
// group of keys where it has more. Every example of the page draws its keys here, so a sign
// is always drawn by the Key, with its name.
export const ShortcutKeys = function ShortcutKeys({
  shortcut,
  platform = "mac",
  className,
}: PropsForShortcutKeys) {
  const keys = shortcut.keys.map((name) => {
    const shown = keyShown(name, platform);
    const room = shortcut.keys.length === 1 ? className : undefined;
    return "sign" in shown ? (
      <Key key={name} sign={shown.sign} className={room} />
    ) : (
      <Key key={name} className={room}>
        {shown.text}
      </Key>
    );
  });
  if (keys.length === 1) {
    return keys[0];
  }
  return <KeyGroup className={className}>{keys}</KeyGroup>;
};
