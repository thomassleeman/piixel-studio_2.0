// Preview template state atom
// Manages which template is currently displayed in the preview panel

import { atomWithStorage } from "jotai/utils";
import type { PreviewTemplateId } from "@/types/preview-template";

// Persist the selected template across sessions
export const selectedTemplateAtom = atomWithStorage<PreviewTemplateId>(
  "huejitsu-preview-template",
  "component-showcase"
);
