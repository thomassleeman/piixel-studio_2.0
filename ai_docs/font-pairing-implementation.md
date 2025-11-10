# Font Pairing System Implementation Guide

## Overview
This document outlines the implementation of a curated font pairing system with 100-200 manually defined pairings for the typography tab in hueJitsu.

---

## Task 1: Data Structure & Storage

### 1.1 Create Core TypeScript Interfaces
Create `lib/typography/types.ts`:

```typescript
interface FontMetadata {
  name: string;
  category: 'serif' | 'sans-serif' | 'display' | 'monospace' | 'handwriting';
  weights: number[];
  subsets: string[];
  popularity?: number;
  yearReleased?: number;
}

interface FontPairing {
  id: string;
  name: string; // e.g., "Modern Minimal"
  primaryFont: string;
  secondaryFont: string;
  accentFont?: string; // Optional third font
  description: string;
  rationale: string;
  tags: string[];
  category: PairingCategory;
  useCase: UseCase[];
  contrastLevel: 'high' | 'medium' | 'subtle';
  popularity: number;
  dateAdded: string;
}

type PairingCategory = 
  | 'modern'
  | 'classic'
  | 'playful'
  | 'professional'
  | 'editorial'
  | 'tech'
  | 'elegant'
  | 'bold';

type UseCase = 
  | 'blog'
  | 'ecommerce'
  | 'saas'
  | 'portfolio'
  | 'documentation'
  | 'marketing'
  | 'dashboard'
  | 'mobile';
```

### 1.2 Create Font Pairings Data Store
Create `lib/typography/font-pairings.ts`:

```typescript
export const FONT_PAIRINGS: FontPairing[] = [
  {
    id: 'pairing-001',
    name: 'Modern Minimal',
    primaryFont: 'Inter',
    secondaryFont: 'Inter',
    description: 'Clean and consistent using a single typeface',
    rationale: 'Using one font family creates unity while weight variations provide hierarchy',
    tags: ['minimalist', 'clean', 'modern', 'safe'],
    category: 'modern',
    useCase: ['saas', 'dashboard', 'documentation'],
    contrastLevel: 'subtle',
    popularity: 95,
    dateAdded: '2024-01-01'
  },
  // ... add 100-200 more pairings
];
```

---

## Task 2: Font Library Expansion

### 2.1 Create Comprehensive Font Database
Create `lib/typography/font-library.ts`:

```typescript
export const FONT_DATABASE: Record<string, FontMetadata> = {
  'Inter': {
    name: 'Inter',
    category: 'sans-serif',
    weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    subsets: ['latin', 'latin-ext', 'cyrillic', 'greek'],
    popularity: 98,
    yearReleased: 2016
  },
  'Playfair Display': {
    name: 'Playfair Display',
    category: 'serif',
    weights: [400, 500, 600, 700, 800, 900],
    subsets: ['latin', 'latin-ext', 'cyrillic', 'vietnamese'],
    popularity: 92,
    yearReleased: 2011
  },
  // Add 100+ more fonts covering all major Google Fonts
};
```

### 2.2 Font Categories Helper
Create `lib/typography/font-categories.ts`:

```typescript
export const FONT_CATEGORIES = {
  serif: [
    'Playfair Display',
    'Merriweather',
    'Crimson Text',
    'Lora',
    'Georgia',
    // ...
  ],
  sansSerif: [
    'Inter',
    'Roboto',
    'Open Sans',
    'Poppins',
    // ...
  ],
  display: [
    'Bebas Neue',
    'Righteous',
    'Abril Fatface',
    // ...
  ],
  monospace: [
    'Fira Code',
    'JetBrains Mono',
    'Source Code Pro',
    // ...
  ]
};
```

---

## Task 3: Curated Pairings Database

### 3.1 Pairing Examples by Category

#### Modern Pairings (25-30 examples)
```typescript
{
  id: 'modern-001',
  name: 'Tech Startup',
  primaryFont: 'Inter',
  secondaryFont: 'Inter',
  // ...
},
{
  id: 'modern-002',
  name: 'Silicon Valley',
  primaryFont: 'Poppins',
  secondaryFont: 'Inter',
  // ...
}
```

#### Classic Pairings (25-30 examples)
```typescript
{
  id: 'classic-001',
  name: 'Traditional Elegance',
  primaryFont: 'Playfair Display',
  secondaryFont: 'Lato',
  // ...
},
{
  id: 'classic-002',
  name: 'Newspaper',
  primaryFont: 'Merriweather',
  secondaryFont: 'Source Sans Pro',
  // ...
}
```

#### Editorial Pairings (20-25 examples)
```typescript
{
  id: 'editorial-001',
  name: 'Magazine',
  primaryFont: 'Abril Fatface',
  secondaryFont: 'Roboto',
  // ...
}
```

### 3.2 Pairing Rationale Documentation
Each pairing should include:
- Why these fonts work together
- Best use cases
- Potential limitations
- Recommended weight combinations

---

## Task 4: Search & Filter System

### 4.1 Search Implementation
Create `lib/typography/search.ts`:

```typescript
import Fuse from 'fuse.js';

export class FontPairingSearch {
  private fuse: Fuse<FontPairing>;
  
  constructor(pairings: FontPairing[]) {
    this.fuse = new Fuse(pairings, {
      keys: [
        { name: 'name', weight: 2 },
        { name: 'primaryFont', weight: 1.5 },
        { name: 'secondaryFont', weight: 1.5 },
        { name: 'description', weight: 1 },
        { name: 'tags', weight: 1 },
        { name: 'category', weight: 0.8 }
      ],
      threshold: 0.3,
      includeScore: true
    });
  }
  
  search(query: string): FontPairing[] {
    if (!query) return FONT_PAIRINGS;
    return this.fuse.search(query).map(result => result.item);
  }
  
  filter(filters: FilterOptions): FontPairing[] {
    let results = [...FONT_PAIRINGS];
    
    if (filters.category) {
      results = results.filter(p => p.category === filters.category);
    }
    
    if (filters.useCase) {
      results = results.filter(p => 
        p.useCase.includes(filters.useCase)
      );
    }
    
    if (filters.contrastLevel) {
      results = results.filter(p => 
        p.contrastLevel === filters.contrastLevel
      );
    }
    
    return results;
  }
}

interface FilterOptions {
  category?: PairingCategory;
  useCase?: UseCase;
  contrastLevel?: 'high' | 'medium' | 'subtle';
  primaryFontCategory?: string;
  secondaryFontCategory?: string;
}
```

### 4.2 Similar Pairings Algorithm
```typescript
export function findSimilarPairings(
  pairing: FontPairing, 
  allPairings: FontPairing[],
  limit: number = 5
): FontPairing[] {
  // Score based on:
  // - Same category (3 points)
  // - Shared use cases (2 points each)
  // - Same contrast level (2 points)
  // - Shared tags (1 point each)
  // - Same primary or secondary font (1 point)
  
  const scored = allPairings
    .filter(p => p.id !== pairing.id)
    .map(p => ({
      pairing: p,
      score: calculateSimilarityScore(pairing, p)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
    
  return scored.map(s => s.pairing);
}
```

---

## Task 5: UI Components

### 5.1 Font Pairing Browser Component
Create `components/builder/typography/FontPairingBrowser.tsx`:

```typescript
interface FontPairingBrowserProps {
  onSelect: (pairing: FontPairing) => void;
  currentPairing?: FontPairing;
}

export function FontPairingBrowser({ 
  onSelect, 
  currentPairing 
}: FontPairingBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({});
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [favorites, setFavorites] = useState<string[]>([]);
  
  // Search and filter logic
  const searcher = useMemo(
    () => new FontPairingSearch(FONT_PAIRINGS),
    []
  );
  
  const results = useMemo(() => {
    const searched = searcher.search(searchQuery);
    return searcher.filter(filters);
  }, [searchQuery, filters]);
  
  return (
    <div className="space-y-4">
      <SearchBar onSearch={setSearchQuery} />
      <FilterControls filters={filters} onChange={setFilters} />
      <ViewModeToggle mode={viewMode} onChange={setViewMode} />
      
      <div className={
        viewMode === 'grid' 
          ? 'grid grid-cols-2 gap-4' 
          : 'space-y-2'
      }>
        {results.map(pairing => (
          <FontPairingCard
            key={pairing.id}
            pairing={pairing}
            isSelected={currentPairing?.id === pairing.id}
            isFavorite={favorites.includes(pairing.id)}
            onSelect={() => onSelect(pairing)}
            onToggleFavorite={() => toggleFavorite(pairing.id)}
            viewMode={viewMode}
          />
        ))}
      </div>
    </div>
  );
}
```

### 5.2 Font Pairing Card Component
Create `components/builder/typography/FontPairingCard.tsx`:

```typescript
interface FontPairingCardProps {
  pairing: FontPairing;
  isSelected: boolean;
  isFavorite: boolean;
  onSelect: () => void;
  onToggleFavorite: () => void;
  viewMode: 'grid' | 'list';
}

export function FontPairingCard({
  pairing,
  isSelected,
  isFavorite,
  onSelect,
  onToggleFavorite,
  viewMode
}: FontPairingCardProps) {
  return (
    <Card 
      className={cn(
        'cursor-pointer transition-all',
        isSelected && 'ring-2 ring-primary',
        viewMode === 'list' && 'flex items-center'
      )}
      onClick={onSelect}
    >
      <CardContent className="p-4">
        <div className={cn(
          viewMode === 'grid' && 'space-y-3',
          viewMode === 'list' && 'flex items-center gap-4 flex-1'
        )}>
          {/* Preview */}
          <div className="space-y-1">
            <h3 
              style={{ fontFamily: pairing.primaryFont }}
              className="text-lg font-semibold"
            >
              {pairing.name}
            </h3>
            <p 
              style={{ fontFamily: pairing.secondaryFont }}
              className="text-sm text-muted-foreground"
            >
              {pairing.description}
            </p>
          </div>
          
          {/* Metadata */}
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline">{pairing.category}</Badge>
            <Badge variant="secondary">
              {pairing.contrastLevel} contrast
            </Badge>
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={isFavorite ? 'default' : 'outline'}
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite();
              }}
            >
              <Star className={cn(
                'h-4 w-4',
                isFavorite && 'fill-current'
              )} />
            </Button>
            <Button size="sm" onClick={onSelect}>
              Apply
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

### 5.3 Comparison Mode Component
Create `components/builder/typography/PairingComparison.tsx`:

```typescript
export function PairingComparison({ 
  pairings 
}: { 
  pairings: FontPairing[] 
}) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
      {pairings.map(pairing => (
        <ComparisonCard key={pairing.id} pairing={pairing} />
      ))}
    </div>
  );
}
```

---

## Task 6: Preview System Enhancement

### 6.1 Rich Typography Preview
Create `components/builder/typography/TypographyPreview.tsx`:

```typescript
interface PreviewTemplate {
  id: string;
  name: string;
  content: {
    heading1: string;
    heading2: string;
    heading3: string;
    body: string;
    caption: string;
    button: string;
  };
}

const PREVIEW_TEMPLATES: PreviewTemplate[] = [
  {
    id: 'article',
    name: 'Article',
    content: {
      heading1: 'The Future of Web Typography',
      heading2: 'Breaking Traditional Boundaries',
      heading3: 'A New Era of Digital Design',
      body: 'Typography on the web has evolved dramatically...',
      caption: 'Published on January 15, 2024',
      button: 'Read More'
    }
  },
  {
    id: 'landing',
    name: 'Landing Page',
    content: {
      heading1: 'Build Something Amazing',
      heading2: 'Powerful Features for Modern Teams',
      heading3: 'Get Started in Minutes',
      body: 'Our platform helps you create beautiful...',
      caption: 'No credit card required',
      button: 'Start Free Trial'
    }
  },
  // Add more templates
];
```

### 6.2 Preview Controls
```typescript
export function PreviewControls() {
  const [template, setTemplate] = useState('article');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100);
  
  return (
    <div className="flex items-center gap-4 p-4 border-b">
      <Select value={template} onValueChange={setTemplate}>
        {/* Template options */}
      </Select>
      
      <Toggle pressed={isDarkMode} onPressedChange={setIsDarkMode}>
        <Moon className="h-4 w-4" />
      </Toggle>
      
      <Slider 
        value={[zoomLevel]} 
        onValueChange={([v]) => setZoomLevel(v)}
        min={50}
        max={150}
        step={10}
      />
    </div>
  );
}
```

---

## Task 7: Interaction Features

### 7.1 Favorites System
Create `hooks/useFavorites.ts`:

```typescript
export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<string[]>(
    'font-pairing-favorites',
    []
  );
  
  const toggleFavorite = (pairingId: string) => {
    setFavorites(prev => 
      prev.includes(pairingId)
        ? prev.filter(id => id !== pairingId)
        : [...prev, pairingId]
    );
  };
  
  const getFavorites = (): FontPairing[] => {
    return FONT_PAIRINGS.filter(p => favorites.includes(p.id));
  };
  
  return { favorites, toggleFavorite, getFavorites };
}
```

### 7.2 Recent Pairings
Create `hooks/useRecentPairings.ts`:

```typescript
export function useRecentPairings(limit = 10) {
  const [recent, setRecent] = useLocalStorage<string[]>(
    'recent-font-pairings',
    []
  );
  
  const addToRecent = (pairingId: string) => {
    setRecent(prev => {
      const updated = [pairingId, ...prev.filter(id => id !== pairingId)];
      return updated.slice(0, limit);
    });
  };
  
  const getRecent = (): FontPairing[] => {
    return recent
      .map(id => FONT_PAIRINGS.find(p => p.id === id))
      .filter(Boolean) as FontPairing[];
  };
  
  return { addToRecent, getRecent };
}
```

### 7.3 Random Pairing Generator
```typescript
export function useRandomPairing() {
  const [history, setHistory] = useState<string[]>([]);
  
  const getRandomPairing = (filters?: FilterOptions): FontPairing => {
    let pool = [...FONT_PAIRINGS];
    
    if (filters) {
      const searcher = new FontPairingSearch(FONT_PAIRINGS);
      pool = searcher.filter(filters);
    }
    
    // Avoid recent selections
    const available = pool.filter(p => !history.includes(p.id));
    const pairing = available[Math.floor(Math.random() * available.length)];
    
    setHistory(prev => [...prev.slice(-5), pairing.id]);
    return pairing;
  };
  
  return { getRandomPairing };
}
```

### 7.4 Keyboard Navigation
Create `hooks/useKeyboardNavigation.ts`:

```typescript
export function useKeyboardNavigation(
  pairings: FontPairing[],
  onSelect: (pairing: FontPairing) => void
) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch(e.key) {
        case 'ArrowUp':
        case 'ArrowLeft':
          e.preventDefault();
          setSelectedIndex(prev => 
            prev > 0 ? prev - 1 : pairings.length - 1
          );
          break;
          
        case 'ArrowDown':
        case 'ArrowRight':
          e.preventDefault();
          setSelectedIndex(prev => 
            prev < pairings.length - 1 ? prev + 1 : 0
          );
          break;
          
        case 'Enter':
        case ' ':
          e.preventDefault();
          onSelect(pairings[selectedIndex]);
          break;
          
        case 'f':
          if (e.metaKey || e.ctrlKey) {
            e.preventDefault();
            // Focus search
          }
          break;
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, pairings, onSelect]);
  
  return { selectedIndex, setSelectedIndex };
}
```

---

## Task 8: State Management Updates

### 8.1 Updated Typography Atom
Update `atoms/design-system.ts`:

```typescript
interface TypographyState {
  currentPairing?: FontPairing;
  primaryFont: string;
  secondaryFont: string;
  accentFont?: string;
  baseFontSize: number;
  typeScale: number;
  lineHeightScale: number;
  fontWeights: {
    light: number;
    regular: number;
    medium: number;
    semibold: number;
    bold: number;
  };
  history: FontPairing[];
  favorites: string[];
  comparison: FontPairing[];
}

export const typographyAtom = atom<TypographyState>({
  primaryFont: 'Inter',
  secondaryFont: 'Inter',
  baseFontSize: 16,
  typeScale: 1.250,
  lineHeightScale: 1.5,
  fontWeights: {
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  history: [],
  favorites: [],
  comparison: []
});
```

### 8.2 Pairing Selection Actions
Create `atoms/typography-actions.ts`:

```typescript
export const applyPairingAtom = atom(
  null,
  (get, set, pairing: FontPairing) => {
    const current = get(typographyAtom);
    
    set(typographyAtom, {
      ...current,
      currentPairing: pairing,
      primaryFont: pairing.primaryFont,
      secondaryFont: pairing.secondaryFont,
      accentFont: pairing.accentFont,
      history: [
        pairing,
        ...current.history.filter(p => p.id !== pairing.id)
      ].slice(0, 20)
    });
    
    // Load fonts
    loadGoogleFonts([
      pairing.primaryFont,
      pairing.secondaryFont,
      pairing.accentFont
    ].filter(Boolean));
  }
);

export const comparePairingsAtom = atom(
  null,
  (get, set, pairings: FontPairing[]) => {
    set(typographyAtom, {
      ...get(typographyAtom),
      comparison: pairings.slice(0, 4) // Max 4 for comparison
    });
  }
);
```

### 8.3 Pinning System Update
Update pinning to work with full pairings:

```typescript
interface PinningState {
  typography: {
    pairing: boolean;
    primaryFont: boolean;
    secondaryFont: boolean;
    typeScale: boolean;
  };
}

export const pinningStateAtom = atom<PinningState>({
  typography: {
    pairing: false,
    primaryFont: false,
    secondaryFont: false,
    typeScale: false,
  }
});
```

---

## Task 9: Performance Optimization

### 9.1 Virtual Scrolling Implementation
Create `components/ui/VirtualScroll.tsx`:

```typescript
import { VirtualList } from '@tanstack/react-virtual';

export function VirtualFontPairingList({ 
  pairings,
  onSelect 
}: {
  pairings: FontPairing[];
  onSelect: (pairing: FontPairing) => void;
}) {
  const parentRef = useRef<HTMLDivElement>(null);
  
  const virtualizer = useVirtualizer({
    count: pairings.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 120, // Estimated card height
    overscan: 5
  });
  
  return (
    <div ref={parentRef} className="h-[600px] overflow-auto">
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          position: 'relative'
        }}
      >
        {virtualizer.getVirtualItems().map(virtualItem => (
          <div
            key={virtualItem.key}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              transform: `translateY(${virtualItem.start}px)`
            }}
          >
            <FontPairingCard
              pairing={pairings[virtualItem.index]}
              onSelect={() => onSelect(pairings[virtualItem.index])}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
```

### 9.2 Font Loading Optimization
Create `lib/typography/font-loader.ts`:

```typescript
class FontLoader {
  private loadedFonts: Set<string> = new Set();
  private fontCache: Map<string, Promise<void>> = new Map();
  
  async loadFont(fontName: string, weights?: number[]): Promise<void> {
    const cacheKey = `${fontName}-${weights?.join(',')}`;
    
    if (this.fontCache.has(cacheKey)) {
      return this.fontCache.get(cacheKey)!;
    }
    
    const loadPromise = this.performFontLoad(fontName, weights);
    this.fontCache.set(cacheKey, loadPromise);
    
    return loadPromise;
  }
  
  private async performFontLoad(
    fontName: string, 
    weights: number[] = [400, 700]
  ): Promise<void> {
    if (this.loadedFonts.has(fontName)) {
      return;
    }
    
    const WebFont = (await import('webfontloader')).default;
    
    return new Promise((resolve, reject) => {
      WebFont.load({
        google: {
          families: [`${fontName}:${weights.join(',')}`]
        },
        active: () => {
          this.loadedFonts.add(fontName);
          resolve();
        },
        inactive: () => reject(new Error(`Failed to load ${fontName}`))
      });
    });
  }
  
  preloadPopularFonts() {
    const popularFonts = [
      'Inter',
      'Roboto',
      'Open Sans',
      'Poppins',
      'Playfair Display'
    ];
    
    popularFonts.forEach(font => {
      this.loadFont(font, [400, 600, 700]);
    });
  }
}

export const fontLoader = new FontLoader();
```

### 9.3 Search Debouncing
Create `hooks/useDebounce.ts`:

```typescript
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  
  return debouncedValue;
}

// Usage in search
export function FontPairingSearch() {
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 300);
  
  const results = useMemo(() => {
    return searchPairings(debouncedSearch);
  }, [debouncedSearch]);
  
  return (
    <Input
      value={searchInput}
      onChange={(e) => setSearchInput(e.target.value)}
      placeholder="Search font pairings..."
    />
  );
}
```

### 9.4 Memoization Strategies
```typescript
// Memoize expensive computations
export const usePairingSearch = () => {
  const searchIndex = useMemo(
    () => new FontPairingSearch(FONT_PAIRINGS),
    []
  );
  
  const search = useCallback(
    (query: string, filters: FilterOptions) => {
      return searchIndex.search(query, filters);
    },
    [searchIndex]
  );
  
  return { search };
};

// Memoize font preview rendering
export const FontPreview = memo(({ 
  pairing 
}: { 
  pairing: FontPairing 
}) => {
  return (
    <div>
      <h3 style={{ fontFamily: pairing.primaryFont }}>
        {pairing.primaryFont}
      </h3>
      <p style={{ fontFamily: pairing.secondaryFont }}>
        {pairing.secondaryFont}
      </p>
    </div>
  );
}, (prevProps, nextProps) => {
  return prevProps.pairing.id === nextProps.pairing.id;
});
```

---

## Implementation Schedule

### Week 1: Foundation
- Days 1-2: Set up data structures and TypeScript interfaces
- Days 3-4: Create font database and initial 30-40 pairings
- Day 5: Basic UI components

### Week 2: Core Features
- Days 1-2: Implement search and filter system
- Days 3-4: Build pairing browser and cards
- Day 5: Connect to state management

### Week 3: Enhancement
- Days 1-2: Add remaining pairings (reach 100+)
- Days 3-4: Implement performance optimizations
- Day 5: Testing and refinement

### Week 4: Polish
- Days 1-2: Add keyboard navigation and accessibility
- Days 3-4: Fine-tune preview system
- Day 5: Final testing and documentation

---

## Testing Checklist

- [ ] All pairings load correctly from Google Fonts
- [ ] Search returns relevant results quickly
- [ ] Filters work independently and in combination
- [ ] Virtual scrolling handles 200+ items smoothly
- [ ] Font previews render accurately
- [ ] Favorites persist across sessions
- [ ] Keyboard navigation works throughout
- [ ] Mobile responsive design works
- [ ] Export includes pairing metadata
- [ ] Performance remains smooth with all features active