# Preview System Architecture

## Overview

The preview system provides **real-time, reactive visualization** of design system changes across multiple template types. As users modify colors, typography, spacing, or other design tokens, those changes are instantly reflected in the preview panel.

## How It Works

### 1. **State Management with Jotai**

The system uses Jotai atoms to manage design system state:

```typescript
// Design system atoms (in atoms/design-system.ts)
export const colorsAtom = atomWithStorage<ColorSystem>("huejitsu-colors", {...})
export const typographyAtom = atomWithStorage<TypographySystem>("huejitsu-typography", {...})
export const spacingAtom = atomWithStorage<SpacingSystem>("huejitsu-spacing", {...})
export const componentsAtom = atomWithStorage<ComponentSystem>("huejitsu-components", {...})
```

These atoms are:
- **Persisted** to localStorage for session continuity
- **Reactive** - any changes trigger automatic re-renders
- **Composable** - derived atoms can compute values from multiple base atoms

### 2. **CSS Custom Properties Generation**

The `previewCSSAtom` is a **derived atom** that automatically converts design tokens into CSS custom properties:

```typescript
export const previewCSSAtom = atom<Record<string, string>>((get) => {
  const colors = get(colorsAtom);
  const typography = get(typographyAtom);
  const spacing = get(spacingAtom);
  const components = get(componentsAtom);

  return {
    "--primary-color": colors.primary,
    "--secondary-color": colors.secondary,
    "--text-h1": typography.typeScale.h1.fontSize,
    "--spacing-md": spacing.tokens.md,
    // ... etc
  };
});
```

**Why CSS Custom Properties?**
- ✅ Real-time updates without re-rendering components
- ✅ Works with any HTML/CSS (not React-specific)
- ✅ Browser-native, performant
- ✅ Enables dynamic theming across all templates

### 3. **CSS Variable Injection**

The `PreviewPanel` component injects these CSS variables into the document root:

```typescript
useEffect(() => {
  const root = document.documentElement;

  Object.entries(cssVars).forEach(([property, value]) => {
    root.style.setProperty(property, value);
  });

  // Cleanup on unmount
  return () => {
    Object.keys(cssVars).forEach((property) => {
      root.style.removeProperty(property);
    });
  };
}, [cssVars]);
```

This effect runs whenever `cssVars` changes, ensuring the preview is always up-to-date.

### 4. **Template System**

The system supports **multiple preview templates**, each showing the design system in different contexts:

#### Template Registry

Templates are registered in `lib/preview/template-registry.ts`:

```typescript
export const previewTemplates: PreviewTemplateRegistry = {
  "component-showcase": {
    id: "component-showcase",
    name: "Component Showcase",
    description: "Comprehensive view of all design system components",
    category: "showcase",
    component: ComponentShowcase,
  },
  "landing-page": {
    id: "landing-page",
    name: "Landing Page",
    description: "Marketing landing page layout",
    category: "website",
    component: LandingPageTemplate,
  },
  // ... more templates
};
```

#### Template Selection

Users can switch between templates via a dropdown in the PreviewPanel:

```typescript
const [selectedTemplateId, setSelectedTemplateId] = useAtom(selectedTemplateAtom);
const selectedTemplate = getTemplate(selectedTemplateId);
const TemplateComponent = selectedTemplate?.component;

// Render the selected template
{TemplateComponent && <TemplateComponent />}
```

The selected template is **persisted to localStorage**, so users' preferences are remembered across sessions.

## How Templates Use Design Tokens

Templates reference CSS custom properties directly in their styles:

```jsx
<h1 style={{
  fontSize: "var(--text-h1)",
  lineHeight: "var(--line-height-h1)",
  color: "var(--primary-color)"
}}>
  Heading Text
</h1>
```

When design tokens change:
1. **User modifies** a color in the ColorTab
2. **Jotai updates** the `colorsAtom`
3. **Derived atom recomputes** `previewCSSAtom`
4. **useEffect triggers** and injects new CSS variables
5. **Browser updates** all elements using those variables
6. **Preview reflects changes** instantly

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│ User Input (ColorTab, TypographyTab, etc.)                  │
└──────────────────────────┬──────────────────────────────────┘
                           │ setColors(), setTypography()
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ Jotai Base Atoms (colorsAtom, typographyAtom, etc.)        │
│ - Persisted to localStorage                                  │
│ - Reactive state management                                  │
└──────────────────────────┬──────────────────────────────────┘
                           │ get(colorsAtom)
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ Derived Atom (previewCSSAtom)                               │
│ - Automatically recomputes when base atoms change            │
│ - Transforms tokens → CSS custom properties                  │
└──────────────────────────┬──────────────────────────────────┘
                           │ useAtomValue(previewCSSAtom)
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ PreviewPanel useEffect                                       │
│ - Injects CSS variables into document.documentElement        │
│ - Triggers on cssVars change                                 │
└──────────────────────────┬──────────────────────────────────┘
                           │ CSS variables updated
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ Template Components (LandingPage, Dashboard, etc.)          │
│ - Use var(--primary-color), var(--text-h1), etc.            │
│ - Automatically update via CSS cascade                       │
└─────────────────────────────────────────────────────────────┘
```

## Adding New Templates

To add a new preview template:

### 1. Create the Template Component

Create a new file in `components/preview/templates/`:

```tsx
// components/preview/templates/MyTemplate.tsx
"use client";

export function MyTemplate() {
  return (
    <div>
      {/* Use CSS custom properties */}
      <h1 style={{ color: "var(--primary-color)" }}>
        My Template
      </h1>
    </div>
  );
}
```

### 2. Register the Template

Add it to `lib/preview/template-registry.ts`:

```typescript
import { MyTemplate } from "@/components/preview/templates/MyTemplate";

export const previewTemplates: PreviewTemplateRegistry = {
  // ... existing templates
  "my-template": {
    id: "my-template",
    name: "My Template",
    description: "Description of my template",
    category: "website",
    icon: "🎨",
    component: MyTemplate,
  },
};
```

### 3. Update TypeScript Types (Optional)

If you want type safety, add the new template ID to the type:

```typescript
// types/preview-template.ts
export type PreviewTemplateId =
  | "component-showcase"
  | "landing-page"
  | "dashboard"
  | "e-commerce"
  | "my-template"; // Add your new template
```

That's it! The template will automatically appear in the dropdown and work with live preview.

## Available CSS Custom Properties

Templates can use the following CSS variables:

### Colors
- `--primary-color`
- `--secondary-color`
- `--accent-color`
- `--background-color`
- `--text-color`

### Typography
- `--font-primary`
- `--font-secondary`
- `--text-h1`, `--line-height-h1`
- `--text-h2`, `--line-height-h2`
- `--text-h3`, `--line-height-h3`
- `--text-body`, `--line-height-body`

### Spacing
- `--spacing-base`
- `--spacing-xs`
- `--spacing-sm`
- `--spacing-md`
- `--spacing-lg`
- `--spacing-xl`

### Components
- `--border-radius`
- `--border-width`
- `--shadow-style`

## Future Extensibility

The system is designed to be extensible:

### Adding New Design Tokens

1. **Add atom** to `atoms/design-system.ts`
2. **Update** `previewCSSAtom` to include new CSS variables
3. **Use** the new variables in templates

### Template Categories

Templates are categorized for better organization:
- `"showcase"` - Component libraries and design system documentation
- `"website"` - Marketing sites, landing pages, blogs
- `"application"` - Dashboards, admin panels, SaaS apps

Future enhancement: Filter templates by category in the UI.

### Dynamic Template Loading

For advanced use cases, templates could be:
- Loaded from a CMS
- Defined by users (custom HTML/CSS)
- Fetched from a template marketplace
- Generated from Figma/Sketch designs

The registry pattern makes this straightforward to implement.

## Performance Considerations

### Why This Approach is Efficient

1. **Minimal Re-renders**: Only the PreviewPanel's useEffect runs when tokens change
2. **CSS Cascade**: The browser handles updating all styled elements
3. **No Component Diffing**: React doesn't need to diff/reconcile template components
4. **Native Performance**: CSS custom properties are browser-native and optimized

### Scalability

The system can handle:
- ✅ Hundreds of design tokens
- ✅ Dozens of templates
- ✅ Real-time updates without lag
- ✅ Complex nested component trees

## Testing the System

To verify the preview system is working:

1. **Start the dev server**: `npm run dev`
2. **Navigate to** `/create`
3. **Change a color** in the ColorTab
4. **Observe** the preview updates instantly
5. **Switch templates** using the dropdown
6. **Verify** all templates reflect the design changes

## Summary

The preview system provides a **robust, extensible, and performant** foundation for:

- ✅ Real-time design system visualization
- ✅ Multiple template support with easy switching
- ✅ Automatic reactivity via Jotai + CSS custom properties
- ✅ Simple template creation (just use CSS variables)
- ✅ Future-proof architecture for new templates and features

The key insight: **Separate state management (Jotai) from styling (CSS custom properties)** to achieve maximum flexibility and performance.
