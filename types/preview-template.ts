// Preview template types
// Defines the structure for different preview templates that users can choose from

import { ReactNode } from "react";

export type PreviewTemplateId =
  | "component-showcase"
  | "landing-page"
  | "dashboard"
  | "e-commerce";

export interface PreviewTemplate {
  id: PreviewTemplateId;
  name: string;
  description: string;
  category: "showcase" | "website" | "application";
  icon?: string;
  component: () => ReactNode;
}

export interface PreviewTemplateRegistry {
  [key: string]: PreviewTemplate;
}
