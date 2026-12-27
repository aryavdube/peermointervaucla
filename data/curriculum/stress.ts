import type { ModuleContent } from "../../lib/types";
import {
  buildHandout,
  coachingApproach,
  emptyMedia,
  type DomainDefaults,
  type DraftedModule,
} from "./build";

export const stressDefaults: DomainDefaults = {
  trendName: "stress-related",
  monitoringGuidance: [
    "Look at trends together, not isolated readings. The device cannot diagnose stress or determine how someone feels.",
    "If data are missing, continue using the Veteran's own experience.",
  ],
  safety: [
    "Peer coaches support everyday coping skills. They do not diagnose, deliver psychotherapy, or interpret wearable data as clinical alerts.",
    "Follow approved escalation procedures for concerning symptoms or safety issues.",
  ],
};

/**
 * Module 4 follows the supplied Peer Coach Guide, Veteran handout and website
 * example. Wording is kept close to those documents on purpose.
 */
export const breathingAndGrounding: ModuleContent = {
  title: "Breathing & Grounding",
  summary:
    "Introduces simple breathing and grounding strategies that can be used during periods of heightened stress. The Veteran practices one or more brief techniques and chooses a strategy to try in everyday life.",
  purpose:
    "Help Veterans recognize physical signs of stress and explore two optional, practical coping strategies: comfortable breathing and sensory grounding.",
  minutes: "25–35 minutes",
  objectives: [
    "Identify at least one personal sign of increasing stress.",
    "Explain the difference between comfortable breathing and grounding.",
    "Try a technique, or choose an alternative if it feels uncomfortable.",
    "Choose an achievable between-session practice goal, if desired.",
  ],
  preparation: [
    "Review the previous goal and any relevant coaching notes.",
    "Check available monitoring trends, recognizing that device estimates are imperfect.",
    "Have the Veteran handout ready and review escalation procedures.",
  ],
  approach: coachingApproach,
  checkIn: {
    minutes: "4–5 min",
    say: [
      "How have things been going since we last spoke? Were there moments when you noticed stress building? What helped, even a little?",
      "What did you notice in your body, thoughts, or behavior?",
      "What got in the way of trying your previous goal?",
    ],
    coach: [
      "Reinforce observation and effort, even if the previous goal was not completed. Avoid framing missed practice as noncompliance.",
    ],
  },
  monitoring: {
    minutes: "3–5 min",
    say: [
      "Does anything in these patterns match what you noticed? Or does it tell a different story?",
    ],
    coach: [
      "Invite the Veteran to describe their experience before discussing any available stress-related wearable information.",
      "Look at trends together, not isolated readings. The device cannot diagnose stress or determine how someone feels.",
      "If data are missing, continue the session using the Veteran's experiences.",
    ],
  },
  skill: {
    minutes: "5 min",
    say: [
      "Some people find it helpful to notice their breathing. Others prefer focusing on what is around them. Would you like to try one, or would you rather talk through the options?",
    ],
    coach: [
      "Ask which technique the Veteran would prefer. Practice briefly, then ask how it felt. The exercise is a demonstration aid, not a prescribed treatment dose.",
      "If attention to breathing causes dizziness, panic, or discomfort, stop and offer grounding or an ordinary conversation instead. If grounding is distressing, do not insist on continuing.",
    ],
  },
  talkingPoints: [
    {
      heading: "Stress can affect the body",
      text: "When people feel stressed, they may notice faster breathing, tension, restlessness, or difficulty concentrating. Brief coping strategies may help some people feel steadier or create a moment to decide what to do next.",
    },
    {
      heading: "Comfortable breathing",
      text: "Notice the natural breath, without forcing deep inhalations or holding the breath. If it feels good, allow an easy, slightly slower exhale.",
    },
    {
      heading: "Sensory grounding",
      text: "Shift attention to the immediate surroundings by naming things you can see, feel, and hear. Keeping eyes open and choosing neutral or pleasant objects is fine.",
    },
  ],
  practice: {
    kind: "senses",
    title: "A simple sensory grounding exercise",
    intro:
      "Look around and notice a few things in your environment. You can keep your eyes open. There is no right or wrong way to feel afterward.",
    columns: ["See", "Feel", "Hear"],
    items: [
      "Objects around you",
      "Feet, chair, clothing",
      "Sounds near or far",
    ],
    alternativeTitle: "Comfortable breathing",
    alternative:
      "Find a position that feels comfortable. Notice your natural breathing. If comfortable, allow an easy, slightly slower exhale. Return to your usual breathing. You do not need to breathe deeply, hold your breath, or follow a particular pace. Stop if uncomfortable.",
  },
  debrief: {
    minutes: "4–6 min",
    say: [
      "What did you notice?",
      "Did any part feel helpful or uncomfortable?",
      "Would you want to use this again, change it, or try something else?",
    ],
    coach: [
      "Do not promise immediate relief. A technique may help one person and not another, and the Veteran's preferences determine whether to continue.",
    ],
  },
  goal: {
    minutes: "5 min",
    say: [
      "Of what we talked about today, is there anything you'd like to try before our next conversation?",
      "When might you want to try this?",
      "How confident do you feel?",
      "What might get in the way?",
      "Would a smaller goal be more realistic?",
    ],
    coach: [
      "The Veteran may choose not to set a goal. That choice can be documented without judgment.",
    ],
  },
  exampleGoal:
    "Before my next appointment, I will try the 3-2-1 grounding exercise once and notice whether it feels useful.",
  barriers: [
    {
      heading: "Forgetting in the moment",
      text: "Attach the practice to something already scheduled, such as an appointment. A reminder next to the calendar can help.",
    },
    {
      heading: "Breathing feels uncomfortable",
      text: "Set it aside. Offer grounding, another option, or an ordinary conversation.",
    },
  ],
  wrapUp: {
    minutes: "3–4 min",
    say: [
      "Today we talked about how stress can show up in the body and explored ways to respond. What felt most useful? What, if anything, would you like to try before we meet again?",
    ],
    coach: [
      "Summarize the Veteran's preferred technique, whether it felt useful, the agreed goal (or choice not to set one), likely barriers, and next contact. Record only in the study-approved system.",
    ],
  },
  closingChecklist: [
    "Ask the Veteran to summarize their preferred strategy in their own words.",
    "Confirm the goal or decision not to set one.",
    "Discuss any practical barriers or needed adaptations.",
    "Confirm next contact and how to obtain appropriate support if concerns arise.",
  ],
  safety: [
    "Do not insist on breathing or mindfulness if it increases distress. Offer grounding or another option.",
    ...stressDefaults.safety,
  ],
  handout: {
    ...buildHandout({
      title: "A Moment to Reset",
      opening: [
        "When stress shows up",
        "Stress can feel like tense muscles, racing thoughts, restlessness, or trouble focusing. You can try a brief pause to see what helps you feel steadier.",
      ],
      sections: [
        {
          label: "Option 1",
          heading: "Comfortable breathing",
          steps: [
            "Find a position that feels comfortable.",
            "Notice your natural breathing.",
            "If comfortable, allow an easy, slightly slower exhale.",
            "Return to your usual breathing.",
          ],
          tip: "You do not need to breathe deeply or hold your breath. If paying attention to breathing feels uncomfortable, stop and try grounding instead.",
        },
        {
          label: "Option 2",
          heading: "Grounding with your senses",
          layout: "senses",
          steps: [
            "Objects around you",
            "Feet, chair, clothing",
            "Sounds near or far",
          ],
          text: "Look around and notice a few things in your environment. You can keep your eyes open. There is no right or wrong way to feel afterward.",
        },
      ],
      choices: ["Comfortable breathing", "3-2-1 grounding"],
      questions: [
        "When might I try it?",
        "What might get in the way?",
        "What could help me remember?",
      ],
      reminder:
        "You do not have to make stress disappear. These are options to experiment with, not tests to pass. Notice what works for you, and talk with your peer coach about what you discover.",
    }),
    choicesHeading: "Which strategy would I like to try?",
  },
  media: {
    ...emptyMedia,
    videoUrl: "/demo/grounding-sample.mp4",
    videoTitle: "Sample clip: leading 3-2-1 grounding",
  },
};

/** Drafted sessions for modules 1 to 3 and 5 to 19, in curriculum order. */
export const stressDrafts: DraftedModule[] = [
  {
    title: "Understanding Stress",
    purpose:
      "Help the Veteran describe stress in their own words and begin to tell everyday stress apart from stress that gets in the way.",
    objectives: [
      "Describe what stress means in the Veteran's own words.",
      "Name one way stress shows up in the body, thoughts, emotions, or behavior.",
      "Tell apart a manageable moment and one that interfered with the day.",
      "Choose one thing to notice before the next call, if desired.",
    ],
    prepare:
      "This is the first stress session. Leave time to explain how the calls work and what the wearable can and cannot show.",
    checkIn: {
      say: [
        "What made you interested in working on stress?",
        "If these calls go well, what would be a little different for you by the end?",
      ],
      coach:
        "There is no previous goal to review. Use this time to learn what matters to the Veteran and to explain your role as a peer.",
    },
    monitoring: {
      say: "Before we look at anything from the device, how would you describe the past two weeks?",
      coach:
        "Introduce the wearable as one source of information that sits beside the Veteran's own account.",
    },
    points: [
      [
        "Stress is a normal response",
        "It is the mind and body getting ready to meet a demand. Deadlines, noise, bad news, and even good news can bring it on.",
      ],
      [
        "It shows up in four places",
        "People tend to notice it in the body, in thoughts, in emotions, and in what they do. Everyone has their own mix.",
      ],
      [
        "How much and how long both matter",
        "A short burst can be manageable. Stress that stays high or starts to affect sleep, relationships, or daily tasks deserves more attention.",
      ],
    ],
    invite:
      "Would it be all right if we sorted a few everyday situations together, based on how they feel to you?",
    practice: {
      kind: "sort",
      title: "Manageable, or getting in the way?",
      intro:
        "Read each situation aloud. The Veteran decides where it belongs. There are no correct answers, and any card can be skipped.",
      columns: ["Manageable for me", "Starts to get in the way"],
      items: [
        "Waiting on hold",
        "A change of plans",
        "A crowded store",
        "A medical appointment",
        "Bills or paperwork",
        "Noise at home",
      ],
      alternative:
        "Skip the sorting. Ask for one recent moment that felt manageable and one that did not, and what made them different.",
    },
    debrief: [
      "What surprised you about where things landed?",
      "What makes the difference between the two groups for you?",
      "Is there anything we left out that belongs on your list?",
    ],
    goal: {
      say: [
        "Is there one thing about stress you would like to notice before we talk again?",
        "What would make that easy to remember?",
      ],
      example:
        "Before our next call, I will notice one moment when stress felt manageable and one when it got in the way.",
    },
    barriers: [
      [
        "Everything feels stressful",
        "Pick one ordinary day and look for the moment that was slightly easier than the rest.",
      ],
      [
        "The word “stress” does not fit",
        "Use the Veteran's words instead, such as pressure, being wound up, or having a short fuse.",
      ],
    ],
    wrap: "Today we talked about what stress is and how it shows up for you. What stands out as you think back over it?",
    safety:
      "If stress is interfering with daily life or safety, do not try to solve it alone. Use the approved escalation procedure.",
    handout: {
      title: "What Stress Looks Like for Me",
      opening: [
        "Stress is part of life",
        "Stress is how your mind and body get ready for a demand. Some stress is manageable. Some stress starts to get in the way of your day.",
      ],
      sections: [
        {
          heading: "Four places to notice it",
          layout: "list",
          steps: [
            "Body: tight shoulders, a fast heartbeat, feeling worn out",
            "Thoughts: racing, going blank, expecting the worst",
            "Emotions: on edge, irritable, sad",
            "Actions: snapping at people, staying in, putting things off",
          ],
        },
        {
          heading: "Manageable, or getting in the way?",
          text: "Think of one moment from this week. Could you still do what you needed to do? How long did the feeling last? Your answers can help you tell the two apart.",
          tip: "If stress is making it hard to get through the day, tell your coach or a member of your care team.",
        },
      ],
      choices: [
        "Notice one manageable moment",
        "Notice one moment that got in the way",
      ],
      questions: [
        "When could I check in with myself?",
        "Where do I usually notice stress first?",
        "What could help me remember?",
      ],
      reminder:
        "You are getting to know your own stress, not grading yourself. Anything you notice is useful.",
    },
  },
  {
    title: "Recognizing Your Stress Patterns",
    purpose:
      "Help the Veteran connect common sources of stress with the first signs that stress is rising.",
    objectives: [
      "Name two or three common sources of stress.",
      "Identify the earliest personal sign that stress is building.",
      "Compare what the Veteran remembers with available monitoring trends.",
      "Choose one pattern to watch, if desired.",
    ],
    prepare:
      "Review what the Veteran noticed about manageable and difficult moments last time.",
    checkIn: {
      say: [
        "Last time we talked about what stress is like for you. What have you noticed since then?",
        "Was there a day that felt harder than the others? What was going on?",
      ],
      coach:
        "Listen for times, places, and people that come up more than once. Reflect them back without drawing conclusions.",
    },
    monitoring: {
      say: "You mentioned a hard day. If we look at that part of the chart, does it fit what you remember?",
      coach:
        "Start from a day the Veteran has already described, then look at the trend around it.",
    },
    points: [
      [
        "Stress often follows a pattern",
        "The same kinds of moments can set it off, such as mornings, certain errands, or calls about money.",
      ],
      [
        "Early signs are personal",
        "One person gets quiet. Another gets restless or snappy. Knowing the first sign gives you more time to choose what to do.",
      ],
      [
        "Routines matter too",
        "Skipped meals, poor sleep, or a packed day can make an ordinary hassle feel bigger.",
      ],
    ],
    invite:
      "Could we trace one stressful moment from start to finish and see what we can learn from it?",
    practice: {
      kind: "worksheet",
      title: "Trace one moment",
      intro:
        "Choose a recent moment that is comfortable to talk about. Move through the questions in order and stop at any point.",
      items: [
        "What was happening just before?",
        "What was the first sign you noticed?",
        "What did you do next?",
        "What helped it ease, even a little?",
      ],
      alternative:
        "Ask what a typical stressful day has in common with the last one. Two or three words are plenty.",
    },
    debrief: [
      "Does that chain of events look familiar from other days?",
      "Where in the chain would it be easiest to do something different?",
      "What would you call that first sign, so we both know what you mean?",
    ],
    goal: {
      say: [
        "Would you like to keep an eye out for that first sign?",
        "What might you do when you spot it, if anything?",
      ],
      example:
        "If I catch myself pacing this week, I will stop and ask what was happening just before.",
    },
    barriers: [
      [
        "It seems to come out of nowhere",
        "Work backward. Ask about sleep, meals, and noise earlier that day rather than the moment itself.",
      ],
      [
        "Keeping notes feels like homework",
        "One word on a calendar is enough. Some people prefer to simply remember one example for the next call.",
      ],
    ],
    wrap: "You described what tends to set stress off and the first sign you see. How would you put that pattern in your own words?",
    safety:
      "Keep to everyday examples. If a memory becomes distressing, stop the exercise and return to the present.",
    handout: {
      title: "Tracing My Stress",
      opening: [
        "Look for the first sign",
        "Stress often follows a pattern. When you know what tends to come first, you have more time to decide what to do next.",
      ],
      sections: [
        {
          heading: "Trace one moment",
          steps: [
            "What was happening just before?",
            "What was the first sign I noticed?",
            "What did I do next?",
            "What helped it ease, even a little?",
          ],
        },
        {
          heading: "Common starting points",
          text: "Rushing in the morning. Skipping a meal. A bad night's sleep. A noisy place. A call about money. A change nobody warned you about.",
          tip: "Choose an ordinary moment to trace. You do not need to pick the hardest one.",
        },
      ],
      choices: ["Watch for my first sign", "Trace one moment"],
      questions: [
        "What is my first sign that stress is building?",
        "What usually comes just before it?",
        "What could help me notice it sooner?",
      ],
      reminder:
        "A pattern is information, not a flaw. You are learning how your days work.",
    },
  },
  {
    title: "Stress and the Body",
    purpose:
      "Explore how the body responds to stress and practice noticing physical signs early.",
    objectives: [
      "Describe the body's stress response in simple terms.",
      "Identify one or two physical signs that are common for the Veteran.",
      "Recognize that similar signs can have other causes.",
      "Pick a moment in the day for a quick body check, if desired.",
    ],
    prepare:
      "Review the early warning sign the Veteran named last time, if any.",
    checkIn: {
      say: [
        "How did it go with watching for that first sign?",
        "When stress built up recently, what did you feel in your body?",
      ],
      coach:
        "Some people do not notice physical signs at first. Treat “I'm not sure” as a good starting point.",
    },
    monitoring: {
      say: "Your heart rate can change for lots of reasons. What else might have been going on that day?",
      coach:
        "Physical activity, caffeine, illness, and medication can all affect heart rate. Do not guess at a cause.",
    },
    points: [
      [
        "The body gets ready to act",
        "Under stress, the heart may beat faster, muscles tighten, and breathing speeds up. This is the body doing its job.",
      ],
      [
        "The signs are easy to miss",
        "Clenched teeth, a tight stomach, or restless legs can go unnoticed when we are busy.",
      ],
      [
        "Early is easier",
        "Noticing a small sign gives you a chance to respond before stress becomes overwhelming.",
      ],
    ],
    invite:
      "Would you be willing to do a quick check of how your body feels right now? You can skip any part.",
    practice: {
      kind: "steps",
      title: "A one-minute body check",
      intro:
        "Read each step slowly. Eyes can stay open. The aim is to notice, not to change anything.",
      items: [
        "Notice where your body is supported. It might be the chair, the floor, or a bed.",
        "Check your jaw and face. Are they tight, loose, or somewhere in between?",
        "Check your shoulders and hands. What do you notice?",
        "Check your stomach and legs. Is there any restlessness or heaviness?",
        "Pick one word for how your body feels right now.",
      ],
      alternative:
        "Talk about a familiar place in the day when tension shows up, such as while driving or in a waiting room.",
    },
    debrief: [
      "What was the easiest part of your body to notice?",
      "Was there anything you would rather not pay attention to?",
      "When in your day would a quick check like this be useful?",
    ],
    goal: {
      say: [
        "Is there a regular moment when you could check in with your body?",
        "How would you know it was worth the time?",
      ],
      example:
        "When I sit down for lunch, I will notice whether my jaw and shoulders feel tight.",
    },
    barriers: [
      [
        "Paying attention to the body feels unpleasant",
        "Do not push. Switch to noticing objects in the room or talk about signs other people might see.",
      ],
      [
        "Pain makes it hard to tell what is stress",
        "Look for changes from the Veteran's usual level, and leave questions about pain for the care team.",
      ],
    ],
    wrap: "We talked about how the body reacts to stress and where you notice it. Which sign seems most worth watching?",
    safety:
      "Chest pain, trouble breathing, fainting, or other worrying physical symptoms are not coaching topics. Use the approved escalation procedure.",
    handout: {
      title: "My Body's Early Signals",
      opening: [
        "Your body often knows first",
        "Under stress, your heart may beat faster and your muscles may tighten. Spotting a small signal early can give you more choices.",
      ],
      sections: [
        {
          heading: "A one-minute body check",
          steps: [
            "Notice what is holding you up: a chair, the floor, a bed.",
            "Check your jaw and face.",
            "Check your shoulders and hands.",
            "Check your stomach and legs.",
            "Pick one word for how you feel.",
          ],
        },
        {
          heading: "Keep in mind",
          text: "Exercise, coffee, pain, illness, and medicine can cause some of the same signals. A body signal is a clue, not proof.",
          tip: "New or worrying symptoms are a reason to contact your care team, not something to work out on your own.",
        },
      ],
      choices: ["Try a one-minute body check", "Watch for one body signal"],
      questions: [
        "Where does stress show up in my body?",
        "What time of day would be good for a quick check?",
        "What could remind me?",
      ],
      reminder:
        "You are only noticing. You do not have to fix or change anything you find.",
    },
  },
  {
    title: "Relaxing the Body",
    purpose:
      "Introduce gentle ways to release physical tension and find which ones feel comfortable and practical.",
    objectives: [
      "Describe the difference between tight and loose muscles.",
      "Try a brief relaxation exercise or choose an alternative.",
      "Identify any areas to leave out because of pain or injury.",
      "Pick a realistic time to use a relaxation approach, if desired.",
    ],
    prepare:
      "Think about how to adapt the exercise for pain, injury, or limited movement.",
    checkIn: {
      say: [
        "Did you get a chance to try grounding or comfortable breathing? How did it go?",
        "When does your body feel most at ease during the day?",
      ],
      coach:
        "Trying a technique once and disliking it is useful information. Thank the Veteran for finding out.",
    },
    monitoring: {
      say: "Were there any calmer stretches in the past two weeks? What was happening around then?",
      coach:
        "Look for quieter periods as well as busy ones, so the conversation is not only about stress.",
    },
    points: [
      [
        "Tension can become a habit",
        "Many people hold their shoulders or jaw tight without noticing. Naming it is the first step toward letting go.",
      ],
      [
        "Tense, then release",
        "Progressive muscle relaxation means gently tightening one muscle group and then letting it soften. The contrast makes the difference easier to feel.",
      ],
      [
        "There are other ways to get there",
        "A warm shower, a stretch that already feels good, slow music, or a warm drink can also help the body settle.",
      ],
    ],
    invite:
      "I can walk you through a short muscle relaxation exercise, or we can talk about what already helps your body unwind. Which sounds better?",
    practice: {
      kind: "steps",
      title: "Tense and release, gently",
      intro:
        "Ask first about pain, injury, or areas to leave out. Use a light squeeze, never full effort, and skip any step.",
      items: [
        "Settle into a position that is comfortable for you.",
        "Gently close your hands, as if holding something soft. Then let them open.",
        "Lift your shoulders slightly toward your ears. Then let them drop.",
        "Press your feet lightly into the floor. Then let them rest.",
        "Take a moment to notice any difference between tight and loose.",
      ],
      alternative:
        "Make a short list of things that already help the body unwind. Which one could happen on an ordinary weekday?",
    },
    debrief: [
      "How did that compare with the way your body felt before we started?",
      "Was there any part you would leave out next time?",
      "Does this seem useful, or does something else work better for you?",
    ],
    goal: {
      say: [
        "Would you like to use any of these before we talk again?",
        "Where would you be when you tried it?",
      ],
      example:
        "Twice this week, after I take off my shoes in the evening, I will let my hands and shoulders loosen.",
    },
    barriers: [
      [
        "Tensing muscles hurts",
        "Leave out the tensing. Simply notice an area and imagine it getting heavier or softer.",
      ],
      [
        "Letting go feels uneasy",
        "Keep eyes open, stay seated upright, and keep it very short. It is also fine to choose a more active option, such as a walk.",
      ],
    ],
    wrap: "We explored ways to ease tension in the body. Which one, if any, would you like to keep?",
    safety:
      "Stop if the exercise causes pain or distress. Questions about injuries or pain belong with the care team.",
    handout: {
      title: "Letting Go of Tension",
      opening: [
        "Tight or loose?",
        "It is easy to carry tension without knowing it. These short exercises help you feel the difference between tight and loose.",
      ],
      sections: [
        {
          label: "Option 1",
          heading: "Tense and release, gently",
          steps: [
            "Get comfortable. Leave out any area that hurts.",
            "Lightly close your hands, then let them open.",
            "Lift your shoulders a little, then let them drop.",
            "Press your feet into the floor, then let them rest.",
          ],
          tip: "Use a light squeeze only. Stop if anything hurts.",
        },
        {
          label: "Option 2",
          heading: "Use what already works",
          text: "A warm shower. A favorite chair. Slow music. A stretch that feels good. Sitting outside for a few minutes.",
        },
      ],
      choices: ["Tense and release", "Something that already helps me unwind"],
      questions: [
        "When does my body feel most tense?",
        "When could I try this?",
        "What should I leave out or change?",
      ],
      reminder:
        "Relaxing is not something you can fail at. If one way does not suit you, try another.",
    },
  },
  {
    title: "Mindfulness: Stepping Out of Autopilot",
    purpose:
      "Introduce mindfulness as noticing the present moment on purpose, without having to react right away.",
    objectives: [
      "Describe what being on autopilot looks like.",
      "Try a brief noticing exercise with eyes open, or choose an alternative.",
      "Identify a situation where a pause could help.",
      "Choose an everyday activity for practice, if desired.",
    ],
    prepare:
      "Have an ordinary object nearby so you can do the exercise alongside the Veteran.",
    checkIn: {
      say: [
        "How did your body feel over the past two weeks? Did any of the relaxation ideas come in handy?",
        "When did you last do something without really noticing you were doing it?",
      ],
      coach:
        "Share a light example of your own, such as driving a familiar route and not remembering the drive.",
    },
    monitoring: {
      say: "Is there a part of the day on this chart that you barely remember? What was it like?",
      coach:
        "Use the trend to talk about busy or automatic times of day, not to judge them.",
    },
    points: [
      [
        "Autopilot is normal",
        "It helps us get through routine tasks. It can also carry us into reactions we did not choose.",
      ],
      [
        "Mindfulness means noticing on purpose",
        "It is paying attention to what is here right now, without having to change it or have an opinion about it.",
      ],
      [
        "The mind will wander",
        "That is what minds do. Noticing that it wandered is part of the practice.",
      ],
    ],
    invite:
      "Would you like to try noticing an everyday object with me for about a minute? Your eyes can stay open the whole time.",
    practice: {
      kind: "steps",
      title: "One ordinary object",
      intro:
        "Choose something within reach, such as a cup, keys, or a pen. Keep it short and stop at any time.",
      items: [
        "Pick up or look at your object as if you had never seen it before.",
        "Notice its color and shape.",
        "Notice how it feels. Is it smooth, rough, warm, or cool?",
        "If your mind wanders, that is fine. Come back to one detail.",
        "Put it down and look around the room.",
      ],
      alternative:
        "Talk about an activity that already holds the Veteran's attention, such as cooking, music, or caring for a pet.",
    },
    debrief: [
      "What did you notice that you usually miss?",
      "What was it like when your attention drifted?",
      "Can you think of a time this week when a pause like that would have changed what you did next?",
    ],
    goal: {
      say: [
        "Is there something you already do every day that you could do with more attention?",
        "Would once be enough to start with?",
      ],
      example:
        "One morning this week, I will notice the smell and warmth of my coffee before I drink it.",
    },
    barriers: [
      [
        "Quiet makes things worse",
        "Choose an active version, such as noticing footsteps, music, or washing dishes. Do not insist on stillness or silence.",
      ],
      [
        "“I can't clear my mind”",
        "Clearing the mind is not the goal. Noticing one thing is enough.",
      ],
    ],
    wrap: "We practiced noticing one ordinary thing on purpose. Where might a pause like that be useful for you?",
    safety:
      "Do not continue with mindfulness if it increases distress or unusual experiences. Return to ordinary conversation and offer another option.",
    handout: {
      title: "Stepping Out of Autopilot",
      opening: [
        "Noticing on purpose",
        "We all do things on autopilot. Mindfulness means paying attention to what is here right now. It can give you a moment to choose what comes next.",
      ],
      sections: [
        {
          heading: "Try it with one ordinary object",
          steps: [
            "Pick something nearby, such as a cup or your keys.",
            "Notice its color and shape.",
            "Notice how it feels in your hand.",
            "If your mind wanders, come back to one detail.",
          ],
          tip: "Keep your eyes open if you like. One minute is plenty. Stop if it does not feel right.",
        },
        {
          heading: "Or build it into your day",
          text: "Notice the first sip of a drink. Feel the water when you wash your hands. Listen to one song without doing anything else.",
        },
      ],
      choices: ["Notice one ordinary object", "Notice something I already do"],
      questions: [
        "When am I most often on autopilot?",
        "What daily activity could I notice more?",
        "When would a pause help me most?",
      ],
      reminder:
        "A wandering mind is not a mistake. Each time you notice, you have done the exercise.",
    },
  },
  {
    title: "What Have You Noticed? Reviewing Progress",
    purpose:
      "Look back over the first sessions, revisit goals, and decide which skills are worth keeping or adapting.",
    objectives: [
      "Name one change the Veteran has noticed since the start.",
      "Sort the strategies tried so far into keep, change, and set aside.",
      "Compare personal experience with monitoring trends over several weeks.",
      "Choose one priority for the next phase, if desired.",
    ],
    prepare:
      "Look back over the goals from Modules 1 to 6. No new skill is introduced in this review session.",
    checkIn: {
      say: [
        "We have had several conversations now. What has stayed with you?",
        "What, if anything, has changed for you since the first call?",
      ],
      coach:
        "Notice effort and small shifts. If the Veteran feels nothing has changed, take that seriously and ask what would be more useful.",
    },
    monitoring: {
      say: "Looking back over the past few weeks, where do you see yourself in this picture, and where does it miss you?",
      coach:
        "Look at the overall pattern from the past several weeks. A flat or uneven line does not mean the Veteran has failed.",
    },
    points: [
      [
        "Reviewing is a skill",
        "Looking back helps you spend energy on what works and stop doing what does not.",
      ],
      [
        "Not every tool is for you",
        "Setting a strategy aside is a sensible decision, not a setback.",
      ],
      [
        "Progress comes in different forms",
        "It might be recovering faster, asking for help sooner, or simply knowing your own signs better.",
      ],
    ],
    invite:
      "Shall we go through what we have covered and decide what deserves a place in your routine?",
    practice: {
      kind: "sort",
      title: "Keep, change, or set aside",
      intro:
        "Go through each strategy. The Veteran decides where it goes. Leave out anything they have not tried.",
      columns: ["Keep", "Change it a little", "Set aside"],
      items: [
        "Watching for my first sign",
        "One-minute body check",
        "Comfortable breathing",
        "3-2-1 grounding",
        "Tense and release",
        "Noticing one object",
      ],
      alternative:
        "Ask for one tool the Veteran would recommend to another Veteran, and one they would not.",
    },
    debrief: [
      "What do the ones you kept have in common?",
      "What would make the “change it” ones easier to use?",
      "What do you wish we had covered?",
    ],
    goal: {
      say: [
        "What would you like to focus on over the next few sessions?",
        "Is there an old goal you would like to change or drop?",
      ],
      example:
        "I will keep using grounding before appointments and stop trying the breathing exercise.",
    },
    barriers: [
      [
        "Hard to remember what was covered",
        "Use the handouts as prompts and read the names of the strategies aloud.",
      ],
      [
        "Disappointed with progress",
        "Ask what the Veteran had hoped for. Adjust the plan toward that, using smaller steps.",
      ],
    ],
    wrap: "You have decided what to keep, change, and leave behind. What is the one thing you want to carry into the next phase?",
    safety:
      "If the review shows that stress has been getting worse over time, use the approved procedure to involve the care team.",
    handout: {
      title: "Looking Back, Choosing What's Next",
      opening: [
        "You know more than when you started",
        "This is a chance to look back at what you have tried, and to choose what deserves a place in your life.",
      ],
      sections: [
        {
          heading: "Keep, change, or set aside",
          layout: "blanks",
          text: "Go through the tools you have tried. Write K, C, or S next to each one.",
          steps: [
            "Watching for my first sign of stress",
            "One-minute body check",
            "Comfortable breathing or grounding",
            "Tense and release",
            "Noticing one ordinary thing",
          ],
        },
        {
          heading: "Signs of progress people often miss",
          text: "Calming down a little sooner. Asking for help. Knowing what sets you off. Saying no to something. Trying again after a rough day.",
        },
      ],
      choices: [
        "Keep one tool that works",
        "Change one tool so it fits better",
      ],
      questions: [
        "What has changed since I started?",
        "Which tool do I reach for most?",
        "What do I want to work on next?",
      ],
      reminder:
        "Setting something aside is a good decision. Your list should fit you.",
    },
  },
  {
    title: "Recognizing Stressful Thoughts",
    purpose:
      "Practice noticing the thoughts that come with everyday stress, without treating every thought as a fact.",
    objectives: [
      "Describe the difference between an event and a thought about it.",
      "Notice one thought that tends to appear under stress.",
      "Recognize that a thought can feel true without being the whole story.",
      "Choose a low-pressure moment for noticing thoughts, if desired.",
    ],
    prepare:
      "Think of two or three small everyday frustrations to use as examples if the Veteran would rather not share one.",
    checkIn: {
      say: [
        "How has it gone with the tools you decided to keep?",
        "When something annoying happened recently, what went through your mind first?",
      ],
      coach:
        "Stay with small, everyday frustrations. This session is not for exploring painful memories or beliefs that are upsetting.",
    },
    monitoring: {
      say: "On a day that felt stressful, what do you remember thinking? The device would not know that part.",
      coach:
        "Use the chart only to recall a day. No device can show what someone was thinking.",
    },
    points: [
      [
        "Events and thoughts are different things",
        "“My friend did not call back” is an event. “They are upset with me” is a thought about it.",
      ],
      [
        "Thoughts change how we feel",
        "The same event can feel very different depending on the first thing that comes to mind.",
      ],
      [
        "You can notice a thought without arguing with it",
        "Saying “I'm having the thought that…” can create a little space.",
      ],
    ],
    invite:
      "Could we take one small frustration and separate what happened from what went through your mind?",
    practice: {
      kind: "sort",
      title: "What happened, or a thought about it?",
      intro:
        "Read each line aloud. Decide together whether it describes what happened or a thought about what happened.",
      columns: ["What happened", "A thought about it"],
      items: [
        "The bus was late",
        "Nothing ever goes right",
        "I got a letter in the mail",
        "It must be bad news",
        "My neighbor walked past",
        "They were ignoring me",
      ],
      alternative:
        "Ask what someone else might have thought in the same situation. Keep it light and curious.",
    },
    debrief: [
      "Which ones were hard to place?",
      "Is there a thought that shows up for you again and again?",
      "What is it like to say “I'm having the thought that…” in front of it?",
    ],
    goal: {
      say: [
        "Would you like to notice one of these thoughts before we talk again?",
        "What kind of day would be a good day to try?",
      ],
      example:
        "The next time a plan changes, I will name what happened and then name my first thought.",
    },
    barriers: [
      [
        "The thought feels completely true",
        "Do not debate it. Stay with noticing the thought and how it feels, and move on if it becomes upsetting.",
      ],
      [
        "Hard to catch in the moment",
        "Look back at the end of the day instead. One example is enough.",
      ],
    ],
    wrap: "We looked at the difference between what happens and what we think about it. What would you like to remember from that?",
    safety:
      "Do not challenge or try to correct beliefs. If thoughts involve harm, fear for safety, or severe distress, use the approved escalation procedure.",
    handout: {
      title: "Noticing a Stressful Thought",
      opening: [
        "A thought is not always a fact",
        "When something goes wrong, a thought often jumps in right away. It can feel true even when it is only part of the story.",
      ],
      sections: [
        {
          heading: "Pull them apart",
          steps: [
            "What happened? Stick to what a camera would show.",
            "What was my first thought about it?",
            "Say it this way: “I'm having the thought that…”",
            "Notice whether that changes anything.",
          ],
          tip: "You do not have to argue with the thought or get rid of it.",
        },
        {
          heading: "An example",
          text: "What happened: My friend did not call back. My thought: They are upset with me. Another way to say it: I'm having the thought that they are upset with me.",
        },
      ],
      choices: ["Catch one thought", "Look back at the end of one day"],
      questions: [
        "What kind of moment brings on stressful thoughts?",
        "Which thought comes up a lot?",
        "When would be an easy time to practice?",
      ],
      reminder:
        "Start with small, everyday annoyances. If a thought is frightening or hard to bear, talk with your care team.",
    },
  },
  {
    title: "Thinking More Flexibly",
    purpose:
      "Build on noticing thoughts by exploring other ways to see an everyday situation.",
    objectives: [
      "Explain that flexible thinking is different from positive thinking.",
      "Come up with at least one other way to see a small setback.",
      "Choose the view that feels fair and useful.",
      "Pick a question to ask in the moment, if desired.",
    ],
    prepare:
      "Review the thought or situation the Veteran used last time, if they shared one.",
    checkIn: {
      say: [
        "Did you catch any of those first thoughts? What was one of them?",
        "What was it like to notice it?",
      ],
      coach:
        "If the Veteran did not catch any, offer an everyday example and carry on.",
    },
    monitoring: {
      say: "If a friend looked at this chart, what might they guess? What would you tell them that they could not see?",
      coach:
        "The chart is a good example of something with more than one explanation. Let the Veteran supply the context.",
    },
    points: [
      [
        "This is not about looking on the bright side",
        "The aim is a fair view that helps you decide what to do, even when things really are difficult.",
      ],
      [
        "Stress narrows our view",
        "When we are stretched, the first explanation can feel like the only one.",
      ],
      [
        "A good question can widen it",
        "What else could explain this? What would I say to a friend? What part of this do I actually know?",
      ],
    ],
    invite:
      "Would you be open to taking one small setback and looking at it from a couple of angles?",
    practice: {
      kind: "worksheet",
      title: "Another way to see it",
      intro:
        "Use a small, everyday setback. The Veteran does not have to believe the other views, only to consider them.",
      items: [
        "What happened?",
        "What was my first thought?",
        "What else could explain it?",
        "What would I say to a friend?",
        "Which view is fair and useful?",
      ],
      alternative:
        "Use a made-up example. A friend's plans fall through at the last minute. What are three possible reasons?",
    },
    debrief: [
      "Which question was the most useful?",
      "Did any of the other explanations feel possible?",
      "How might that change what you do next?",
    ],
    goal: {
      say: [
        "Is there one question you would like to keep in your back pocket?",
        "When might you use it?",
      ],
      example:
        "If someone is late to meet me, I will ask myself what else could explain it.",
    },
    barriers: [
      [
        "It sounds like making excuses",
        "Agree that some things are simply unfair. The point is to choose a helpful next step, not to excuse anyone.",
      ],
      [
        "Too upset to think of alternatives",
        "Use a calming tool first and come back to the question later, or not at all.",
      ],
    ],
    wrap: "We tried looking at one situation in more than one way. Which question would you like to hold on to?",
    safety:
      "Keep the focus on everyday setbacks. Do not dispute a Veteran's account of harm, trauma, or discrimination.",
    handout: {
      title: "Another Way to See It",
      opening: [
        "Fair, not just positive",
        "Under stress, the first explanation can feel like the only one. Looking for another view can open up more choices.",
      ],
      sections: [
        {
          heading: "Questions to keep handy",
          layout: "list",
          steps: [
            "What else could explain this?",
            "What do I know for sure?",
            "What would I say to a friend?",
            "Which view helps me decide what to do?",
          ],
        },
        {
          heading: "An example",
          text: "What happened: My appointment was moved. First thought: Nobody cares about my time. Another view: The clinic may be short of staff. Useful next step: Ask for a time that works for me.",
          tip: "Some situations really are unfair. You can see that clearly and still choose a next step that helps you.",
        },
      ],
      choices: [
        "Ask one question from the list",
        "Write down two explanations",
      ],
      questions: [
        "Which question fits me best?",
        "What kind of moment might I use it in?",
        "What could help me remember it?",
      ],
      reminder:
        "You do not have to believe every new idea. Considering one is enough.",
    },
  },
  {
    title: "Solving Problems Step by Step",
    purpose:
      "Work through one changeable stressor using a clear, repeatable series of steps.",
    objectives: [
      "Tell whether a problem can be changed, at least in part.",
      "Define one problem in a single sentence.",
      "List more than one option before choosing.",
      "Agree on a first step and a time to look back at it, if desired.",
    ],
    prepare:
      "Be ready to help narrow a large problem down to one part that can be worked on this week.",
    checkIn: {
      say: [
        "Did you find a chance to look at something in a different way?",
        "What is one thing on your plate that you would like to move forward?",
      ],
      coach:
        "Avoid jumping in with answers. Your job is to hold the steps while the Veteran does the choosing.",
    },
    monitoring: {
      say: "Was there a stretch when that problem weighed on you more? What do you notice around those days?",
      coach:
        "The chart can help recall timing. It cannot show which problem caused a change.",
    },
    points: [
      [
        "Make it one sentence",
        "“Everything about my apartment” is hard to solve. “The kitchen tap has leaked for two weeks” is something you can act on.",
      ],
      [
        "List before you judge",
        "Write down a few options, even imperfect ones, before deciding which is best.",
      ],
      [
        "Choose a step, not a whole solution",
        "A first step small enough to do this week tells you what to try next.",
      ],
    ],
    invite:
      "Would you like to take one of those and walk it through step by step?",
    practice: {
      kind: "worksheet",
      title: "One problem, one first step",
      intro:
        "Pick a problem that can be changed, at least a little. Let the Veteran come up with the options first.",
      items: [
        "The problem in one sentence",
        "Option one",
        "Option two",
        "Option three, even an unlikely one",
        "My first step, and when",
        "How I will know if it helped",
      ],
      alternative:
        "Talk through a problem the Veteran has already solved. What steps did they take, perhaps without naming them?",
    },
    debrief: [
      "How does the problem look now compared with when we started?",
      "What made you choose that option?",
      "What will you do if the first step does not work?",
    ],
    goal: {
      say: [
        "What is the first step, and what day would suit it?",
        "Who or what could make it easier?",
      ],
      example:
        "On Tuesday morning, I will call the front office and ask when the tap can be fixed.",
    },
    barriers: [
      [
        "The problem is too big",
        "Ask which part is bothering the Veteran most this week, and work only on that.",
      ],
      [
        "None of the options are good",
        "Choose the least bad one as an experiment, or look for someone who has handled something similar.",
      ],
    ],
    wrap: "You broke one problem into steps and chose where to start. Can you walk me through the plan one more time?",
    safety:
      "Problems with housing, benefits, medication, or personal safety may need other services. Offer approved resources and follow the study procedure.",
    handout: {
      title: "One Step at a Time",
      opening: [
        "Some problems can be changed",
        "When a problem can be changed, even a little, it helps to slow down and take it one step at a time.",
      ],
      sections: [
        {
          heading: "The steps",
          steps: [
            "Say the problem in one sentence.",
            "List a few options. Do not judge them yet.",
            "Pick one and choose a small first step.",
            "Decide when you will do it.",
            "Look back. Did it help? What next?",
          ],
        },
        {
          heading: "Make it smaller",
          text: "Too big: Sort out my finances. Smaller: Open the three letters on the table. Smaller still: Put them in one pile by the door.",
          tip: "If a problem involves your safety, housing, or medicine, ask for help early.",
        },
      ],
      choices: ["Take my first step", "Write the problem in one sentence"],
      questions: [
        "What problem do I want to work on?",
        "What is my first step, and when?",
        "Who could help?",
      ],
      reminder:
        "A first step that does not work still teaches you something. You can choose another.",
    },
  },
  {
    title: "Coping With What You Cannot Change",
    purpose:
      "Explore ways to respond to situations that cannot be solved right now, and put energy where it can make a difference.",
    objectives: [
      "Tell apart what can and cannot be changed in a situation.",
      "Describe acceptance as acknowledging reality, not approving of it.",
      "Identify one way to save or restore energy.",
      "Choose where to direct effort, if desired.",
    ],
    prepare:
      "Review the first step from the problem-solving session and what happened.",
    checkIn: {
      say: [
        "How did that first step go?",
        "Is there anything weighing on you right now that you cannot really fix?",
      ],
      coach:
        "If the Veteran mentions a loss or a long-term illness, listen first. Do not rush toward the exercise.",
    },
    monitoring: {
      say: "Some of what affects these numbers is out of your hands. What was out of your hands lately?",
      coach:
        "Acknowledge circumstances such as noise, pain, or caregiving that can shape a trend.",
    },
    points: [
      [
        "Some things cannot be solved today",
        "Other people's choices, the past, and some health conditions are not ours to control.",
      ],
      [
        "Acceptance is not giving up",
        "It means seeing the situation as it is, so you can stop spending energy on fighting the facts.",
      ],
      [
        "There is usually something in your hands",
        "How you rest, who you talk with, and what you do in the next hour may still be yours to choose.",
      ],
    ],
    invite:
      "Would it be useful to sort what is in your hands from what is not?",
    practice: {
      kind: "sort",
      title: "In my hands, or not in my hands",
      intro:
        "Start with the examples, then use a real situation if the Veteran wants to. Some cards may belong in both places.",
      columns: ["In my hands", "Not in my hands"],
      items: [
        "What someone else decides",
        "Who I call today",
        "The weather",
        "When I take a break",
        "What happened last year",
        "How I spend the next hour",
      ],
      alternative:
        "Ask what has helped the Veteran get through something they could not change. What did they lean on?",
    },
    debrief: [
      "What was it like to put something in the “not in my hands” column?",
      "Where has most of your energy been going?",
      "What is one thing in your hands that would do you good?",
    ],
    goal: {
      say: [
        "Is there something you would like to put less energy into this week?",
        "What would you like to do with that energy instead?",
      ],
      example:
        "When I start replaying the decision, I will remind myself it is out of my hands and step outside for a few minutes.",
    },
    barriers: [
      [
        "Accepting feels like losing",
        "Try different words, such as “This is where things stand today.” Agreement is not required.",
      ],
      [
        "The mind keeps going back to it",
        "Set a time later in the day to think about it, then return to something nearby.",
      ],
    ],
    wrap: "We talked about what is and is not in your hands. Where would you like to put your energy this week?",
    safety:
      "Hopelessness, or any mention of not wanting to go on, is not a coaching topic to work through. Use the approved escalation procedure right away.",
    handout: {
      title: "What Is in My Hands",
      opening: [
        "Not everything can be fixed",
        "Some situations cannot be changed today. You can still choose how to look after yourself and where to put your energy.",
      ],
      sections: [
        {
          heading: "Sort it out",
          steps: [
            "Name the situation.",
            "Ask what part is not in your hands right now.",
            "Ask what part is, even if it is small.",
            "Put your energy there first.",
          ],
        },
        {
          heading: "Words that may help",
          text: "“This is hard, and I can take care of myself today.” “I don't have to like it to stop fighting it.” “This is where things stand right now.”",
          tip: "If things start to feel hopeless, do not carry that alone. Reach out to your care team or the support contacts you have been given.",
        },
      ],
      choices: ["Let one thing be for now", "Do one thing that is in my hands"],
      questions: [
        "What is not in my hands right now?",
        "What is in my hands today?",
        "What helps me save my energy?",
      ],
      reminder:
        "Accepting that something is hard does not mean you approve of it. It frees up energy for you.",
    },
  },
  {
    title: "Support and Connection",
    purpose:
      "Explore how supportive people, places, and services can make stressful periods easier to handle.",
    objectives: [
      "Describe how connection or isolation affects the Veteran's stress.",
      "Identify at least one person, place, or service that offers support.",
      "Practice a simple way to reach out.",
      "Choose a comfortable next step toward connection, if desired.",
    ],
    prepare:
      "Have the study's approved list of Veteran and community resources ready.",
    checkIn: {
      say: [
        "What did you do with your energy over the past two weeks?",
        "Who have you enjoyed talking to lately, even briefly?",
      ],
      coach:
        "Do not assume family is a source of support. Let the Veteran define who counts.",
    },
    monitoring: {
      say: "Do days with company feel different from days on your own? Does anything here reflect that?",
      coach:
        "The device does not measure connection. Ask about contact with others directly.",
    },
    points: [
      [
        "Connection can soften stress",
        "Being heard, getting help with a task, or simply having company can make a hard day easier.",
      ],
      [
        "Stress can push us apart",
        "Many people pull back when things are difficult, which can make the stress last longer.",
      ],
      [
        "Different people help in different ways",
        "One person listens well, another is good with rides, another makes you laugh. No one has to do it all.",
      ],
    ],
    invite:
      "Could we map out who or what is in your corner, including places and services?",
    practice: {
      kind: "worksheet",
      title: "Who is in my corner",
      intro:
        "First names or descriptions are fine. Do not write down contact details. An empty line is useful to know about too.",
      items: [
        "Someone who listens",
        "Someone who can help with a task",
        "A place where I feel comfortable",
        "A group, service, or community",
        "What I might say to reach out",
      ],
      alternative:
        "Talk about what kind of contact feels right at the moment. A text, a wave, and a group meeting all count.",
    },
    debrief: [
      "What do you notice when you look at your list?",
      "Which of these feels easiest to reach out to?",
      "Is there a gap you would like to fill over time?",
    ],
    goal: {
      say: [
        "Is there one contact you would like to make before we talk again?",
        "What is the smallest version of that?",
      ],
      example: "This weekend, I will text my cousin to say hello.",
    },
    barriers: [
      [
        "Not wanting to be a burden",
        "Ask how the Veteran feels when someone reaches out to them. Start with a hello rather than a request.",
      ],
      [
        "Few people to call on",
        "Look at groups, peer programs, places of worship, or regular spots where faces become familiar.",
      ],
    ],
    wrap: "We looked at the people and places that can support you. Which connection matters most to you right now?",
    safety:
      "If the Veteran describes a relationship that feels unsafe, do not encourage contact. Follow the approved procedure.",
    handout: {
      title: "Who Is in My Corner",
      opening: [
        "You do not have to do it alone",
        "Support can make stressful times easier. It can come from people, places, groups, or services.",
      ],
      sections: [
        {
          heading: "Map your support",
          layout: "blanks",
          steps: [
            "Someone who listens",
            "Someone who can help with a task",
            "A place where I feel comfortable",
            "A group, service, or community",
          ],
        },
        {
          heading: "Ways to reach out",
          text: "“Hi, I was thinking of you.” “Do you have ten minutes to talk?” “Could you give me a hand with something on Thursday?”",
          tip: "Choose people who treat you well. You get to decide who is in your corner.",
        },
      ],
      choices: ["Say hello to someone", "Find out about a group or service"],
      questions: [
        "Who would I like to be in touch with?",
        "What could I say to get started?",
        "What might make it easier?",
      ],
      reminder: "A short message counts. Connection grows a little at a time.",
    },
  },
  {
    title: "What Is Working? Strengthening Your Skills",
    purpose:
      "Take a second look at progress, solve problems with skills that have been hard to use, and strengthen the ones that work.",
    objectives: [
      "Identify the Veteran's two most useful coping skills.",
      "Work out why a skill has been hard to use.",
      "Adjust or replace a goal that has not been realistic.",
      "Agree on one way to strengthen a favorite skill, if desired.",
    ],
    prepare:
      "Look back over goals from Modules 8 to 12 and the choices made in the Module 7 review.",
    checkIn: {
      say: [
        "Which of the things we have talked about have you actually used?",
        "Which one sounded good but never quite happened?",
      ],
      coach:
        "Be as curious about what did not happen as about what did. Both help shape the plan.",
    },
    monitoring: {
      say: "Compared with the last time we looked back, what seems the same and what seems different?",
      coach:
        "Compare broad patterns from two periods. Ask what else changed in the Veteran's life between them.",
    },
    points: [
      [
        "Skills grow with use",
        "A tool you have practiced on easy days is easier to find on a hard one.",
      ],
      [
        "Hard to use does not mean useless",
        "Sometimes the skill is fine, but the timing, place, or size is wrong.",
      ],
      [
        "Goals can be rewritten",
        "A goal that never happens is a sign to change the goal, not a reason for blame.",
      ],
    ],
    invite:
      "Could we take one skill that has been hard to use and work out what gets in its way?",
    practice: {
      kind: "worksheet",
      title: "Tune up one skill",
      intro:
        "Choose a skill the Veteran likes the idea of but has not used much. Work through the questions together.",
      items: [
        "The skill",
        "When I hoped to use it",
        "What got in the way",
        "A smaller or easier version",
        "A better time or place",
      ],
      alternative:
        "Focus only on what works. Ask what makes the Veteran's favorite skill so easy to use, and how to protect it.",
    },
    debrief: [
      "What change would make the biggest difference?",
      "Is this skill worth keeping, or would you rather swap it?",
      "What do your most reliable skills have in common?",
    ],
    goal: {
      say: [
        "What is one goal you would like to rewrite?",
        "How would the new version look on a hard day?",
      ],
      example:
        "Instead of grounding every day, I will use it once, in the clinic waiting room.",
    },
    barriers: [
      [
        "Only remembers skills afterward",
        "Practice at a set, calm time. Put a visual cue where stress tends to happen.",
      ],
      [
        "Tired of working on stress",
        "Take the pressure off. Agree to simply keep one skill going until the next call.",
      ],
    ],
    wrap: "You picked out what works and reshaped what did not. What are your two strongest skills right now?",
    safety:
      "If skills that used to help have stopped working, ask what has changed and involve the care team through the approved procedure when needed.",
    handout: {
      title: "What Works for Me",
      opening: [
        "Build on your strengths",
        "By now you have tried several tools. This is a good time to strengthen the ones that help and to fix or drop the ones that do not.",
      ],
      sections: [
        {
          heading: "Tune up one skill",
          steps: [
            "Pick a skill you like but rarely use.",
            "Ask what gets in the way.",
            "Make it smaller or easier.",
            "Choose a better time or place.",
          ],
        },
        {
          heading: "Quick fixes",
          text: "I forget: tie it to something you already do. It takes too long: cut it in half. It feels awkward: try it in private first. It does not help: choose something else.",
        },
      ],
      choices: [
        "Strengthen a skill that works",
        "Fix a skill that is hard to use",
      ],
      questions: [
        "What are my two most useful skills?",
        "What gets in the way of using them?",
        "What would the easy version look like?",
      ],
      reminder:
        "Changing a goal is not quitting. It is how a plan gets better.",
    },
  },
  {
    title: "Making Time for Positive and Restorative Activities",
    purpose:
      "Identify enjoyable, meaningful, or restful activities and find realistic space for them.",
    objectives: [
      "Explain how good moments help people recover from stress.",
      "List activities that are fun, meaningful, or restful.",
      "Include options that cost nothing and take little energy.",
      "Plan one activity for a specific time, if desired.",
    ],
    prepare:
      "Think of free, low-energy, and at-home examples so the list fits different circumstances.",
    checkIn: {
      say: [
        "How did it go with the skill you decided to strengthen?",
        "What was the best part of the past two weeks, even if it was small?",
      ],
      coach:
        "If nothing comes to mind, ask about something the Veteran used to enjoy.",
    },
    monitoring: {
      say: "Can you spot a day when you did something you enjoyed? What do you remember about it?",
      coach: "Look for good days in the pattern and ask what made them good.",
    },
    points: [
      [
        "Recovery needs more than time off",
        "Doing something enjoyable or meaningful helps the mind and body recharge in ways that simply stopping may not.",
      ],
      [
        "Three kinds of recharge",
        "Fun lifts your mood, meaning gives a sense of purpose, and rest lets things settle. Most people need some of each.",
      ],
      [
        "Good moments may need planning",
        "When stress is high, these are often the first things to go. Putting them on the calendar protects them.",
      ],
    ],
    invite:
      "Would you like to put together a short list of things that recharge you?",
    practice: {
      kind: "sort",
      title: "What kind of recharge is it?",
      intro:
        "Sort the examples, then add the Veteran's own. The same activity can mean different things to different people.",
      columns: ["Fun", "Meaningful", "Restful"],
      items: [
        "Listening to music",
        "Calling an old friend",
        "Sitting in the sun",
        "Helping a neighbor",
        "Cooking a favorite meal",
        "Watching a game",
      ],
      alternative:
        "Talk about one activity the Veteran used to love. Which part of it could still fit today?",
    },
    debrief: [
      "Which kind of activity is missing from your week?",
      "What have you not done in a while that you would like to bring back?",
      "What usually pushes these things aside?",
    ],
    goal: {
      say: [
        "What is one thing you would like to make room for?",
        "When could it happen, and what would you need?",
      ],
      example:
        "On Saturday after breakfast, I will sit on the porch and play two of my favorite songs.",
    },
    barriers: [
      [
        "Nothing feels enjoyable",
        "Aim for a small step rather than enjoyment. If this has lasted a while, suggest raising it with the care team.",
      ],
      [
        "Feeling guilty about taking time",
        "Ask how the Veteran is with other people after a proper break. Rest can be part of looking after others.",
      ],
    ],
    wrap: "We listed a few things that recharge you. Which one are you most looking forward to?",
    safety:
      "A lasting loss of interest or pleasure should be shared with the care team through the approved procedure.",
    handout: {
      title: "Things That Recharge Me",
      opening: [
        "Good moments count",
        "Enjoyable, meaningful, and restful activities help you recover from stress. They do not have to be big or cost money.",
      ],
      sections: [
        {
          heading: "Three ways to recharge",
          layout: "list",
          steps: [
            "Fun: music, a game, a favorite show, a good meal",
            "Meaning: helping someone, making something, faith, learning",
            "Rest: sunlight, quiet, a bath, time with a pet",
          ],
        },
        {
          heading: "Make it happen",
          text: "Pick something small. Give it a day and a time. Get what you need ready beforehand. Have a rainy-day version.",
          tip: "If nothing has felt enjoyable for a while, let your care team know. That is worth talking about.",
        },
      ],
      choices: ["Something fun", "Something meaningful", "Something restful"],
      questions: [
        "What do I want to make time for?",
        "When will I do it?",
        "What is my backup plan?",
      ],
      reminder:
        "You do not have to earn rest or fun. Both are part of staying well.",
    },
  },
  {
    title: "Managing Stress in Difficult Situations",
    purpose:
      "Apply familiar skills to one personally challenging situation, with a plan for before, during, and after.",
    objectives: [
      "Choose one situation that tends to be stressful.",
      "Match a skill to each part: before, during, and after.",
      "Plan a respectful way to take a break or leave.",
      "Rehearse part of the plan, if desired.",
    ],
    prepare:
      "Review the Veteran's two strongest skills so they can be built into the plan.",
    checkIn: {
      say: [
        "Did you get to do something that recharges you?",
        "Is there a situation coming up that you are not looking forward to?",
      ],
      coach:
        "Steer toward a situation that is challenging but safe, such as an appointment, a busy store, or a family visit.",
    },
    monitoring: {
      say: "The last time you were in a situation like that, what were the hours before and after like?",
      coach:
        "Ask about the lead-up and the recovery, which are often harder to remember than the event.",
    },
    points: [
      [
        "Before: prepare",
        "Choose your timing, get what you need, and decide what a good-enough outcome would be.",
      ],
      [
        "During: keep it simple",
        "Under pressure, one short skill is easier to use than three. A planned pause or exit is a skill too.",
      ],
      [
        "After: recover",
        "Set aside time to come down, and notice something you handled well.",
      ],
    ],
    invite:
      "Shall we build a simple before, during, and after plan for that situation?",
    practice: {
      kind: "worksheet",
      title: "Before, during, after",
      intro: "Pick one real situation. Keep each answer to a single action.",
      items: [
        "The situation",
        "Before: one way to prepare",
        "During: one skill to use",
        "If I need a break, I will",
        "After: one way to recover",
      ],
      alternative:
        "Talk through a difficult situation that went better than expected. What did the Veteran do that helped?",
    },
    debrief: [
      "Which part of the plan feels strongest?",
      "Which part would you change?",
      "Would it help to practice what you might say if you need a break?",
    ],
    goal: {
      say: [
        "When will you have a chance to use this?",
        "What would good enough look like?",
      ],
      example:
        "For my appointment on Wednesday, I will arrive ten minutes early, use grounding in the waiting room, and sit in the garden afterward.",
    },
    barriers: [
      [
        "It happens without warning",
        "Make a plan that works anywhere: one skill to use and one sentence to say.",
      ],
      [
        "Leaving feels rude",
        "Prepare a short line, such as “I need a few minutes. I'll be right back.”",
      ],
    ],
    wrap: "You have a plan for before, during, and after. Can you tell me the short version?",
    safety:
      "Do not plan for situations that involve violence, threats, or other danger. Use the approved escalation procedure.",
    handout: {
      title: "Before, During, and After",
      opening: [
        "Plan for the tough ones",
        "Crowds, conflict, appointments, and sudden changes can be hard. A simple plan can make them easier to get through.",
      ],
      sections: [
        {
          heading: "My three-part plan",
          steps: [
            "Before: choose a good time and pack what helps.",
            "During: use one simple skill. Take a break if you need it.",
            "After: give yourself time to come down.",
          ],
        },
        {
          heading: "Words for taking a break",
          text: "“I need a few minutes.” “Can we come back to this later?” “I'm going to step outside. I'll be back.”",
          tip: "If a situation is not safe, leave and get help. No coping skill is meant for putting up with danger.",
        },
      ],
      choices: ["Make a plan for one situation", "Practice asking for a break"],
      questions: [
        "What situation am I planning for?",
        "What will I do before, during, and after?",
        "What does good enough look like?",
      ],
      reminder: "Getting through it counts. It does not have to go perfectly.",
    },
  },
  {
    title: "How Stress, Sleep, and Activity Work Together",
    purpose:
      "Explore how stress, sleep, activity, and daily routines influence one another, and find one useful place to start.",
    objectives: [
      "Describe one link between stress, sleep, and activity in the Veteran's life.",
      "Compare a better day and a harder day across all three areas.",
      "Recognize that links can run in both directions.",
      "Choose one small change that might help more than one area, if desired.",
    ],
    prepare:
      "Gather stress, sleep, and activity trends for the same two weeks, if available.",
    checkIn: {
      say: [
        "How did your before, during, and after plan work out?",
        "How have you been sleeping, and how much have you been moving around?",
      ],
      coach:
        "Let the Veteran connect the dots. Two things that happen on the same day are not necessarily cause and effect.",
    },
    monitoring: {
      say: "If we put stress, sleep, and movement side by side, what do you notice?",
      coach:
        "Compare all three for the same days. Say plainly that a link in the data may be a coincidence.",
    },
    points: [
      [
        "They affect each other",
        "A rough night can make stress harder to handle, and a stressful day can make it harder to sleep or get moving.",
      ],
      [
        "It goes both ways",
        "That also means a small improvement in one area can sometimes help another.",
      ],
      [
        "Your pattern is your own",
        "For some people sleep is the key. For others it is getting outside, or eating regularly.",
      ],
    ],
    invite:
      "Could we compare one good day and one hard day, and see what was different?",
    practice: {
      kind: "worksheet",
      title: "Two days side by side",
      intro:
        "Choose one day that went well and one that did not. Compare them one line at a time.",
      items: [
        "The night before: good day and hard day",
        "Movement: good day and hard day",
        "Stress: good day and hard day",
        "Meals and routine: good day and hard day",
        "One difference that stands out",
      ],
      alternative:
        "Ask which of the three areas tends to slip first when life gets busy, and which one brings the others back.",
    },
    debrief: [
      "What seems to go together for you?",
      "What else could explain the difference between those days?",
      "If you could change only one of these, which would do the most good?",
    ],
    goal: {
      say: [
        "Is there one small change you would like to test?",
        "What would you look at to decide whether it helped?",
      ],
      example:
        "On two afternoons, I will step outside for ten minutes and notice how the evening feels.",
    },
    barriers: [
      [
        "Wanting to fix everything at once",
        "Pick the easiest place to start. The others can wait.",
      ],
      [
        "No pattern is clear",
        "That is a real finding. Keep noticing, and do not force an explanation.",
      ],
    ],
    wrap: "We looked at how stress, sleep, and activity fit together for you. What is the link you find most interesting?",
    safety:
      "Marked changes in sleep, energy, or activity can be important. Share them with the care team through the approved procedure.",
    handout: {
      title: "How It All Fits Together",
      opening: [
        "Stress, sleep, and movement are connected",
        "A hard night can make for a harder day. A better day can lead to a better night. Small changes can travel in both directions.",
      ],
      sections: [
        {
          heading: "Compare two days",
          layout: "list",
          text: "Think of one good day and one hard day. For each, ask:",
          steps: [
            "How did I sleep the night before?",
            "How much did I move around?",
            "How stressed did I feel?",
            "What about meals and routine?",
          ],
        },
        {
          heading: "Pick one place to start",
          text: "You do not have to change everything. Choose the area that feels easiest and see whether the others shift.",
          tip: "Big changes in your sleep or energy are worth telling your care team about, even if you feel fine.",
        },
      ],
      choices: [
        "Change one thing about my evening",
        "Add a little movement",
        "Try one stress tool",
      ],
      questions: [
        "What is different about my better days?",
        "Which area do I want to start with?",
        "How will I know if it helped?",
      ],
      reminder:
        "You are running a small experiment on your own life. Any result is useful.",
    },
  },
  {
    title: "Recognizing Early Warning Signs",
    purpose:
      "Help the Veteran describe their usual pattern, notice changes from it, and know when to ask for more support.",
    objectives: [
      "Describe what “usual” looks like for the Veteran.",
      "Name two or three early changes that would matter.",
      "Decide which changes call for coping skills and which call for contact with the care team.",
      "Identify who to contact and how, using approved information.",
    ],
    prepare:
      "Review the study's escalation procedure and approved contact information before this call.",
    checkIn: {
      say: [
        "How did your small experiment turn out?",
        "When things are going all right, what does an ordinary week look like for you?",
      ],
      coach:
        "Spend time on the usual pattern first. It is the reference point for everything else in this session.",
    },
    monitoring: {
      say: "What would you say is normal for you on this chart? What kind of change would catch your attention?",
      coach:
        "Describe the Veteran's own usual range. Do not define warning levels or cutoffs from device data.",
    },
    points: [
      [
        "Know your own usual",
        "Early warning signs are changes from what is normal for you, not a comparison with anyone else.",
      ],
      [
        "Small changes come first",
        "Sleeping much more or less, avoiding people, skipping routines, or feeling unusually keyed up can come before a harder time.",
      ],
      [
        "Match the response to the sign",
        "Some changes call for a coping tool. Others mean it is time to contact the care team.",
      ],
    ],
    invite:
      "Would you be willing to describe your usual, and then the changes you would want to catch early?",
    practice: {
      kind: "worksheet",
      title: "My usual, and what to watch for",
      intro:
        "Use the Veteran's own words. Include signs that other people tend to notice first.",
      items: [
        "My usual: sleep, mood, energy, contact with people",
        "A first small change",
        "A bigger change",
        "What I would do about a small change",
        "When I would contact my care team",
      ],
      alternative:
        "Ask what a trusted person might notice before the Veteran does, and whether the Veteran would want them to say so.",
    },
    debrief: [
      "Which sign is the easiest to spot?",
      "Which one is easy to explain away?",
      "Is there anyone you would like to share this with?",
    ],
    goal: {
      say: [
        "How would you like to check in with yourself on these signs?",
        "Where could you keep your list?",
      ],
      example:
        "Every Sunday evening, I will ask myself whether my sleep and energy were about the same as usual.",
    },
    barriers: [
      [
        "Worry about being judged or losing independence",
        "Acknowledge the worry. The list belongs to the Veteran, who decides how to share it, within the study's safety procedure.",
      ],
      [
        "Hard to see changes from the inside",
        "Consider asking a trusted person, or link the check-in to a regular weekly moment.",
      ],
    ],
    wrap: "You described your usual and the changes to watch for. What would be your cue to reach out?",
    safety:
      "If warning signs are present today, do not wait until the end of the session. Follow the approved escalation procedure.",
    handout: {
      title: "My Early Warning Signs",
      opening: [
        "Know your usual",
        "A warning sign is a change from what is normal for you. Spotting it early makes it easier to get back on track.",
      ],
      sections: [
        {
          heading: "Changes to watch for",
          layout: "list",
          steps: [
            "Sleeping a lot more or a lot less than usual",
            "Pulling away from people",
            "Dropping routines, meals, or medicine",
            "Feeling unusually wound up, low, or irritable",
          ],
        },
        {
          heading: "What to do",
          text: "Small change: use a tool that works and check again in a day or two. Bigger change, or several at once: contact your care team, using the contacts you have been given.",
          tip: "If you are in crisis or worried about your safety, get help right away. Do not wait for your next coaching call.",
        },
      ],
      choices: ["Do a weekly check-in", "Share my signs with someone I trust"],
      questions: [
        "What does my usual look like?",
        "What are my first signs of change?",
        "Who will I contact, and how?",
      ],
      reminder:
        "Noticing a change early is a strength. Asking for help is part of the plan.",
    },
  },
  {
    title: "Building Your Stress Toolkit",
    purpose:
      "Bring together the strategies covered so far into a personal set for different types and levels of stress.",
    objectives: [
      "Choose preferred strategies for low, medium, and high stress.",
      "Include at least one tool that works in public and one that works at home.",
      "Add a person or service to the toolkit.",
      "Decide where to keep the toolkit so it is easy to find.",
    ],
    prepare:
      "List the strategies the Veteran has kept so far, so nothing useful is forgotten.",
    checkIn: {
      say: [
        "Have you done a check-in on your warning signs? What was that like?",
        "If you could hand someone your best stress tip, what would it be?",
      ],
      coach:
        "Use this session to celebrate what the Veteran has learned. They are now the expert on their own toolkit.",
    },
    monitoring: {
      say: "Looking at the ups and downs here, what kinds of stress does your toolkit need to cover?",
      coach:
        "Use the variety in the trend to talk about different kinds of days.",
    },
    points: [
      [
        "One tool is not enough",
        "What helps with a small annoyance may not help with a very hard day. A set gives you choices.",
      ],
      [
        "Match the tool to the level",
        "Quick tools suit low stress. Higher stress may call for leaving the situation, contacting someone, or getting support.",
      ],
      [
        "Keep it within reach",
        "A toolkit works best when you can find it: on the fridge, in a wallet, or on your phone.",
      ],
    ],
    invite:
      "Shall we build your toolkit by sorting tools according to how stressed you are?",
    practice: {
      kind: "sort",
      title: "Which tool for which level?",
      intro:
        "Place each tool where it would be most useful. Add personal favorites and leave out anything that has not helped.",
      columns: ["A little stressed", "Quite stressed", "Very stressed"],
      items: [
        "Notice my breathing",
        "3-2-1 grounding",
        "Step outside",
        "Call someone I trust",
        "Leave the situation",
        "Contact my care team",
      ],
      alternative:
        "Describe three recent moments, from mild to severe. What helped, or would have helped, in each?",
    },
    debrief: [
      "Does your toolkit cover the kinds of stress you run into most?",
      "Is there a level where you would like another option?",
      "Which tool would you want someone close to you to know about?",
    ],
    goal: {
      say: [
        "Where would you like to keep this?",
        "Which tool would you like to practice while things are calm?",
      ],
      example:
        "I will put my toolkit card on the fridge and practice grounding once while I feel all right.",
    },
    barriers: [
      [
        "Too many options",
        "Cut it down to one tool per level. More can be added later.",
      ],
      [
        "Goes blank under high stress",
        "Make the high-stress plan very short: one action and one person or service.",
      ],
    ],
    wrap: "You have put together a toolkit for different levels of stress. Which tool goes on top?",
    safety:
      "The highest level should always include contact with a person or service. Use only approved contact information.",
    handout: {
      title: "My Stress Toolkit",
      opening: [
        "The right tool for the moment",
        "Different kinds of stress need different tools. Put yours together here and keep it somewhere easy to find.",
      ],
      sections: [
        {
          heading: "Fill in your toolkit",
          layout: "blanks",
          steps: [
            "A little stressed: something quick, such as noticing my breathing",
            "Quite stressed: something stronger, such as stepping outside",
            "Very stressed: someone to contact, or a place to go",
          ],
        },
        {
          heading: "Check your toolkit",
          text: "Is there a tool that works in public? One for the middle of the night? One that needs no energy? One person or service to contact?",
          tip: "If you are in crisis, skip straight to getting help.",
        },
      ],
      choices: ["Write my toolkit on a card", "Practice one tool while calm"],
      questions: [
        "What are my go-to tools?",
        "Who or what is my backup?",
        "Where will I keep this?",
      ],
      reminder:
        "Your toolkit can change as you do. Add, swap, and remove freely.",
    },
  },
  {
    title: "My Personal Stress Management Plan",
    purpose:
      "Review the full nine months and write a personal plan to continue after the stress program ends.",
    objectives: [
      "Describe what the Veteran has learned about their stress.",
      "Bring warning signs, strategies, and supports into one plan.",
      "Name one habit to continue after the program.",
      "Identify who to contact if more support is needed later.",
    ],
    prepare:
      "Collect the Veteran's toolkit, warning signs, and support list. Know what happens after the final session so you can explain it clearly.",
    checkIn: {
      say: [
        "This is our last stress session. How does that feel?",
        "Think back to our first call. What is different now?",
      ],
      coach:
        "Endings can bring mixed feelings. Allow time for them, and be clear about what contact, if any, continues.",
    },
    monitoring: {
      say: "Looking across these months, what story would you tell about this chart?",
      coach:
        "Let the Veteran tell the story. Avoid summing up nine months as success or failure.",
    },
    points: [
      [
        "You are the expert on your stress",
        "You know what sets it off, what it looks like, and what helps you.",
      ],
      [
        "A plan keeps it going",
        "Writing down a few essentials makes them easier to return to after a busy or difficult time.",
      ],
      [
        "Plans are meant to be revised",
        "Choose a date to look at it again. Setbacks are a reason to reread the plan, not to throw it out.",
      ],
    ],
    invite:
      "Would you like to put your plan together now, using what you already know about yourself?",
    practice: {
      kind: "worksheet",
      title: "My personal plan",
      intro:
        "Use the Veteran's own words. Short answers are best. Read the finished plan back to them.",
      items: [
        "What I have learned about my stress",
        "My early warning signs",
        "What helps me most",
        "People and services I can turn to",
        "One thing I will keep doing",
        "When I will look at this plan again",
      ],
      alternative:
        "Have the Veteran describe the plan aloud, as if explaining it to someone who is just starting the program.",
    },
    debrief: [
      "How does it feel to hear your plan read back?",
      "Is anything missing?",
      "What are you most proud of?",
    ],
    goal: {
      say: [
        "What is the one thing you most want to keep doing?",
        "When would be a good time to look at your plan again?",
      ],
      example:
        "On the first of each month, I will read my plan and change anything that no longer fits.",
    },
    barriers: [
      [
        "Worry about losing momentum",
        "Choose one habit rather than several, and link it to a date or a person.",
      ],
      [
        "Sadness about the program ending",
        "Acknowledge it, share what you have valued, and review the supports that remain in place.",
      ],
    ],
    wrap: "You have built a plan from nine months of your own experience. What would you like to say about it in one sentence?",
    safety:
      "Confirm that the Veteran knows how to reach their care team and other approved supports once coaching ends.",
    handout: {
      title: "My Stress Management Plan",
      opening: [
        "Nine months of learning, on one page",
        "This plan belongs to you. Keep it somewhere handy and change it whenever your life changes.",
      ],
      sections: [
        {
          heading: "Put your plan together",
          layout: "blanks",
          steps: [
            "What I have learned about my stress",
            "My early warning signs",
            "What helps me most",
            "People and services I can turn to",
          ],
        },
        {
          heading: "Keep it going",
          text: "Choose one habit to continue. Pick a date to read this plan again. If you have a setback, start with the tool that is easiest for you.",
          tip: "Keep your care team's contact information with this plan.",
        },
      ],
      choices: ["Keep one habit going", "Look at my plan every month"],
      questions: [
        "What will I keep doing?",
        "What are my warning signs, and what will I do?",
        "Who will I contact if I need more support?",
      ],
      reminder:
        "You did this work. The plan is only a reminder of what you already know.",
    },
  },
];
