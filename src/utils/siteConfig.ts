export const BRAND_NAME = "PR Promotion Hub";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.prpromotionhub.com").replace(/\/$/, "");
export const REVIEW_DATE = "2026-09-18";
export const CATEGORY_LABELS: Record<string, string> = {
  "public-relations": "Public Relations",
  finance: "Finance",
  technology: "Technology",
  leadership: "Leadership",
  research: "Research & Guides",
  profiles: "Profiles",
};
// Entity categories — used for routing/data but NOT shown in the nav bar
export const ENTITY_CATEGORY_LABELS: Record<string, string> = {
  people: "People", organisation: "Organisation", place: "Place", event: "Event",
};
export const ALL_CATEGORY_LABELS: Record<string, string> = {
  ...CATEGORY_LABELS,
  ...ENTITY_CATEGORY_LABELS,
};
export function getCategoryLabel(category: string): string {
  return ALL_CATEGORY_LABELS[category] || category;
}
export const SITE_DESCRIPTION = "PR Promotion Hub: sourced guides, analysis and perspectives on public relations, corporate communications, finance, banking, technology, business leadership and executive profiles.";

