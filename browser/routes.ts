import type { ReactNode } from "react";

type Props = {
  params: Promise<never>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export type PageModule = {
  default: (props: Props) => ReactNode | Promise<ReactNode>;
  metadata?: { title?: unknown };
  generateMetadata?: (props: Props) => Promise<{ title?: unknown }>;
};
export type RouteModule = Partial<
  Record<
    "GET" | "POST",
    (request: never, context: { params: Promise<never> }) => Promise<Response>
  >
>;

/** Finds the same files that Next.js does and turns folders into addresses. */
function table<Module>(files: Record<string, Module>) {
  return Object.entries(files)
    .map(([file, module]) => {
      const path = file
        .replace("../app", "")
        .replace(/\/(page|route)\.tsx?$/, "")
        .replace(/\/\([^)]+\)/g, "");
      const names: string[] = [];
      const pattern = path
        .replaceAll(".", "\\.")
        .replace(/\[([^\]]+)\]/g, (_, name: string) => {
          names.push(name);
          return "([^/]+)";
        });
      return {
        file,
        module,
        names,
        pattern: new RegExp(`^${pattern || "/"}$`),
      };
    })
    .sort((a, b) => a.names.length - b.names.length);
}

export const pages = table(
  import.meta.glob<PageModule>("../app/**/page.tsx", { eager: true }),
);
export const handlers = table(
  import.meta.glob<RouteModule>("../app/**/route.ts", { eager: true }),
);

export function match<Module>(
  routes: ReturnType<typeof table<Module>>,
  path: string,
) {
  for (const route of routes) {
    const found = route.pattern.exec(path);
    if (!found) continue;
    const params = Object.fromEntries(
      route.names.map((name, index) => [
        name,
        decodeURIComponent(found[index + 1]),
      ]),
    );
    return { ...route, params };
  }
  return null;
}
