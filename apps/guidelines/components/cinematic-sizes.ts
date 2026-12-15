// The number of columns the classes set under a variant, such as "max-phone:", or with none.
const countFor = function countFor(
  classes: string,
  variant: string,
): number | undefined {
  const found = new RegExp(`(?:^|\\s)${variant}grid-cols-(\\d+)(?:\\s|$)`).exec(
    classes,
  )?.[1];
  return found === undefined ? undefined : Number(found);
};

// The share of the window, rounded up, that a picture of a row of this many columns takes.
const share = (count: number) => `${String(Math.ceil(100 / count))}vw`;

// The sizes of a picture of a row, read from the classes of its columns, so the browser asks
// for an image as wide as the picture stands at each width: the whole window on a phone where
// the row is one column. The column of the page is narrower than the window, so the image is
// never too small.
export const sizesFor = function sizesFor(classes: string): string {
  const wide = countFor(classes, "");
  if (wide === undefined) {
    throw new Error(`The classes "${classes}" set no columns.`);
  }
  const tablet = countFor(classes, "max-tablet:") ?? wide;
  const phone = countFor(classes, "max-phone:") ?? tablet;
  return `(max-width: 640px) ${share(phone)}, (max-width: 960px) ${share(tablet)}, ${share(wide)}`;
};
