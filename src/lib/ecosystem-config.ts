/**
 * Cross-website URL configuration for the Hue & Pie ecosystem.
 * Production Vercel defaults can be overridden per environment via VITE_* env vars.
 */
export const ECOSYSTEM_URLS = {
  mainPortfolio:
    import.meta.env["VITE_MAIN_PORTFOLIO_URL"] || "https://hue-and-pie.vercel.app",
  wallConcepts:
    import.meta.env["VITE_WALL_CONCEPTS_URL"] || "https://hue-and-pie-wall-revamp.vercel.app",
  ceilingConcepts:
    import.meta.env["VITE_CEILING_CONCEPTS_URL"] || "https://hue-pie-ceiling.vercel.app",
  flooringConcepts:
    import.meta.env["VITE_FLOOR_CONCEPTS_URL"] ||
    import.meta.env["VITE_FLOORING_CONCEPTS_URL"] ||
    "https://hue-pie-flooring.vercel.app",
  mirrorConcepts:
    import.meta.env["VITE_MIRROR_CONCEPTS_URL"] || "https://hue-pie-mirroring.vercel.app",
} as const;

export const VERTICAL_LINKS = [
  {
    id: "wall-design",
    title: "Wall Design",
    buttonLabel: "Explore Wall Design",
    href: ECOSYSTEM_URLS.wallConcepts,
    shortLabel: "Bespoke Wall Panelling & Architectural Finishes",
  },
  {
    id: "ceiling-design",
    title: "Ceiling Design",
    buttonLabel: "Explore Ceiling Design",
    href: ECOSYSTEM_URLS.ceilingConcepts,
    shortLabel: "False Ceilings, Lighting & Architectural Overhead",
  },
  {
    id: "flooring-solutions",
    title: "Flooring Solutions",
    buttonLabel: "Explore Flooring",
    href: ECOSYSTEM_URLS.flooringConcepts,
    shortLabel: "Wooden-Look, Stone-Look, Marble-Look & Tile Surfaces",
  },
  {
    id: "mirror-design",
    title: "Mirror Design",
    buttonLabel: "Explore Mirrors",
    href: ECOSYSTEM_URLS.mirrorConcepts,
    shortLabel: "Decorative, Full-Length & Custom Architectural Mirrors",
  },
] as const;
