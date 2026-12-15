import { Phone } from "@pcx.agency/design-system/illustration/phone";

// An illustration in use: the opening of a section of a website, at its real size, with a
// large heading and a sentence beside the drawing. The words are placeholders, so the drawing
// is judged in its place and not by what it says. No grid lies under the drawing: the square
// grid of the devices fights the isometric one. On a phone the words stand over the drawing.
export const IllustrationInUse = function IllustrationInUse() {
  return (
    <section id="in-use" className="rule" aria-labelledby="in-use-title">
      <div className="flex h-14 items-center justify-between gap-4 px-frame-padding">
        <h2 id="in-use-title" className="label text-ink">
          In use
        </h2>
        <p className="label max-phone:hidden">The opening of a section</p>
      </div>
      <div className="rule grid grid-cols-2 items-stretch max-tablet:block">
        <div className="flex flex-col justify-center px-frame-padding py-16 max-tablet:pt-10 max-tablet:pb-8">
          {/* The display style is sized by the width of this block, so the heading is as large
              on every screen as the block allows. */}
          <div className="@container max-w-[520px]">
            <h3 className="text-display text-ink">Section heading</h3>
          </div>
          <p className="mt-8 max-w-[26em] text-lead text-muted-ink">
            A sentence of placeholder words stands here, as long as the one that
            opens a section, to show the drawing beside its text.
          </p>
        </div>
        <div className="flex items-center border-l border-line px-frame-padding py-12 max-tablet:border-t max-tablet:border-l-0">
          <Phone
            title="A phone on its platform"
            className="mx-auto max-w-[640px]"
          />
        </div>
      </div>
    </section>
  );
};
