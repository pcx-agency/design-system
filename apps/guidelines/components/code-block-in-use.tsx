import { CodeSnippet } from "./code-snippet";
import { Section, Subheading } from "./section";

const importing = `import {
  ActionsForCodeBlock,
  CodeBlock,
  ContentForCodeBlock,
  CopyButtonForCodeBlock,
  HeaderForCodeBlock,
  LanguageForCodeBlock,
  LineForCodeBlock,
  TitleForCodeBlock,
} from "@pcx.agency/design-system/components/code-block";
import { highlightCode } from "@pcx.agency/design-system/code-highlighter";`;

const using = `export const Sample = async function Sample({ code }: { code: string }) {
  const lines = (await highlightCode(code, "tsx")) ?? code.split("\\n");
  return (
    <CodeBlock>
      <HeaderForCodeBlock>
        <TitleForCodeBlock file="source/components/save.tsx" />
        <LanguageForCodeBlock>tsx</LanguageForCodeBlock>
        <ActionsForCodeBlock>
          <CopyButtonForCodeBlock value={code} label="the save button" />
        </ActionsForCodeBlock>
      </HeaderForCodeBlock>
      <ContentForCodeBlock label="the save button" hasLineNumbers>
        {lines.map((line, index) => (
          <LineForCodeBlock key={index}>{line}</LineForCodeBlock>
        ))}
      </ContentForCodeBlock>
    </CodeBlock>
  );
};`;

// A block of a guide: the command that installs the package, live, then the import and the use
// of the part that makes a block like it.
export const InUseForCodeBlock = function InUseForCodeBlock() {
  return (
    <Section
      id="in-use"
      title="In use"
      text="The steps of a guide in blocks of code, and the code that draws a block of its own. A page highlights its code on the server, so the code reaches the reader in color.">
      <Subheading>A guide to start</Subheading>
      <div className="mt-6 grid gap-4">
        <CodeSnippet
          kind="terminal"
          title="Terminal"
          label="the command that adds the package"
          language="bash"
          code="$ pnpm add --save-exact @pcx.agency/design-system"
        />
        <CodeSnippet
          title="globals.css"
          label="the stylesheet of the page"
          language="css"
          code={`@import "tailwindcss";
@import "@pcx.agency/design-system/theme.css";
@import "@pcx.agency/design-system/fonts.css";
@import "@pcx.agency/design-system/devices.css";
@import "@pcx.agency/design-system/components.css";`}
        />
      </div>
      <Subheading>The import</Subheading>
      <div className="mt-6">
        <CodeSnippet
          title="source/components/sample.tsx"
          label="the import of the code block"
          language="tsx"
          code={importing}
        />
      </div>
      <Subheading>The use</Subheading>
      <div className="mt-6">
        <CodeSnippet
          title="source/components/sample.tsx"
          label="the use of the code block"
          language="tsx"
          hasLineNumbers
          code={using}
        />
      </div>
    </Section>
  );
};
