import { halves } from "./pages";
import { parts } from "./parts";

export type PageInOrder = { path: string; name: string };

// The pages under an index page: the parts under Components.
const under: Record<string, readonly PageInOrder[]> = {
  "/components": parts.map((part) => ({
    path: `/components/${part.id}`,
    name: part.name,
  })),
};

// Every page of the website in reading order: the pages of the Brand half, then those of the
// System half, each index page followed by the pages under it.
export const pageOrder: readonly PageInOrder[] = halves.flatMap((half) =>
  half.pages.flatMap((page): PageInOrder[] => [
    { path: page.path, name: page.name },
    ...(under[page.path] ?? []),
  ]),
);
