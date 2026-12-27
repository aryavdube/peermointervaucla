import type { ModuleContent, ModuleKind } from "../../lib/types";
import { activityDefaults, activityDrafts } from "./activity";
import { buildModule } from "./build";
import outline from "./outline.json";
import { sleepDefaults, sleepDrafts } from "./sleep";
import { breathingAndGrounding, stressDefaults, stressDrafts } from "./stress";

type SeedModule = {
  number: number;
  kind: ModuleKind;
  /** "source" follows a supplied document. "drafted" was written for this demo. */
  provenance: "source" | "drafted";
  content: ModuleContent;
};

export type SeedDomain = {
  slug: string;
  name: string;
  summary: string;
  modules: SeedModule[];
};

const modulesPerDomain = 19;

/** The curriculum identifies modules 7 and 13 as reviews and 19 as the final plan. */
function kindFor(number: number): ModuleKind {
  if (number === 7 || number === 13) return "review";
  return number === modulesPerDomain ? "plan" : "session";
}

/** Titles and descriptions come from the supplied curriculum outline. */
function outlineSummary(domainIndex: number, number: number) {
  return outline[domainIndex * modulesPerDomain + number - 1][1];
}

const stressModules: SeedModule[] = [];
const draftsBeforeModule4 = 3;
stressDrafts.forEach((draft, index) => {
  const number = index < draftsBeforeModule4 ? index + 1 : index + 2;
  stressModules.push({
    number,
    kind: kindFor(number),
    provenance: "drafted",
    content: buildModule(draft, outlineSummary(0, number), stressDefaults),
  });
});
stressModules.splice(draftsBeforeModule4, 0, {
  number: 4,
  kind: "session",
  provenance: "source",
  content: breathingAndGrounding,
});

const sleepModules = sleepDrafts.map((draft, index): SeedModule => ({
  number: index + 1,
  kind: kindFor(index + 1),
  provenance: "drafted",
  content: buildModule(draft, outlineSummary(1, index + 1), sleepDefaults),
}));

const activityModules = activityDrafts.map((draft, index): SeedModule => ({
  number: index + 1,
  kind: kindFor(index + 1),
  provenance: "drafted",
  content: buildModule(draft, outlineSummary(2, index + 1), activityDefaults),
}));

export const curriculum: SeedDomain[] = [
  {
    slug: "stress-management",
    name: "Stress Management",
    summary:
      "Moves from recognizing personal signs of stress, through practical coping skills, to an individual stress toolkit and plan.",
    modules: stressModules,
  },
  {
    slug: "sleep",
    name: "Sleep",
    summary:
      "Starts with the Veteran's own sleep pattern, builds steady routines and settling strategies, and ends with a personal sleep plan.",
    modules: sleepModules,
  },
  {
    slug: "physical-activity",
    name: "Physical Activity",
    summary:
      "Begins wherever the Veteran is now, finds movement that fits everyday life, and builds a flexible plan for staying active.",
    modules: activityModules,
  },
];
