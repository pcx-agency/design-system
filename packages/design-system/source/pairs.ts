// Which colors may sit together, and the usage ratio. Every color is an alias to a raw token.
// The contrast ratio and the level are computed when the outputs are generated, never typed.

export type Pair = { text: string; ground: string };

export type PairGroup = { key: string; name: string; pairs: readonly Pair[] };

// Text on a ground, in the groups the Color page shows. Each pair must reach WCAG AA for
// normal text. Where a brand code fails on a ground, the first step of its scale that
// passes stands in for it.
export const pairGroups: readonly PairGroup[] = [
  {
    key: "on-brand-colors",
    name: "On brand colors",
    pairs: [
      { text: "{slate.50}", ground: "{deep-tech-purple.900}" },
      { text: "{slate.950}", ground: "{electric-blue.500}" },
      { text: "{slate.950}", ground: "{digital-pink.400}" },
      { text: "{slate.950}", ground: "{innovation-yellow.300}" },
    ],
  },
  {
    key: "on-slate-950",
    name: "On Slate 950",
    pairs: [
      { text: "{deep-tech-purple.300}", ground: "{slate.950}" },
      { text: "{electric-blue.500}", ground: "{slate.950}" },
      { text: "{digital-pink.400}", ground: "{slate.950}" },
      { text: "{innovation-yellow.300}", ground: "{slate.950}" },
    ],
  },
  {
    key: "on-slate-50",
    name: "On Slate 50",
    pairs: [
      { text: "{deep-tech-purple.900}", ground: "{slate.50}" },
      { text: "{electric-blue.600}", ground: "{slate.50}" },
      { text: "{digital-pink.600}", ground: "{slate.50}" },
      { text: "{innovation-yellow.700}", ground: "{slate.50}" },
    ],
  },
  {
    key: "brand-on-brand",
    name: "Brand on brand",
    pairs: [
      { text: "{innovation-yellow.300}", ground: "{deep-tech-purple.900}" },
      { text: "{deep-tech-purple.900}", ground: "{innovation-yellow.300}" },
      { text: "{digital-pink.400}", ground: "{deep-tech-purple.900}" },
      { text: "{deep-tech-purple.900}", ground: "{digital-pink.400}" },
    ],
  },
];

export const pairsAllowed: readonly Pair[] = pairGroups.flatMap(
  (group) => group.pairs,
);

// Pairs that never carry text, because they stay below the floor. Contrast is the same
// both ways, so each pair of brand codes is listed once.
export const pairsRefused: readonly Pair[] = [
  { text: "{deep-tech-purple.900}", ground: "{slate.950}" },
  { text: "{electric-blue.500}", ground: "{slate.50}" },
  { text: "{digital-pink.400}", ground: "{slate.50}" },
  { text: "{innovation-yellow.300}", ground: "{slate.50}" },
  { text: "{electric-blue.500}", ground: "{deep-tech-purple.900}" },
  { text: "{innovation-yellow.300}", ground: "{electric-blue.500}" },
  { text: "{innovation-yellow.300}", ground: "{digital-pink.400}" },
  { text: "{digital-pink.400}", ground: "{electric-blue.500}" },
];

export type Share = {
  name: string;
  share: number;
  // A raw token, or the name of a role when the share follows the theme.
  color: string;
};

// The share of each color in a typical view, in percent. Proposed, not accepted yet.
export const usageRatio: readonly Share[] = [
  { name: "Neutrals", share: 70, color: "well" },
  { name: "Deep Tech Purple", share: 14, color: "{deep-tech-purple.900}" },
  { name: "Electric Blue", share: 10, color: "{electric-blue.500}" },
  { name: "Digital Pink", share: 4, color: "{digital-pink.400}" },
  { name: "Innovation Yellow", share: 2, color: "{innovation-yellow.300}" },
];
