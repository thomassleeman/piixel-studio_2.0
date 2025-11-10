"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CURATED_FONT_PAIRINGS,
  getPairingsByCategory,
  type FontPairing,
} from "@/lib/typography/font-pairings";
import { useAtom } from "jotai";
import { typographyAtom } from "@/atoms/design-system";

type CategoryFilter = FontPairing['category'] | 'all';

export function FontPairings() {
  const [, setTypography] = useAtom(typographyAtom);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');

  // Filter pairings by selected category
  const filteredPairings = selectedCategory === 'all'
    ? CURATED_FONT_PAIRINGS
    : getPairingsByCategory(selectedCategory);

  // Apply a font pairing to the typography system
  const applyPairing = (pairing: FontPairing) => {
    setTypography((prev) => ({
      ...prev,
      primaryFont: pairing.primary,
      secondaryFont: pairing.secondary,
    }));
  };

  const categories: { value: CategoryFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'modern', label: 'Modern' },
    { value: 'classic', label: 'Classic' },
    { value: 'elegant', label: 'Elegant' },
    { value: 'playful', label: 'Playful' },
    { value: 'minimal', label: 'Minimal' },
    { value: 'bold', label: 'Bold' },
    { value: 'editorial', label: 'Editorial' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Curated Font Pairings</CardTitle>
        <p className="text-sm text-muted-foreground">
          Professionally selected font combinations from Google Fonts
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category.value}
              variant={selectedCategory === category.value ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.value)}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Pairings List */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredPairings.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              No pairings found for this category
            </p>
          )}

          {filteredPairings.map((pairing, index) => (
            <div
              key={`${pairing.primary}-${pairing.secondary}-${index}`}
              className="border rounded-lg p-4 hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  {/* Font Names */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="font-semibold text-lg"
                        style={{ fontFamily: `'${pairing.primary}', sans-serif` }}
                      >
                        {pairing.primary}
                      </span>
                      <span className="text-muted-foreground text-sm">+</span>
                      <span
                        className="text-base"
                        style={{ fontFamily: `'${pairing.secondary}', sans-serif` }}
                      >
                        {pairing.secondary}
                      </span>
                    </div>
                  </div>

                  {/* Rationale */}
                  <p className="text-sm text-muted-foreground">
                    {pairing.rationale}
                  </p>

                  {/* Category and Use Cases */}
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="secondary" className="text-xs">
                      {pairing.category}
                    </Badge>
                    {pairing.useCase.slice(0, 3).map((useCase) => (
                      <Badge key={useCase} variant="outline" className="text-xs">
                        {useCase}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Apply Button */}
                <Button
                  size="sm"
                  onClick={() => applyPairing(pairing)}
                >
                  Apply
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Info Footer */}
        <div className="pt-2 border-t">
          <p className="text-xs text-muted-foreground">
            Showing {filteredPairings.length} of {CURATED_FONT_PAIRINGS.length} pairings
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
