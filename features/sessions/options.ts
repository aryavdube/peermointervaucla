import type { ModuleSummary } from "@/lib/types";

/** The parts of a module that the picker needs. */
export type ModuleOption = Pick<ModuleSummary, "id" | "number" | "title"> & {
  domainSlug: string;
  domainName: string;
};

export function toOptions(modules: ModuleSummary[]): ModuleOption[] {
  return modules.map((item) => ({
    id: item.id,
    number: item.number,
    title: item.title,
    domainSlug: item.domain.slug,
    domainName: item.domain.name,
  }));
}
