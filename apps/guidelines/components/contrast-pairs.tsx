import { color } from "@pcx-agency/design-system/color";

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
                  className="relative flex aspect-[5/4] items-end rounded-2xl px-[18px] py-3.5 text-[56px] leading-none font-semibold tracking-[-0.04em] inner-ring max-tablet:text-[44px] max-phone:rounded-xl max-phone:text-[40px]"
                  style={{
                    backgroundColor: pair.ground.css,
                    color: pair.text.css,
                  }}>
                  <span className="absolute top-3 right-3 rounded-[5px] border border-current/40 px-[7px] py-0.5 text-[11px]/4 font-semibold tracking-[0.1em]">
                    {pair.level}
                  </span>
                  <span aria-hidden="true">Aa</span>
                </div>
                <p className="mt-3.5 text-sm/5 text-muted-ink">
                  <strong className="block font-semibold text-ink">
                    {pair.text.name}
                  </strong>
                  on {pair.ground.name}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="mt-10 dash-top pt-4 text-[15px] leading-6 text-muted-ink">
        <strong className="font-semibold text-ink">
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
