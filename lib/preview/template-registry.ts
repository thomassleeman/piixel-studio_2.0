// Preview Template Registry
// Central registry for all available preview templates

import type { PreviewTemplate, PreviewTemplateRegistry } from "@/types/preview-template";
import { ComponentShowcase } from "@/components/preview/ComponentShowcase";
import { LandingPageTemplate } from "@/components/preview/templates/LandingPageTemplate";
import { DashboardTemplate } from "@/components/preview/templates/DashboardTemplate";
import { EcommerceTemplate } from "@/components/preview/templates/EcommerceTemplate";

export const previewTemplates: PreviewTemplateRegistry = {
  "component-showcase": {
    id: "component-showcase",
    name: "Component Showcase",
    description: "Comprehensive view of all design system components",
    category: "showcase",
    icon: "📦",
    component: ComponentShowcase,
  },
  "landing-page": {
    id: "landing-page",
    name: "Landing Page",
    description: "Marketing landing page layout",
    category: "website",
    icon: "🚀",
    component: LandingPageTemplate,
  },
  "dashboard": {
    id: "dashboard",
    name: "Dashboard",
    description: "Application dashboard with charts and cards",
    category: "application",
    icon: "📊",
    component: DashboardTemplate,
  },
  "e-commerce": {
    id: "e-commerce",
    name: "E-commerce",
    description: "Online store product listing",
    category: "website",
    icon: "🛒",
    component: EcommerceTemplate,
  },
};

export function getTemplate(id: string): PreviewTemplate | undefined {
  return previewTemplates[id];
}

export function getAllTemplates(): PreviewTemplate[] {
  return Object.values(previewTemplates);
}

export function getTemplatesByCategory(
  category: "showcase" | "website" | "application"
): PreviewTemplate[] {
  return Object.values(previewTemplates).filter(
    (template) => template.category === category
  );
}
