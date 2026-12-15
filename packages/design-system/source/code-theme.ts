// The code theme of PCX: which color each piece of code takes, as data. Each piece is a role of
// the theme tokens, `code-keyword` and its kin, so the colors come from the brand colors and
// Slate, and a test holds every one to AA on the ground in both themes.
//
// It gives two things from one list. The code block reads `codeTheme`, whose colors are the
// role variables, so its code follows the theme of the page. The generator writes the same
// list with the colors of each theme as two editor themes, in `generated/code-theme-dark.json`
// and `generated/code-theme-light.json`, in the color theme format of VS Code, which Shiki
// reads too.
//
// The scopes are those of the TextMate grammars that VS Code and Shiki share. Where two scopes
// match a piece of code, the longer one wins, so `keyword.operator` takes the punctuation over
// `keyword`. No piece is set in italics or in bold: the code reads in one weight.

export type CodeRole =
  | "code-text"
  | "code-comment"
  | "code-punctuation"
  | "code-keyword"
  | "code-string"
  | "code-function"
  | "code-type"
  | "code-property"
  | "code-constant";

export type CodePiece = {
  // The name an editor shows for the rule.
  name: string;
  role: CodeRole;
  // The utility that draws the role, written out so Tailwind CSS finds it.
  className: string;
  scopes: readonly string[];
};

export const codePieces: readonly CodePiece[] = [
  {
    name: "Text",
    role: "code-text",
    className: "text-code-text",
    scopes: [
      "variable",
      "variable.other",
      "variable.parameter",
      "meta.embedded",
    ],
  },
  {
    name: "Comment",
    role: "code-comment",
    className: "text-code-comment",
    scopes: [
      "comment",
      "punctuation.definition.comment",
      "meta.diff.header",
      "meta.separator",
    ],
  },
  {
    name: "Punctuation",
    role: "code-punctuation",
    className: "text-code-punctuation",
    scopes: [
      "punctuation",
      "keyword.operator",
      "meta.brace",
      "punctuation.definition.tag",
    ],
  },
  {
    name: "Keyword",
    role: "code-keyword",
    className: "text-code-keyword",
    scopes: [
      "keyword",
      "storage",
      "storage.type",
      "storage.modifier",
      "keyword.control",
      "keyword.operator.new",
      "keyword.operator.expression",
      "keyword.control.at-rule",
      "markup.deleted",
    ],
  },
  {
    name: "String",
    role: "code-string",
    className: "text-code-string",
    scopes: [
      "string",
      "string.quoted",
      "string.template",
      "punctuation.definition.string",
      "markup.inline.raw",
    ],
  },
  {
    name: "Function",
    role: "code-function",
    className: "text-code-function",
    scopes: [
      "entity.name.function",
      "support.function",
      "variable.function",
      "entity.name.command",
      "markup.inserted",
    ],
  },
  {
    name: "Type",
    role: "code-type",
    className: "text-code-type",
    scopes: [
      "entity.name.type",
      "entity.name.class",
      "entity.other.inherited-class",
      "support.class",
      "support.type",
      "entity.name.tag",
      "support.class.component",
      "markup.heading",
      "entity.name.section",
    ],
  },
  {
    name: "Property",
    role: "code-property",
    className: "text-code-property",
    scopes: [
      "entity.other.attribute-name",
      "variable.other.property",
      "variable.other.object.property",
      "support.type.property-name",
      "meta.object-literal.key",
      "support.variable.property",
    ],
  },
  {
    name: "Constant",
    role: "code-constant",
    className: "text-code-constant",
    scopes: [
      "constant",
      "constant.numeric",
      "constant.language",
      "constant.character",
      "support.constant",
      "keyword.other.unit",
    ],
  },
];

// The colors of an editor around the code, each a role: the ground, the words, the numbers of
// the lines, the line the cursor stands on, the selection and the cursor.
export const editorRoles = {
  "editor.background": "ground",
  "editor.foreground": "code-text",
  "editorLineNumber.foreground": "muted-ink",
  "editorLineNumber.activeForeground": "ink",
  "editor.lineHighlightBackground": "well",
  "editor.selectionBackground": "selection",
  "editorCursor.foreground": "focus",
} as const;

// An editor theme in the format VS Code reads, from a color for each role. The generator gives
// it the colors of a theme, and the code block gives it the role variables.
export const editorTheme = function editorTheme(
  name: string,
  type: "dark" | "light",
  colorOf: (role: string) => string,
) {
  return {
    $schema: "vscode://schemas/color-theme",
    name,
    type,
    colors: Object.fromEntries(
      Object.entries(editorRoles).map(([key, role]) => [key, colorOf(role)]),
    ),
    tokenColors: codePieces.map((piece) => ({
      name: piece.name,
      scope: [...piece.scopes],
      settings: { foreground: colorOf(piece.role) },
    })),
  };
};

// The theme the code block reads: every color is the variable of its role, so the code takes
// the colors of the theme the page is in, and changes with it.
export const codeTheme = editorTheme(
  "PCX",
  "dark",
  (role) => `var(--role-${role})`,
);

// The utility of each role variable, for a piece of code the highlighter returns.
export const colorClassNames = new Map<string, string>(
  codePieces.map((piece) => [`var(--role-${piece.role})`, piece.className]),
);
