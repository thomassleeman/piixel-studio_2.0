"use client";

import * as React from "react";

import {
  BaseDialog,
  BaseDialogClose,
  BaseDialogContent,
  BaseDialogDescription,
  BaseDialogFooter,
  BaseDialogHeader,
  BaseDialogOverlay,
  BaseDialogPortal,
  BaseDialogTitle,
  BaseDialogTrigger,
} from "./base-dialog";
import { cn } from "@/lib/utils";
import { CSSCustomProperties } from "@/types/css";

// Enhanced Dialog components with design system integration
// Uses CSS variables injected by PreviewPanel - no jotai dependency needed
export interface DialogContentProps
  extends React.ComponentProps<typeof BaseDialogContent> {
  dsSize?: "sm" | "default" | "lg" | "xl";
  dsSpacing?: "compact" | "comfortable" | "spacious" | "auto";
  showDesignTokens?: boolean;
}

const Dialog = BaseDialog;

const DialogTrigger = BaseDialogTrigger;

const DialogPortal = BaseDialogPortal;

const DialogClose = BaseDialogClose;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof BaseDialogOverlay>,
  React.ComponentProps<typeof BaseDialogOverlay>
>(({ className, style, ...props }, ref) => {
  const dynamicStyles = React.useMemo(() => {
    const styles: CSSCustomProperties = { ...style };
    // Apply opacity levels from design system
    // Using a fixed middle opacity value that can be overridden
    styles.backgroundColor = "rgba(0, 0, 0, 0.5)";
    return styles;
  }, [style]);

  return (
    <BaseDialogOverlay
      ref={ref}
      className={className}
      style={dynamicStyles}
      {...props}
    />
  );
});
DialogOverlay.displayName = "DialogOverlay";

const DialogContent = React.forwardRef<
  React.ElementRef<typeof BaseDialogContent>,
  DialogContentProps
>(
  (
    {
      className,
      dsSize = "default",
      dsSpacing = "auto",
      showDesignTokens = false,
      style,
      ...props
    },
    ref
  ) => {
    // Generate dynamic styles based on CSS variables already on :root
    const dynamicStyles = React.useMemo(() => {
      const styles: CSSCustomProperties = { ...style };

      // Apply border radius from design system
      styles["--dialog-radius" as any] = "var(--border-radius)";

      // Apply spacing from design system using CSS variables
      if (dsSpacing !== "auto") {
        const spacingMap = {
          compact: "var(--spacing-sm)",
          comfortable: "var(--spacing-md)",
          spacious: "var(--spacing-lg)",
        };
        styles["--dialog-padding" as any] = spacingMap[dsSpacing];
      }

      return styles;
    }, [dsSpacing, style]);

    // Enhanced className with design system integration
    const enhancedClassName = cn(
      // Size variants
      dsSize === "sm" && "sm:max-w-sm",
      dsSize === "lg" && "sm:max-w-2xl",
      dsSize === "xl" && "sm:max-w-4xl",
      // Spacing variants
      dsSpacing === "compact" && "gap-2 p-4",
      dsSpacing === "spacious" && "gap-6 p-8",
      // Design system classes
      showDesignTokens && "ds-debug",
      className
    );

    return (
      <BaseDialogContent
        ref={ref}
        className={enhancedClassName}
        style={dynamicStyles}
        data-ds-size={dsSize}
        data-ds-spacing={dsSpacing}
        {...props}
      />
    );
  }
);
DialogContent.displayName = "DialogContent";

const DialogHeader = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof BaseDialogHeader>
>(({ className, ...props }, ref) => {
  return (
    <BaseDialogHeader
      ref={ref}
      className={className}
      {...props}
    />
  );
});
DialogHeader.displayName = "DialogHeader";

const DialogFooter = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof BaseDialogFooter>
>(({ className, ...props }, ref) => {
  return (
    <BaseDialogFooter
      ref={ref}
      className={className}
      {...props}
    />
  );
});
DialogFooter.displayName = "DialogFooter";

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof BaseDialogTitle>,
  React.ComponentProps<typeof BaseDialogTitle>
>(({ className, style, ...props }, ref) => {
  const dynamicStyles = React.useMemo(() => {
    const styles: CSSCustomProperties = { ...style };
    styles.fontSize = "var(--text-h2)";
    styles.lineHeight = "var(--line-height-h2)";
    return styles;
  }, [style]);

  return (
    <BaseDialogTitle
      ref={ref}
      className={className}
      style={dynamicStyles}
      {...props}
    />
  );
});
DialogTitle.displayName = "DialogTitle";

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof BaseDialogDescription>,
  React.ComponentProps<typeof BaseDialogDescription>
>(({ className, style, ...props }, ref) => {
  const dynamicStyles = React.useMemo(() => {
    const styles: CSSCustomProperties = { ...style };
    styles.fontSize = "var(--text-body)";
    styles.lineHeight = "var(--line-height-body)";
    return styles;
  }, [style]);

  return (
    <BaseDialogDescription
      ref={ref}
      className={className}
      style={dynamicStyles}
      {...props}
    />
  );
});
DialogDescription.displayName = "DialogDescription";

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
