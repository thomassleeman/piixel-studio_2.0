// Live preview panel component
// Shows real-time updates as design system changes

"use client";

import { useEffect } from "react";
import { useAtom, useAtomValue } from "jotai";
import { previewCSSAtom } from "@/atoms/design-system";
import { selectedTemplateAtom } from "@/atoms/preview-template";
import { getTemplate, getAllTemplates } from "@/lib/preview/template-registry";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export function PreviewPanel() {
  const cssVars = useAtomValue(previewCSSAtom);
  const [selectedTemplateId, setSelectedTemplateId] = useAtom(selectedTemplateAtom);

  // Inject CSS variables into the document root for live preview
  useEffect(() => {
    const root = document.documentElement;

    Object.entries(cssVars).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });

    // Cleanup function to remove variables on unmount
    return () => {
      Object.keys(cssVars).forEach((property) => {
        root.style.removeProperty(property);
      });
    };
  }, [cssVars]);

  // Get the selected template
  const selectedTemplate = getTemplate(selectedTemplateId);
  const TemplateComponent = selectedTemplate?.component;

  return (
    <div className="h-full bg-background overflow-auto">
      <div className="p-6">
        <div className="mb-6 space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Live Preview</h3>
            <p className="text-sm text-foreground/60">
              See your design system in action with real components
            </p>
          </div>

          {/* Template Selector */}
          <div className="space-y-2">
            <Label htmlFor="template-select">Preview Template</Label>
            <Select
              value={selectedTemplateId}
              onValueChange={(value) => setSelectedTemplateId(value as any)}
            >
              <SelectTrigger id="template-select" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {getAllTemplates().map((template) => (
                  <SelectItem key={template.id} value={template.id}>
                    <div className="flex items-center gap-2">
                      <span>{template.icon}</span>
                      <div className="flex flex-col items-start">
                        <span className="font-medium">{template.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {template.description}
                        </span>
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Render Selected Template */}
        {TemplateComponent ? (
          <TemplateComponent />
        ) : (
          <div className="text-center text-muted-foreground py-12">
            Template not found
          </div>
        )}
      </div>
    </div>
  );
}
