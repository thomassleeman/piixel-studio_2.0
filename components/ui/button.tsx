import * as React from "react";
import { type VariantProps } from "class-variance-authority";

import { BaseButton, baseButtonVariants } from "./base-button";
import { cn } from "@/lib/utils";
import { CSSCustomProperties } from "@/types/css";

// Enhanced Button component with design system integration
// Uses CSS variables injected by PreviewPanel - no jotai dependency needed
export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof baseButtonVariants> {
  asChild?: boolean;
  dsTheme?: "primary" | "secondary" | "accent" | "auto";
  dsVariant?: "solid" | "outline" | "ghost" | "link";
  showDesignTokens?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      dsTheme = "auto",
      dsVariant,
      showDesignTokens = false,
      style,
      ...props
    },
    ref
  ) => {
    // Generate dynamic styles based on CSS variables already on :root
    const dynamicStyles = React.useMemo(() => {
      const styles: CSSCustomProperties = { ...style };

      // Apply design system theme override by referencing CSS variables
      if (dsTheme !== "auto") {
        styles["--button-bg"] = `var(--${dsTheme}-color)`;
      }

      // Apply component-level design tokens from CSS variables
      styles["--button-radius"] = "var(--border-radius)";

      return styles;
    }, [dsTheme, style]);

    // Map dsVariant to ShadCN variant if provided
    const effectiveVariant = dsVariant
      ? dsVariant === "solid"
        ? "default"
        : dsVariant
      : variant;

    // Enhanced className with design system integration
    const enhancedClassName = cn(
      // Design system responsive classes
      dsTheme !== "auto" && "ds-themed",
      showDesignTokens && "ds-debug",
      className
    );

    return (
      <BaseButton
        ref={ref}
        className={enhancedClassName}
        variant={effectiveVariant}
        size={size}
        asChild={asChild}
        style={dynamicStyles}
        data-ds-theme={dsTheme}
        data-ds-variant={dsVariant}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, baseButtonVariants as buttonVariants };
