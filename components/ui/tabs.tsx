"use client";

import * as React from "react";

import {
  BaseTabs,
  BaseTabsList,
  BaseTabsTrigger,
  BaseTabsContent,
} from "./base-tabs";
import { cn } from "@/lib/utils";
import { CSSCustomProperties } from "@/types/css";

// Enhanced Tabs components with design system integration
// Uses CSS variables injected by PreviewPanel - no jotai dependency needed
export interface TabsProps extends React.ComponentProps<typeof BaseTabs> {
  dsOrientation?: "horizontal" | "vertical";
  dsVariant?: "default" | "pills" | "underline";
  dsSpacing?: "compact" | "comfortable" | "spacious" | "auto";
  showDesignTokens?: boolean;
}

export interface TabsListProps
  extends React.ComponentProps<typeof BaseTabsList> {
  dsSize?: "sm" | "default" | "lg";
}

const Tabs = React.forwardRef<React.ElementRef<typeof BaseTabs>, TabsProps>(
  (
    {
      className,
      dsOrientation = "horizontal",
      dsVariant = "default",
      dsSpacing = "auto",
      showDesignTokens = false,
      ...props
    },
    ref
  ) => {
    // Enhanced className with design system integration
    const enhancedClassName = cn(
      // Orientation
      dsOrientation === "vertical" && "flex-row gap-4",
      // Spacing variants
      dsSpacing === "compact" && "gap-1",
      dsSpacing === "spacious" && "gap-4",
      // Design system classes
      showDesignTokens && "ds-debug",
      className
    );

    return (
      <BaseTabs
        ref={ref}
        className={enhancedClassName}
        orientation={dsOrientation}
        data-ds-orientation={dsOrientation}
        data-ds-variant={dsVariant}
        data-ds-spacing={dsSpacing}
        {...props}
      />
    );
  }
);
Tabs.displayName = "Tabs";

const TabsList = React.forwardRef<
  React.ElementRef<typeof BaseTabsList>,
  TabsListProps
>(({ className, dsSize = "default", style, ...props }, ref) => {
  // Generate dynamic styles based on CSS variables already on :root
  const dynamicStyles = React.useMemo(() => {
    const styles: CSSCustomProperties = { ...style };

    // Apply border radius from design system
    styles["--tabs-list-radius" as any] = "var(--border-radius)";

    return styles;
  }, [style]);

  // Enhanced className with design system integration
  const enhancedClassName = cn(
    // Size variants
    dsSize === "sm" && "h-8 p-[2px]",
    dsSize === "lg" && "h-11 p-1",
    className
  );

  return (
    <BaseTabsList
      ref={ref}
      className={enhancedClassName}
      style={dynamicStyles}
      data-ds-size={dsSize}
      {...props}
    />
  );
});
TabsList.displayName = "TabsList";

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof BaseTabsTrigger>,
  React.ComponentProps<typeof BaseTabsTrigger>
>(({ className, style, ...props }, ref) => {
  // Generate dynamic styles based on CSS variables already on :root
  const dynamicStyles = React.useMemo(() => {
    const styles: CSSCustomProperties = { ...style };

    // Apply border radius from design system (slightly smaller than parent)
    styles["--tabs-trigger-radius" as any] = "calc(var(--border-radius) - 2px)";

    return styles;
  }, [style]);

  return (
    <BaseTabsTrigger
      ref={ref}
      className={className}
      style={dynamicStyles}
      {...props}
    />
  );
});
TabsTrigger.displayName = "TabsTrigger";

const TabsContent = React.forwardRef<
  React.ElementRef<typeof BaseTabsContent>,
  React.ComponentProps<typeof BaseTabsContent>
>(({ className, ...props }, ref) => {
  return (
    <BaseTabsContent
      ref={ref}
      className={cn(
        // Add consistent spacing
        "mt-4",
        className
      )}
      {...props}
    />
  );
});
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTrigger, TabsContent };
