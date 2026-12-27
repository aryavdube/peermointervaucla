import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import { curriculum } from "./data/curriculum";

/** Builds the version that runs without a server, for GitHub Pages. */
const here = import.meta.dirname;
const output = join(here, "dist");
const shim = (name: string) => join(here, "browser/shims", name);

/** GitHub Pages serves files only, so every known address gets a start page. */
function startPages(): Plugin {
  return {
    name: "start-pages",
    closeBundle() {
      const project = "projects/mobile-monitoring";
      const modules = curriculum.flatMap((domain) =>
        domain.modules.map(
          (item) => `${domain.slug}/${String(item.number).padStart(2, "0")}`,
        ),
      );
      const paths = [
        "login",
        "demo",
        "projects",
        project,
        ...["manuals", "sessions", "sessions/new", "reports"].map(
          (path) => `${project}/${path}`,
        ),
        ...["modules", "media", "members"].map(
          (path) => `${project}/admin/${path}`,
        ),
        ...curriculum.map((domain) => `${project}/manuals/${domain.slug}`),
        ...modules.map((path) => `${project}/manuals/${path}`),
        ...modules.map((path) => `${project}/admin/modules/${path}`),
      ];
      const page = readFileSync(join(output, "index.html"));
      for (const path of paths) {
        const file = join(output, path, "index.html");
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, page);
      }
      // Any other address, such as a new project, starts from here.
      copyFileSync(join(output, "index.html"), join(output, "404.html"));
      writeFileSync(join(output, ".nojekyll"), "");
    },
  };
}

export default defineConfig({
  root: join(here, "browser"),
  base: process.env.PAGES_BASE ?? "/peermointervaucla/",
  publicDir: join(here, "public"),
  plugins: [startPages()],
  esbuild: { jsx: "automatic", jsxImportSource: "browser-jsx" },
  define: {
    "process.env.DEMO_ENABLED": '"1"',
    "process.env.DEMO_DB": '"demo.sqlite"',
    "process.env.STUDY_TIME_ZONE": '"America/Los_Angeles"',
    "process.env.APPROVED_VIDEO_HOSTS": '""',
  },
  resolve: {
    alias: [
      {
        find: /^browser-jsx\/jsx-(dev-)?runtime$/,
        replacement: join(here, "browser/jsx/jsx-runtime.tsx"),
      },
      {
        find: /^(@\/lib|\.)\/shared-copy$/,
        replacement: shim("shared-copy.ts"),
      },
      {
        find: /^next\/(navigation|headers|cache|server)$/,
        replacement: shim("$1.ts"),
      },
      { find: /^next\/(link|form)$/, replacement: shim("$1.tsx") },
      { find: "node:sqlite", replacement: shim("sqlite.ts") },
      {
        find: /^node:(crypto|path|fs\/promises)$/,
        replacement: shim("node.ts"),
      },
      { find: /^sharp$/, replacement: shim("sharp.ts") },
      { find: /^buffer$/, replacement: "buffer/" },
      { find: /^@\//, replacement: `${here}/` },
    ],
  },
  build: {
    outDir: output,
    emptyOutDir: true,
    target: "es2022",
    chunkSizeWarningLimit: 4000,
  },
});
