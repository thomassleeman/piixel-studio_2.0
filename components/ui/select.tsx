"use client";

import * as React from "react";

import {
  BaseSelect,
  BaseSelectContent,
  BaseSelectGroup,
  BaseSelectItem,
  BaseSelectLabel,
  BaseSelectScrollDownButton,
  BaseSelectScrollUpButton,
  BaseSelectSeparator,
  BaseSelectTrigger,
  BaseSelectValue,
} from "./base-select";
import { cn } from "@/lib/utils";
import { CSSCustomProperties } from "@/types/css";

// Enhanced Select components with design system integration
// Uses CSS variables injected by PreviewPanel - no jotai dependency needed
export interface SelectTriggerProps
  extends React.ComponentProps<typeof BaseSelectTrigger> {
  dsTheme?: "primary" | "secondary" | "auto";
  dsSize?: "sm" | "default" | "lg";
  showDesignTokens?: boolean;
}

const Select = BaseSelect;

const SelectGroup = BaseSelectGroup;

const SelectValue = BaseSelectValue;

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof BaseSelectTrigger>,
  SelectTriggerProps
>(
  (
    {
      className,
      size = "default",
      dsTheme = "auto",
      dsSize = "default",
      showDesignTokens = false,
      style,
      ...props
    },
    ref
  ) => {
    // Generate dynamic styles based on CSS variables already on :root
    const dynamicStyles = React.useMemo(() => {
      const styles: CSSCustomProperties = { ...style };

      // Apply theme colors using CSS variables
      if (dsTheme !== "auto") {
        styles["--select-accent" as any] = `var(--${dsTheme}-color)`;
      }

      // Apply border radius from design system
      styles["--select-radius" as any] = "var(--border-radius)";

      return styles;
    }, [dsTheme, style]);

    // Enhanced className with design system integration
    const enhancedClassName = cn(
      // Size variants
      dsSize === "sm" && "h-8 px-2 text-sm",
      dsSize === "lg" && "h-11 px-4 text-base",
      // Theme variants
      dsTheme !== "auto" && "ds-themed",
      showDesignTokens && "ds-debug",
      className
    );

    return (
      <BaseSelectTrigger
        ref={ref}
        className={enhancedClassName}
        size={
          dsSize === "lg" ? "default" : dsSize === "default" ? size : dsSize
        }
        style={dynamicStyles}
        data-ds-theme={dsTheme}
        data-ds-size={dsSize}
        {...props}
      />
    );
  }
);
SelectTrigger.displayName = "SelectTrigger";

const SelectContent = React.forwardRef<
  React.ElementRef<typeof BaseSelectContent>,
  React.ComponentProps<typeof BaseSelectContent>
>(({ className, style, ...props }, ref) => {
  const dynamicStyles = React.useMemo(() => {
    const styles: CSSCustomProperties = { ...style };

    // Apply border radius from design system using CSS variables
    styles["--select-content-radius" as any] = "var(--border-radius)";

    return styles;
  }, [style]);

  return (
    <BaseSelectContent
      ref={ref}
      className={className}
      style={dynamicStyles}
      {...props}
    />
  );
});
SelectContent.displayName = "SelectContent";

const SelectLabel = BaseSelectLabel;

const SelectItem = React.forwardRef<
  React.ElementRef<typeof BaseSelectItem>,
  React.ComponentProps<typeof BaseSelectItem>
>(({ className, ...props }, ref) => {
  return <BaseSelectItem ref={ref} className={className} {...props} />;
});
SelectItem.displayName = "SelectItem";

const SelectSeparator = BaseSelectSeparator;

const SelectScrollUpButton = BaseSelectScrollUpButton;

const SelectScrollDownButton = BaseSelectScrollDownButton;

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
