"use client";

import * as React from "react";

import {
  BaseTooltip,
  BaseTooltipTrigger,
  BaseTooltipContent,
  BaseTooltipProvider,
} from "./base-tooltip";
import { cn } from "@/lib/utils";
import { CSSCustomProperties } from "@/types/css";

// Enhanced Tooltip components with design system integration
// Uses CSS variables injected by PreviewPanel - no jotai dependency needed
export interface TooltipContentProps
  extends React.ComponentProps<typeof BaseTooltipContent> {
  dsTheme?: "primary" | "secondary" | "neutral" | "auto";
  dsSize?: "sm" | "default" | "lg";
  showArrow?: boolean;
  showDesignTokens?: boolean;
}

const TooltipProvider = BaseTooltipProvider;

const Tooltip = BaseTooltip;

const TooltipTrigger = BaseTooltipTrigger;

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof BaseTooltipContent>,
  TooltipContentProps
>(
  (
    {
      className,
      dsTheme = "auto",
      dsSize = "default",
      showArrow = true,
      showDesignTokens = false,
      sideOffset = 4,
      style,
      children,
      ...props
    },
    ref
  ) => {
    // Generate dynamic styles based on CSS variables already on :root
    const dynamicStyles = React.useMemo(() => {
      const styles: CSSCustomProperties = { ...style };

      // Apply theme colors using CSS variables
      if (dsTheme !== "auto") {
        if (dsTheme === "neutral") {
          styles.backgroundColor = "var(--background-color)";
          styles.color = "var(--text-color)";
          styles.border = "1px solid color-mix(in srgb, var(--text-color) 20%, transparent)";
        } else {
          styles.backgroundColor = `var(--${dsTheme}-color)`;
          styles.color = "#ffffff";
        }
      }

      // Apply border radius from design system
      styles["--tooltip-radius" as any] = "var(--border-radius)";

      // Apply typography from design system
      if (dsSize === "sm") {
        styles.fontSize = "var(--text-caption, 0.875rem)";
      }

      return styles;
    }, [dsTheme, dsSize, style]);

    // Enhanced className with design system integration
    const enhancedClassName = cn(
      // Size variants
      dsSize === "sm" && "px-2 py-1 text-xs",
      dsSize === "lg" && "px-4 py-2 text-sm",
      // Theme variants
      dsTheme === "neutral" && "bg-background text-foreground border shadow-md",
      dsTheme !== "auto" && dsTheme !== "neutral" && "ds-themed",
      // Design system classes
      showDesignTokens && "ds-debug",
      className
    );

    return (
      <BaseTooltipContent
        ref={ref}
        className={enhancedClassName}
        style={dynamicStyles}
        sideOffset={sideOffset}
        data-ds-theme={dsTheme}
        data-ds-size={dsSize}
        {...props}
      >
        {children}
        {/* Custom arrow handling based on theme */}
        {!showArrow && (
          <style jsx>{`
            [data-slot="tooltip-content"] > [data-radix-popper-arrow-wrapper] {
              display: none;
            }
          `}</style>
        )}
      </BaseTooltipContent>
    );
  }
);
TooltipContent.displayName = "TooltipContent";

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
