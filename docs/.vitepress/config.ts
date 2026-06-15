import { defineConfig } from "vitepress";

/** Slugs must match manual TOC links like `#1-getting-started` (no leading `_`). */
function slugify(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default defineConfig({
  title: "eHire",
  description: "User documentation for eHire — LDP Logistics HR platform",
  lang: "en-US",
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: true,

  head: [
    ["link", { rel: "icon", href: "/Logo-Social.png", type: "image/png" }],
  ],

  markdown: {
    anchor: {
      permalink: true,
    },
    headers: {
      level: [2, 3, 4],
    },
    slugify,
  },

  vite: {
    css: {
      postcss: {
        plugins: [],
      },
    },
  },

  themeConfig: {
    logo: {
      light: "/LDP-dark.png",
      dark: "/logo-light-2.png",
    },
    siteTitle: "Documentation",

    nav: [
      { text: "Home", link: "/" },
      { text: "Introduction", link: "/user-guide/introduction" },
      { text: "User guides", link: "/user-guide/README" },
    ],

    sidebar: [
      {
        text: "Getting started",
        collapsed: false,
        items: [
          { text: "System introduction", link: "/user-guide/introduction" },
          { text: "Documentation index", link: "/user-guide/README" },
          { text: "Multi-region operations", link: "/user-guide/introduction#_15-multi-region-operations" },
        ],
      },
      {
        text: "User guides by role",
        collapsed: false,
        items: [
          { text: "Employee", link: "/user-guide/employee" },
          { text: "HR & Limited HR", link: "/user-guide/hr-limited-hr" },
          { text: "Recruiter & Hiring Manager", link: "/user-guide/recruiter-limited-recruiter" },
          { text: "Administrator", link: "/user-guide/admin" },
        ],
      },
    ],

    outline: {
      level: [2, 3],
      label: "On this page",
    },

    footer: {
      message: "eHire — LDP Logistics",
      copyright: "Copyright © 2026 LDP Logistics",
    },

    search: {
      provider: "local",
    },
  },
});
