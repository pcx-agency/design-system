// The copy of the Code block: it writes the code to the clipboard and says how it went. It lives
// in a `.ts` file so a test runs it with real inputs, which a `.tsx` file can't do.
//
// A window served without HTTPS has no clipboard, so the copy fails there as one the browser
// refused does, and the button says "Not copied" in both cases. The write starts before the
// first wait, inside the press, as a browser asks of a copy.
export const copyForCodeBlock = async function copyForCodeBlock(
  value: string,
): Promise<"copied" | "failed"> {
  const clipboard = navigator.clipboard as Clipboard | undefined;
  if (clipboard === undefined) return "failed";
  try {
    await clipboard.writeText(value);
    return "copied";
  } catch {
    return "failed";
  }
};
