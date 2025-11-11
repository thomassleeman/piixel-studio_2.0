import * as React from "react";

import {
  BaseCard,
  BaseCardHeader,
  BaseCardFooter,
  BaseCardTitle,
  BaseCardAction,
  BaseCardDescription,
  BaseCardContent,
} from "./base-card";
import { cn } from "@/lib/utils";
import { CSSCustomProperties } from "@/types/css";

// Enhanced Card component with design system integration
export interface CardProps extends React.ComponentProps<"div"> {
  dsTheme?: "primary" | "secondary" | "neutral" | "auto";
  dsSpacing?: "compact" | "comfortable" | "spacious" | "auto";
  dsElevation?: "none" | "subtle" | "medium" | "high" | "auto";
  showDesignTokens?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      dsTheme = "auto",
      dsSpacing = "auto",
      dsElevation = "auto",
      showDesignTokens = false,
      style,
      ...props
    },
    ref
  ) => {
    // Generate dynamic styles based on CSS variables already on :root
    const dynamicStyles = React.useMemo(() => {
      const styles: CSSCustomProperties = { ...style };

      // Apply theme-specific background using CSS variables
      if (dsTheme !== "auto") {
        const colorVar = dsTheme === "neutral" ? "background" : dsTheme;
        styles["--card-bg"] = `var(--${colorVar}-color)`;
      }

      // Apply border radius from design system
      styles["--card-radius"] = "var(--border-radius)";

      // Apply spacing from design system using CSS variables
      if (dsSpacing !== "auto") {
        const spacingMap = {
          compact: "var(--spacing-sm)",
          comfortable: "var(--spacing-md)",
          spacious: "var(--spacing-lg)",
        };
        styles["--card-padding"] = spacingMap[dsSpacing];
      }

      // Apply elevation from design system
      if (dsElevation !== "auto") {
        const elevationMap = {
          none: "none",
          subtle: "0 1px 3px rgba(0, 0, 0, 0.1)",
          medium: "0 4px 12px rgba(0, 0, 0, 0.15)",
          high: "0 8px 24px rgba(0, 0, 0, 0.2)",
        };
        styles.boxShadow = elevationMap[dsElevation];
      }

      return styles;
    }, [dsTheme, dsSpacing, dsElevation, style]);

    // Enhanced className with design system integration
    const enhancedClassName = cn(
      // Design system responsive classes
      dsTheme !== "auto" && "ds-themed",
      dsSpacing !== "auto" && `ds-spacing-${dsSpacing}`,
      dsElevation !== "auto" && `ds-elevation-${dsElevation}`,
      showDesignTokens && "ds-debug",
      className
    );

    return (
      <BaseCard
        ref={ref}
        className={enhancedClassName}
        style={dynamicStyles}
        data-ds-theme={dsTheme}
        data-ds-spacing={dsSpacing}
        data-ds-elevation={dsElevation}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";

// Enhanced sub-components with design system integration
// Uses CSS variables injected by PreviewPanel - no jotai dependency needed
const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <BaseCardHeader
      ref={ref}
      className={className}
      {...props}
    />
  );
});
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  ({ className, style, ...props }, ref) => {
    const dynamicStyles = React.useMemo(() => {
      const styles: React.CSSProperties = { ...style };
      styles.fontSize = "var(--text-h3)";
      styles.lineHeight = "var(--line-height-h3)";
      return styles;
    }, [style]);

    return (
      <BaseCardTitle
        ref={ref}
        className={className}
        style={dynamicStyles}
        {...props}
      />
    );
  }
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, style, ...props }, ref) => {
  const dynamicStyles = React.useMemo(() => {
    const styles: React.CSSProperties = { ...style };
    styles.fontSize = "var(--text-body)";
    styles.lineHeight = "var(--line-height-body)";
    return styles;
  }, [style]);

  return (
    <BaseCardDescription
      ref={ref}
      className={className}
      style={dynamicStyles}
      {...props}
    />
  );
});
CardDescription.displayName = "CardDescription";

const CardAction = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <BaseCardAction ref={ref} className={className} {...props} />
));
CardAction.displayName = "CardAction";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <BaseCardContent
      ref={ref}
      className={className}
      {...props}
    />
  );
});
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <BaseCardFooter
      ref={ref}
      className={className}
      {...props}
    />
  );
});
CardFooter.displayName = "CardFooter";

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
