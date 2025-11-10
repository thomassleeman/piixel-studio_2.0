/**
 * Curated Google Font Pairings
 *
 * This file contains professionally curated font pairings from Google Fonts.
 * Each pairing includes metadata about use cases, categories, and rationale.
 */

export interface FontPairing {
  primary: string;        // Heading/display font
  secondary: string;      // Body/text font
  category: 'modern' | 'classic' | 'elegant' | 'playful' | 'minimal' | 'bold' | 'editorial';
  useCase: string[];      // e.g., ['corporate', 'tech', 'lifestyle']
  rationale: string;      // Why this pairing works
}

/**
 * Curated font pairings from Google Fonts
 * Ready for expansion with 50+ professional combinations
 */
export const CURATED_FONT_PAIRINGS: FontPairing[] = [
  // Classic Serif + Sans Combinations
  {
    primary: "Playfair Display",
    secondary: "Source Sans Pro",
    category: "elegant",
    useCase: ["editorial", "lifestyle", "luxury"],
    rationale: "Elegant serif with clean, readable sans-serif creates sophisticated contrast"
  },
  {
    primary: "Merriweather",
    secondary: "Open Sans",
    category: "classic",
    useCase: ["blog", "publishing", "educational"],
    rationale: "Highly readable serif paired with versatile sans-serif, excellent for long-form content"
  },
  {
    primary: "Lora",
    secondary: "Lato",
    category: "elegant",
    useCase: ["magazine", "portfolio", "creative"],
    rationale: "Calligraphic serif with humanist sans creates warm, approachable feel"
  },
  {
    primary: "Crimson Text",
    secondary: "Raleway",
    category: "classic",
    useCase: ["legal", "academic", "formal"],
    rationale: "Traditional book serif with elegant geometric sans for professional authority"
  },
  {
    primary: "Libre Baskerville",
    secondary: "Montserrat",
    category: "editorial",
    useCase: ["news", "magazine", "blog"],
    rationale: "Classic typeface pairing with strong personality and excellent readability"
  },

  // Modern Sans Combinations
  {
    primary: "Poppins",
    secondary: "Poppins",
    category: "modern",
    useCase: ["tech", "startup", "app"],
    rationale: "Geometric sans-serif with playful curves, perfect for modern brands using weight variations"
  },
  {
    primary: "Montserrat",
    secondary: "Montserrat",
    category: "modern",
    useCase: ["corporate", "finance", "professional"],
    rationale: "Clean geometric sans inspired by urban signage, professional with single-family flexibility"
  },
  {
    primary: "Inter",
    secondary: "Inter",
    category: "minimal",
    useCase: ["ui", "tech", "saas"],
    rationale: "Designed for screens with excellent legibility at all sizes, ideal for digital products"
  },
  {
    primary: "Work Sans",
    secondary: "Work Sans",
    category: "modern",
    useCase: ["design", "agency", "creative"],
    rationale: "Optimized for screen use with slightly condensed proportions, great for interfaces"
  },
  {
    primary: "Raleway",
    secondary: "Raleway",
    category: "elegant",
    useCase: ["fashion", "luxury", "premium"],
    rationale: "Elegant sans with thin weights perfect for sophisticated brands"
  },

  // Display + Sans Combinations
  {
    primary: "Oswald",
    secondary: "Source Sans Pro",
    category: "bold",
    useCase: ["sports", "news", "impact"],
    rationale: "Condensed sans for headlines with neutral sans for body creates strong hierarchy"
  },
  {
    primary: "Bebas Neue",
    secondary: "Roboto",
    category: "bold",
    useCase: ["automotive", "industrial", "masculine"],
    rationale: "Bold all-caps display font with clean humanist sans for dramatic contrast"
  },
  {
    primary: "Anton",
    secondary: "Open Sans",
    category: "bold",
    useCase: ["events", "posters", "advertising"],
    rationale: "Impact display font paired with neutral sans creates attention-grabbing headers"
  },

  // Humanist Combinations
  {
    primary: "Nunito",
    secondary: "Nunito",
    category: "playful",
    useCase: ["children", "education", "friendly"],
    rationale: "Rounded terminals create approachable, friendly aesthetic perfect for accessible brands"
  },
  {
    primary: "Quicksand",
    secondary: "Quicksand",
    category: "playful",
    useCase: ["wellness", "lifestyle", "creative"],
    rationale: "Soft rounded sans with even weight creates calm, friendly presence"
  },
  {
    primary: "Rubik",
    secondary: "Rubik",
    category: "modern",
    useCase: ["gaming", "youth", "digital"],
    rationale: "Slightly rounded sans with low contrast works well for modern digital brands"
  },

  // ADD YOUR ADDITIONAL 34 FONT PAIRINGS BELOW
  // Copy this template structure:
  // {
  //   primary: "Font Name",
  //   secondary: "Font Name",
  //   category: "modern" | "classic" | "elegant" | "playful" | "minimal" | "bold" | "editorial",
  //   useCase: ["industry1", "industry2", "industry3"],
  //   rationale: "Why this pairing works well together"
  // },
];

/**
 * Get all available fonts from pairings (deduplicated)
 */
export function getAllFonts(): string[] {
  const fonts = new Set<string>();
  CURATED_FONT_PAIRINGS.forEach(pairing => {
    fonts.add(pairing.primary);
    fonts.add(pairing.secondary);
  });
  return Array.from(fonts).sort();
}

/**
 * Get pairings by category
 */
export function getPairingsByCategory(category: FontPairing['category']): FontPairing[] {
  return CURATED_FONT_PAIRINGS.filter(p => p.category === category);
}

/**
 * Get pairings by use case
 */
export function getPairingsByUseCase(useCase: string): FontPairing[] {
  return CURATED_FONT_PAIRINGS.filter(p => p.useCase.includes(useCase));
}

/**
 * Get random pairing
 */
export function getRandomPairing(): FontPairing {
  return CURATED_FONT_PAIRINGS[Math.floor(Math.random() * CURATED_FONT_PAIRINGS.length)];
}
