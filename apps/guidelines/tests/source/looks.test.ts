import { strict as assert } from "node:assert";
import { test } from "node:test";

import * as ts from "typescript";

import { valuesApart } from "./values-apart.ts";
import {
  codeFiles,
  lineOf,
  noBreach,
  nodesOf,
  piecesOf,
  sourceText,
  sourceFiles,
  treeOf,
} from "./website.ts";

// The rules the tests of the design system hold for its parts hold for the files of the website
// too: no gradient, glow or shadow, no typed color, and no color of the Tailwind palette typed
// again. They read the strings of the code, where classes and styles stand, and leave out the
// sentences, which may say "no shadow". They also read the stylesheet, without its comments.

// The strings that may hold a class or a style, and each line of the stylesheet.
const codeStrings = [
  ...codeFiles.flatMap(piecesOf).filter((piece) => !piece.isProse),
  ...sourceFiles
    .filter((name) => name.endsWith(".css"))
    .flatMap((file) =>
      // A comment turns to spaces, so each line keeps its number.
      sourceText(file)
        .replaceAll(/\/\*[\s\S]*?\*\//g, (comment) =>
          comment.replaceAll(/[^\n]/g, " "),
        )
        .split("\n")
        .map((text, index) => ({ file, line: index + 1, text })),
    ),
];

// Each match of a pattern in the strings, as a line that names the file, says what was found,
// and says what to do.
const found = function found(pattern: RegExp, instead: string): string[] {
  const global = new RegExp(
    pattern.source,
    `${pattern.flags.replace("g", "")}g`,
  );
  return codeStrings.flatMap(({ file, line, text }) =>
    [...text.matchAll(global)].map(
      ([match]) => `${file}:${line}: "${match.trim()}". ${instead}`,
    ),
  );
};

// The text of a class starts after a space, a quote or the colon of a variant.
const classStart = "(?:^|[\\s\"'`:!(\\[])";

const palette = [
  "slate",
  "gray",
  "zinc",
  "neutral",
  "stone",
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
  "deep-tech-purple",
  "electric-blue",
  "digital-pink",
  "innovation-yellow",
];

// The typed sizes of text that stand today, each with its file and its reason. A size of text
// comes from the type scale of the theme. Each of these is a figure larger than a title and
// smaller than a display, or one sized to its own box, and none of the scale fits it.
const sizesTyped: readonly {
  file: string;
  sizes: readonly string[];
  reason: string;
}[] = [
  {
    file: "components/brand-core-voice.tsx",
    sizes: [
      "text-[clamp(22px,2.4vw,34px)]",
      "text-[clamp(24px,3.2vw,46px)]",
      "text-[clamp(32px,4.5vw,66px)]",
      "text-[clamp(20px,2vw,28px)]",
      "text-[clamp(34px,5.4vw,80px)]",
      "text-[clamp(76px,12.5vw,184px)]",
      "text-[clamp(48px,8vw,104px)]",
    ],
    reason:
      "The Brand core page, which shows each tone at the size it speaks at, from a quiet line to the large words of each speaker.",
  },
  {
    file: "components/brand-core-origin.tsx",
    sizes: [
      "text-[clamp(44px,6vw,92px)]",
      "text-[clamp(34px,4.2vw,62px)]",
      "text-[clamp(26px,3.5vw,52px)]",
      "text-[clamp(120px,14vw,200px)]",
      "text-[clamp(72px,16vw,112px)]",
    ],
    reason:
      "The story of the Brand core page: its date, its two works, its turn and the three letters of the name, each between a title and a display.",
  },
  {
    file: "components/marker-forms.tsx",
    sizes: ["text-[clamp(34px,4.6vw,62px)]"],
    reason:
      "The tight form of the Marker, shown in the large type it is made for, between a title and a display.",
  },
  {
    file: "components/marker-letters.tsx",
    sizes: ["text-[clamp(72px,8vw,120px)]"],
    reason:
      "The square form of the Marker, for one letter as large as it needs to be, on the Marker page and the Typography page.",
  },
  {
    file: "components/type-marker.tsx",
    sizes: ["text-[clamp(34px,4.6vw,62px)]"],
    reason:
      "The tight form of the Marker on the Typography page, at the size of the Marker page, so the two pages match.",
  },
  {
    file: "components/brand-core-architecture.tsx",
    sizes: ["text-[min(24cqi,220px)]", "text-[clamp(24px,2.2vw,32px)]"],
    reason:
      "PCX sized to the width of its panel, and the names under it, a step larger than a heading.",
  },
  {
    file: "components/brand-core-about.tsx",
    sizes: ["text-[clamp(24px,3.2vw,46px)]"],
    reason:
      "The paragraph about PCX, set large over the full width as the one object of its block.",
  },
  {
    file: "components/brand-core-positioning.tsx",
    sizes: ["text-[clamp(22px,3.6vw,52px)]"],
    reason:
      "The positioning line of the Brand core page, set large as its statement.",
  },
  {
    file: "components/brand-core-principles.tsx",
    sizes: ["text-[clamp(30px,4.6vw,68px)]", "text-[clamp(32px,3.6vw,52px)]"],
    reason:
      "The names of the design principles and the large line of the principles, between a title and a display.",
  },
  {
    file: "components/brand-core-values.tsx",
    sizes: ["text-[clamp(34px,4.6vw,68px)]"],
    reason: "The names of the four values, between a title and a display.",
  },
  {
    file: "components/contrast-tile.tsx",
    sizes: ["text-[56px]", "text-[44px]", "text-[40px]"],
    reason:
      "The large letters on the field of each pair and of each status, a step smaller on each narrower window.",
  },
  {
    file: "components/rule-list.tsx",
    sizes: ["text-[0.92em]"],
    reason:
      "A code name in a rule, sized so its small letters stand as tall as the words around it.",
  },
  {
    file: "components/layout-opening.tsx",
    sizes: ["text-[66cqi]"],
    reason:
      "The unit of space in the figure of the opening, sized to the width of its box.",
  },
  {
    file: "components/frame-widths.tsx",
    sizes: ["text-[min(64px,30cqi)]", "text-[min(48px,30cqi)]", "text-[32px]"],
    reason: "The width in the small drawing of a window, sized to the drawing.",
  },
  {
    file: "components/type-weights.tsx",
    sizes: ["text-[56px]", "text-[32cqi]"],
    reason:
      "The read-out of the chosen weight, and the specimen that fills the width of its stage.",
  },
  {
    file: "components/space-steps.tsx",
    sizes: ["text-[56px]"],
    reason:
      "The read-out of the chosen step of space, the size of the read-out of a weight.",
  },
];

// A size of text in square brackets: a class that starts with `text-[`, unless it names a color.
const textSize = /(?<![\w-])text-\[(?!color:|var\()[^\]\s]+\]/g;

test("no file of the website has a gradient, a glow or a shadow", () => {
  const classes = new RegExp(
    `${classStart}(?:shadow(?=[\\s"'\`-]|$)|shadow-|drop-shadow|bg-gradient|bg-linear|bg-radial|bg-conic|(?:from|via|to)-[a-z(\\[#]|blur(?=[\\s"'\`-]|$))\\S*`,
  );
  noBreach([
    ...found(
      classes,
      "Take it out: the brand has no gradient, glow or shadow.",
    ),
    ...found(
      /linear-gradient\(|radial-gradient\(|conic-gradient\(|box-shadow|text-shadow/,
      "Take it out: the brand has no gradient, glow or shadow.",
    ),
  ]);
});

test("no file of the website types a color", () => {
  noBreach([
    ...found(
      /(?<![\w&])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/i,
      "Use a color token of the theme.",
    ),
    ...found(
      /\b(?:rgba?|hsla?|oklch|oklab|lab)\(/,
      "Use a color token of the theme.",
    ),
  ]);
});

test("no file of the website retypes a color of the Tailwind palette", () => {
  noBreach(
    found(
      new RegExp(
        `(?:^|[^a-z])(?:${palette.join("|")})-(?:50|[1-9]00|950)(?!\\d)`,
      ),
      "Use the class of the theme that names the color.",
    ),
  );
});

// Whether a value names a family through a token, as var(--font-sans) does.
const isFamilyToken = function isFamilyToken(value: ts.Node | undefined) {
  return (
    value !== undefined &&
    ts.isStringLiteralLike(value) &&
    value.text.startsWith("var(--font-")
  );
};

// The families a file types in a style, as `fontFamily` in an object, with the name bare or
// quoted, and in an attribute of a drawing, as `fontFamily` or `font-family` on a text of SVG.
// The strings alone don't show them, since the name stands outside them.
const familiesOutsideTokens = function familiesOutsideTokens(
  tree: ts.SourceFile,
): (ts.PropertyAssignment | ts.JsxAttribute)[] {
  return nodesOf(tree).filter(
    (node): node is ts.PropertyAssignment | ts.JsxAttribute => {
      if (ts.isJsxAttribute(node)) {
        const value =
          node.initializer !== undefined && ts.isJsxExpression(node.initializer)
            ? node.initializer.expression
            : node.initializer;
        return (
          /^font-?family$/i.test(node.name.getText()) && !isFamilyToken(value)
        );
      }
      return (
        ts.isPropertyAssignment(node) &&
        (ts.isIdentifier(node.name) || ts.isStringLiteral(node.name)) &&
        node.name.text === "fontFamily" &&
        !isFamilyToken(node.initializer)
      );
    },
  );
};

test("the check of a typed family reads a family in a style and in a drawing", () => {
  const sample = (code: string) =>
    ts.createSourceFile(
      "sample.tsx",
      code,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
  assert.equal(
    familiesOutsideTokens(sample('<p style={{ fontFamily: "Arial" }} />'))
      .length,
    1,
  );
  assert.equal(
    familiesOutsideTokens(sample("const style = { fontFamily: `Arial` };"))
      .length,
    1,
  );
  assert.equal(
    familiesOutsideTokens(sample('const style = { "fontFamily": "Arial" };'))
      .length,
    1,
  );
  assert.equal(
    familiesOutsideTokens(
      sample('const style = { fontFamily: "var(--font-mono)" };'),
    ).length,
    0,
  );
  assert.equal(
    familiesOutsideTokens(sample('<text fontFamily="Arial">PCX</text>')).length,
    1,
  );
  assert.equal(
    familiesOutsideTokens(sample('<text font-family="Arial">PCX</text>'))
      .length,
    1,
  );
  assert.equal(
    familiesOutsideTokens(
      sample('<text fontFamily="var(--font-sans)">PCX</text>'),
    ).length,
    0,
  );
});

// A family and a weight come from the tokens, through `font-sans`, `font-mono`, the weights of the
// theme or a text style. The one place a family is named is the face of Gilroy, which the
// stylesheet of the website declares, because its files stay out of the package.
test("no file of the website types a font", () => {
  const faces = (text: string, file: string) =>
    file === "app/globals.css" && /font-family:\s*"Gilroy";/.test(text);
  noBreach([
    ...found(
      new RegExp(`${classStart}font-\\[`),
      "Use a font utility of the theme, such as font-sans, font-mono or a weight.",
    ),
    ...codeFiles.flatMap((file) =>
      familiesOutsideTokens(treeOf(file)).map(
        (node) =>
          `${file}:${lineOf(node)}: "${node.getText()}". Use var(--font-sans) or var(--font-mono).`,
      ),
    ),
    ...codeStrings
      .filter(
        ({ file, text }) =>
          /font-family\s*[:=](?!\s*["']?(?:var\(--font-|inherit))/.test(text) &&
          !faces(text, file),
      )
      .map(
        ({ file, line, text }) =>
          `${file}:${line}: "${text.trim()}". Use var(--font-sans) or var(--font-mono).`,
      ),
  ]);
});

test("every typed size of text stands on the list, with its reason", () => {
  const breaches = codeStrings.flatMap(({ file, line, text }) =>
    [...text.matchAll(textSize)]
      .filter(
        ([size]) =>
          !sizesTyped.some(
            (known) => known.file === file && known.sizes.includes(size),
          ),
      )
      .map(
        ([size]) =>
          `${file}:${line}: "${size}" types a size of text. Use a size of the type scale, such as text-title or text-display.`,
      ),
  );
  const stale = sizesTyped.flatMap(({ file, sizes }) =>
    sizes
      .filter(
        (size) =>
          !codeStrings.some(
            (piece) =>
              piece.file === file &&
              [...piece.text.matchAll(textSize)].some(
                ([typed]) => typed === size,
              ),
          ),
      )
      .map(
        (size) =>
          `${file}: "${size}" is gone from it. Take it out of sizesTyped in tests/source/looks.test.ts.`,
      ),
  );
  noBreach([...breaches, ...stale]);
});

// What the package names, the website writes by that name: the time of a motion, the offset of
// the focus outline and the strengths of a wash and of a line. A number typed in their place
// would stay behind when the package changes the measure.
const numberForStrength =
  /(?<![\w-])(?:bg|text|border|outline|fill|stroke)-[a-z-]+\/(?:10|16|40)(?![\w-])/;

test("no file of the website types a time, an offset or a strength the package names", () => {
  const strengths = codeStrings.flatMap(({ file, line, text }) =>
    [...text.matchAll(new RegExp(numberForStrength.source, "g"))].map(
      ([match]) =>
        `${file}:${line}: "${match}". Write the name of the strength: quiet, strong or line.`,
    ),
  );
  noBreach([
    ...found(
      /(?<![\w-])duration-\d+(?![\w-])/,
      "Write duration-motion or duration-slide, the times of the package.",
    ),
    ...found(
      /(?<![\w-])outline-offset-3(?![\w-])/,
      "Write outline-offset-focus, the offset of the package.",
    ),
    ...strengths,
  ]);
});

// The class of a token, after its variants: `h-14` in `max-phone:h-14`. A colon inside brackets
// or parentheses belongs to the class or to a variant, never between the two.
const utilityOf = function utilityOf(token: string): string {
  let depth = 0;
  let start = 0;
  for (const [index, character] of [...token].entries()) {
    if (character === "[" || character === "(") {
      depth += 1;
    } else if (character === "]" || character === ")") {
      depth -= 1;
    } else if (character === ":" && depth === 0) {
      start = index + 1;
    }
  }
  return token.slice(start);
};

// The values the classes of a string type, by the rule of the package: a length, a number or a
// calculation in square brackets, as a value or as a breakpoint. A bracket that only passes a
// variable, of Tailwind (`--spacing(4)`) or of a part (`var(--frame-bar)`), types nothing: the
// variables are cut away first, and what is left types a value where it holds a digit or a
// function of math.
const valuesTyped = function valuesTyped(text: string): string[] {
  return text
    .split(/\s+/)
    .filter((token) => token.length > 0)
    .flatMap((token) => {
      const utility = utilityOf(token);
      const variants = token.slice(0, token.length - utility.length);
      const value = /^(?:[\w-]*-)?\[(.*)\](?:\/\S*)?!?$/.exec(utility)?.[1];
      const left = (value ?? "")
        .replace(/var\(--[\w-]+\)/g, "")
        .replace(/--spacing\([\d.]+\)/g, "")
        .replace(/--[\w-]+/g, "");
      const isTyped = /\d|\b(?:calc|min|max|clamp)\(/.test(left);
      const isBreakpoint = /(?:^|:)@?(?:min|max)-\[[^\]]*\d/.test(variants);
      return [
        ...(isTyped ? [utility] : []),
        ...(isBreakpoint ? [variants] : []),
      ];
    });
};

test("the check of a value in square brackets reads it as the package does", () => {
  assert.deepEqual(
    valuesTyped(
      "h-[56px] w-(--frame) p-[var(--room)] max-phone:min-h-[2lh] @max-[440px]:flex grid-cols-[minmax(0,2fr)_auto] data-[state=open]:block p-(--spacing-frame)",
    ),
    [
      "h-[56px]",
      "min-h-[2lh]",
      "@max-[440px]:",
      "grid-cols-[minmax(0,2fr)_auto]",
    ],
  );
});

// A size of text in square brackets stands on sizesTyped, with its reason, so this rule leaves
// it to that list.
const sizeClassForText = /^text-\[(?!color:|var\()/;

test("every value a class types in square brackets stands on the list, with its reason", () => {
  const recorded = new Set(
    valuesApart.flatMap(({ values }) =>
      Object.entries(values).flatMap(([file, typed]) =>
        typed.map((value) => `${file} ${value}`),
      ),
    ),
  );
  const valuesInCode = codeStrings.flatMap(({ file, line, text }) =>
    valuesTyped(text)
      .filter((value) => !sizeClassForText.test(value))
      .map((value) => ({ file, line, value })),
  );
  const seen = new Set(
    valuesInCode.map(({ file, value }) => `${file} ${value}`),
  );
  noBreach([
    ...valuesInCode
      .filter(({ file, value }) => !recorded.has(`${file} ${value}`))
      .map(
        ({ file, line, value }) =>
          `${file}:${line}: "${value}" types a value in square brackets. Use a utility of the theme, such as a step of space, or record it with its reason in tests/source/values-apart.ts.`,
      ),
    ...[...recorded]
      .filter((entry) => !seen.has(entry))
      .map(
        (entry) =>
          `${entry}: the value is gone from the file. Take it out of tests/source/values-apart.ts.`,
      ),
  ]);
});

// The colors CSS names, such as red or white. The theme names every color of the website, so a
// named color in a style, a stylesheet or a bracket stands outside it. The words a style needs
// that are no color, such as transparent and currentColor, are not on the list.
const colorsByName = new Set(
  "aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen".split(
    " ",
  ),
);

// The named colors in a value, each a whole word: "1px solid red" holds red, while "reduce" and
// the name of a token such as deep-tech-purple hold none.
const colorsByNameIn = function colorsByNameIn(value: string): string[] {
  return (value.toLowerCase().match(/[a-z][a-z-]*/g) ?? []).filter((word) =>
    colorsByName.has(word),
  );
};

// The object literals that style an element: the value of a `style` attribute, through a choice
// between two styles too, and an object typed or checked as CSSProperties.
const stylesOf = function stylesOf(
  tree: ts.SourceFile,
): ts.ObjectLiteralExpression[] {
  return nodesOf(tree).filter((node): node is ts.ObjectLiteralExpression => {
    if (!ts.isObjectLiteralExpression(node)) return false;
    let { parent } = node;
    while (
      ts.isParenthesizedExpression(parent) ||
      ts.isConditionalExpression(parent)
    ) {
      ({ parent } = parent);
    }
    if (ts.isJsxExpression(parent)) {
      return (
        ts.isJsxAttribute(parent.parent) &&
        parent.parent.name.getText() === "style"
      );
    }
    if (ts.isAsExpression(parent) || ts.isSatisfiesExpression(parent)) {
      return parent.type.getText().endsWith("CSSProperties");
    }
    return (
      ts.isVariableDeclaration(parent) &&
      parent.type?.getText().endsWith("CSSProperties") === true
    );
  });
};

// The properties of a style that set a size: of type, of a box, of its room or of its place.
const propertyForSize =
  /^(?:fontSize|lineHeight|letterSpacing|(?:min|max)?(?:Width|Height)|width|height|padding\w*|margin\w*|gap|rowGap|columnGap|inset\w*|top|right|bottom|left|borderRadius|border\w*Width)$/;

// A value written out in the code, not made from a token or a measure: a number other than
// zero, or a string or a template without parts that holds a digit.
const isWrittenOut = function isWrittenOut(value: ts.Expression): boolean {
  if (ts.isNumericLiteral(value)) return value.text !== "0";
  if (
    ts.isPrefixUnaryExpression(value) &&
    value.operator === ts.SyntaxKind.MinusToken
  ) {
    return isWrittenOut(value.operand);
  }
  return ts.isStringLiteralLike(value) && /\d/.test(value.text);
};

// What a style may hold, each with its file and its reason.
const stylesApart: Record<string, string> = {
  'app/opengraph-image.tsx width: "100%"':
    "The image of a shared link is drawn from styles alone, with no stylesheet, and its frame fills the image.",
  'app/opengraph-image.tsx height: "100%"':
    "The image of a shared link is drawn from styles alone, with no stylesheet, and its frame fills the image.",
  "components/brand-core-highlighters.tsx fontSize: 40":
    "The size of an em on a pen of the drawing, in its own units: the float of the pens rises by 0.14em, so it moves by the same share of the drawing at every size.",
};

// The size or the named color a style writes out, as a line that names the file and the place.
const breachesInStyles = function breachesInStyles(
  file: string,
  tree: ts.SourceFile,
): string[] {
  return stylesOf(tree).flatMap((style) =>
    style.properties.flatMap((property) => {
      if (!ts.isPropertyAssignment(property)) return [];
      const name = property.name.getText().replaceAll(/["']/g, "");
      const text = property.getText().replaceAll(/\s+/g, " ");
      const value = property.initializer;
      const colors = ts.isStringLiteralLike(value)
        ? colorsByNameIn(value.text)
        : [];
      return [
        ...(propertyForSize.test(name) &&
        isWrittenOut(value) &&
        !(`${file} ${text}` in stylesApart)
          ? [
              `${file}:${lineOf(property)}: "${text}" writes out a size. Use a size of the theme through its variable, or record it with its reason in stylesApart.`,
            ]
          : []),
        ...colors.map(
          (color) =>
            `${file}:${lineOf(property)}: "${text}" names the color ${color}. Use a color token of the theme.`,
        ),
      ];
    }),
  );
};

test("the check of a style reads a written size and a named color", () => {
  const sample = (code: string) =>
    breachesInStyles(
      "sample.tsx",
      ts.createSourceFile(
        "sample.tsx",
        code,
        ts.ScriptTarget.Latest,
        true,
        ts.ScriptKind.TSX,
      ),
    ).length;
  assert.equal(sample('<p style={{ fontSize: 14, color: "red" }} />'), 2);
  assert.equal(sample('<p style={isOn ? { width: "200px" } : {}} />'), 1);
  assert.equal(
    sample(
      'const box: CSSProperties = { padding: "4px", border: "1px solid black" };',
    ),
    2,
  );
  assert.equal(
    sample(
      '<p style={{ width: `${size}px`, height: measure, color: "var(--color-ink)", flexBasis: 0 }} />',
    ),
    0,
  );
  assert.equal(sample('const data = { width: 1200, color: "red" };'), 0);
});

test("no style of the website writes out a size or names a color", () => {
  const recorded = Object.keys(stylesApart);
  const written = codeFiles.flatMap((file) =>
    stylesOf(treeOf(file)).flatMap((style) =>
      style.properties.map(
        (property) => `${file} ${property.getText().replaceAll(/\s+/g, " ")}`,
      ),
    ),
  );
  noBreach([
    ...codeFiles.flatMap((file) => breachesInStyles(file, treeOf(file))),
    ...recorded
      .filter((entry) => !written.includes(entry))
      .map(
        (entry) =>
          `${entry}: the style is gone. Take it out of stylesApart in tests/source/looks.test.ts.`,
      ),
  ]);
});

// The properties of a stylesheet that set a size, as the properties of a style above.
const declarationForSize =
  /(?<![\w-])(?:font-size|line-height|letter-spacing|(?:min-|max-)?(?:width|height)|padding(?:-[a-z-]+)?|margin(?:-[a-z-]+)?|(?:row-|column-)?gap|inset(?:-[a-z-]+)?|top|right|bottom|left|border-radius|border(?:-[a-z]+)?-width)\s*:\s*([^;{}]+)/g;

test("no stylesheet of the website writes out a size or names a color", () => {
  const lines = codeStrings.filter(({ file }) => file.endsWith(".css"));
  noBreach([
    // A variable of the theme, such as --text-title, defines a token: it stands outside the rule.
    ...lines
      .filter(({ text }) => !/^\s*--/.test(text))
      .flatMap(({ file, line, text }) =>
        [...text.matchAll(declarationForSize)]
          .filter(([, value = ""]) => {
            const left = value.replaceAll(/var\(--[\w-]+(?:,[^)]*)?\)/g, "");
            return /\d/.test(left) && !/^\s*0\s*$/.test(left);
          })
          .map(
            ([declaration]) =>
              `${file}:${line}: "${declaration.trim()}" writes out a size. Use a size of the theme through its variable.`,
          ),
      ),
    ...lines.flatMap(({ file, line, text }) =>
      [...text.matchAll(/(?<![\w-])[a-z-]+\s*:\s*([^;{}]+)/g)].flatMap(
        ([declaration, value = ""]) =>
          colorsByNameIn(value).map(
            (color) =>
              `${file}:${line}: "${declaration.trim()}" names the color ${color}. Use a color token of the theme.`,
          ),
      ),
    ),
  ]);
});

// The theme takes out the sizes of text of Tailwind and its white and black, so a class that
// names one of them draws nothing at all. A color or a value in square brackets that names a
// color stands outside the theme too.
test("no class names a size of text, a white or a black of Tailwind, or a named color", () => {
  noBreach([
    ...found(
      new RegExp(
        `${classStart}text-(?:xs|sm|base|lg|xl|[2-9]xl)(?:/\\S+)?(?![\\w-])`,
      ),
      "The theme has no such size. Use a size of the type scale, such as text-body or text-small.",
    ),
    ...found(
      new RegExp(
        `${classStart}-?[a-z-]*(?:text|bg|border|fill|stroke|outline|ring|decoration|divide|caret|accent|placeholder|from|via|to|shadow)-(?:white|black)(?:/\\S+)?(?![\\w-])`,
      ),
      "The theme has no white or black. Use a color token, such as bg-ground or text-ink.",
    ),
    ...codeStrings.flatMap(({ file, line, text }) =>
      [...text.matchAll(/\[[^\]\s]*\]/g)].flatMap(([bracket]) =>
        colorsByNameIn(bracket).map(
          (color) =>
            `${file}:${line}: "${bracket}" names the color ${color}. Use a color token of the theme.`,
        ),
      ),
    ),
  ]);
});
