import { addDays } from "./dates";

/**
 * Made-up monitoring trends for the demo. Values come from a small repeatable
 * formula based on the study ID, so the same participant always shows the same
 * pattern. Nothing here is measured, stored or connected to a device.
 */
export type TrendPoint = { date: string; value: number | null };

export type Trend = {
  metric: string;
  unit: string;
  decimals: number;
  points: TrendPoint[];
};

const days = 14;

const metrics = {
  "stress-management": {
    metric: "Resting heart rate",
    unit: "beats per minute",
    decimals: 0,
    base: 70,
    spread: 5,
  },
  sleep: {
    metric: "Estimated time asleep",
    unit: "hours",
    decimals: 1,
    base: 6.6,
    spread: 1.3,
  },
  "physical-activity": {
    metric: "Steps",
    unit: "steps",
    decimals: 0,
    base: 4100,
    spread: 1500,
  },
} as const;

function seedFrom(text: string) {
  let seed = 7;
  for (const character of text) {
    seed = (seed * 31 + character.charCodeAt(0)) % 100_003;
  }
  return seed;
}

/** Repeatable value from -1 to 1. */
function wobble(seed: number, day: number) {
  return (
    Math.sin(seed * 0.37 + day * 1.9) * 0.6 + Math.sin(seed + day * 0.7) * 0.4
  );
}

export function hasTrend(
  domainSlug: string,
): domainSlug is keyof typeof metrics {
  return domainSlug in metrics;
}

/** Two weeks ending the day before the session, with one day of missing data. */
export function demoTrend(
  domainSlug: keyof typeof metrics,
  studyId: string,
  sessionDate: string,
): Trend {
  const settings = metrics[domainSlug];
  const seed = seedFrom(studyId + domainSlug);
  const missingDay = 3 + (seed % 7);
  const points = Array.from({ length: days }, (_, day): TrendPoint => {
    const raw = settings.base + settings.spread * wobble(seed, day);
    const factor = 10 ** settings.decimals;
    return {
      date: addDays(sessionDate, day - days),
      value: day === missingDay ? null : Math.round(raw * factor) / factor,
    };
  });
  return {
    metric: settings.metric,
    unit: settings.unit,
    decimals: settings.decimals,
    points,
  };
}
