import { TemplateCategory } from "@/types/domain";

const PORTRAIT_ASSETS: Record<TemplateCategory, string[]> = {
  developer: [
    "/assets/portraits/developer-1.svg",
    "/assets/portraits/developer-2.svg",
  ],
  designer: [
    "/assets/portraits/designer-1.svg",
    "/assets/portraits/designer-2.svg",
  ],
  freelancer: [
    "/assets/portraits/freelancer-1.svg",
    "/assets/portraits/freelancer-2.svg",
  ],
  agency: [
    "/assets/portraits/agency-1.svg",
    "/assets/portraits/agency-2.svg",
  ],
  executive: [
    "/assets/portraits/executive-1.svg",
    "/assets/portraits/executive-2.svg",
  ],
  minimal: [
    "/assets/portraits/minimal-1.svg",
    "/assets/portraits/minimal-2.svg",
  ],
  dark: [
    "/assets/portraits/dark-1.svg",
    "/assets/portraits/dark-2.svg",
  ],
};

const PROJECT_ASSETS: Record<TemplateCategory, string[]> = {
  developer: [
    "/assets/projects/developer-1.svg",
    "/assets/projects/developer-2.svg",
  ],
  designer: [
    "/assets/projects/designer-1.svg",
    "/assets/projects/designer-2.svg",
  ],
  freelancer: [
    "/assets/projects/freelancer-1.svg",
    "/assets/projects/freelancer-2.svg",
  ],
  agency: [
    "/assets/projects/agency-1.svg",
    "/assets/projects/agency-2.svg",
  ],
  executive: [
    "/assets/projects/executive-1.svg",
    "/assets/projects/executive-2.svg",
  ],
  minimal: [
    "/assets/projects/minimal-1.svg",
    "/assets/projects/minimal-2.svg",
  ],
  dark: [
    "/assets/projects/dark-1.svg",
    "/assets/projects/dark-2.svg",
  ],
};

export function getLocalPortrait(category: TemplateCategory, seed: number) {
  const items = PORTRAIT_ASSETS[category];
  return items[seed % items.length];
}

export function getLocalProjectAsset(category: TemplateCategory, index: number, seed: number) {
  const items = PROJECT_ASSETS[category];
  return items[(seed + index) % items.length];
}
