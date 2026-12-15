import { color } from "@pcx.agency/design-system/color";

import { Section } from "./section";

export const ContrastPairs = function ContrastPairs() {
  return (
    <Section
      id="contrast-pairs"
      title="Contrast pairs"
      text="Each pair is measured against WCAG. AA is the floor for text.">
      {color.pairs.groups.map((group, index) => (
        <div
          key={group.key}
          className={index === 0 ? "" : "mt-10 dash-top pt-5"}>
          <h3 className="label">{group.name}</h3>
          <ul className="mt-4 grid grid-cols-4 gap-x-4 gap-y-8 max-phone:grid-cols-2 max-phone:gap-x-3 max-phone:gap-y-6">
            {group.pairs.map((pair) => (
              <li key={`${pair.text.token} ${pair.ground.token}`}>
                <div
                  className="font-semibold relative flex aspect-[5/4] items-end rounded-field px-[18px] py-3.5 text-[56px] leading-none tracking-[-0.04em] inner-ring max-tablet:text-[44px] max-phone:text-[40px]"
                  style={{
                    backgroundColor: pair.ground.css,
                    color: pair.text.css,
                  }}>
                  {/* The tag sits one step of 16 pixels inside the corner of the field, so it takes
                      the nested corner. */}
                  <span className="absolute top-4 right-4 rounded-field-in-4 border border-current/line px-2 py-0.5 text-label">
                    {pair.level}
                  </span>
                  <span aria-hidden="true">Aa</span>
                </div>
                <p className="mt-3.5 text-small text-muted-ink">
                  <strong className="block font-semi-bold text-ink">
                    {pair.text.name}
                  </strong>
                  on {pair.ground.name}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="mt-10 dash-top pt-4 text-body text-pretty text-muted-ink">
        <strong className="font-semi-bold text-ink">
          Deep Tech Purple never carries text on Slate 950.
        </strong>{" "}
        The pair fails the contrast floor, so purple text on dark uses Deep Tech
        Purple 300. On Slate 50, Electric Blue, Digital Pink, and Innovation
        Yellow fail it too, so text there uses a darker step of each. Only pairs
        that pass are shown.
      </p>
    </Section>
  );
};
