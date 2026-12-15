// The section of a long page a person is in, for the links of the bar. The observer tells only
// of the sections that entered the band at the top of the window or left it, never of one that
// stays in it, so the links keep the sections in the band from one change to the next.
export type ChangeInBand = { id: string; isInBand: boolean };

// Of the sections in the band, the last in the order of the page is the one a person is in: its
// top passed the line last. With none in the band, the place stays where it was.
export const sectionInView = function sectionInView(
  order: readonly string[],
  inBand: Set<string>,
  changes: readonly ChangeInBand[],
  previous: string | undefined,
): string | undefined {
  for (const { id, isInBand } of changes) {
    if (isInBand) inBand.add(id);
    else inBand.delete(id);
  }
  return order.findLast((id) => inBand.has(id)) ?? previous;
};
