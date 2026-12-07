export const projectStatuses = ["idea", "wip", "live", "archived"] as const;

export type ProjectStatus = (typeof projectStatuses)[number];

export type Project = {
  slug: string;
  name: string;
  status: ProjectStatus;
  category: string;
  summary: string;
  description: string;
  current: string;
  next: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  external?: {
    label: string;
    href: "https://mlfomo.dev" | "/system-design-atlas";
  };
};

/**
 * Public portfolio data only.
 *
 * Keep this intentionally small. Do not add local paths, private repository
 * links, credentials, internal notes, deployment details, or unpublished
 * implementation data here.
 */
export const projects = [
  {
    slug: "system-design-atlas",
    name: "System Design Atlas",
    status: "live",
    category: "System design reference",
    summary: "An interactive map of the building blocks of modern software systems.",
    description: "Explore components and their trade-offs, connect engineering problems to architecture patterns, and practice capacity estimates.",
    current: "Architecture map, knowledge cards, patterns, and interview tools.",
    next: "Expand the architecture and comparison library.",
    external: { label: "Open Atlas", href: "/system-design-atlas" },
  },
  {
    slug: "mlfomo",
    name: "mlfomo",
    status: "live",
    category: "ML / AI news aggregator",
    summary:
      "An ML/AI news aggregator with a simple interface for quickly finding the stories that matter.",
    description:
      "mlfomo collects posts from machine-learning communities and Hacker News, enriches the articles, and presents the feed with categories and trend views.",
    current: "Live at mlfomo.dev.",
    next: "Continue improving source quality, ranking, and scanability.",
    image: {
      src: "/projects/mlfomo.webp",
      alt: "The mlfomo interface showing category trends, a news heatmap, filters, and trending stories.",
      width: 1600,
      height: 1461,
    },
    external: {
      label: "Visit mlfomo",
      href: "https://mlfomo.dev",
    },
  },
  {
    slug: "skraper-library-tui",
    name: "Skraper Library TUI",
    status: "wip",
    category: "Retro-game library manager",
    summary:
      "A keyboard-driven tool for maintaining a scraped retro-game library and synchronizing it with ES-DE on Steam Deck.",
    description:
      "The PowerShell interface imports ROMs, prepares Skraper metadata, transfers games and artwork, verifies the Steam Deck library, and backs up saves and ES-DE activity.",
    current:
      "The end-to-end library, metadata, transfer, verification, and backup workflows are implemented and in active use.",
    next:
      "Continue refining emulator setup checks, progress reporting, and recovery workflows.",
  },
] as const satisfies readonly Project[];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
