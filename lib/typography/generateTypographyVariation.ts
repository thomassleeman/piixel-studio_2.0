import type { TypographySystem } from "@/types/design-system";
import { CURATED_FONT_PAIRINGS, type FontPairing } from "./font-pairings";

// Use curated font pairings for better typography combinations
const FONT_COMBINATIONS = CURATED_FONT_PAIRINGS;

// Different type scales following design principles
const TYPE_SCALES = [
  // Classic scale (1.25 ratio)
  {
    h1: { fontSize: "3rem", lineHeight: "1.1" },
    h2: { fontSize: "2.25rem", lineHeight: "1.2" },
    h3: { fontSize: "1.875rem", lineHeight: "1.3" },
    h4: { fontSize: "1.5rem", lineHeight: "1.4" },
    h5: { fontSize: "1.25rem", lineHeight: "1.5" },
    h6: { fontSize: "1.125rem", lineHeight: "1.5" },
    body: { fontSize: "1rem", lineHeight: "1.6" },
    caption: { fontSize: "0.875rem", lineHeight: "1.4" },
  },
  // Major third scale (1.25 ratio, different base)
  {
    h1: { fontSize: "2.5rem", lineHeight: "1.2" },
    h2: { fontSize: "2rem", lineHeight: "1.3" },
    h3: { fontSize: "1.6rem", lineHeight: "1.4" },
    h4: { fontSize: "1.28rem", lineHeight: "1.5" },
    h5: { fontSize: "1.024rem", lineHeight: "1.5" },
    h6: { fontSize: "1rem", lineHeight: "1.5" },
    body: { fontSize: "1rem", lineHeight: "1.6" },
    caption: { fontSize: "0.8rem", lineHeight: "1.4" },
  },
  // Perfect fourth scale (1.333 ratio)
  {
    h1: { fontSize: "3.157rem", lineHeight: "1.1" },
    h2: { fontSize: "2.369rem", lineHeight: "1.2" },
    h3: { fontSize: "1.777rem", lineHeight: "1.3" },
    h4: { fontSize: "1.333rem", lineHeight: "1.4" },
    h5: { fontSize: "1rem", lineHeight: "1.5" },
    h6: { fontSize: "0.75rem", lineHeight: "1.5" },
    body: { fontSize: "1rem", lineHeight: "1.6" },
    caption: { fontSize: "0.75rem", lineHeight: "1.4" },
  },
  // Minor third scale (1.2 ratio)
  {
    h1: { fontSize: "2.488rem", lineHeight: "1.2" },
    h2: { fontSize: "2.074rem", lineHeight: "1.2" },
    h3: { fontSize: "1.728rem", lineHeight: "1.3" },
    h4: { fontSize: "1.44rem", lineHeight: "1.4" },
    h5: { fontSize: "1.2rem", lineHeight: "1.5" },
    h6: { fontSize: "1rem", lineHeight: "1.5" },
    body: { fontSize: "1rem", lineHeight: "1.6" },
    caption: { fontSize: "0.833rem", lineHeight: "1.4" },
  },
  // Compact scale
  {
    h1: { fontSize: "2rem", lineHeight: "1.3" },
    h2: { fontSize: "1.75rem", lineHeight: "1.3" },
    h3: { fontSize: "1.5rem", lineHeight: "1.4" },
    h4: { fontSize: "1.25rem", lineHeight: "1.4" },
    h5: { fontSize: "1.125rem", lineHeight: "1.5" },
    h6: { fontSize: "1rem", lineHeight: "1.5" },
    body: { fontSize: "0.875rem", lineHeight: "1.6" },
    caption: { fontSize: "0.75rem", lineHeight: "1.4" },
  },
  // Large scale
  {
    h1: { fontSize: "4rem", lineHeight: "1.1" },
    h2: { fontSize: "3rem", lineHeight: "1.1" },
    h3: { fontSize: "2.25rem", lineHeight: "1.2" },
    h4: { fontSize: "1.875rem", lineHeight: "1.3" },
    h5: { fontSize: "1.5rem", lineHeight: "1.4" },
    h6: { fontSize: "1.25rem", lineHeight: "1.5" },
    body: { fontSize: "1.125rem", lineHeight: "1.6" },
    caption: { fontSize: "1rem", lineHeight: "1.4" },
  },
];

export interface TypographyVariationOptions {
  pinnedFont?: "primary" | "secondary";
  pinnedScale?: boolean;
}

export function generateTypographyVariation(
  currentTypography?: TypographySystem,
  options: TypographyVariationOptions = {}
): TypographySystem {
  // Choose font combination
  let fontCombo;
  if (options.pinnedFont === "primary" && currentTypography) {
    // Find combinations with the same primary font
    const matchingCombos = FONT_COMBINATIONS.filter(
      (combo) => combo.primary === currentTypography.primaryFont
    );
    fontCombo =
      matchingCombos[Math.floor(Math.random() * matchingCombos.length)] ||
      FONT_COMBINATIONS[0];
  } else if (options.pinnedFont === "secondary" && currentTypography) {
    // Find combinations with the same secondary font
    const matchingCombos = FONT_COMBINATIONS.filter(
      (combo) => combo.secondary === currentTypography.secondaryFont
    );
    fontCombo =
      matchingCombos[Math.floor(Math.random() * matchingCombos.length)] ||
      FONT_COMBINATIONS[0];
  } else {
    // Random font combination
    fontCombo =
      FONT_COMBINATIONS[Math.floor(Math.random() * FONT_COMBINATIONS.length)];
  }

  // Choose type scale
  let typeScale;
  if (options.pinnedScale && currentTypography) {
    typeScale = currentTypography.typeScale;
  } else {
    typeScale = TYPE_SCALES[Math.floor(Math.random() * TYPE_SCALES.length)];
  }

  return {
    primaryFont: fontCombo.primary,
    secondaryFont: fontCombo.secondary,
    typeScale,
  };
}

export function getRandomTypographyVariation(): TypographySystem {
  return generateTypographyVariation();
}

