// The people of PCX itself, for the page that tells its story and the words about it. The
// sample project of the examples has people of its own, in project-story.ts, and no example
// takes a person from here. Each person has a full name and the first name a sentence uses.
export const founder = { name: "Shawqi Hatem", first: "Shawqi" } as const;
export const writers = [
  { name: "Lama Matar", first: "Lama" },
  { name: "Maha Matar", first: "Maha" },
] as const;
// The artist of the book, who lived through the war with its writers.
export const artist = { name: "Nour Matar", first: "Nour" } as const;
