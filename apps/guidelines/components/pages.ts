// The pages of the guidelines, in the two halves of the website. The brand half holds the
// guidelines of the brand. The system half holds what a project builds with. A half with one
// page is linked by the name of that page, and a half with more opens a menu.
export const halves = [
  {
    key: "brand",
    name: "Brand",
    pages: [
      { path: "/brand-core", name: "Brand core" },
      { path: "/logo", name: "Logo" },
      { path: "/color", name: "Color" },
      { path: "/typography", name: "Typography" },
      { path: "/layout", name: "Layout" },
      { path: "/devices", name: "Devices" },
      { path: "/iconography", name: "Iconography" },
      { path: "/illustration", name: "Illustration" },
      { path: "/cinematic", name: "Cinematic" },
      { path: "/files", name: "Files" },
    ],
  },
  {
    key: "system",
    name: "System",
    pages: [
      { path: "/components", name: "Components" },
      { path: "/accessibility", name: "Accessibility" },
      { path: "/contributing", name: "Contributing" },
      { path: "/migration", name: "Migration" },
      { path: "/claude-code", name: "Claude Code" },
    ],
  },
] as const;

export type PagePath = (typeof halves)[number]["pages"][number]["path"];

// A section of a page, as the bar links it.
export type PageLink = { id: string; name: string };
