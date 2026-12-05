// Which colors may sit together, and the usage ratio. Every color is an alias to a raw token.
// The contrast ratio and the level are computed when the outputs are generated, never typed.

export type Pair = { text: string; ground: string };

// Text on a ground. Each one must reach WCAG AA for normal text.
export const pairsAllowed: readonly Pair[] = [
  { text: "{slate.50}", ground: "{deep-tech-purple.900}" },
  { text: "{slate.950}", ground: "{electric-blue.500}" },
  { text: "{slate.950}", ground: "{digital-pink.400}" },
  { text: "{slate.950}", ground: "{innovation-yellow.300}" },
  { text: "{deep-tech-purple.300}", ground: "{slate.950}" },
  { text: "{electric-blue.500}", ground: "{slate.950}" },
  { text: "{digital-pink.400}", ground: "{slate.950}" },
  { text: "{innovation-yellow.300}", ground: "{slate.950}" },
];

// Pairs that never carry text, because they stay below the floor.
export const pairsRefused: readonly Pair[] = [
  { text: "{deep-tech-purple.900}", ground: "{slate.950}" },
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
