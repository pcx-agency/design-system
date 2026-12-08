// The people of the sample project, for an example that shows a person. The owner of the brand
// approves the name of a person before a page shows it, so no example makes up a person of its
// own: every page takes its people from here. The roles are those of the sample tool, not the
// work of a person at PCX. No example shows the email address of a person.
export const projectPeople = [
  { name: "Shawqi Hatem", role: "Owner" },
  { name: "Lama Matar", role: "Editor" },
  { name: "Maha Matar", role: "Editor" },
] as const;

// The names alone, in the order of the list, for a line that names a person.
export const ownerName = projectPeople[0].name;
export const editorName = projectPeople[1].name;
export const nextEditorName = projectPeople[2].name;
