import type { DomainDefaults, DraftedModule } from "./build";

export const activityDefaults: DomainDefaults = {
  trendName: "activity",
  monitoringGuidance: [
    "Step counts are estimates. They miss wheelchair use, cycling, swimming, strength work, and many household tasks.",
    "If data are missing, use the Veteran's own account of the week. Never pressure anyone to improve a number.",
  ],
  safety: [
    "Do not prescribe exercises, amounts, or intensity. Work within the Veteran's abilities and any existing guidance from their care team.",
    "Follow approved escalation procedures for concerning symptoms or safety issues.",
  ],
};

/** Drafted sessions for modules 1 to 19, in curriculum order. */
export const activityDrafts: DraftedModule[] = [
  {
    title: "Why Movement Matters",
    purpose:
      "Explore the benefits of everyday movement and find reasons for being active that matter to the Veteran.",
    objectives: [
      "Describe physical activity as any movement, not only exercise.",
      "Name one benefit the Veteran cares about.",
      "Connect movement to a person, role, or activity that matters.",
      "Choose one thing to notice about movement, if desired.",
    ],
    prepare:
      "This is the first activity session. Plan time to explain how the calls work and what a step count includes and leaves out.",
    checkIn: {
      say: [
        "What made you interested in working on activity?",
        "What did you enjoy doing when you were at your most active?",
      ],
      coach:
        "There is no previous goal to review. Some Veterans associate exercise with military training or injury. Ask what the word brings to mind.",
    },
    monitoring: {
      say: "Before we look at any numbers, what kinds of movement were part of your week?",
      coach: "Introduce the step count as one small piece of the picture.",
    },
    points: [
      [
        "All movement counts",
        "Carrying groceries, gardening, dancing, wheeling, stretching, and walking the dog are all physical activity.",
      ],
      [
        "The benefits go beyond fitness",
        "Regular movement can support mood, energy, sleep, thinking, independence, and time with others.",
      ],
      [
        "Your reason matters most",
        "“Because I should” rarely lasts. “So I can play with my grandkids” often does.",
      ],
    ],
    invite:
      "Could we look at a few reasons people give for being active and see which ones mean something to you?",
    practice: {
      kind: "sort",
      title: "How much does this matter to me?",
      intro:
        "Read each reason aloud. The Veteran decides where it goes and can add their own.",
      columns: ["Matters a lot", "Matters a little", "Not for me"],
      items: [
        "Having more energy",
        "Feeling better in myself",
        "Sleeping better",
        "Doing things with other people",
        "Staying independent",
        "Looking after my health",
      ],
      alternative:
        "Ask the Veteran to finish the sentence, “I'd like to be able to…”",
    },
    debrief: [
      "What put that one at the top of your list?",
      "How would your life be different if you had a bit more of it?",
      "What would someone close to you say your reason is?",
    ],
    goal: {
      say: [
        "Is there one thing about movement you would like to notice before our next call?",
        "What would make that easy to do?",
      ],
      example:
        "On two days, I will notice how I feel after a chore that gets me moving.",
    },
    barriers: [
      [
        "“I'm not the exercise type”",
        "Drop the word. Talk about moving, getting out, or getting things done.",
      ],
      [
        "Grief over what the body used to do",
        "Listen. Let the Veteran talk about what has changed before moving on to what is possible now.",
      ],
    ],
    wrap: "We talked about what movement can do and why it matters to you. What is your top reason, in your own words?",
    safety:
      "Ask whether the care team has given any advice about activity. If the Veteran is unsure, suggest they check before starting something new.",
    handout: {
      title: "My Reasons to Move",
      opening: [
        "Movement is more than exercise",
        "Any movement counts: chores, gardening, dancing, wheeling, stretching, walking. What matters is finding a reason that means something to you.",
      ],
      sections: [
        {
          heading: "What movement can support",
          layout: "list",
          steps: [
            "Energy and mood",
            "Sleep",
            "Clear thinking",
            "Doing things on your own",
            "Time with other people",
          ],
        },
        {
          heading: "Find your reason",
          text: "Finish these sentences. I'd like to be able to… I feel most like myself when I… Someone who would be glad to see me active is…",
          tip: "If you have been told to limit your activity, or are not sure what is safe for you, ask your care team first.",
        },
      ],
      choices: ["Notice how I feel after moving", "Write down my top reason"],
      questions: [
        "What is my most important reason?",
        "What kinds of movement are already in my week?",
        "What could remind me of my reason?",
      ],
      reminder: "You do not need to love exercise to enjoy moving.",
    },
  },
  {
    title: "Understanding Your Activity Pattern",
    purpose:
      "Use the Veteran's experience and wearable data to understand when they move and when they are still.",
    objectives: [
      "Describe when the Veteran is most and least active.",
      "Identify what influences those times.",
      "Recognize movement the device does not count.",
      "Choose one time of day to learn more about, if desired.",
    ],
    prepare:
      "Look at the past two weeks of activity by day. Note any gaps that may mean the device was off.",
    checkIn: {
      say: [
        "What did you notice about how movement makes you feel?",
        "Tell me about yesterday. When were you up and about, and when were you still?",
      ],
      coach: "Listen for what the Veteran was doing, not how much.",
    },
    monitoring: {
      say: "Which day here looks most like you? Which one does not look right?",
      coach:
        "Ask about the story behind a high or low day before suggesting any explanation.",
    },
    points: [
      [
        "Everyone has a rhythm",
        "Some people are active in the morning and slow by afternoon. For others it is the opposite.",
      ],
      [
        "Many things shape it",
        "Energy, pain, weather, medication, mood, company, and responsibilities all play a part.",
      ],
      [
        "Still time is information too",
        "Rest is necessary. Knowing when and why you are still helps you see where there might be room.",
      ],
    ],
    invite:
      "Would you like to map out an ordinary day together and mark the busy and quiet parts?",
    practice: {
      kind: "worksheet",
      title: "My day in four parts",
      intro:
        "Go through one ordinary day. Ask what the Veteran was doing and how their energy was.",
      items: [
        "Morning",
        "Midday",
        "Afternoon",
        "Evening",
        "Movement my device would miss",
      ],
      alternative:
        "Compare an active day with a quiet one. What made the active day possible?",
    },
    debrief: [
      "What surprised you about your day?",
      "When do you have the most energy?",
      "What tends to come before your longest still period?",
    ],
    goal: {
      say: [
        "Is there a part of the day you would like to know more about?",
        "How could you keep track without it being a chore?",
      ],
      example:
        "On Wednesday and Saturday, I will notice what I am doing at three in the afternoon.",
    },
    barriers: [
      [
        "Discouraged by low numbers",
        "Move the focus from the count to the pattern. Ask what the numbers leave out.",
      ],
      [
        "No two days are alike",
        "Look for what the active days have in common, however different they are.",
      ],
    ],
    wrap: "We mapped out your day. When are you usually at your most active, and what helps?",
    safety:
      "A sudden, unexplained drop or rise in activity may be worth sharing with the care team through the approved procedure.",
    handout: {
      title: "My Day in Motion",
      opening: [
        "Find your rhythm",
        "Everyone has times of day when they move more and times when they are still. Knowing yours helps you make a plan that fits.",
      ],
      sections: [
        {
          heading: "Map one day",
          layout: "blanks",
          text: "What was I doing? How was my energy?",
          steps: ["Morning", "Midday", "Afternoon", "Evening"],
        },
        {
          heading: "What does the device miss?",
          text: "It may not count wheeling, cycling, swimming, lifting, gardening, cooking, or cleaning. You know what you did.",
          tip: "A low number does not mean a wasted day.",
        },
      ],
      choices: ["Map one ordinary day", "Notice my best time of day"],
      questions: [
        "When do I move the most?",
        "What gets me moving?",
        "What keeps me still?",
      ],
      reminder: "This is about getting to know your pattern, not judging it.",
    },
  },
  {
    title: "Start Where You Are",
    purpose:
      "Show that change can begin from any starting point, and find realistic opportunities based on the Veteran's own baseline.",
    objectives: [
      "Describe the Veteran's current starting point without judgment.",
      "Explain why small increases can be worthwhile.",
      "Identify one movement that already feels manageable.",
      "Choose a small next step, if desired.",
    ],
    prepare:
      "Review what the Veteran said about their abilities, health, and any advice from the care team.",
    checkIn: {
      say: [
        "What did you find out about that part of your day?",
        "What movement feels comfortable for you right now?",
      ],
      coach: "Begin with what the Veteran can already do.",
    },
    monitoring: {
      say: "If this is your starting point, what does a typical day look like for you?",
      coach:
        "Describe a personal starting range, not an average for other people. Do not mention step targets such as 10,000.",
    },
    points: [
      [
        "Any starting point is fine",
        "You are comparing yourself with yourself, not with anyone else or with your younger self.",
      ],
      [
        "A little more is worth it",
        "Going from very little movement to some movement can make a difference to how people feel.",
      ],
      [
        "Build on what is comfortable",
        "It is easier to add a minute to something you already do than to begin something completely new.",
      ],
    ],
    invite:
      "Could we find something that already feels manageable, and think about what slightly more would look like?",
    practice: {
      kind: "steps",
      title: "One notch up",
      intro:
        "Talk it through. The Veteran does not need to do the movement during the call.",
      items: [
        "Think of a movement you did this week that felt comfortable.",
        "How long did it last, or how far did you go?",
        "What would one small notch more look like? It could be a minute, one more trip, or one more day.",
        "How would you know it was too much?",
        "What would you do then?",
      ],
      alternative:
        "Ask about a time the Veteran slowly built up to something. What did they learn about pacing?",
    },
    debrief: [
      "Does one notch feel too small, too big, or about right?",
      "What would tell you that you are ready for another?",
      "What do you already do that deserves more credit?",
    ],
    goal: {
      say: [
        "Would you like to try one notch more before our next call?",
        "Which day would be a good one to start?",
      ],
      example:
        "On two days this week, I will walk to the mailbox and back twice instead of once.",
    },
    barriers: [
      [
        "Small feels pointless",
        "Ask how the last big plan went. Small steps are chosen because they last.",
      ],
      [
        "Doing too much on a good day",
        "Agree on a stopping point in advance, while there is still energy left.",
      ],
    ],
    wrap: "You named your starting point and one small notch up. How would you describe it to a friend?",
    safety:
      "Chest pain, dizziness, unusual shortness of breath, or new pain during activity means stop and get help. Use the approved procedure.",
    handout: {
      title: "Starting from Here",
      opening: [
        "Today is the right starting point",
        "You do not have to get in shape before you begin. Small changes from wherever you are now can be worthwhile.",
      ],
      sections: [
        {
          heading: "One notch up",
          steps: [
            "Choose a movement that already feels comfortable.",
            "Add one small notch: one more minute, trip, or day.",
            "Stop while you still have energy left.",
            "Notice how you feel later that day and the next morning.",
          ],
        },
        {
          heading: "Examples",
          text: "Stand up for one song. Take the laundry in two trips. Go around the block once. Do your seated stretches on one more day.",
          tip: "Stop and get help if you have chest pain, feel faint, or cannot catch your breath.",
        },
      ],
      choices: ["Add one more minute", "Add one more trip", "Add one more day"],
      questions: [
        "What movement is comfortable for me now?",
        "What is one notch more?",
        "How will I know when to stop?",
      ],
      reminder: "Compare yourself only with yourself.",
    },
  },
  {
    title: "Setting Activity Goals That Work",
    purpose:
      "Turn a broad intention into a specific, achievable, and personally meaningful activity goal.",
    objectives: [
      "Tell a broad intention apart from a clear goal.",
      "Write a goal that says what, when, and where.",
      "Predict one obstacle and plan for it.",
      "Rate confidence and make the goal smaller if needed.",
    ],
    prepare:
      "Have the Veteran's top reason for being active ready, so the goal connects to it.",
    checkIn: {
      say: [
        "How did one notch more feel?",
        "What goals have you set in the past that worked? What about ones that did not?",
      ],
      coach:
        "Past goals often failed because of their design, not the person. Listen for what was missing.",
    },
    monitoring: {
      say: "Given what a usual week looks like here, what would be a realistic next step?",
      coach:
        "Use the pattern to choose a good day and time. Avoid turning the chart into a target.",
    },
    points: [
      [
        "Clear beats ambitious",
        "“Be more active” is hard to do. “Walk to the park after lunch on Tuesday” is something you can do or not do.",
      ],
      [
        "Tie it to your reason",
        "A goal that connects to something you care about is easier to return to.",
      ],
      [
        "Expect an obstacle",
        "Deciding ahead of time what you will do if it rains keeps one bad day from ending the plan.",
      ],
    ],
    invite:
      "Shall we take a broad idea and turn it into something you could put on a calendar?",
    practice: {
      kind: "worksheet",
      title: "From idea to plan",
      intro:
        "Write the goal in the Veteran's own words. If confidence is low, make it smaller and ask again.",
      items: [
        "My broad idea",
        "What exactly will I do?",
        "When and where?",
        "What might get in the way?",
        "If that happens, I will",
        "How confident am I, from 0 to 10?",
      ],
      alternative:
        "Take an example goal, such as “get in shape,” and improve it together.",
    },
    debrief: [
      "What changed between your first idea and the final plan?",
      "How confident do you feel, and what would raise that by one point?",
      "How does this connect to your reason for being active?",
    ],
    goal: {
      say: [
        "Is this the goal you want to go with, or would you like to change it?",
        "How will you know you have done it?",
      ],
      example:
        "On Tuesday and Friday after lunch, I will walk to the park. If it rains, I will walk the hallway.",
    },
    barriers: [
      [
        "Goals feel like orders",
        "Call it an experiment. The Veteran decides what to test and for how long.",
      ],
      [
        "Aims too high",
        "Ask what they would be sure of doing even in a bad week, and start there.",
      ],
    ],
    wrap: "You turned an idea into a plan. Can you tell me what you will do, when, and what your backup is?",
    safety:
      "If a goal involves a new kind of activity or a big increase, suggest checking with the care team first.",
    handout: {
      title: "A Goal I Can Use",
      opening: [
        "Make it clear and make it yours",
        "A good goal says what you will do, when, and where. It fits your life and connects to something you care about.",
      ],
      sections: [
        {
          heading: "Build your goal",
          steps: [
            "What will I do?",
            "When and where will I do it?",
            "What might get in the way?",
            "What is my backup?",
          ],
        },
        {
          heading: "Before and after",
          text: "Before: Get more exercise. After: On Tuesday after lunch, I will walk to the park and back. If it rains, I will walk the hallway instead.",
          tip: "Ask yourself how sure you are, from 0 to 10. If it is less than 7, make the goal a little smaller.",
        },
      ],
      choices: ["Write one clear goal", "Make an old goal smaller"],
      questions: [
        "What will I do, when, and where?",
        "What is my backup?",
        "How does this connect to my reason?",
      ],
      reminder:
        "If you miss it, change the goal. You are testing the plan, not yourself.",
    },
  },
  {
    title: "Walking and Everyday Movement",
    purpose:
      "Explore walking and other everyday movement, and find places to add it to ordinary activities.",
    objectives: [
      "Identify everyday movement that suits the Veteran, whether or not it is walking.",
      "Find one place to add movement to an existing task.",
      "Plan a safe and pleasant route or setting.",
      "Decide how to notice change over time, if desired.",
    ],
    prepare:
      "Check whether walking is comfortable and safe for this Veteran. Have seated and wheeled options in mind.",
    checkIn: {
      say: [
        "How did your goal go? What did you learn about the plan?",
        "What is it like getting around your neighborhood?",
      ],
      coach:
        "Do not assume walking is possible or welcome. Ask about footwear, pain, sidewalks, and safety.",
    },
    monitoring: {
      say: "Can you spot an errand or an outing on this chart? What was that day like?",
      coach:
        "Use the chart to find ordinary movement that already happens. It does not need to be labeled exercise.",
    },
    points: [
      [
        "Walking is one option",
        "It is free and flexible, and it does not suit everyone. Wheeling, seated movement, and household tasks count as well.",
      ],
      [
        "Add it to something you already do",
        "Parking farther away, taking the long way to the kitchen, or walking during a phone call all add up.",
      ],
      [
        "Use the numbers lightly",
        "A wearable can show a change over a few weeks. Day-to-day ups and downs are normal.",
      ],
    ],
    invite:
      "Could we go through your usual day and look for places where a little movement could fit in?",
    practice: {
      kind: "sort",
      title: "Could this fit into my day?",
      intro: "Read each idea aloud. Change it to suit how the Veteran moves.",
      columns: ["I do this already", "I could try this", "Not for me"],
      items: [
        "Move around during phone calls",
        "Take the long way to the mailbox",
        "Get off the bus one stop early",
        "Tidy one room to music",
        "Walk or wheel with a friend",
        "Make two trips instead of one",
      ],
      alternative:
        "Describe a favorite route or place, past or present. What made it a good one?",
    },
    debrief: [
      "Which idea appealed to you most?",
      "What would make the route or setting more pleasant?",
      "Is there anyone you would like to have along?",
    ],
    goal: {
      say: [
        "Which one would you like to try, and on which day?",
        "What do you need to have ready?",
      ],
      example:
        "When my brother calls on Sunday, I will walk around the yard while we talk.",
    },
    barriers: [
      [
        "The neighborhood does not feel safe",
        "Look at indoor options, such as a mall, a store, a hallway, or marching in place.",
      ],
      [
        "Feet, knees, or balance are a problem",
        "Consider seated movement and suggest asking the care team about footwear, supports, or a referral.",
      ],
    ],
    wrap: "We found some places in your day for a little more movement. Which one will you try first?",
    safety:
      "If the Veteran has had a recent fall or feels unsteady, involve the care team before suggesting more walking.",
    handout: {
      title: "Everyday Movement",
      opening: [
        "Movement you can fit in anywhere",
        "Walking is one way to be active. So are wheeling, seated movement, and everyday chores. Look for places it can fit into your day.",
      ],
      sections: [
        {
          heading: "Small ways to add movement",
          layout: "list",
          steps: [
            "Move around during phone calls.",
            "Take the long way to the mailbox.",
            "Tidy one room to music.",
            "Invite someone to walk or wheel with you.",
          ],
        },
        {
          heading: "Before you head out",
          text: "Wear shoes that fit. Check the weather. Bring water. Choose a route with a place to sit. Take your phone, and let someone know if you are going far.",
          tip: "If you have fallen lately or feel unsteady, talk with your care team before you walk more.",
        },
      ],
      choices: [
        "Add movement to a phone call",
        "Take the long way once",
        "Go out with someone",
      ],
      questions: [
        "Where could movement fit into my day?",
        "What route or place do I like?",
        "What do I need to have ready?",
      ],
      reminder: "It all counts, even if your device does not count it.",
    },
  },
  {
    title: "Sit Less, Move More",
    purpose:
      "Introduce sitting time as separate from exercise, and find realistic ways to break it up.",
    objectives: [
      "Explain why long periods of sitting matter in their own right.",
      "Identify the Veteran's longest sitting time and what goes with it.",
      "Choose a comfortable way to break it up.",
      "Pick a natural reminder, if desired.",
    ],
    prepare:
      "For Veterans who use a wheelchair or cannot stand, plan to talk about changing position and upper-body movement.",
    checkIn: {
      say: [
        "How did you get on with adding movement to your day?",
        "When you sit down for a while, what are you usually doing?",
      ],
      coach:
        "Sitting often goes with something enjoyable or necessary. Work with it rather than against it.",
    },
    monitoring: {
      say: "Do you see any long quiet stretches here? What do you think was happening?",
      coach:
        "A flat stretch may be sitting, sleep, or a device left on the counter. Ask before assuming.",
    },
    points: [
      [
        "Sitting time is its own thing",
        "Someone can go for a walk every day and still sit for hours without a break. Both are worth looking at.",
      ],
      [
        "Short breaks help",
        "Standing up, stretching, or shifting position for a minute or two is enough to break up a long stretch.",
      ],
      [
        "Use natural pauses",
        "The end of an episode, an empty glass, or a phone call can be your signal.",
      ],
    ],
    invite:
      "Would you be up for trying a one-minute movement break now, in whatever way is comfortable for you?",
    practice: {
      kind: "steps",
      title: "A one-minute break",
      intro:
        "Ask about pain, dizziness, and balance first. Every step can be done seated. Any step can be skipped.",
      items: [
        "Shift in your seat and find a comfortable, upright position.",
        "Roll your shoulders slowly, a few times.",
        "Open and close your hands, and circle your wrists.",
        "Lift one foot and then the other, or stand up if that is safe for you.",
        "Settle again and notice how you feel.",
      ],
      alternative:
        "List natural pauses in the Veteran's favorite seated activity. Which one would make the best cue?",
    },
    debrief: [
      "How does your body feel compared with a minute ago?",
      "Which movement would you use again?",
      "When would a break feel welcome rather than annoying?",
    ],
    goal: {
      say: [
        "What could be your signal to take a break?",
        "How many times a day feels realistic?",
      ],
      example:
        "When an episode ends, I will get up and refill my water before the next one starts.",
    },
    barriers: [
      [
        "Gets absorbed and forgets",
        "Use something that already happens, such as commercials or a kettle, in place of an alarm.",
      ],
      [
        "Dizzy when standing up",
        "Stay with seated movement and let the care team know about the dizziness.",
      ],
    ],
    wrap: "We looked at breaking up sitting time. What is your signal going to be?",
    safety:
      "Dizziness on standing, new swelling, or leg pain should be reported to the care team through the approved procedure.",
    handout: {
      title: "Take a Movement Break",
      opening: [
        "Break up the long stretches",
        "Sitting for a long time affects the body even if you exercise. A minute or two of movement now and then can help.",
      ],
      sections: [
        {
          heading: "A one-minute break",
          text: "Do it seated or standing. Skip anything that hurts.",
          steps: [
            "Sit up or stand up.",
            "Roll your shoulders.",
            "Open and close your hands.",
            "Lift one foot, then the other.",
          ],
        },
        {
          heading: "Pick a signal",
          text: "When an episode ends. When my glass is empty. When the phone rings. When I finish a page. When the dog wants out.",
          tip: "If you feel dizzy when you stand, sit down, and tell your care team.",
        },
      ],
      choices: ["A break when an episode ends", "A break at each refill"],
      questions: [
        "When do I sit the longest?",
        "What will my signal be?",
        "What movement feels good to me?",
      ],
      reminder:
        "You do not have to give up your favorite chair. Just visit it a bit more often.",
    },
  },
  {
    title: "What Have You Noticed? Reviewing Your Progress",
    purpose:
      "Review activity patterns, goals, successes, and challenges from the first phase, and decide what to continue, adjust, or replace.",
    objectives: [
      "Describe one change in activity or daily life since the start.",
      "Sort the strategies tried so far into keep, change, and set aside.",
      "Compare the Veteran's experience with the trend over several weeks.",
      "Choose a focus for the next phase, if desired.",
    ],
    prepare:
      "Bring the Veteran's top reason from Module 1 and the goals set since then. No new skill is introduced in this review.",
    checkIn: {
      say: [
        "How did the movement breaks go?",
        "What is easier now than it was when we started, even slightly?",
      ],
      coach:
        "Ask about everyday tasks, mood, and confidence as well as activity.",
    },
    monitoring: {
      say: "Here are the past several weeks. What stands out to you, and what is missing from the picture?",
      coach:
        "Look at the shape over time. Illness, weather, and events explain many dips.",
    },
    points: [
      [
        "Look beyond the numbers",
        "Carrying groceries more easily or feeling like going out is progress, even if the count has not changed.",
      ],
      [
        "Challenges teach you something",
        "A goal that did not work shows what the next one needs.",
      ],
      [
        "Go back to your reason",
        "Check whether what you are doing still connects to what matters to you.",
      ],
    ],
    invite:
      "Shall we go through what you have tried and choose what comes with you?",
    practice: {
      kind: "sort",
      title: "Keep, change, or set aside",
      intro:
        "Go through only what the Veteran has tried. Add their own ideas too.",
      columns: ["Keep", "Change it a little", "Set aside"],
      items: [
        "Noticing how movement makes me feel",
        "One notch more",
        "A goal with a day and time",
        "Movement added to errands",
        "Movement breaks",
        "Checking my step count",
      ],
      alternative:
        "Ask for the Veteran's proudest moment so far, however small, and what made it happen.",
    },
    debrief: [
      "What do the ones you kept have in common?",
      "What got in the way of the others?",
      "Has your reason for being active changed?",
    ],
    goal: {
      say: [
        "What would you like to focus on in the next phase?",
        "What do you want to keep exactly as it is?",
      ],
      example:
        "I will keep walking during Sunday calls and stop checking my steps every night.",
    },
    barriers: [
      [
        "Feels behind",
        "Ask, “Behind whom?” Return to the Veteran's own starting point and reason.",
      ],
      [
        "Only sees what went wrong",
        "Ask what a friend who had watched the past few weeks would point out.",
      ],
    ],
    wrap: "You looked back and chose what to keep. What are you taking into the next phase?",
    safety:
      "If activity has become much harder, or symptoms have appeared, use the approved procedure to involve the care team.",
    handout: {
      title: "How Far I've Come",
      opening: [
        "Take stock",
        "Look back at what you have tried. Notice what has become easier, and decide what comes next.",
      ],
      sections: [
        {
          heading: "Keep, change, or set aside",
          layout: "blanks",
          text: "Write K, C, or S next to each one you have tried.",
          steps: [
            "Adding one notch more",
            "A goal with a day and time",
            "Movement added to errands",
            "Movement breaks",
          ],
        },
        {
          heading: "Progress a step count will not show",
          text: "Less out of breath on the stairs. More willing to go out. Better mood after moving. Back on track after a missed week.",
        },
      ],
      choices: ["Keep one thing going", "Replace one goal"],
      questions: [
        "What is easier than it used to be?",
        "What got in my way?",
        "What do I want to focus on next?",
      ],
      reminder: "Any distance from where you began is yours to be proud of.",
    },
  },
  {
    title: "Making Movement Part of Your Routine",
    purpose:
      "Use habits, places, and cues to make movement easier to remember and keep up.",
    objectives: [
      "Explain how a cue can turn an action into a habit.",
      "Identify a dependable daily habit to build on.",
      "Pair it with one small movement.",
      "Decide what to do when the cue does not happen, if desired.",
    ],
    prepare:
      "Think of a few cue-and-movement pairs, both seated and standing, to use as examples.",
    checkIn: {
      say: [
        "How is your focus for this phase going?",
        "What do you do every single day without having to think about it?",
      ],
      coach:
        "Listen for solid habits, such as making coffee, feeding a pet, or taking medicine.",
    },
    monitoring: {
      say: "Do you move at about the same time each day, or does it vary? What seems to set it off?",
      coach:
        "Regular bumps in activity often point to a habit the Veteran has not noticed.",
    },
    points: [
      [
        "Habits run on cues",
        "When an action follows the same cue each time, it takes less effort to remember.",
      ],
      [
        "Attach new to old",
        "“After I pour my coffee, I stretch my calves” is easier to remember than “stretch every day.”",
      ],
      [
        "Make it easy to start",
        "Shoes by the door or a band by the chair removes one more reason not to.",
      ],
    ],
    invite:
      "Would you like to pick one everyday habit and attach a small movement to it?",
    practice: {
      kind: "worksheet",
      title: "After I…, I will…",
      intro:
        "Choose a cue that really does happen every day. Keep the movement short and already comfortable.",
      items: [
        "Something I do every day",
        "A small movement I could add",
        "Where I will be",
        "What I will set out beforehand",
        "If I miss it, I will",
      ],
      alternative:
        "Ask how the Veteran built another habit in the past, such as during service. What made it stick?",
    },
    debrief: [
      "How natural does that pair feel?",
      "Is the cue dependable on weekends too?",
      "What might make you forget?",
    ],
    goal: {
      say: [
        "Would you like to test this pair for a few days?",
        "What will you do to notice that you did it?",
      ],
      example:
        "After I start the coffee maker, I will do my shoulder rolls until it finishes.",
    },
    barriers: [
      [
        "Days have no set routine",
        "Use an event instead of a time, such as after a meal or when coming home.",
      ],
      [
        "Works for a week, then fades",
        "Expect that. Refresh the cue, move it, or make the movement shorter.",
      ],
    ],
    wrap: "You paired a movement with something you already do. Say it for me one more time: after I…, I will…",
    safety:
      "Use movements the Veteran already does comfortably. New exercises should be cleared with the care team.",
    handout: {
      title: "After I…, I Will…",
      opening: [
        "Let your routine do the remembering",
        "It is easier to remember something new when it follows something you already do every day.",
      ],
      sections: [
        {
          heading: "Make a pair",
          steps: [
            "Pick something you do every day.",
            "Choose one small, comfortable movement.",
            "Put them together: After I…, I will…",
            "Set out what you need beforehand.",
          ],
        },
        {
          heading: "Pairs to try",
          text: "After I start the coffee, I will roll my shoulders. After I feed the dog, I will walk around the yard. After I sit down for the news, I will circle my ankles.",
          tip: "Choose movements you already know are comfortable for you.",
        },
      ],
      choices: ["A morning pair", "An evening pair"],
      questions: [
        "After I…, I will…",
        "What do I need to set out?",
        "What will I do if I miss a day?",
      ],
      reminder:
        "Missing once does not break a habit. Start again at the next cue.",
    },
  },
  {
    title: "Finding Time to Be Active",
    purpose:
      "Challenge the idea that activity takes long sessions, and find short openings in the Veteran's day.",
    objectives: [
      "Explain that short periods of movement add up.",
      "Identify two short openings in an ordinary day.",
      "Combine movement with something that already has to be done.",
      "Choose one opening to use, if desired.",
    ],
    prepare:
      "Review the Veteran's daily map from Module 2 and their responsibilities.",
    checkIn: {
      say: [
        "How did your cue and movement pair work out?",
        "What takes up most of your time these days?",
      ],
      coach:
        "Take a full schedule seriously. Caregiving, appointments, and symptoms all take time and energy.",
    },
    monitoring: {
      say: "Do you see any short bursts of movement here? What were you up to?",
      coach: "Point out the short bursts that already add to the day.",
    },
    points: [
      [
        "It does not have to be all at once",
        "Several short bouts can be as useful as one long session, and they are easier to fit in.",
      ],
      [
        "Look for the gaps",
        "Waiting for the microwave, sitting through commercials, or arriving early all create a few spare minutes.",
      ],
      [
        "Let it do double duty",
        "Movement can go with a chore, a phone call, or time with family.",
      ],
    ],
    invite:
      "Could we go through tomorrow and hunt for two or three short openings?",
    practice: {
      kind: "sort",
      title: "How long do I have?",
      intro:
        "Match each idea to the amount of time the Veteran would really have. Add their own openings.",
      columns: ["A minute or two", "About five minutes", "Ten or more"],
      items: [
        "Waiting for the kettle",
        "Commercial break",
        "Early for an appointment",
        "Walking the dog",
        "On hold on the phone",
        "Sweeping the porch",
      ],
      alternative:
        "Ask when the Veteran last had an unexpected spare five minutes. What did they do with it?",
    },
    debrief: [
      "Were there more openings than you expected, or fewer?",
      "Which one would be the most pleasant to use?",
      "Which one should stay as rest?",
    ],
    goal: {
      say: [
        "Which opening would you like to try first?",
        "What movement would suit that amount of time?",
      ],
      example:
        "On three days, I will step outside and walk to the corner while the oven heats up.",
    },
    barriers: [
      [
        "Every minute is taken",
        "Do not add anything. Look for movement that is already part of a task and give it credit.",
      ],
      [
        "Short does not feel like real exercise",
        "Ask how the Veteran feels after five minutes of movement compared with none.",
      ],
    ],
    wrap: "We found some short openings in your day. Which one is yours to try?",
    safety:
      "Remind the Veteran to ease in rather than rush, even when time is short.",
    handout: {
      title: "Small Pockets of Time",
      opening: [
        "It adds up",
        "You do not need an hour. A few minutes here and there can fit around everything else.",
      ],
      sections: [
        {
          heading: "Look for pockets of time",
          layout: "list",
          steps: [
            "A minute or two: the kettle, a commercial, on hold",
            "About five minutes: early for an appointment, between chores",
            "Ten or more: walking the dog, yard work, an errand on foot",
          ],
        },
        {
          heading: "Make it do double duty",
          text: "Catch up with a friend while you walk. Dance while you cook. Stretch while you watch the game. Play with the kids or the dog.",
          tip: "Keep some of your pockets for rest. You need that too.",
        },
      ],
      choices: ["Use a one-minute pocket", "Use a five-minute pocket"],
      questions: [
        "Where are my pockets of time?",
        "What movement would fit there?",
        "Which one will I try first?",
      ],
      reminder: "Something is worth doing, even if it is short.",
    },
  },
  {
    title: "Getting Going When Motivation Is Low",
    purpose:
      "Explore how motivation rises and falls, and make the first step easier on low days.",
    objectives: [
      "Recognize that motivation changes and does not have to come first.",
      "Reconnect with a personal reason for being active.",
      "Choose a very small first step for low days.",
      "Prepare one thing ahead of time, if desired.",
    ],
    prepare:
      "Review the reason the Veteran gave in Module 1. Be alert for signs of low mood beyond ordinary ups and downs.",
    checkIn: {
      say: [
        "Did you find a use for one of those pockets of time?",
        "What is it like for you on days when you just do not feel like it?",
      ],
      coach:
        "Low motivation can be part of a health condition or a side effect of medicine. Never treat it as laziness.",
    },
    monitoring: {
      say: "Is there a quiet day here when you did something anyway? What got you started?",
      coach:
        "Look for days the Veteran moved despite low motivation. They hold useful clues.",
    },
    points: [
      [
        "Motivation comes and goes",
        "It is affected by sleep, mood, stress, health, and even the weather. Everyone has low days.",
      ],
      [
        "Action can come first",
        "People often feel more like doing something after they have begun.",
      ],
      [
        "Shrink the first step",
        "Putting on your shoes is a complete first step. You can stop there and still have done it.",
      ],
    ],
    invite:
      "Could we design a first step so small that you could do it on a really low day?",
    practice: {
      kind: "steps",
      title: "The smallest first step",
      intro:
        "Take your time with each question. The Veteran should be able to picture the step clearly.",
      items: [
        "Picture a low-motivation day. Where are you, and what are you doing?",
        "What is your reason for wanting to move, even a little?",
        "What is the very first physical action? Sitting up, putting on shoes, and opening the door all count.",
        "What could you set up the day before to make that easier?",
        "What will you say to yourself if you stop there?",
      ],
      alternative:
        "Ask what gets the Veteran going with other things they do not feel like doing. Could the same trick work here?",
    },
    debrief: [
      "Does that step feel small enough?",
      "What usually happens after you take a first step?",
      "Who or what gives you a lift on a low day?",
    ],
    goal: {
      say: [
        "What would you like to set up ahead of time?",
        "What would count as success on a low day?",
      ],
      example:
        "The night before, I will put my shoes by the bed. On a low day, putting them on is enough.",
    },
    barriers: [
      [
        "Feels like failing when motivation drops",
        "Say plainly that low days are expected and already built into the plan.",
      ],
      [
        "Low motivation most of the time",
        "Acknowledge how hard that is and suggest telling the care team, who may be able to help.",
      ],
    ],
    wrap: "You designed a small first step for a low day. What is it, and what will you set up beforehand?",
    safety:
      "Ongoing loss of interest, hopelessness, or thoughts of self-harm are not motivation problems. Use the approved escalation procedure.",
    handout: {
      title: "On the Low Days",
      opening: [
        "You do not have to feel like it",
        "Motivation comes and goes for everyone. Often the feeling arrives after you begin. So make beginning easy.",
      ],
      sections: [
        {
          heading: "Make the first step tiny",
          steps: [
            "Remember your reason.",
            "Choose the smallest first action, such as putting on shoes.",
            "Set things up the day before.",
            "Stop there, or keep going. Both count.",
          ],
        },
        {
          heading: "A little lift",
          text: "Put on a favorite song. Text a friend. Open a curtain. Step outside for one breath of air. Tell yourself, “Just the first minute.”",
          tip: "If you feel low most days or have lost interest in things you used to like, tell your care team. You deserve support.",
        },
      ],
      choices: ["Set out my shoes", "Pick a song to start with"],
      questions: [
        "What is my reason?",
        "What is my smallest first step?",
        "What will I set up the day before?",
      ],
      reminder:
        "Doing a little on a hard day takes real effort. Give yourself credit.",
    },
  },
  {
    title: "Overcoming Barriers to Activity",
    purpose:
      "Identify the barriers that matter most to the Veteran, and find solutions, adaptations, and backup plans.",
    objectives: [
      "Name the one or two barriers with the most impact.",
      "Come up with more than one way around a barrier.",
      "Create a backup that needs no money or travel.",
      "Identify barriers that need help from others.",
    ],
    prepare:
      "Bring the study's approved resource list, including transportation and community programs.",
    checkIn: {
      say: [
        "Did you have a low day? How did the small first step work?",
        "What gets in your way the most right now?",
      ],
      coach:
        "Many barriers are real and outside the Veteran's control. Believe them, and avoid quick fixes.",
    },
    monitoring: {
      say: "Were there days you planned to be active and could not? What happened?",
      coach: "Use the gaps to learn about barriers, not to question effort.",
    },
    points: [
      [
        "Barriers come in different kinds",
        "Some are physical, such as pain. Some are practical, such as cost or a ride. Some are about confidence or how we feel.",
      ],
      [
        "Go around, not only through",
        "You can solve a barrier, adapt the activity, or switch to a backup. All three keep you going.",
      ],
      [
        "Some barriers need a team",
        "Transportation, equipment, and symptoms are good things to raise with people who can help.",
      ],
    ],
    invite:
      "Would you like to take your biggest barrier and come up with a few ways around it?",
    practice: {
      kind: "worksheet",
      title: "Three ways around",
      intro:
        "Let the Veteran suggest ideas first. Offer one only if they would like to hear it.",
      items: [
        "The barrier",
        "One way to solve it",
        "One way to adapt the activity",
        "A backup for when it cannot be solved",
        "Someone who could help",
      ],
      alternative:
        "Talk about a barrier the Veteran has already beaten, in any part of life. What did they do?",
    },
    debrief: [
      "Which of the three ways seems most realistic?",
      "Does the barrier look any different now?",
      "What help would you accept, if it were offered?",
    ],
    goal: {
      say: [
        "What is one thing you would like to try before our next call?",
        "What will your backup be?",
      ],
      example:
        "If it is too hot to walk on Thursday, I will do my seated routine by the fan.",
    },
    barriers: [
      [
        "Several barriers at once",
        "Ask which one, if it disappeared, would help the most. Start there.",
      ],
      [
        "Every suggestion meets a “yes, but”",
        "Stop suggesting. Reflect how stuck it feels, and ask what the Veteran has already considered.",
      ],
    ],
    wrap: "You found a few ways around a barrier. Which one are you going to use, and what is your backup?",
    safety:
      "Symptoms that keep someone from being active, such as pain, breathlessness, or severe fatigue, should be raised with the care team.",
    handout: {
      title: "Finding a Way Around",
      opening: [
        "Barriers are real",
        "Weather, cost, pain, rides, and confidence can all get in the way. There is often more than one way around.",
      ],
      sections: [
        {
          heading: "Three ways around",
          layout: "list",
          steps: [
            "Solve it: Can anything about the barrier change?",
            "Adapt it: Can I do the activity in a different way?",
            "Switch it: What is my backup?",
          ],
        },
        {
          heading: "Examples",
          text: "Too hot: go early, or stay in by the fan. No ride: choose something at home. Costs too much: look for a free community or VA program. Not confident: go with someone, or start in private.",
          tip: "Tell your care team about symptoms that hold you back. They may be able to help.",
        },
      ],
      choices: ["Try one way around", "Set up my backup"],
      questions: [
        "What is my biggest barrier?",
        "Which way around will I try?",
        "Who could help?",
      ],
      reminder: "Needing a backup plan is not weakness. It is good planning.",
    },
  },
  {
    title: "Finding Activities You Enjoy",
    purpose:
      "Explore activities that fit the Veteran's interests, abilities, and circumstances, and how enjoyment helps them last.",
    objectives: [
      "Recall activities the Veteran has enjoyed and why.",
      "Identify what makes movement enjoyable for them.",
      "Find at least one option that needs no gym or special equipment.",
      "Plan a low-pressure way to try something, if desired.",
    ],
    prepare:
      "Look up a few free or adaptive options on the approved resource list.",
    checkIn: {
      say: [
        "How did your way around that barrier work?",
        "What did you love doing when you were younger?",
      ],
      coach:
        "Listen for the part they loved. It might have been the company, the outdoors, the music, or the challenge.",
    },
    monitoring: {
      say: "Was there a day in the past two weeks when moving felt like fun? What were you doing?",
      coach: "Enjoyment does not appear on the chart. Ask for it directly.",
    },
    points: [
      [
        "If you enjoy it, you will come back to it",
        "People tend to stick with activities they look forward to.",
      ],
      [
        "Look for the ingredient",
        "It may be the people, the fresh air, the music, the quiet, or getting better at something. You can find the same ingredient in other activities.",
      ],
      [
        "It does not have to look like exercise",
        "Fishing, gardening, bowling, tai chi, dancing in the kitchen, and wheelchair sports all count.",
      ],
    ],
    invite: "Could we work out what makes an activity enjoyable for you?",
    practice: {
      kind: "sort",
      title: "What makes it fun?",
      intro:
        "Sort each ingredient. Then look for an activity that contains the ones that matter most.",
      columns: ["Matters to me", "Nice to have", "I'd rather not"],
      items: [
        "Being with other people",
        "Being outdoors",
        "Music",
        "Peace and quiet",
        "Learning a skill",
        "A bit of competition",
      ],
      alternative:
        "Tell the story of a day when being active was a pleasure. Where was it, and who was there?",
    },
    debrief: [
      "What do your top ingredients have in common?",
      "Which activity comes closest to that mix?",
      "What would make it easy to try once, with no commitment?",
    ],
    goal: {
      say: [
        "What would you like to try, or go back to?",
        "Who could go with you, if you would like company?",
      ],
      example:
        "On Saturday, I will ask my neighbor whether I can help in the garden for a little while.",
    },
    barriers: [
      [
        "Cannot do the old favorite anymore",
        "Acknowledge the loss. Then look for the ingredient the Veteran misses most and where else it might be found.",
      ],
      [
        "Uneasy about groups",
        "Start alone or with one trusted person. Visiting to watch first is fine.",
      ],
    ],
    wrap: "We found the ingredients that make moving enjoyable for you. What are you most curious to try?",
    safety:
      "Suggest checking with the care team before taking up a sport or an activity that is much harder than usual.",
    handout: {
      title: "Movement I Enjoy",
      opening: [
        "Follow the fun",
        "You are more likely to keep doing something you enjoy. It does not need a gym, special clothes, or a class.",
      ],
      sections: [
        {
          heading: "Find your ingredients",
          layout: "list",
          text: "Which of these make an activity better for you?",
          steps: [
            "People or peace and quiet",
            "Outdoors or indoors",
            "Music",
            "Learning something",
            "A little competition",
          ],
        },
        {
          heading: "Ideas",
          text: "Gardening, bowling, fishing, dancing at home, tai chi, swimming, wheelchair sports, playing catch, walking a friend's dog, a community or VA class.",
          tip: "Try it once before you decide. You can always change your mind.",
        },
      ],
      choices: ["Go back to an old favorite", "Try something new once"],
      questions: [
        "What did I use to enjoy, and why?",
        "What would I like to try?",
        "Who might come with me?",
      ],
      reminder: "Enjoying it is reason enough.",
    },
  },
  {
    title: "What Is Working? Building on Your Progress",
    purpose:
      "Take a second look at activity patterns, goals, and experiences, and build on what has helped.",
    objectives: [
      "Identify the strategies that have helped the most.",
      "Work out why a goal has stalled and what to change.",
      "Recognize progress that a single number would miss.",
      "Set the next step at the right size, if desired.",
    ],
    prepare:
      "Review the choices made in Module 7 and any goals set in Modules 8 to 12.",
    checkIn: {
      say: [
        "Did you try something enjoyable? What was it like?",
        "What have you done lately that you could not, or would not, have done at the start?",
      ],
      coach:
        "Offer specific examples of progress you have heard in earlier calls.",
    },
    monitoring: {
      say: "Compared with our last review, what has shifted? What would you like people to know that the step count does not show?",
      coach:
        "Compare broad periods. If the count is lower but the Veteran is doing more that matters, say so.",
    },
    points: [
      [
        "Measure what matters",
        "Confidence, stamina, mood, and taking part in life are all forms of progress.",
      ],
      [
        "Stalled goals need a new design",
        "Change one thing: the size, the time, the place, or the activity itself.",
      ],
      [
        "Build gradually",
        "When something is working, add to it slowly so that it stays comfortable.",
      ],
    ],
    invite: "Could we take one goal that has stalled and give it a tune-up?",
    practice: {
      kind: "worksheet",
      title: "Tune up a stalled goal",
      intro: "Choose one goal. Change only one part of it at a time.",
      items: [
        "The goal as it was",
        "What went well, even briefly",
        "What stalled it",
        "One thing to change: size, time, place, or activity",
        "The new version",
      ],
      alternative:
        "Skip the stalled goal. Ask what is going well and what it would take to protect it.",
    },
    debrief: [
      "What do you think of the new version?",
      "What helped the goals that did work?",
      "How would you like to notice progress from here?",
    ],
    goal: {
      say: [
        "Which version are you going to try?",
        "How will you celebrate when it goes well?",
      ],
      example:
        "Instead of walking every evening, I will walk on Monday and Thursday mornings, when I have more energy.",
    },
    barriers: [
      [
        "Same goal, same result",
        "Ask whether it is still the Veteran's own goal. It may be time to let it go.",
      ],
      [
        "Wants to do much more, quickly",
        "Welcome the energy, and agree on a gradual step with rest days.",
      ],
    ],
    wrap: "You took stock of what is working and redesigned a goal. What are you building on?",
    safety:
      "A sudden, large increase in activity or energy that is out of character should be shared through the approved procedure.",
    handout: {
      title: "Building on What Works",
      opening: [
        "Notice what has changed",
        "Progress is more than steps. It is what you can do, how you feel, and what you are part of.",
      ],
      sections: [
        {
          heading: "Tune up a goal that has stalled",
          layout: "list",
          text: "Change just one thing:",
          steps: [
            "The size: make it shorter or easier",
            "The time: pick when you have more energy",
            "The place: go somewhere more pleasant",
            "The activity: try a different one",
          ],
        },
        {
          heading: "My progress list",
          text: "Something I can do more easily. Something I look forward to. Something I came back to after a break. Something someone else noticed.",
          tip: "Build up slowly and keep some rest days.",
        },
      ],
      choices: ["Build on something that works", "Redesign one goal"],
      questions: [
        "What progress am I proud of?",
        "Which goal needs a change?",
        "What is the new version?",
      ],
      reminder: "A stalled goal is only a draft. Rewrite it.",
    },
  },
  {
    title: "Building Strength",
    purpose:
      "Introduce the benefits of strengthening activity for everyday life, and explore accessible, appropriate options.",
    objectives: [
      "Connect strength to an everyday task the Veteran cares about.",
      "Identify strengthening that already happens in daily life.",
      "List questions to ask the care team before starting something new.",
      "Choose a suitable next step, if desired.",
    ],
    prepare:
      "Do not teach or demonstrate exercises. Have approved resources ready, such as physical therapy referral information.",
    checkIn: {
      say: [
        "How is the redesigned goal going?",
        "Which everyday tasks would you like to feel stronger doing?",
      ],
      coach:
        "Keep the focus on daily life, not on appearance, weights, or past performance.",
    },
    monitoring: {
      say: "Your device probably does not notice when you lift or carry something. What lifting or carrying did you do this week?",
      coach:
        "Most wearables do not record strengthening activity well. Say so.",
    },
    points: [
      [
        "Strength is for daily life",
        "It helps with getting out of a chair, climbing stairs, carrying bags, and staying steady.",
      ],
      [
        "You may already be doing some",
        "Yard work, carrying laundry, standing up without using your hands, and pushing a wheelchair all use strength.",
      ],
      [
        "The right start is personal",
        "What is safe depends on your health, injuries, and experience. A care team member can help you begin well.",
      ],
    ],
    invite:
      "Could we look at where you already use strength, and what you would like it to help with?",
    practice: {
      kind: "worksheet",
      title: "Strength in my life",
      intro:
        "This is a planning conversation. No exercise is needed during the call.",
      items: [
        "A task I would like to make easier",
        "Where I already use strength",
        "Injuries or conditions to keep in mind",
        "Questions for my care team",
        "Something I already do safely and could do again",
      ],
      alternative:
        "Ask what strength has meant to the Veteran at different times in their life, and what it means now.",
    },
    debrief: [
      "Which task would make the biggest difference to your day?",
      "What would you want to know before trying something new?",
      "What support would help you feel confident?",
    ],
    goal: {
      say: [
        "What is a comfortable next step? It could be a question, a call, or something you already do.",
        "When could you do that?",
      ],
      example:
        "At my appointment next week, I will ask which strengthening exercises are right for my shoulder.",
    },
    barriers: [
      [
        "Fear of getting hurt",
        "Take it seriously. A referral or a supervised program may be the best first step.",
      ],
      [
        "Thinks strength means lifting weights",
        "Talk about everyday tasks, body weight, bands, and seated options as things to ask about.",
      ],
    ],
    wrap: "We talked about how strength supports your daily life. What would you like to ask or do next?",
    safety:
      "Anyone with heart problems, recent surgery, injury, or uncontrolled blood pressure should talk with the care team before strengthening activity.",
    handout: {
      title: "Strong Enough for My Life",
      opening: [
        "Strength helps with everyday things",
        "Getting up from a chair, carrying bags, climbing stairs, and staying steady all depend on strength. It can be built at any age.",
      ],
      sections: [
        {
          heading: "Where do I already use strength?",
          layout: "list",
          steps: [
            "Carrying laundry or groceries",
            "Getting up from a chair",
            "Yard work or housework",
            "Pushing a cart or a wheelchair",
          ],
        },
        {
          heading: "Questions for my care team",
          text: "Which strengthening activities are safe for me? Is there anything I should avoid? Could someone show me how to begin? Is there a program or class I could join?",
          tip: "Check with your care team before you start, especially if you have heart problems, an injury, or recent surgery.",
        },
      ],
      choices: [
        "Ask my care team a question",
        "Do something I already know is safe",
      ],
      questions: [
        "What task would I like to make easier?",
        "What do I want to ask?",
        "Who could help me get started?",
      ],
      reminder:
        "Start with what your life needs, not with what a gym looks like.",
    },
  },
  {
    title: "Flexibility, Balance, and Moving Well",
    purpose:
      "Broaden the picture beyond aerobic activity to include flexibility, balance, and everyday mobility.",
    objectives: [
      "Describe how flexibility and balance support daily tasks.",
      "Identify a movement that feels stiff or unsteady.",
      "Consider supports that make movement safer.",
      "Choose a suitable next step or question, if desired.",
    ],
    prepare:
      "Ask about falls early in the session. Have the approved falls or referral information ready.",
    checkIn: {
      say: [
        "What did you find out about strengthening?",
        "Are there any everyday movements that feel stiff or a little unsteady?",
      ],
      coach:
        "Many people keep falls to themselves out of worry about losing independence. Ask gently and without alarm.",
    },
    monitoring: {
      say: "Steps do not show how steady or comfortable you felt. How would you describe it?",
      coach: "Do not draw conclusions about balance or falls from device data.",
    },
    points: [
      [
        "Moving well is its own goal",
        "Reaching a shelf, turning to look behind you, and stepping off a curb all need flexibility and balance.",
      ],
      [
        "It supports confidence",
        "Feeling steady makes it easier to go out, see people, and try new things.",
      ],
      [
        "Supports are smart",
        "A rail, a sturdy chair, good shoes, or a cane can open up more activity, not less.",
      ],
    ],
    invite:
      "Would you like to think through one everyday movement and what would make it feel steadier?",
    practice: {
      kind: "steps",
      title: "Walk through one movement",
      intro:
        "Do this as a conversation. Do not ask the Veteran to test their balance during the call.",
      items: [
        "Choose an everyday movement, such as getting out of the car or reaching a cupboard.",
        "Picture doing it slowly. Which part feels easy?",
        "Which part feels stiff or unsteady?",
        "What could you hold on to, move, or change?",
        "Who could you ask for advice?",
      ],
      alternative:
        "Talk about gentle activities known for ease and balance, such as tai chi or chair yoga, and whether one appeals.",
    },
    debrief: [
      "What would steadier movement let you do?",
      "What support would you feel comfortable using?",
      "Is there anything at home you would like to change?",
    ],
    goal: {
      say: [
        "What is one small change or question you would like to follow up on?",
        "Who could give you a hand?",
      ],
      example:
        "I will move the hallway rug and ask at my next visit about a balance class.",
    },
    barriers: [
      [
        "Embarrassed to use a support",
        "Ask what using it would make possible. Share examples of others who use one with pride, if you have them.",
      ],
      [
        "Stretching hurts",
        "Do not push. Pain is a reason to ask the care team, not to stretch harder.",
      ],
    ],
    wrap: "We talked about moving with ease and feeling steady. What is one thing you will follow up on?",
    safety:
      "Any fall, near fall, or new unsteadiness should be reported to the care team through the approved procedure.",
    handout: {
      title: "Moving with Ease",
      opening: [
        "Steady and comfortable",
        "Flexibility and balance help you reach, turn, bend, and get around with confidence.",
      ],
      sections: [
        {
          heading: "Think through one movement",
          steps: [
            "Pick one: getting out of a car, reaching a shelf, stepping off a curb.",
            "Which part feels easy?",
            "Which part feels stiff or unsteady?",
            "What could I hold on to, move, or change?",
          ],
        },
        {
          heading: "Make it steadier",
          text: "Clear the floor. Turn on a light. Wear shoes that fit. Use the rail. Keep a sturdy chair nearby. Take your time.",
          tip: "Tell your care team if you have fallen, nearly fallen, or feel less steady than before.",
        },
      ],
      choices: ["Change one thing at home", "Ask about a class or a referral"],
      questions: [
        "Which movement would I like to feel easier?",
        "What could make it steadier?",
        "Who will I ask?",
      ],
      reminder: "Using a support is a way to do more, not less.",
    },
  },
  {
    title: "Being Active Safely",
    purpose:
      "Review practical principles for safe activity, and recognize when to stop or ask for guidance.",
    objectives: [
      "Describe simple steps to prepare for and finish an activity.",
      "Plan for heat, cold, and hydration.",
      "Recognize signs that mean stop.",
      "Know when to contact the care team or get emergency help.",
    ],
    prepare:
      "Review the study procedure for symptoms that occur during activity. Know what to do if a Veteran reports one on the call.",
    checkIn: {
      say: [
        "Did you make that change, or ask that question?",
        "How do you usually decide when you have done enough?",
      ],
      coach:
        "Some Veterans were trained to push through pain. Talk about how the rules are different now.",
    },
    monitoring: {
      say: "After your more active days, how did you feel the next day?",
      coach:
        "Look for big jumps followed by very quiet days. That can be a sign of doing too much at once.",
    },
    points: [
      [
        "Ease in and ease out",
        "Start slowly, and slow down before you stop, so the body has time to adjust.",
      ],
      [
        "Plan for conditions",
        "Heat, cold, and poor air quality can make activity harder. Some medicines affect how the body handles heat, so it is worth asking.",
      ],
      [
        "Your body gets a vote",
        "Feeling warm and breathing a little faster is common. Chest pain, faintness, or severe breathlessness means stop and get help.",
      ],
    ],
    invite:
      "Could we sort some signs into ones that mean carry on, slow down, or stop?",
    practice: {
      kind: "sort",
      title: "Carry on, slow down, or stop?",
      intro:
        "Discuss each sign. If unsure, choose the more cautious column. Follow the care team's advice if it differs.",
      columns: ["Carry on", "Slow down or rest", "Stop and get help"],
      items: [
        "Feeling a little warm",
        "Too breathless to talk",
        "Chest pain or pressure",
        "Mild muscle tiredness",
        "Feeling faint",
        "Sharp or new pain",
      ],
      alternative:
        "Talk through a familiar outing from start to finish. Where would preparation, water, and rest fit in?",
    },
    debrief: [
      "Which sign would be hardest for you to act on?",
      "What would you say if you needed to stop when you are with other people?",
      "What do you want to have with you next time?",
    ],
    goal: {
      say: [
        "What is one safety habit you would like to add?",
        "Is there anything you would like to ask your care team?",
      ],
      example:
        "Before my next walk, I will check the temperature, take water, and tell my sister when I expect to be back.",
    },
    barriers: [
      [
        "“Push through it” mindset",
        "Respect where it comes from. Ask what a good leader would tell a team member to do today.",
      ],
      [
        "Worry stops them from being active",
        "Start with the gentlest activity in a comfortable place, and suggest a conversation with the care team.",
      ],
    ],
    wrap: "We went over how to be active safely. What are the signs that would make you stop?",
    safety:
      "If symptoms such as chest pain, faintness, or severe breathlessness are happening now, stop the session and follow the approved emergency procedure.",
    handout: {
      title: "Safe and Active",
      opening: [
        "Look after yourself as you go",
        "A few simple habits make activity safer and more comfortable.",
      ],
      sections: [
        {
          heading: "Before, during, and after",
          steps: [
            "Before: check the weather, bring water, wear good shoes.",
            "Start: go slowly for the first few minutes.",
            "During: you should be able to talk. Slow down if you cannot.",
            "Finish: slow down gradually. Have some water.",
          ],
        },
        {
          heading: "Stop and get help if you have",
          text: "Chest pain or pressure. Fainting or feeling faint. Trouble breathing that does not ease with rest. Sudden or severe pain. Confusion.",
          tip: "Ask your care team whether any of your medicines affect how you handle heat or exercise.",
        },
      ],
      choices: ["Take water with me", "Start and finish slowly"],
      questions: [
        "What do I need to have with me?",
        "How will I know when to stop?",
        "What do I want to ask my care team?",
      ],
      reminder: "Stopping early is good judgment, not giving up.",
    },
  },
  {
    title: "Being Active With Pain, Fatigue, or Health Conditions",
    purpose:
      "Explore how to adapt activity to pain, fatigue, and health conditions, and when to seek advice.",
    objectives: [
      "Describe how a condition affects the Veteran's activity.",
      "Compare what is possible on better days and harder days.",
      "Identify an adaptation, a pacing idea, or a rest plan.",
      "List questions for the care team, if desired.",
    ],
    prepare:
      "Do not ask for diagnoses or record them. Let the Veteran share what they wish.",
    checkIn: {
      say: [
        "Did you try out a new safety habit?",
        "How do pain or tiredness affect what you do, if at all?",
      ],
      coach:
        "Believe the Veteran's account. Avoid “at least” statements and comparisons with others.",
    },
    monitoring: {
      say: "Can you see your better and harder days here? How did you handle each of them?",
      coach:
        "The device cannot measure pain or fatigue. Never use a high count to suggest that the pain was not real.",
    },
    points: [
      [
        "There is no single right way",
        "What helps one person with pain or fatigue may not help another. Your experience leads.",
      ],
      [
        "Pacing spreads it out",
        "Doing a moderate amount on both good and hard days can prevent the cycle of overdoing it and then crashing.",
      ],
      [
        "Adapting is not giving in",
        "Shorter, slower, seated, in water, or with rests are all real ways of being active.",
      ],
    ],
    invite:
      "Would it help to plan for two kinds of days, a better one and a harder one?",
    practice: {
      kind: "worksheet",
      title: "Better day, harder day",
      intro:
        "Keep the plan within what the Veteran already knows is safe. Write questions down instead of answering them yourself.",
      items: [
        "What I can do on a better day",
        "Where I will stop, even if I feel good",
        "What I can do on a harder day",
        "What helps me recover",
        "Questions for my care team",
      ],
      alternative:
        "Ask what other people do not understand about being active with this condition.",
    },
    debrief: [
      "How does it feel to have a plan for harder days as well?",
      "What tempts you to overdo it?",
      "Who should know about this plan?",
    ],
    goal: {
      say: [
        "Which part of the plan would you like to test?",
        "What will you watch for the next day?",
      ],
      example:
        "On a better day, I will stop gardening after twenty minutes, even if I feel I could go on.",
    },
    barriers: [
      [
        "Told to be active but not how",
        "Help the Veteran prepare clear questions for the care team and ask about a referral.",
      ],
      [
        "Afraid that activity will make it worse",
        "Do not argue. Suggest starting with something they already do, and getting advice on the rest.",
      ],
    ],
    wrap: "You made a plan for better days and harder days. What do you want to remember about pacing?",
    safety:
      "New, worsening, or unexplained pain or fatigue belongs with the care team. Do not advise on treatment or medication.",
    handout: {
      title: "Better Days and Harder Days",
      opening: [
        "Plan for both",
        "Pain, fatigue, and health conditions can change from day to day. A plan for each kind of day helps you stay active in a way that works for you.",
      ],
      sections: [
        {
          heading: "My two-day plan",
          layout: "blanks",
          steps: [
            "On a better day, I can:",
            "I will stop at this point, even if I feel good:",
            "On a harder day, I can:",
            "What helps me recover:",
          ],
        },
        {
          heading: "Ways to adapt",
          text: "Make it shorter. Slow it down. Sit down. Add rests. Use support. Try it in water. Do it at your best time of day.",
          tip: "Contact your care team about pain or tiredness that is new, getting worse, or hard to explain.",
        },
      ],
      choices: ["Try my better-day limit", "Try my harder-day plan"],
      questions: [
        "What does pacing mean for me?",
        "Which adaptation will I try?",
        "What do I want to ask my care team?",
      ],
      reminder: "Resting on a hard day is part of the plan.",
    },
  },
  {
    title: "Staying Active When Life Gets in the Way",
    purpose:
      "Develop flexible Plan B options and treat lapses as a normal part of change.",
    objectives: [
      "Identify what is most likely to interrupt the Veteran's activity.",
      "Create a Plan B that is easy to start.",
      "Describe a lapse as normal rather than as failure.",
      "Choose a cue for starting again, if desired.",
    ],
    prepare:
      "Ask about upcoming events or seasons that may affect the Veteran's routine.",
    checkIn: {
      say: [
        "How did pacing go over the past two weeks?",
        "When has life thrown off your routine before? How did you get going again?",
      ],
      coach:
        "Look for the restart in the story. That is the skill to build on.",
    },
    monitoring: {
      say: "Is there a gap here followed by a comeback? What helped you return?",
      coach: "Name the comeback as an achievement.",
    },
    points: [
      [
        "Interruptions will come",
        "Stress, illness, holidays, symptoms, and bad weather happen to everyone.",
      ],
      [
        "Have a Plan B",
        "A smaller, simpler version keeps the habit alive until things settle.",
      ],
      [
        "A lapse is a pause",
        "Missing a week does not erase what you have built. The next small step is all you need.",
      ],
    ],
    invite:
      "Shall we write a Plan B for the thing most likely to get in your way?",
    practice: {
      kind: "worksheet",
      title: "Plan A, Plan B",
      intro:
        "Make Plan B small enough to do on a bad day, with no equipment or travel.",
      items: [
        "My usual activity, Plan A",
        "What might interrupt it",
        "My smaller version, Plan B",
        "My cue to start again",
        "What I will say to myself after a break",
      ],
      alternative:
        "Tell the story of a comeback, in activity or anything else. What made it possible?",
    },
    debrief: [
      "How likely are you to use Plan B?",
      "What would a kind restart look like?",
      "Who could help you notice when it is time to start again?",
    ],
    goal: {
      say: [
        "Would you like to try out Plan B once, just to test it?",
        "Where will you keep it?",
      ],
      example:
        "If I miss my walks for a week, I will start again with five minutes on Monday morning.",
    },
    barriers: [
      [
        "Guilt after a break",
        "Drop the apology. Ask what the Veteran would say to a friend in the same position.",
      ],
      [
        "Restarts at full speed",
        "Agree to begin again at Plan B, then build up.",
      ],
    ],
    wrap: "You have a Plan B and a cue to start again. Can you tell me both?",
    safety:
      "After an illness, hospital stay, or injury, the Veteran should check with the care team before going back to activity.",
    handout: {
      title: "My Plan B",
      opening: [
        "Life will get in the way",
        "Bad weather, stress, illness, and busy weeks happen. A Plan B keeps you going until things settle.",
      ],
      sections: [
        {
          heading: "Write your Plan B",
          layout: "blanks",
          steps: [
            "My usual plan is:",
            "What might interrupt it:",
            "My smaller version is:",
            "My cue to start again is:",
          ],
        },
        {
          heading: "Starting again",
          text: "Do not try to make up for lost time. Begin with the small version. Do it once. Then decide on the next one.",
          tip: "If you have been ill, injured, or in the hospital, ask your care team when and how to start again.",
        },
      ],
      choices: ["Test my Plan B once", "Choose my restart cue"],
      questions: [
        "What might get in my way?",
        "What is my Plan B?",
        "What will I say to myself after a break?",
      ],
      reminder: "A break is only a break. You can start again on any day.",
    },
  },
  {
    title: "My Personal Activity Plan",
    purpose:
      "Review what the Veteran has learned over nine months and write a plan for staying active.",
    objectives: [
      "Summarize the Veteran's patterns, preferences, and strategies.",
      "Record activities, goals, barriers, and backups in one plan.",
      "Identify sources of support.",
      "Choose a date to revisit the plan.",
    ],
    prepare:
      "Collect the Veteran's reason, favorite activities, Plan B, and safety notes. Know what follows the final session.",
    checkIn: {
      say: [
        "This is our last activity session. What would you like to spend time on?",
        "What are you doing now that you were not doing nine months ago?",
      ],
      coach:
        "Allow time to mark the ending. Be clear about what support continues.",
    },
    monitoring: {
      say: "Looking across the whole program, what do you see? What are you proud of that is not on here?",
      coach:
        "Invite the Veteran to tell the story behind the pattern. Do not give an overall score.",
    },
    points: [
      [
        "You know what works for you",
        "You have found activities you enjoy, times that suit you, and ways around what gets in the way.",
      ],
      [
        "Keep the plan short",
        "One or two activities, a backup, and a person to turn to will take you a long way.",
      ],
      [
        "Expect it to change",
        "Health, seasons, and interests shift. Update the plan when they do.",
      ],
    ],
    invite:
      "Would you like to put your plan together, starting with your reason?",
    practice: {
      kind: "worksheet",
      title: "My activity plan",
      intro:
        "Use the Veteran's own words. Read the finished plan back to them.",
      items: [
        "My reason for being active",
        "Activities I enjoy",
        "When and where",
        "What might get in the way, and my Plan B",
        "People and places that support me",
        "When I will look at this plan again",
      ],
      alternative:
        "Ask the Veteran to describe an ideal active week, one year from now.",
    },
    debrief: [
      "Does this plan sound like you?",
      "Which part are you most confident about?",
      "Which part might need extra support?",
    ],
    goal: {
      say: [
        "What will your first week on your own look like?",
        "When will you check in with your plan?",
      ],
      example:
        "I will garden on Tuesday and Saturday mornings, use my seated routine when it rains, and read my plan at the start of each season.",
    },
    barriers: [
      [
        "Relied on the calls to stay motivated",
        "Look for another regular touchpoint, such as a friend, a class, or a peer group.",
      ],
      [
        "The plan is too ambitious",
        "Ask which part would survive a bad month. Make that the heart of the plan.",
      ],
    ],
    wrap: "You have a plan built on nine months of experience. How would you sum it up in one sentence?",
    safety:
      "Confirm that the Veteran knows the signs that mean stop and how to reach their care team after coaching ends.",
    handout: {
      title: "My Activity Plan",
      opening: [
        "A plan that fits my life",
        "This page brings together what you have learned about being active. Keep it handy and change it as you go.",
      ],
      sections: [
        {
          heading: "Put your plan together",
          layout: "blanks",
          steps: [
            "My reason for being active",
            "Activities I enjoy, and when I will do them",
            "What might get in the way, and my Plan B",
            "People and places that support me",
          ],
        },
        {
          heading: "Keep it going",
          text: "Choose one activity to protect. Pick a date to look at this plan again. After a break, start with Plan B.",
          tip: "Stop and get help if you have chest pain, feel faint, or have trouble breathing.",
        },
      ],
      choices: ["Protect one activity", "Check my plan every season"],
      questions: [
        "What will I do in my first week?",
        "What is my Plan B?",
        "Who will I ask for support?",
      ],
      reminder: "You built this. Keep moving in whatever way works for you.",
    },
  },
];
