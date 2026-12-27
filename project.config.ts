const appConfig = {
  displayName: "Kanak Kholwal",
  shortName: "Kanak",
  initials: "KK",
  role: "Product Engineer",
  avatar: "https://github.com/kanakkholwal.png",
  location: "India",
  bio: "Product engineer building dev tools and agentic apps.",
  description:
    "Product engineer in India. I build products end to end, from Baby UI and Recast to GlyphTeX and Docvia. Open to founding engineer roles.",
  summary: `I thrive on solving complex problems and building impactful products. From developing scalable architectures to integrating AI solutions, my goal is to create software that makes a real difference. Always eager to learn, contribute to open source, and collaborate with like-minded developers. Check out my work below, and feel free to reach out.`,
  applicableRoles: [
    "Product Engineer",
    "Software Developer",
    "Open Source Contributor",
    "Tech Blogger",
    "Indie Hacker",
    "Design Engineer",
    "Creating with code. Small details matter.",
  ],
  // site related
  siteName: "Kanak Kholwal Portfolio",
  siteUrl: "kanakkholwal.eu.org",
  url: "https://kanakkholwal.eu.org",
  emails: ["contact@kanak.eu.org", "me@kanak.eu.org", "contact@kanakkholwal.eu.org"],
  creator: "Kanak Kholwal",
  authors: [
    { name: "Kanak Kholwal", url: "https://kanakkholwal.eu.org" },
    { name: "Kanak Kholwal", url: "https://kanak-kholwal.eu.org" },
    { name: "Kanak Kholwal", url: "https://kanak.eu.org" },
  ],

  skills: {
    frontend: Array.from(
      new Set([
        "react",
        "nextjs",
        "svelte",
        "sveltekit",
        "typescript",
        "tailwindcss",
        "vite",
        "tauri",
        "tanstack",
        "framer",
        "babyui",
        "shadcnui",
        "baseui",
        "d3",
        "expo",
        "sass",
        "bootstrap",
        "html",
        "css",
        "svg",
        "wasm",
      ]),
    ),
    backend: Array.from(
      new Set([
        "nodejs",
        "go",
        "rust",
        "python",
        "express",
        "hono",
        "graphql",
        "trpc",
        "grpc",
        "socketio",
        "betterauth",
        "bun",
        "sqs",
        "reactemail",
        "nodemailer",
        "resend",
        "brevo",
      ]),
    ),
    database: Array.from(
      new Set(["postgres", "supabase", "neon", "sqlite", "mongodb", "mongoose", "redis", "firebase", "drizzle"]),
    ),
    devops: Array.from(
      new Set([
        "docker",
        "gcp",
        "azure",
        "vercel",
        "cloudflare",
        "git",
        "github",
        "turborepo",
        "cicd",
        "harness",
        "grafana",
      ]),
    ),
    ai: Array.from(
      new Set([
        "openai",
        "anthropic",
        "mistral",
        "deepseek",
        "openrouter",
        "gemini",
        "mcp",
        "aisdk",
        "langchain",
        "langgraph",
        "llamaindex",
        "langfuse",
        "huggingface",
        "pytorch",
        "ollama",
        "llamacpp",
        "stt",
        "tts",
      ]),
    ),
    tools: Array.from(
      new Set(["docvia", "figma", "notion", "postman", "latex", "vitest", "biome", "npm", "pnpm", "yarn", "ffmpeg"]),
    ),
  },

  attribution: {
    journey: [
      "The first version of this website was created in 2022. I was just getting started with web technologies and built that one with vanilla js, after that I used some templates and code snippets from here and there, those version are still open source back then. The old version is actually open-sourced.",
      "Recently, in 2025, it was time for an evolution. I completely redesigned the site to better showcase my current front-end development capabilities, focusing on a clean aesthetic and refined animations.",
      "In October 2026 I rebuilt it again on Baby UI, my own component library, with one design instead of four.",
      "I would like to express my thanks to all of websites that inspired me to build this website (non-exhaustive):",
    ],
    list: [
      {
        person: "Josh W. Comeau",
        attribute: " blog and micro-interactions",
      },
      {
        person: "Aayush Bharti",
        attribute: " bucket list page",
      },
      {
        person: "Aniket Pawar",
        attribute: "home layout, intro screen and case-study format",
        url: "https://www.aniketpawar.com",
      },
      {
        person: "Designeer",
        attribute: "sidebar shell and catalogue details",
        url: "https://www.designeer.xyz",
      },
    ] as { person: string; attribute: string; url?: string }[],
  },
  bucketList: [
    {
      name: "SkyDiving",
      completed: false,
      description: null,
      images: [],
    },
    {
      name: "Create Portfolio Website",
      completed: true,
      description: "October 2025, https://kanak.eu.org",
      images: [],
    },
    {
      name: "Do a Marathon",
      completed: true,
      description: "October 2024",
      images: [],
    },
    {
      name: "Solo travel to another country",
      completed: false,
      description: null,
      images: [],
    },
    {
      name: "Impactful Software Project",
      completed: false,
      description: null,
      images: [],
    },
    {
      name: "Actual World Tour",
      completed: false,
      description: null,
      images: [],
    },
    {
      name: "Get 100+ followers on Github",
      completed: true,
      description: null,
      images: [],
    },
    {
      name: "Get 1000+ followers on Github",
      completed: false,
      description: null,
      images: [],
    },
    {
      name: "Speak at an international conference or Ted talk",
      completed: false,
      description: null,
      images: [],
    },
    {
      name: "Publish a Research Paper",
      completed: false,
      description: null,
      images: [],
    },
    {
      name: "3 month Europe Trip with a Remote Job",
      completed: false,
      description: null,
      images: [],
    },
  ],
  keywords: [
    "Kanak Kholwal",
    "Kanak",
    "product engineer",
    "design engineer",
    "founding engineer",
    "full stack engineer",
    "React",
    "TypeScript",
    "Rust",
    "Baby UI",
    "Recast",
    "GlyphTeX",
    "Docvia",
    "open source",
    "India",
  ],
  seo: {
    title: "Kanak Kholwal | Product Engineer",
    description: "Projects, writing and open source work by Kanak Kholwal, a product engineer in India.",
    locale: "en_US",
    category: "Portfolio",
    type: "website",
    publisher: "Kanak Kholwal",
    geo: {
      position: "26.8467;80.9462",
      placename: "Rajasthan, India",
      region: "IN",
    },
  },
  social: {
    github: "https://github.com/kanakkholwal",
    linkedin: "https://www.linkedin.com/in/kanak-kholwal",
    twitter: "https://twitter.com/kanakkholwal",
    "cal.com": "https://cal.com/kanakkholwal",
    medium: "https://medium.com/@kanakkholwal",
  },
  usernames: {
    github: "kanakkholwal",
    medium: "kanakkholwal",
    youtube: "kanakkholwal",
    twitter: "kanakkholwal",
    linkedin: "kanak-kholwal",
  },
  flags: {
    enableOgImage: false,
  },
  verifications: {
    "google.analytics": "G-95KQZNMSSE",
    "google.adsense": "ca-pub-2219281381026289",
  },
  // Public analytics mapping (no secrets). Fetched at runtime and cached by Next.js;
  // the GA read key is a server env var (GA_SERVICE_ACCOUNT_KEY). propertyId is numeric GA4.
  analytics: {
    site: {
      label: "kanak.eu.org",
      source: "ga" as const,
      measurementId: "G-95KQZNMSSE",
      propertyId: "504095479", // fill numeric GA4 property id (Admin → Property Settings)
    },
    projects: [
      { id: "college-ecosystem", source: "ga" as const, label: "nith.eu.org", propertyId: "381127908" },
      { id: "orbit", source: "ga" as const, label: "orbit.nexonauts.com", propertyId: "525140272" },
      // Numeric GA4 property id, not the G-X1BF4S5L5L measurement id.
      { id: "glyphtex", source: "ga" as const, label: "glyphtex.nexonauts.com", propertyId: "541593736" },
      // PostHog project ids are public (they appear in the app URL); the read key is a server secret.
      { id: "recast", source: "posthog" as const, label: "recast.li", projectId: "447855", host: "us" as const },
      { id: "docvia", source: "posthog" as const, label: "docvia.dev", projectId: "644195", host: "us" as const },
      {
        id: "baby-ui",
        source: "posthog" as const,
        label: "baby-ui.nexonauts.com",
        projectId: "628504",
        host: "us" as const,
      },
    ],
  },
  statsConfig: {
    npmPackages: [
      "custom-domain-sdk",
      "nexo-editor",
      "nexo-mdx",
      "remark-plugins",
      "pdf-tables-parser",
      "barcode-react",
      "mailer-easy",
      "nexo-html2jsx",
      "nexo-deck-swiper",
      // Docvia: every package in the @docvia org (the bare `docvia` package is not mine).
      "@docvia/cli",
      "@docvia/core",
      "@docvia/build",
      "@docvia/markdown",
      "@docvia/search",
      "@docvia/plugin-mermaid",
      "@docvia/plugin-openapi",
      "@docvia/plugin-shiki",
    ],
    repositories: [
      {
        name: "orbit",
        repo: "kanakkholwal/orbit",
        repoBeatsUri: "https://repobeats.axiom.co/api/embed/7428b9d86909d3ebe378193443428b47e901c5b3.svg",
      },
      {
        name: "college-ecosystem",
        repo: "kanakkholwal/college-ecosystem",
        repoBeatsUri: "https://repobeats.axiom.co/api/embed/5c24e4ec8193c618a748a6339fb9eae49ad645ee.svg",
      },
      {
        name: "glyphtex",
        repo: "kanakkholwal/glyphtex",
        repoBeatsUri: "",
      },
      {
        name: "baby-ui",
        repo: "kanakkholwal/baby-ui",
        repoBeatsUri: "",
      },
      {
        name: "recast",
        repo: "kanakkholwal/recast",
        repoBeatsUri: "https://repobeats.axiom.co/api/embed/48a0fbae00fde61a7b572ede300674e3c5ea4f68.svg",
      },
      {
        name: "docvia",
        repo: "kanakkholwal/docvia",
        repoBeatsUri: "https://repobeats.axiom.co/api/embed/f7838bfc240cbade0730ee9f752d9d96f7701769.svg",
      },
      {
        name: "nexo-mdx",
        repo: "kanakkholwal/nexo-mdx",
        repoBeatsUri: "https://repobeats.axiom.co/api/embed/e66720ef5fadf321ae59f5a9ae917ff738d6653d.svg",
      },

      {
        name: "nexonauts",
        repo: "kanakkholwal/nexonauts",
        repoBeatsUri: "https://repobeats.axiom.co/api/embed/5c24e4ec8193c618a748a6339fb9eae49ad645ee.svg",
      },
      {
        name: "nexo-editor",
        repo: "kanakkholwal/nexo-editor",
        repoBeatsUri: "https://repobeats.axiom.co/api/embed/cf1b65e0830b9fc55bc538fdff36a7d416a53976.svg",
      },
    ],
    flags: {
      repoBeats: false,
      versionAdoptionGraph: false,
    },
  },
  footerLinks: {
    general: [
      {
        label: "Home",
        href: "/",
      },

      {
        label: "Projects",
        href: "/projects",
      },
      {
        label: "Blog",
        href: "/blog",
      },
      {
        label: "Docs",
        href: "/docs",
      },
      {
        label: "OS Stats",
        href: "/stats",
      },
      {
        label: "Analytics",
        href: "/analytics",
      },
    ],
    specifics: [
      {
        label: "Bucket List",
        href: "/bucket-list",
      },
      {
        label: "Journey",
        href: "/journey",
      },
    ],
    more: [
      {
        label: "Book a call",
        href: "/contact",
      },
      {
        label: "Links",
        href: "/links",
      },
      {
        label: "Attributions",
        href: "/attribution",
      },
    ],
  },
};

// immutable export
Object.freeze(appConfig);

export { appConfig };
export const resume_link = "https://drive.google.com/drive/folders/1dgEd1npDuh08nUtgmc1E4T2QvpeKYpA1?usp=sharing";
