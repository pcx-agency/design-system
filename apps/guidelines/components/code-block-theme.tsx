import { piecesDescribed, themePieces, ratioInWords } from "./code-block-data";
import type { ThemePiece } from "./code-block-data";
import { CodeSnippet } from "./code-snippet";
import { Row } from "./row";
import { Section, Subheading } from "./section";

type PropsForChip = { theme: "dark" | "light"; utility: string };

// The letters of a piece on the ground of a theme, drawn by the theme itself: the ground and the
// utility of the piece, inside that theme. The letters are a picture, so the shade and the
// ratio of each theme stand in the words of the row.
const Chip = function Chip({ theme, utility }: PropsForChip) {
  return (
    <span
      data-theme={theme}
      className={`flex h-12 w-16 items-center justify-center rounded-control bg-ground text-heading inner-ring ${utility}`}>
      Aa
    </span>
  );
};

// The shade and the ratio of a piece in both themes, in words.
const shadesInWords = function shadesInWords(piece: ThemePiece): string {
  const { dark, light } = piece.themes;
  return `In the dark theme it is ${dark.name}, over ${ratioInWords(dark.ratio)} on the ground, and in the light theme ${light.name}, over ${ratioInWords(light.ratio)}.`;
};

const install = `import { createHighlighter } from "shiki";
import dark from "@pcx.agency/design-system/code-themes/dark";
import light from "@pcx.agency/design-system/code-themes/light";

export const highlighter = await createHighlighter({
  themes: [dark, light],
  langs: ["tsx"],
});`;

// The nine pieces of the theme, each with its color on the ground of the dark theme and of the
// light theme, and the ratio it reaches there. Every shade and every ratio is read from the
// color data of the package, so none is typed.
export const ThemeForCodeBlock = function ThemeForCodeBlock() {
  return (
    <Section
      id="the-theme"
      title="The theme"
      text="Nine pieces of code, each a role of the theme. Every role comes from the brand colors and Slate, so the code follows the theme of the page.">
      <Subheading>The nine pieces</Subheading>
      <ul className="mt-6 dash-between">
        {themePieces.map((piece) => (
          <Row
            key={piece.role}
            width="large"
            name={piece.name}
            description={`${piecesDescribed[piece.role]} ${shadesInWords(piece)}`}
            code={piece.utility}
            isPicture>
            <Chip theme="dark" utility={piece.utility} />
            <Chip theme="light" utility={piece.utility} />
          </Row>
        ))}
      </ul>
      <Subheading>Editor themes</Subheading>
      <p className="mt-4 mb-6 text-reading text-pretty text-muted-ink">
        The same pieces ship as two editor themes,{" "}
        <code className="font-mono text-code text-ink">code-themes/dark</code>{" "}
        and{" "}
        <code className="font-mono text-code text-ink">code-themes/light</code>,
        in the color theme format of VS Code, which Shiki reads too. An editor
        and the website then color code the same way.
      </p>
      <CodeSnippet
        title="highlighter.ts"
        label="the editor themes in Shiki"
        language="typescript"
        code={install}
      />
    </Section>
  );
};
