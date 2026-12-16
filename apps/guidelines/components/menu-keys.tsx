import { Key, KeyGroup } from "@pcx.agency/design-system/components/key";
import type { KeySign } from "@pcx.agency/design-system/components/key";
import { MenuShortcut } from "@pcx.agency/design-system/components/menu";

// The signs a shortcut written in glyphs holds, each with the key the Key part draws for it.
const signForGlyph: Record<string, KeySign> = {
  "⌘": "command",
  "⇧": "shift",
  "⌫": "backspace",
};

type PropsForMenuKeys = {
  // The shortcut as written in the data of the page, such as "⇧⌘Z".
  keys: string;
  // Classes for the place of the keys in their row.
  className?: string;
};

// A shortcut drawn as Key parts: a sign is drawn by the Key with its name, so it reads the same
// in every browser. One key stands alone, and more keys stand in a group.
export const ShortcutAsKeys = function ShortcutAsKeys({
  keys,
}: Pick<PropsForMenuKeys, "keys">) {
  const parts = Array.from(keys).map((glyph, position) => {
    const sign = signForGlyph[glyph];
    return sign === undefined ? (
      <Key key={`${glyph}-${position}`}>{glyph}</Key>
    ) : (
      <Key key={`${glyph}-${position}`} sign={sign} />
    );
  });
  const [first] = parts;
  return parts.length === 1 ? first : <KeyGroup>{parts}</KeyGroup>;
};

// The shortcut at the end of a row of a menu, drawn as Key parts.
export const MenuKeys = function MenuKeys({
  keys,
  className,
}: PropsForMenuKeys) {
  return (
    <MenuShortcut className={className}>
      <ShortcutAsKeys keys={keys} />
    </MenuShortcut>
  );
};
