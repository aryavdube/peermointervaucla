import type { ModuleContent, Role, SessionStatus } from "../lib/types";
import type { SeedDomain } from "./curriculum";
import { buildModule } from "./curriculum/build";

/** Every person, study ID and session in this file is fictional. */
export const staff = [
  { id: 1, name: "Jordan Lee", isAdmin: false },
  { id: 2, name: "Morgan Ellis", isAdmin: false },
  { id: 3, name: "Avery Patel", isAdmin: false },
  { id: 4, name: "Casey Brooks", isAdmin: false },
  { id: 5, name: "Taylor Chen", isAdmin: true },
];

/** The people offered on the sign-in page, one for each role. */
export const signInAccounts = [1, 3, 4, 5];

const [jordan, morgan, avery, casey] = staff.map((person) => person.id);

type SeedProject = {
  id: number;
  slug: string;
  name: string;
  description: string;
  members: [userId: number, role: Exclude<Role, "admin">][];
};

export const projects: SeedProject[] = [
  {
    id: 1,
    slug: "mobile-monitoring",
    name: "Mobile Monitoring",
    description:
      "Peer coaches call Veterans every two weeks for about nine months and work through one manual together: stress management, sleep, or physical activity.",
    members: [
      [jordan, "coach"],
      [morgan, "coach"],
      [avery, "investigator"],
      [casey, "editor"],
    ],
  },
  {
    id: 2,
    slug: "harbor",
    name: "Harbor Pilot (fictional)",
    description:
      "A made-up second project. It exists only to show that members, materials and records stay separate between projects.",
    members: [
      [morgan, "coach"],
      [avery, "investigator"],
    ],
  },
];

export const studyIds: Record<string, string[]> = {
  "mobile-monitoring": [
    "MM-1042",
    "MM-1078",
    "MM-1093",
    "MM-1106",
    "MM-1120",
    "MM-1155",
    "MM-1167",
  ],
  harbor: ["HP-2001", "HP-2002"],
};

type SeedSession = {
  projectId: number;
  studyId: string;
  coachId: number;
  domain: string;
  module: number;
  daysAgo: number;
  status: SessionStatus;
  step?: number;
};

type Visit = [module: number, status: SessionStatus];

/** Spaces visits two weeks apart, ending the given number of days ago. */
function biweekly(
  studyId: string,
  coachId: number,
  domain: string,
  lastDaysAgo: number,
  visits: Visit[],
  step?: number,
): SeedSession[] {
  return visits.map(([module, status], index) => ({
    projectId: 1,
    studyId,
    coachId,
    domain,
    module,
    daysAgo: lastDaysAgo + 14 * (visits.length - 1 - index),
    status,
    step: status === "draft" ? step : undefined,
  }));
}

export const seededSessions: SeedSession[] = [
  ...biweekly(
    "MM-1042",
    jordan,
    "stress-management",
    1,
    [
      [1, "completed"],
      [2, "completed"],
      [3, "completed"],
      [4, "draft"],
    ],
    2,
  ),
  ...biweekly("MM-1078", jordan, "sleep", 4, [
    [1, "completed"],
    [2, "completed"],
    [3, "completed"],
    [4, "not_completed"],
    [4, "completed"],
    [5, "completed"],
    [6, "completed"],
  ]),
  ...biweekly("MM-1093", jordan, "physical-activity", 9, [
    [1, "completed"],
    [2, "completed"],
    [3, "completed"],
    [4, "not_completed"],
  ]),
  ...biweekly("MM-1106", morgan, "stress-management", 6, [
    [1, "completed"],
    [2, "completed"],
    [3, "completed"],
    [4, "completed"],
    [5, "completed"],
    [6, "completed"],
    [7, "completed"],
    [8, "completed"],
  ]),
  ...biweekly(
    "MM-1120",
    morgan,
    "sleep",
    2,
    [
      [1, "completed"],
      [2, "completed"],
      [3, "draft"],
    ],
    4,
  ),
  ...biweekly("MM-1155", morgan, "physical-activity", 11, [
    [1, "completed"],
    [2, "completed"],
    [3, "completed"],
    [4, "completed"],
    [5, "completed"],
    [6, "not_completed"],
  ]),
  {
    projectId: 2,
    studyId: "HP-2001",
    coachId: morgan,
    domain: "sample-sessions",
    module: 1,
    daysAgo: 15,
    status: "completed",
  },
  {
    projectId: 2,
    studyId: "HP-2002",
    coachId: morgan,
    domain: "sample-sessions",
    module: 1,
    daysAgo: 8,
    status: "completed",
  },
];

/** Starting text for a module that an editor adds in the content workspace. */
export function blankModule(title: string): ModuleContent {
  const placeholder = "Add text before publishing.";
  return buildModule(
    {
      title,
      purpose: placeholder,
      objectives: [placeholder],
      prepare: "Review the previous goal and any relevant coaching notes.",
      checkIn: {
        say: ["How have things been going since we last spoke?"],
        coach: placeholder,
      },
      monitoring: {
        say: "Does anything in these patterns match what you noticed?",
        coach: "Invite the Veteran to describe their experience first.",
      },
      points: [["Main idea", placeholder]],
      invite: "Would you like to try this together, or just talk it through?",
      practice: {
        kind: "worksheet",
        title: "Practice",
        intro: placeholder,
        items: ["First question"],
        alternative: "Talk about the idea without practicing.",
      },
      debrief: ["What did you notice?"],
      goal: {
        say: ["Is there anything you would like to try before we talk again?"],
        example: placeholder,
      },
      barriers: [["A common barrier", placeholder]],
      wrap: "What stands out to you from today?",
      safety: "Stop if the Veteran is uncomfortable. Offer another option.",
      handout: {
        title,
        opening: ["The main idea", placeholder],
        sections: [{ heading: "Try it", steps: [placeholder] }],
        choices: ["Try it once"],
        questions: ["When might I try it?", "What could help me remember?"],
        reminder: "Notice what works for you and share it with your coach.",
      },
    },
    placeholder,
    {
      trendName: "monitoring",
      monitoringGuidance: [
        "Look at trends together, not isolated readings. The device cannot determine how someone feels.",
      ],
      safety: [
        "Peer coaches support everyday skills. They do not diagnose or deliver psychotherapy.",
        "Follow approved escalation procedures for concerning symptoms or safety issues.",
      ],
    },
  );
}

const harborModule = buildModule(
  {
    title: "Getting to Know Each Other",
    purpose:
      "Show that this project has its own materials, separate from Mobile Monitoring.",
    objectives: ["Introduce the coach and the purpose of the calls."],
    prepare: "This is sample text for a fictional project.",
    checkIn: {
      say: ["Is this still a good time to talk?"],
      coach: "Sample guidance. A real project would add its own.",
    },
    monitoring: {
      say: "Is there anything about the past week you would like to mention first?",
      coach: "This fictional project has no monitoring data.",
    },
    points: [
      [
        "What the calls are for",
        "A place to talk through one topic at a time.",
      ],
    ],
    invite: "Would you like to talk about how these calls could be useful?",
    practice: {
      kind: "worksheet",
      title: "Setting up our calls",
      intro: "A short sample exercise.",
      items: ["A good time to call", "What to do if we get cut off"],
      alternative: "Agree on the next call and leave the rest for later.",
    },
    debrief: ["Does that plan work for you?"],
    goal: {
      say: [
        "Is there anything you would like to think about before next time?",
      ],
      example: "I will write down one question for our next call.",
    },
    barriers: [["Missed calls", "Agree on one backup time."]],
    wrap: "Thank you for talking with me. When should we speak next?",
    safety: "Sample text only. This is not an approved protocol.",
    handout: {
      title: "About Our Calls",
      opening: ["What to expect", "Sample handout for a fictional project."],
      sections: [
        {
          heading: "Before our next call",
          steps: ["Pick a quiet place.", "Have your questions ready."],
        },
      ],
      choices: ["Write down one question"],
      questions: ["When is a good time to talk?", "What would I like to ask?"],
      reminder: "You can change the time or skip a call.",
    },
  },
  "Placeholder session for the fictional second project. It is not part of any intervention.",
  {
    trendName: "monitoring",
    monitoringGuidance: [],
    safety: [
      "Follow approved escalation procedures for concerning symptoms or safety issues.",
    ],
  },
);

export const harborDomain: SeedDomain = {
  slug: "sample-sessions",
  name: "Sample Sessions",
  summary: "One placeholder session. Not a real curriculum.",
  modules: [
    {
      number: 1,
      kind: "session",
      provenance: "drafted",
      content: harborModule,
    },
  ],
};
