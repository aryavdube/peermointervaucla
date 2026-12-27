import type { DomainDefaults, DraftedModule } from "./build";

export const sleepDefaults: DomainDefaults = {
  trendName: "sleep",
  monitoringGuidance: [
    "Wearables estimate sleep from movement and heart rate. They can miss quiet wakefulness and short naps.",
    "If data are missing, use the Veteran's own account of the night.",
  ],
  safety: [
    "Do not prescribe sleep targets, restrict time in bed, or suggest changes to medication or substance use. Peer coaches do not diagnose or treat sleep conditions.",
    "Follow approved escalation procedures for concerning symptoms or safety issues.",
  ],
};

/** Drafted sessions for modules 1 to 19, in curriculum order. */
export const sleepDrafts: DraftedModule[] = [
  {
    title: "Understanding Sleep",
    purpose:
      "Introduce why sleep matters and explore what sleeping well means to the Veteran.",
    objectives: [
      "Name two ways sleep affects daily life.",
      "Recognize that sleep needs differ from person to person.",
      "Describe what a good night means to the Veteran.",
      "Choose one thing to notice about sleep, if desired.",
    ],
    prepare:
      "This is the first sleep session. Plan time to explain how the calls work and what a wearable can estimate about sleep.",
    checkIn: {
      say: [
        "What made you interested in working on sleep?",
        "If your sleep were a little better, what would you do more of?",
      ],
      coach:
        "There is no previous goal to review. Many people have been told what they should do about sleep. Ask what they have already tried.",
    },
    monitoring: {
      say: "Before we look at the device, how would you describe your last few nights?",
      coach:
        "Explain that the sleep chart is an estimate. How rested the Veteran feels matters just as much.",
    },
    points: [
      [
        "Sleep supports nearly everything",
        "It affects physical health, mood, thinking, energy, and how we get along with others.",
      ],
      [
        "There is no perfect night",
        "Sleep changes with age, health, seasons, and stress. Waking up briefly during the night is common.",
      ],
      [
        "How you function counts",
        "Hours are only part of the picture. How you feel and manage during the day tells you a lot.",
      ],
    ],
    invite:
      "Could we talk about what is different for you on days after a good night and days after a rough one?",
    practice: {
      kind: "sort",
      title: "After a good night, or a rough one?",
      intro:
        "Read each line aloud. The Veteran decides which kind of night it tends to follow. Some may fit both.",
      columns: ["After a good night", "After a rough night"],
      items: [
        "I have patience with people",
        "I lose track of what I was doing",
        "I feel like cooking",
        "Small things bother me",
        "I want to cancel plans",
        "I can follow a conversation",
      ],
      alternative:
        "Ask for one word to describe a day after good sleep and one for a day after poor sleep.",
    },
    debrief: [
      "Which difference matters most to you?",
      "What tells you that you have slept well, apart from the number of hours?",
      "Was there anything that did not fit your experience?",
    ],
    goal: {
      say: [
        "Is there one thing about your sleep you would like to notice before our next call?",
        "What time of day would be easiest to do that?",
      ],
      example:
        "On three mornings, I will notice how rested I feel before I look at the device.",
    },
    barriers: [
      [
        "Worry about being told to change everything",
        "Make it clear that the first weeks are for learning about the Veteran's own sleep.",
      ],
      [
        "“I've never been a good sleeper”",
        "Ask about an exception. When was sleep a little better, and what was happening then?",
      ],
    ],
    wrap: "We talked about what sleep does for you and what a good night means. What would you most like to get out of these calls?",
    safety:
      "Loud snoring with gasping, falling asleep while driving, or other worrying signs should be shared with the care team through the approved procedure.",
    handout: {
      title: "What Good Sleep Means to Me",
      opening: [
        "Sleep is personal",
        "Sleep helps your body, mood, memory, and energy. How much you need, and when, can be different from other people.",
      ],
      sections: [
        {
          heading: "Signs that sleep did its job",
          layout: "list",
          steps: [
            "I can pay attention for a while.",
            "I have some patience.",
            "I have energy for the things I need to do.",
            "I feel about as rested as I usually do.",
          ],
        },
        {
          heading: "Good to know",
          text: "Waking up briefly at night is common. One rough night now and then is part of life. Your device makes a good guess about sleep, but it is still a guess.",
          tip: "If you gasp for air at night or fall asleep when you do not mean to, tell your care team.",
        },
      ],
      choices: [
        "Notice how rested I feel in the morning",
        "Notice my energy after lunch",
      ],
      questions: [
        "What does a good night mean to me?",
        "What would I do more of if I slept better?",
        "What could help me remember to notice?",
      ],
      reminder:
        "You are gathering information, not taking a test. There is no perfect sleeper.",
    },
  },
  {
    title: "Understanding Your Sleep Pattern",
    purpose:
      "Build a picture of the Veteran's current sleep as a starting point, before trying to change anything.",
    objectives: [
      "Describe a typical night from settling down to getting up.",
      "Compare the Veteran's account with the wearable estimate.",
      "Identify how nights affect daytime functioning.",
      "Agree on a simple way to keep track, if desired.",
    ],
    prepare:
      "Have the past two weeks of sleep estimates ready, and be prepared for gaps in the data.",
    checkIn: {
      say: [
        "What did you notice about how rested you felt?",
        "Walk me through last night, starting from when you began to settle down.",
      ],
      coach:
        "Focus on what usually happens. Avoid comparing the Veteran's sleep with recommended amounts.",
    },
    monitoring: {
      say: "Here is what the device estimated. Where does it match your memory of the night, and where does it miss?",
      coach:
        "Choose one or two nights the Veteran remembers clearly. Take their account seriously when the two disagree.",
    },
    points: [
      [
        "Start with what is",
        "Knowing your usual pattern makes it easier to tell later whether something has changed.",
      ],
      [
        "There is more to a night than hours",
        "When you settle, how long it takes, how often you wake, and when you get up all tell part of the story.",
      ],
      [
        "Two views are better than one",
        "You know how the night felt. The device can estimate timing. Each one can miss something.",
      ],
    ],
    invite:
      "Would you like to sketch out a usual night together, from evening to morning?",
    practice: {
      kind: "worksheet",
      title: "My usual night",
      intro:
        "Rough estimates are fine. Discourage checking the clock during the night just to answer these questions.",
      items: [
        "I start to settle down around",
        "It usually takes me about this long to fall asleep",
        "Times I tend to wake up",
        "I get up for the day around",
        "How I feel by midmorning",
      ],
      alternative:
        "Describe the best and worst nights from the past two weeks. What was different?",
    },
    debrief: [
      "What stands out about your usual night?",
      "Was there anything you had not noticed before?",
      "Which part would you most like to understand better?",
    ],
    goal: {
      say: [
        "Would it be useful to keep a simple record for a few nights?",
        "What is the easiest way to do that without watching the clock?",
      ],
      example:
        "For three mornings, I will write down one word for the night and one for how I feel.",
    },
    barriers: [
      [
        "Every night is different",
        "That is a pattern too. Look for a range, such as the earliest and latest times, rather than an average.",
      ],
      [
        "Checking the device causes worry",
        "Suggest leaving the app closed and relying on morning impressions.",
      ],
    ],
    wrap: "We put together a picture of your usual night. How would you describe your pattern to someone else?",
    safety:
      "If the Veteran describes needing far less sleep than usual while feeling full of energy, treat it as a possible warning sign and follow the approved procedure.",
    handout: {
      title: "A Picture of My Night",
      opening: [
        "Start with what is",
        "Before you change anything, it helps to know your usual pattern. Rough guesses are fine.",
      ],
      sections: [
        {
          heading: "Describe a usual night",
          layout: "blanks",
          steps: [
            "When do I start to settle down?",
            "About how long does it take to fall asleep?",
            "Do I wake up? What usually wakes me?",
            "When do I get up for the day?",
            "How do I feel by midmorning?",
          ],
        },
        {
          heading: "Keep it simple",
          text: "One word for the night and one word for the morning is enough. For example: restless and foggy, or steady and clear.",
          tip: "Try not to watch the clock at night. Your best guess in the morning will do.",
        },
      ],
      choices: [
        "One word each morning for three days",
        "Compare one night with my device",
      ],
      questions: [
        "What is my usual pattern?",
        "What seems to wake me up?",
        "Where could I jot down my one word?",
      ],
      reminder: "Your pattern is a starting point. It is not good or bad.",
    },
  },
  {
    title: "Your Body Clock and Sleep Rhythm",
    purpose:
      "Explain how light, activity, and routine help set the body clock, and find what strengthens or disrupts the Veteran's rhythm.",
    objectives: [
      "Describe the body clock in everyday terms.",
      "Name three things that act as time signals.",
      "Identify something that strengthens and something that disrupts the Veteran's rhythm.",
      "Choose one time signal to notice, if desired.",
    ],
    prepare:
      "Check whether the Veteran works shifts, cares for someone at night, or has another reason for unusual hours.",
    checkIn: {
      say: [
        "What did your notes tell you about your nights?",
        "What time of day do you feel most awake?",
      ],
      coach:
        "Some people are naturally early or late. Treat that as a difference, not a problem.",
    },
    monitoring: {
      say: "Do your sleep times look steady, or do they move around? What was going on when they shifted?",
      coach:
        "Look at timing rather than total hours. Weekends and appointments often explain a shift.",
    },
    points: [
      [
        "Your body keeps time",
        "An internal clock helps decide when you feel alert and when you feel sleepy. It runs on a cycle of about a day.",
      ],
      [
        "It listens for signals",
        "Daylight is the strongest. Activity, meals, and contact with people help too.",
      ],
      [
        "Mixed signals confuse it",
        "Bright light late in the evening, dark mornings, or a schedule that jumps around can make sleep harder to predict.",
      ],
    ],
    invite:
      "Could we look at an ordinary day and pick out the signals your body clock is getting?",
    practice: {
      kind: "sort",
      title: "Helps my rhythm, or throws it off?",
      intro:
        "Sort each one based on the Veteran's own experience. The same thing can affect people differently.",
      columns: ["Helps my rhythm", "Throws it off"],
      items: [
        "Morning light",
        "Sleeping very late one day",
        "Eating at regular times",
        "A bright screen late at night",
        "A morning walk or chore",
        "Staying indoors all day",
      ],
      alternative:
        "Ask about a time when the Veteran's schedule was very regular, such as during service. How was sleep then?",
    },
    debrief: [
      "Which signal is strongest in your day?",
      "Which one is missing, or shows up at the wrong time?",
      "What would be the easiest one to strengthen?",
    ],
    goal: {
      say: [
        "Is there one signal you would like to pay attention to?",
        "What would make that easy on an ordinary day?",
      ],
      example:
        "On two mornings, I will open the curtains when I get up and notice how alert I feel an hour later.",
    },
    barriers: [
      [
        "Work or caregiving sets the schedule",
        "Focus on the signals the Veteran can control, such as light and meals around their own wake time.",
      ],
      [
        "Hard to get outside",
        "Sitting near a window, or stepping into a doorway for a few minutes, can be a start.",
      ],
    ],
    wrap: "We looked at the signals that set your body clock. Which one matters most in your day?",
    safety:
      "Large, unplanned swings in sleep timing should be shared with the care team through the approved procedure. Do not suggest light therapy devices.",
    handout: {
      title: "My Body Clock",
      opening: [
        "Your body keeps time",
        "An internal clock helps you feel awake and sleepy at certain times. It takes its cues from light, movement, meals, and routine.",
      ],
      sections: [
        {
          heading: "Signals that help",
          layout: "list",
          steps: [
            "Daylight soon after you get up",
            "Meals at about the same times",
            "Some movement during the day",
            "Dimmer light in the evening",
          ],
        },
        {
          heading: "Find your signals",
          text: "Think about yesterday. When did you first see daylight? When did you first eat? When did you first move around? When did the lights go down?",
          tip: "If you work nights or care for someone, your best times may be different. Talk it over with your coach.",
        },
      ],
      choices: ["Notice my first daylight", "Notice my first meal"],
      questions: [
        "Which signal is strongest in my day?",
        "Which one is missing?",
        "What is one small way to strengthen it?",
      ],
      reminder:
        "Being an early bird or a night owl is not a fault. Work with your own rhythm.",
    },
  },
  {
    title: "Building a Consistent Sleep-Wake Routine",
    purpose:
      "Explore regular sleep and wake times as a foundation for sleep, within the realities of the Veteran's life.",
    objectives: [
      "Explain why regular timing can help.",
      "Compare sleep and wake times on easy and busy days.",
      "Choose a realistic anchor for the start or end of the day.",
      "Plan for days when the routine will not hold, if desired.",
    ],
    prepare:
      "Note health needs, medication times, and responsibilities that affect when the Veteran can sleep.",
    checkIn: {
      say: [
        "What did you notice about your body clock signals?",
        "What decides when you get up most days?",
      ],
      coach:
        "Listen for responsibilities that limit choice. The routine has to fit around them.",
    },
    monitoring: {
      say: "How different are your sleep times on a busy day and a free day? What do you make of that?",
      coach:
        "Look at the spread between the earliest and latest times. Avoid calling it good or bad.",
    },
    points: [
      [
        "Regular beats perfect",
        "Getting up at roughly the same time helps the body predict when to be sleepy again.",
      ],
      [
        "Start with one anchor",
        "Most people find it easier to steady the morning than to make themselves fall asleep at a set time.",
      ],
      [
        "Leave some room",
        "A window of time works better than an exact minute, especially with pain, appointments, or family needs.",
      ],
    ],
    invite:
      "Would you like to look for one anchor point that could hold steady on most days?",
    practice: {
      kind: "worksheet",
      title: "Choose an anchor",
      intro:
        "Look for something the Veteran nearly does already. A realistic window is more useful than an ideal time.",
      items: [
        "When I get up on a busy day",
        "When I get up on a free day",
        "A window that could work for both",
        "What would help me keep to it",
        "What I will do after a bad night",
      ],
      alternative:
        "Talk about one thing that already happens at the same time every day, and what makes it so dependable.",
    },
    debrief: [
      "How realistic does that window feel?",
      "What would be the hardest day of the week to keep it?",
      "Who else would be affected by the change?",
    ],
    goal: {
      say: [
        "Would you like to try this anchor for a few days?",
        "How will you handle a morning when it does not happen?",
      ],
      example:
        "On weekdays, I will get up between 7 and 8 and have breakfast by the window.",
    },
    barriers: [
      [
        "Sleeping in after a rough night",
        "Agree on a kind but clear plan, such as getting up within the window and resting later if needed.",
      ],
      [
        "No reason to get up",
        "Link the anchor to something pleasant or useful, such as coffee, a pet, or a call with a friend.",
      ],
    ],
    wrap: "You chose an anchor for your day. What makes it a good fit for your life?",
    safety:
      "Do not shorten the Veteran's time in bed or set a strict schedule. For some people, losing sleep can worsen symptoms.",
    handout: {
      title: "Finding My Anchor",
      opening: [
        "Regular beats perfect",
        "Going to bed and getting up at roughly the same times helps your body know what to expect. Start with just one anchor.",
      ],
      sections: [
        {
          heading: "Choose an anchor",
          steps: [
            "Think about when you get up on busy days and free days.",
            "Pick a window that could work for both.",
            "Link it to something you like, such as coffee or music.",
            "Decide what you will do after a bad night.",
          ],
        },
        {
          heading: "An example",
          text: "My window: 7 to 8 in the morning. My cue: feeding the dog. After a bad night: I will still get up in my window, and take it easy that day.",
          tip: "Do not cut back on sleep to fit a schedule. If your sleep is getting shorter, tell your coach or care team.",
        },
      ],
      choices: [
        "A steady time to get up",
        "A steady time to start winding down",
      ],
      questions: [
        "What is my anchor window?",
        "What will help me keep to it?",
        "What is my plan for a hard day?",
      ],
      reminder:
        "Most days is good enough. One off day does not undo your progress.",
    },
  },
  {
    title: "Creating a Sleep-Supporting Environment",
    purpose:
      "Look at how light, noise, temperature, comfort, and screens affect sleep, and find one practical change.",
    objectives: [
      "Identify what helps and what disturbs sleep in the Veteran's space.",
      "Consider safety and comfort as well as darkness and quiet.",
      "Choose one low-cost change that is within the Veteran's control.",
      "Plan when to try it, if desired.",
    ],
    prepare:
      "Do not assume the Veteran has a private or permanent bedroom. Ask about their space respectfully.",
    checkIn: {
      say: [
        "How did your anchor hold up?",
        "What is the place where you sleep like?",
      ],
      coach:
        "Housing can be a sensitive subject. Let the Veteran decide how much to share.",
    },
    monitoring: {
      say: "Were there nights when something in your surroundings woke you? Does anything here line up with that?",
      coach:
        "A device cannot tell what woke someone. Ask about noise, light, temperature, pets, and other people.",
    },
    points: [
      [
        "Darker, quieter, cooler",
        "Many people sleep better this way, but comfort is personal.",
      ],
      [
        "Feeling safe matters",
        "Some Veterans rest better with a light on, a door closed, or a clear view of the room. Those needs count.",
      ],
      [
        "Screens bring light and noise",
        "Television and phones can keep the mind busy. For some people they also provide company. Look for a middle ground.",
      ],
    ],
    invite:
      "Could you take me on a quick tour of your sleep space, starting with what you see and hear at night?",
    practice: {
      kind: "sort",
      title: "Leave it, or change it?",
      intro:
        "Go through each part of the sleep space. Ask whether it is fine as it is, could be changed, or is out of the Veteran's control.",
      columns: ["Fine as it is", "I could change this", "Not up to me"],
      items: [
        "Light",
        "Noise",
        "Temperature",
        "Bedding and comfort",
        "TV or phone",
        "Feeling safe",
      ],
      alternative:
        "Ask about the best place the Veteran has ever slept. What made it so good?",
    },
    debrief: [
      "Which one makes the biggest difference to you?",
      "What could you change without spending money?",
      "Is there something you want to keep exactly as it is?",
    ],
    goal: {
      say: [
        "What is one small change you would like to try?",
        "How will you know whether it is better?",
      ],
      example:
        "Tonight, I will turn my phone face down and across the room, and see whether I wake up less.",
    },
    barriers: [
      [
        "Sharing a space",
        "Focus on what can be adjusted personally, such as an eye mask, earplugs if they feel safe, or a fan for steady sound.",
      ],
      [
        "The TV is company",
        "Try lowering the volume and brightness, using a sleep timer, or switching to radio.",
      ],
    ],
    wrap: "We looked at your sleep space and picked out what to keep and what to change. What will you try first?",
    safety:
      "If the Veteran does not have a safe place to sleep, use the approved procedure to connect them with services.",
    handout: {
      title: "Making My Space Work for Sleep",
      opening: [
        "Small changes can help",
        "Light, noise, temperature, and comfort can all affect sleep. So can feeling safe. Your space should suit you.",
      ],
      sections: [
        {
          heading: "Take a quick tour",
          layout: "list",
          steps: [
            "Light: Is it dark enough? Do you prefer a small light?",
            "Noise: What do you hear? Would a steady sound help?",
            "Temperature: Are you too warm or too cold?",
            "Comfort: What about pillows, blankets, and pain?",
            "Screens: Where are the TV and phone?",
          ],
        },
        {
          heading: "Changes that cost nothing",
          text: "Turn the phone face down. Move the clock out of sight. Set a timer on the TV. Hang a towel over a bright window. Put a glass of water nearby.",
          tip: "If you sleep better with a light on or the door closed, keep it that way.",
        },
      ],
      choices: [
        "Change the light",
        "Change the noise",
        "Move a screen",
        "Make the bed more comfortable",
      ],
      questions: [
        "What bothers my sleep the most?",
        "What is one change I can make this week?",
        "What do I want to keep as it is?",
      ],
      reminder: "Try one change at a time so you can tell what helped.",
    },
  },
  {
    title: "Building a Wind-Down Routine",
    purpose:
      "Create a simple, realistic routine that signals the day is ending.",
    objectives: [
      "Explain why the change from day to night can take time.",
      "Pick two or three quiet activities the Veteran enjoys.",
      "Put them in an order that is easy to repeat.",
      "Make a short version for difficult nights, if desired.",
    ],
    prepare:
      "Think of calming activities that suit different homes, budgets, and abilities.",
    checkIn: {
      say: [
        "Did you make a change to your sleep space? What was it like?",
        "What does the last hour of your day usually look like?",
      ],
      coach:
        "Look for something already calming in the evening and build from there.",
    },
    monitoring: {
      say: "Were there evenings that felt more settled? What did you do that night?",
      coach:
        "Focus on what happened in the evening, not on the sleep estimate that followed.",
    },
    points: [
      [
        "The mind needs a ramp",
        "Going straight from a busy evening to bed is hard. A short transition gives the mind and body time to slow down.",
      ],
      [
        "Familiar steps become a signal",
        "Doing the same few things in the same order tells the body that sleep is coming.",
      ],
      [
        "Short is fine",
        "Ten or fifteen quiet minutes that you actually do are better than an hour you never get to.",
      ],
    ],
    invite:
      "Would you like to put together a short routine from things you already enjoy?",
    practice: {
      kind: "steps",
      title: "Build a wind-down",
      intro:
        "Ask each question and give the Veteran time to answer. Together the answers make the routine.",
      items: [
        "What could mark the end of the day's tasks? It might be locking the door or washing a cup.",
        "What is one quiet thing you enjoy? Music, a puzzle, a prayer, or a warm drink might fit.",
        "What helps your body get comfortable? Think about washing, stretching, or changing clothes.",
        "What is the last thing you would like to do before lights out?",
        "Now say the whole routine in order. Does it feel like something you would do?",
      ],
      alternative:
        "Ask what evenings were like at a time when the Veteran slept well. Which part could come back?",
    },
    debrief: [
      "Which step do you like the most?",
      "Which step would you skip on a tired night?",
      "What might pull you away from it?",
    ],
    goal: {
      say: [
        "Which evening would be a good one to try this?",
        "What would be your starting signal?",
      ],
      example:
        "On Monday and Wednesday, after I lock the door, I will play one quiet song and get ready for bed.",
    },
    barriers: [
      [
        "Evenings are the only free time",
        "Keep the fun, and set aside only the last ten minutes for winding down.",
      ],
      [
        "Quiet lets worries in",
        "Choose something that gently holds attention, such as an audiobook or a simple puzzle.",
      ],
    ],
    wrap: "You put together a routine for the end of the day. Can you tell me the steps in order?",
    safety:
      "If evenings bring strong distress, fear, or intrusive memories, stop and use the approved procedure to involve the care team.",
    handout: {
      title: "My Wind-Down Routine",
      opening: [
        "Give your day a soft ending",
        "Your mind and body need time to shift from busy to restful. A few quiet steps in the same order can become a signal for sleep.",
      ],
      sections: [
        {
          heading: "Build your routine",
          steps: [
            "End the day: lock up, wash a cup, put things away.",
            "Do one quiet thing: music, a puzzle, reading, a prayer.",
            "Get comfortable: wash, stretch, change clothes.",
            "Turn the lights low.",
          ],
        },
        {
          heading: "The short version",
          text: "For late or difficult nights, pick just one step. One familiar step still sends the signal.",
          tip: "If quiet brings up worries, choose something that holds your attention gently, such as an audiobook.",
        },
      ],
      choices: ["Try my full routine", "Try the short version"],
      questions: [
        "What are my steps, in order?",
        "What will be my starting signal?",
        "Which nights will I try it?",
      ],
      reminder:
        "The aim is a calmer evening. Sleep often follows, but you do not have to force it.",
    },
  },
  {
    title: "What Have You Noticed? Reviewing Your Sleep",
    purpose:
      "Review sleep patterns and goals from the first part of the program, and choose one or two priorities for the next phase.",
    objectives: [
      "Describe any change since the Veteran's starting point.",
      "Sort the strategies tried so far into keep, change, and set aside.",
      "Compare how sleep feels with what the device shows.",
      "Choose one or two priorities, if desired.",
    ],
    prepare:
      "Bring the picture of a usual night from Module 2. This is a review session, so no new skill is introduced.",
    checkIn: {
      say: [
        "How did the wind-down routine go?",
        "Think back to when we started. What is different about your sleep, if anything?",
      ],
      coach:
        "Listen for changes in how the Veteran feels or copes, even if the nights look similar.",
    },
    monitoring: {
      say: "Here are the past several weeks. What do you see, and what would you want me to know that this does not show?",
      coach:
        "Look at the overall shape. Do not turn small differences in estimated sleep into success or failure.",
    },
    points: [
      [
        "Change can be slow and uneven",
        "A few better nights, a steadier morning, or less worry about sleep are all worth noticing.",
      ],
      [
        "Keep what earns its place",
        "Hold on to what helps, and let go of whatever feels like a chore without a benefit.",
      ],
      [
        "One or two priorities are enough",
        "Choosing a focus makes the next few weeks simpler.",
      ],
    ],
    invite: "Shall we go through what you have tried and decide what to keep?",
    practice: {
      kind: "sort",
      title: "Keep, change, or set aside",
      intro:
        "Go through each strategy the Veteran has tried. Leave out any they have not.",
      columns: ["Keep", "Change it a little", "Set aside"],
      items: [
        "Noticing how rested I feel",
        "Morning light",
        "A steady time to get up",
        "Changes to my sleep space",
        "Wind-down routine",
        "Checking the device",
      ],
      alternative:
        "Ask which single change has made the most difference, and what the Veteran would tell someone just starting out.",
    },
    debrief: [
      "What made the “keep” ones work for you?",
      "What is still the hardest part of the night?",
      "What would you like to understand better?",
    ],
    goal: {
      say: [
        "What are the one or two things you want to focus on next?",
        "Which of your current habits would you like to protect?",
      ],
      example:
        "I will keep my wake-up window, and focus next on what I do when I wake in the night.",
    },
    barriers: [
      [
        "Feeling that nothing has worked",
        "Ask what a small improvement would look like, and whether the goals so far were aimed at the right thing.",
      ],
      [
        "Numbers on the device got worse",
        "Ask how the Veteran has been feeling. If they feel worse too, consider involving the care team.",
      ],
    ],
    wrap: "You reviewed the first part of the program and picked your priorities. What are they, in your own words?",
    safety:
      "If sleep has worsened a great deal since the start, use the approved procedure to involve the care team.",
    handout: {
      title: "Checking In on My Sleep",
      opening: [
        "Look how far you have come",
        "Take a moment to look back at what you have tried. Then choose what matters most for the next few weeks.",
      ],
      sections: [
        {
          heading: "Keep, change, or set aside",
          layout: "blanks",
          text: "Write K, C, or S next to each one you have tried.",
          steps: [
            "Getting daylight in the morning",
            "A steady time to get up",
            "Changes to my sleep space",
            "My wind-down routine",
          ],
        },
        {
          heading: "Progress you might have missed",
          text: "Feeling a little more rested. Worrying less about sleep. Settling down more easily. Getting back on track after a rough night.",
        },
      ],
      choices: [
        "Protect one habit that helps",
        "Focus on one part of the night",
      ],
      questions: [
        "What has changed since I started?",
        "What is still difficult?",
        "What are my one or two priorities?",
      ],
      reminder:
        "Better sleep rarely comes in a straight line. Look at the whole stretch, not one night.",
    },
  },
  {
    title: "Daytime Habits That Affect Sleep",
    purpose:
      "Explore how light, activity, meals, and routines during the day can influence the night.",
    objectives: [
      "Name two daytime habits that may affect the Veteran's sleep.",
      "Compare the days before a better night and a worse night.",
      "Choose a daytime change that is worthwhile for its own sake.",
      "Decide when to try it, if desired.",
    ],
    prepare: "Review the priorities the Veteran chose in the last session.",
    checkIn: {
      say: [
        "How are your new priorities going?",
        "What did a typical day look like this past week?",
      ],
      coach:
        "Keep the day from becoming all about sleep. Look for changes the Veteran would enjoy anyway.",
    },
    monitoring: {
      say: "Pick a night that went well. What do you remember about the day before it?",
      coach:
        "Start with the night and work backward. One good night does not prove what caused it.",
    },
    points: [
      [
        "The day sets up the night",
        "Daylight, movement, meals, and time with other people all help the body know it has been a day.",
      ],
      [
        "Timing can matter",
        "Some people sleep less well after a heavy meal or hard exercise late in the evening. Others are not affected.",
      ],
      [
        "Do not let sleep run the day",
        "Skipping things you enjoy to protect your sleep can make both the day and the night worse.",
      ],
    ],
    invite:
      "Could we compare the day before a good night with the day before a rough one?",
    practice: {
      kind: "worksheet",
      title: "Two days, two nights",
      intro:
        "Choose two days the Veteran remembers. Compare them without deciding on a cause.",
      items: [
        "Daylight and time outside",
        "Movement or chores",
        "Meals and their timing",
        "Time with other people",
        "One difference that stands out",
      ],
      alternative:
        "Ask which part of the day feels best, and how the Veteran could have a little more of it.",
    },
    debrief: [
      "Was the difference what you expected?",
      "What else might explain it?",
      "Which daytime change would you enjoy, even if it did nothing for your sleep?",
    ],
    goal: {
      say: [
        "What is one daytime change you would like to try?",
        "Which day would suit it best?",
      ],
      example:
        "On Tuesday and Thursday, I will have my morning coffee outside.",
    },
    barriers: [
      [
        "Days have little structure",
        "Add one fixed point, such as lunch at noon or a call at three, and let the rest follow.",
      ],
      [
        "Too tired during the day",
        "Choose the gentlest version. Sitting in daylight takes very little energy.",
      ],
    ],
    wrap: "We looked at how your days and nights connect. Which daytime habit would you like to keep an eye on?",
    safety:
      "Questions about meals, blood sugar, or exercise limits belong with the care team.",
    handout: {
      title: "How My Day Shapes My Night",
      opening: [
        "Nights begin in the daytime",
        "Light, movement, meals, and time with people can all make a difference to how you sleep.",
      ],
      sections: [
        {
          heading: "Compare two days",
          layout: "list",
          text: "Think of the day before a good night and the day before a rough one.",
          steps: [
            "How much daylight did I get?",
            "How much did I move?",
            "When did I eat?",
            "Did I spend time with anyone?",
          ],
        },
        {
          heading: "Pick something you would enjoy anyway",
          text: "Coffee outside. A short walk with a friend. Lunch at a regular time. Music while you do chores.",
          tip: "Do not give up things you enjoy just to protect your sleep.",
        },
      ],
      choices: [
        "More daylight",
        "A little more movement",
        "A regular mealtime",
      ],
      questions: [
        "What was different on my better day?",
        "What change would I enjoy?",
        "When will I try it?",
      ],
      reminder:
        "A better day is worth having, whatever happens with your sleep.",
    },
  },
  {
    title: "Caffeine, Nicotine, Alcohol, and Sleep",
    purpose:
      "Share straightforward information about common substances and sleep, and support the Veteran in deciding whether to try anything.",
    objectives: [
      "Describe how caffeine, nicotine, and alcohol can affect sleep.",
      "Reflect on personal use and timing without judgment.",
      "Decide whether there is something worth experimenting with.",
      "Know when to talk with the care team before making a change.",
    ],
    prepare:
      "Review the study procedure for conversations about substance use before the call.",
    checkIn: {
      say: [
        "How did your daytime change go?",
        "Would it be all right to talk about things like coffee, cigarettes, and alcohol today? You can pass on any of them.",
      ],
      coach:
        "Ask permission first. Do not ask about illegal substances or press for amounts.",
    },
    monitoring: {
      say: "Have you noticed whether what you drink or smoke, and when, makes any difference to your night?",
      coach:
        "The device does not know what someone had to eat, drink, or smoke. Rely on the Veteran's account.",
    },
    points: [
      [
        "Caffeine can linger",
        "Coffee, tea, soda, energy drinks, and chocolate can still be at work many hours later. People differ a lot.",
      ],
      [
        "Nicotine is a stimulant",
        "It can feel relaxing, but it can make it harder to fall asleep and stay asleep.",
      ],
      [
        "Alcohol can backfire",
        "It may bring on sleep sooner, but it often leads to lighter, more broken sleep later in the night.",
      ],
    ],
    invite:
      "Would you like to look at the timing of any of these and how it lines up with your nights?",
    practice: {
      kind: "sort",
      title: "What does it do for me?",
      intro:
        "Go through only the ones that apply. The Veteran decides what each one means for their sleep.",
      columns: ["Affects my sleep", "Not sure", "Does not apply"],
      items: [
        "Morning coffee or tea",
        "Afternoon caffeine",
        "Energy drinks or soda",
        "Nicotine in the evening",
        "Nicotine during the night",
        "Alcohol in the evening",
      ],
      alternative:
        "Share the information only, and ask what is new or surprising. No personal details are needed.",
    },
    debrief: [
      "Was any of that new to you?",
      "What do you like about it, and what do you not like so much?",
      "Is there anything you feel curious enough to try?",
    ],
    goal: {
      say: [
        "Is there anything you would like to experiment with, or would you rather just notice for now?",
        "What would make it feel like your own choice?",
      ],
      example:
        "This week, I will notice what time I have my last cup of coffee and how I sleep that night.",
    },
    barriers: [
      [
        "“It helps me relax”",
        "Accept that it does something useful. Ask what else might offer a bit of the same thing.",
      ],
      [
        "Caffeine is needed to get through the day",
        "Focus on noticing the timing first. Tiredness may have other causes worth raising with the care team.",
      ],
    ],
    wrap: "We talked about a few things that can affect sleep. What, if anything, would you like to remember or try?",
    safety:
      "Stopping alcohol suddenly can be dangerous for people who drink heavily, and changes in smoking or caffeine can affect some medicines. Refer to the care team before any big change.",
    handout: {
      title: "Coffee, Nicotine, Alcohol, and My Sleep",
      opening: [
        "Just the facts",
        "These common substances can affect sleep. This page is here to help you notice your own pattern. What you do about it is up to you.",
      ],
      sections: [
        {
          heading: "What they can do",
          layout: "list",
          steps: [
            "Caffeine: can keep working for many hours after your last cup.",
            "Nicotine: feels calming, but wakes the body up.",
            "Alcohol: may help you doze off, then break up your sleep later.",
          ],
        },
        {
          heading: "Notice before you change",
          text: "For a few days, notice the time of your last coffee, cigarette, or drink. Then notice how the night felt. What do you see?",
          tip: "Talk with your care team before a big change. Stopping alcohol suddenly can be dangerous if you drink a lot, and some medicines are affected by smoking or caffeine.",
        },
      ],
      choices: [
        "Notice the timing",
        "Talk with my care team",
        "Nothing right now",
      ],
      questions: [
        "What do I notice about my own sleep?",
        "What, if anything, am I curious to try?",
        "What questions do I have for my care team?",
      ],
      reminder: "No one is keeping score. It is your body and your decision.",
    },
  },
  {
    title: "When Sleep Does Not Come",
    purpose:
      "Make a practical plan for times when the Veteran cannot fall asleep or get back to sleep.",
    objectives: [
      "Explain why trying to force sleep can backfire.",
      "List quiet, safe activities for wakeful periods.",
      "Prepare for a wakeful night ahead of time.",
      "Decide how to tell when it is time to go back to bed, if desired.",
    ],
    prepare:
      "Consider any fall risk, pain, or mobility needs that could make getting up at night unsafe.",
    checkIn: {
      say: [
        "What did you notice over the past couple of weeks?",
        "When you cannot sleep, what do you usually do?",
      ],
      coach:
        "Normalize it. Almost everyone has wakeful nights, and most people have never been told what to do about them.",
    },
    monitoring: {
      say: "Do you remember the longer wakeful stretches here? What was happening for you?",
      coach:
        "Quiet wakefulness may be recorded as sleep. Believe the Veteran if they say they were awake.",
    },
    points: [
      [
        "Sleep cannot be forced",
        "Trying hard to sleep tends to make us more alert.",
      ],
      [
        "Take a break from trying",
        "If you feel wide awake and frustrated, doing something quiet in dim light can take the pressure off.",
      ],
      [
        "Go back when you are sleepy",
        "Heavy eyes and nodding off are better guides than the clock.",
      ],
    ],
    invite:
      "Would it help to make a plan now, so you do not have to think of one in the middle of the night?",
    practice: {
      kind: "worksheet",
      title: "My middle-of-the-night plan",
      intro:
        "Plan for safety first: lighting, a clear path, and warmth. If getting up is not safe or practical, plan something quiet in bed or nearby.",
      items: [
        "How I know I am too awake to sleep",
        "Where I could go, or stay",
        "One or two quiet things to do",
        "What to set out before bed",
        "How I will know I am sleepy again",
      ],
      alternative:
        "Talk about what helps and what makes things worse during a wakeful night, without making a plan.",
    },
    debrief: [
      "How does it feel to have a plan?",
      "Which activity seems the least stimulating?",
      "What might tempt you back to the phone or the TV?",
    ],
    goal: {
      say: [
        "What would you like to set out tonight, just in case?",
        "What would be a good reminder to be kind to yourself at three in the morning?",
      ],
      example:
        "I will leave a blanket and a magazine by the chair so they are ready if I cannot sleep.",
    },
    barriers: [
      [
        "Getting up is painful or risky",
        "Stay in bed or sit up. Change what you are doing, such as listening to something quiet, rather than where you are.",
      ],
      [
        "It is too cold or dark to get up",
        "Set out a robe, slippers, and a small light before going to bed.",
      ],
    ],
    wrap: "You have a plan for a wakeful night. Can you tell me what you will do first?",
    safety:
      "This plan is not meant to reduce time asleep. If the Veteran has a condition that lack of sleep could make worse, check with the care team before suggesting they get out of bed.",
    handout: {
      title: "When I Can't Sleep",
      opening: [
        "Take a break from trying",
        "The harder we try to sleep, the more awake we feel. A simple plan can take the pressure off.",
      ],
      sections: [
        {
          heading: "My plan",
          steps: [
            "If I feel wide awake and frustrated, I will stop trying for a while.",
            "I will do something quiet in dim light.",
            "I will leave the clock and phone alone.",
            "When my eyes feel heavy, I will settle down again.",
          ],
          tip: "If getting up at night is not safe for you, do something quiet where you are.",
        },
        {
          heading: "Quiet things to try",
          text: "Listen to soft music or an audiobook. Look through a magazine. Do a simple puzzle. Fold laundry. Pet the dog.",
        },
      ],
      choices: ["Set things out before bed", "Turn the clock around"],
      questions: [
        "What quiet activity will I choose?",
        "What do I need to have ready?",
        "How will I know I am sleepy again?",
      ],
      reminder:
        "Resting quietly still does you good. One wakeful night will pass.",
    },
  },
  {
    title: "Quieting a Busy Mind at Night",
    purpose:
      "Explore ways to put worries and plans aside for the night and step back from thoughts at bedtime.",
    objectives: [
      "Identify the kinds of thoughts that show up at night.",
      "Practice setting a concern aside until a chosen time.",
      "Try one way to step back from a thought.",
      "Choose a daytime or evening slot for planning, if desired.",
    ],
    prepare:
      "Have an ordinary example ready, such as an errand or a phone call that needs to be made.",
    checkIn: {
      say: [
        "Did you need your middle-of-the-night plan? How did it work?",
        "When the lights go out, what does your mind tend to do?",
      ],
      coach:
        "Listen for whether it is planning, worrying, replaying, or simply being alert. Each may need something different.",
    },
    monitoring: {
      say: "Were there nights when it took a long time to settle? What was on your mind around then?",
      coach:
        "Time to fall asleep is hard for a device to estimate. Give more weight to the Veteran's own impression.",
    },
    points: [
      [
        "Night is when things get loud",
        "With no distractions, unfinished business has room to speak up. This is very common.",
      ],
      [
        "You can make an appointment with a worry",
        "Writing it down and choosing a time to come back to it tells the mind it will not be forgotten.",
      ],
      [
        "You can let a thought pass",
        "You might picture it as a car going by or a radio in another room. You do not have to follow it.",
      ],
    ],
    invite: "Would you like to practice setting one everyday concern aside?",
    practice: {
      kind: "steps",
      title: "Set it aside until tomorrow",
      intro:
        "Use a small concern, such as an errand. Avoid anything that brings up strong distress.",
      items: [
        "Name the concern in a few words.",
        "Decide on the next small action, if there is one.",
        "Choose a time tomorrow to come back to it.",
        "Imagine putting the note in a drawer and closing it.",
        "Bring your attention to something nearby, such as the feel of the blanket or a steady sound.",
      ],
      alternative:
        "Talk about what a “parking spot” for thoughts could be. It might be a notebook, a voice memo, or a jar.",
    },
    debrief: [
      "What was it like to set that aside?",
      "Which step was the most helpful?",
      "What time of day would suit you for going through your list?",
    ],
    goal: {
      say: [
        "Would you like to pick a regular time for planning or worrying, well before bed?",
        "Where would you keep your list?",
      ],
      example:
        "After dinner on three evenings, I will spend five minutes writing down tomorrow's tasks.",
    },
    barriers: [
      [
        "Writing it down makes it bigger",
        "Limit it to three words per concern, or say it aloud once and stop.",
      ],
      [
        "The same thought keeps coming back",
        "Expect it to. Each time, say “not now, tomorrow at four” and return to something nearby.",
      ],
    ],
    wrap: "We practiced giving worries their own time and place. What would you like to try tonight?",
    safety:
      "Frightening memories, voices, or thoughts of self-harm at night need more than a coaching strategy. Use the approved escalation procedure.",
    handout: {
      title: "Setting My Thoughts Aside",
      opening: [
        "Busy at bedtime?",
        "When everything goes quiet, thoughts can get loud. You can give them a time and a place that is not your bed.",
      ],
      sections: [
        {
          heading: "Set it aside until tomorrow",
          steps: [
            "Write the worry down in a few words.",
            "Add one small next step, if there is one.",
            "Pick a time tomorrow to come back to it.",
            "Put the note away.",
          ],
        },
        {
          heading: "If a thought comes back",
          text: "You could say: “Not now. Tomorrow at four.” Then notice something close by: the weight of the blanket, the hum of a fan, your own easy breathing.",
          tip: "If your nights bring frightening thoughts or memories, let your care team know. You deserve support with that.",
        },
      ],
      choices: ["Write a list after dinner", "Set one worry aside"],
      questions: [
        "What is usually on my mind at night?",
        "When will my planning time be?",
        "Where will I keep my list?",
      ],
      reminder:
        "You do not need an empty mind to rest. You only need to stop chasing each thought.",
    },
  },
  {
    title: "Relaxing the Mind and Body for Sleep",
    purpose:
      "Introduce a small choice of relaxation approaches and find the one or two that suit the Veteran at bedtime.",
    objectives: [
      "Describe how relaxation can ease the shift toward sleep.",
      "Try one approach or talk through several.",
      "Choose what feels useful, with no expectation to use them all.",
      "Add it to the evening routine, if desired.",
    ],
    prepare:
      "Be ready to describe four approaches briefly: easy breathing, muscle relaxation, imagery, and mindful noticing.",
    checkIn: {
      say: [
        "How did setting thoughts aside work for you?",
        "What already helps you feel calm at the end of the day?",
      ],
      coach:
        "If the Veteran has completed the stress manual, ask which skills from there they would like to bring into the evening.",
    },
    monitoring: {
      say: "On evenings when you felt relaxed, did the night feel any different?",
      coach:
        "Explain that a relaxed evening is worth having even when the sleep estimate does not change.",
    },
    points: [
      [
        "Relaxing invites sleep",
        "It cannot make sleep happen. It can lower the tension that keeps it away.",
      ],
      [
        "There is more than one way",
        "Some people prefer the body, some prefer pictures or sounds, and some prefer a familiar routine.",
      ],
      [
        "Practice when it is easy",
        "Trying a technique during the day makes it more familiar at night.",
      ],
    ],
    invite:
      "I can take you through a short, peaceful image, or we can talk about the other options. What would you prefer?",
    practice: {
      kind: "steps",
      title: "A familiar, peaceful place",
      intro:
        "Let the Veteran choose the place. Eyes can stay open. Stop if the image becomes unpleasant.",
      items: [
        "Think of a place, real or imagined, where you feel at ease.",
        "What do you see there? Pick out one or two details.",
        "What do you hear? It might be water, wind, or nothing at all.",
        "What does the air feel like? Is it warm, cool, or fresh?",
        "Stay as long as you like. When you are ready, notice the room around you again.",
      ],
      alternative:
        "Compare the four approaches: easy breathing, loosening muscles, picturing a place, and noticing sounds. Which sounds most like you?",
    },
    debrief: [
      "How did that feel, compared with other things you have tried?",
      "Was any part distracting or uncomfortable?",
      "Where might it fit in your evening?",
    ],
    goal: {
      say: [
        "Which one would you like to try, if any?",
        "Would you prefer to practice in the daytime first?",
      ],
      example:
        "On two evenings, after I turn down the lights, I will picture the lake for a couple of minutes.",
    },
    barriers: [
      [
        "Relaxing makes me more alert",
        "Some people feel on guard when they let go. Keep a light on, stay seated, or choose an activity such as listening to music.",
      ],
      [
        "Cannot picture things",
        "Use sound or touch instead, such as steady rain on a recording or the feel of a soft blanket.",
      ],
    ],
    wrap: "We tried a way to relax before sleep. Which approach, if any, feels like yours?",
    safety:
      "Avoid breath-holding, forced deep breathing, or a set breathing pace. Stop if relaxation brings up distress or unusual experiences.",
    handout: {
      title: "Ways to Settle",
      opening: [
        "Choose what suits you",
        "Relaxing does not make sleep happen, but it can make it easier for sleep to arrive. You only need one way that works.",
      ],
      sections: [
        {
          heading: "Four ways to settle",
          layout: "list",
          steps: [
            "Easy breathing: notice your natural breath. No need to breathe deeply.",
            "Loosen up: let your jaw, shoulders, and hands go soft.",
            "Picture a place: imagine somewhere peaceful and notice the details.",
            "Listen: pick one steady sound and rest your attention on it.",
          ],
        },
        {
          heading: "Make it easier",
          text: "Try it in the daytime first. Keep it to a couple of minutes. Stay in the position that feels best to you. Keep your eyes open if you like.",
          tip: "Stop if it feels uncomfortable. Another way may suit you better.",
        },
      ],
      choices: [
        "Easy breathing",
        "Loosen up",
        "Picture a place",
        "Listen to a sound",
      ],
      questions: [
        "Which way sounds most like me?",
        "When could I practice in the daytime?",
        "Where would it fit in my evening?",
      ],
      reminder:
        "If you feel a little calmer, it worked, whether or not you fall asleep right away.",
    },
  },
  {
    title: "What Is Working? Strengthening Your Sleep Strategies",
    purpose:
      "Review the strategies tried so far and simplify, modify, or replace goals based on the Veteran's experience.",
    objectives: [
      "Identify which strategies have truly helped.",
      "Simplify or replace one that has not.",
      "Compare experience and sleep trends since the last review.",
      "Agree on a shorter, clearer plan, if desired.",
    ],
    prepare:
      "Review the priorities set in Module 7 and any goals from Modules 8 to 12.",
    checkIn: {
      say: [
        "Of everything we have covered, what do you actually do now?",
        "What has started to feel like too much work?",
      ],
      coach:
        "Too many sleep rules can create pressure. Be ready to help the Veteran drop some.",
    },
    monitoring: {
      say: "Compared with our last review, what looks different? Does it feel different too?",
      coach:
        "If the numbers and the Veteran's experience disagree, explore both without choosing a winner.",
    },
    points: [
      [
        "Fewer habits, done more often",
        "Two or three things you do regularly are worth more than ten you feel guilty about.",
      ],
      [
        "Not every strategy fits every person",
        "If something has had a fair try and has not helped, let it go.",
      ],
      [
        "Make the good ones easier",
        "Set things up in advance, attach them to a cue, or shorten them.",
      ],
    ],
    invite:
      "Could we trim your sleep plan down to the parts that are worth it?",
    practice: {
      kind: "sort",
      title: "Trim the plan",
      intro:
        "Ask how each strategy has gone in real life. Aim for no more than three in the first column.",
      columns: ["Do most days", "Use when needed", "Let go"],
      items: [
        "Steady time to get up",
        "Daylight in the morning",
        "Wind-down routine",
        "Plan for wakeful nights",
        "Setting worries aside",
        "Relaxation before bed",
      ],
      alternative:
        "Ask what the Veteran would keep if they could keep only one thing, and why.",
    },
    debrief: [
      "How does the shorter plan feel?",
      "What made it hard to let go of the others?",
      "How could we make the “most days” ones easier still?",
    ],
    goal: {
      say: [
        "What would you like to simplify?",
        "What would remind you on a tired evening?",
      ],
      example:
        "I will cut my wind-down to two steps, washing my face and playing one song.",
    },
    barriers: [
      [
        "Afraid sleep will get worse if they stop something",
        "Treat it as a trial for a few nights. They can always bring it back.",
      ],
      [
        "Nothing has helped",
        "Take it seriously. Ask what the care team knows about the sleep problem and offer to help prepare questions.",
      ],
    ],
    wrap: "You trimmed your plan down to what matters. What are the parts you will keep?",
    safety:
      "Sleep difficulty that continues despite good effort may need clinical care. Suggest raising it with the care team.",
    handout: {
      title: "My Sleep Plan, Simplified",
      opening: [
        "Less can be more",
        "A few habits you do often will help more than a long list of rules. Keep what works and let the rest go.",
      ],
      sections: [
        {
          heading: "Trim your plan",
          layout: "list",
          steps: [
            "Do most days: choose no more than three.",
            "Use when needed: keep these in your back pocket.",
            "Let go: anything that feels like a chore and does not help.",
          ],
        },
        {
          heading: "Make it easier",
          text: "Too long? Cut it in half. Keep forgetting? Tie it to something you already do. Too fussy? Pick just one step.",
          tip: "If you have given it a good try and sleep is still a struggle, ask your care team what else might help.",
        },
      ],
      choices: ["Simplify one habit", "Let one habit go"],
      questions: [
        "What do I want to do most days?",
        "What can I let go of?",
        "How could I make my best habit easier?",
      ],
      reminder:
        "Letting go of something that does not help is good sense, not failure.",
    },
  },
  {
    title: "Thoughts and Worries About Sleep",
    purpose:
      "Explore how worry about sleep can keep people awake, and practice more balanced ways of thinking about it.",
    objectives: [
      "Recognize common worries about sleep.",
      "Explain how clock-watching and predictions can add pressure.",
      "Try out a more balanced response to one sleep thought.",
      "Choose a way to take pressure off at night, if desired.",
    ],
    prepare:
      "Think of a day you got through after a poor night, in case a personal example is helpful.",
    checkIn: {
      say: [
        "How is the simpler plan working?",
        "What goes through your mind when you realize you are still awake?",
      ],
      coach:
        "Sleep worries often contain some truth. Aim for balance, not reassurance.",
    },
    monitoring: {
      say: "Think of a rough night here. What did you expect the next day to be like, and what was it actually like?",
      coach:
        "Compare the prediction with what happened. If the day really was hard, say so.",
    },
    points: [
      [
        "Worry wakes us up",
        "Thoughts such as “I'll be useless tomorrow” can make the body more alert just when it needs to settle.",
      ],
      [
        "The clock is not a friend at night",
        "Counting the hours left tends to raise the pressure.",
      ],
      [
        "Balanced is more helpful than hopeful",
        "“Tomorrow may be harder, and I have gotten through hard days before” is easier to believe than “I'll be fine.”",
      ],
    ],
    invite:
      "Would you like to take one of those middle-of-the-night thoughts and find a fairer version of it?",
    practice: {
      kind: "worksheet",
      title: "A fairer version",
      intro:
        "Use a thought about sleep only. The new version should sound like something the Veteran would really say.",
      items: [
        "What I tell myself at night",
        "How it makes me feel",
        "What has happened after other rough nights",
        "A fairer thing to say",
      ],
      alternative:
        "Practice with an example: “If I don't sleep now, tomorrow is ruined.” What might a kind friend say to that?",
    },
    debrief: [
      "How believable is the new version?",
      "What difference might it make at three in the morning?",
      "What else adds to the pressure to sleep?",
    ],
    goal: {
      say: [
        "What would you like to say to yourself on the next rough night?",
        "Is there one source of pressure you would like to remove, such as the clock?",
      ],
      example:
        "I will turn the clock to the wall and tell myself, “Resting is enough for now.”",
    },
    barriers: [
      [
        "Past nights have led to real problems",
        "Respect that. Plan together for how to make the next day easier and when to contact the care team.",
      ],
      [
        "The device score causes worry",
        "Suggest a break from checking it, or looking only once a week.",
      ],
    ],
    wrap: "We looked at how worry about sleep can add to the problem. What is the fairer thing you want to tell yourself?",
    safety:
      "For Veterans whose sleep loss has come before a period of illness, the concern is real. Follow their warning sign plan and the approved procedure.",
    handout: {
      title: "Taking the Pressure Off",
      opening: [
        "Worrying about sleep can keep you awake",
        "Checking the clock and predicting a bad day can make you more alert. A fairer thought can ease the pressure.",
      ],
      sections: [
        {
          heading: "Find a fairer thought",
          steps: [
            "Notice what you tell yourself.",
            "Think back. What happened after other rough nights?",
            "Find words that are true and a little kinder.",
          ],
        },
        {
          heading: "Some examples",
          text: "Instead of “Tomorrow is ruined,” try “Tomorrow may be harder. I'll keep it simple.” Instead of “I must sleep now,” try “Resting is enough for now.”",
          tip: "If you go several nights with very little sleep, contact your care team. That is not something to wait out.",
        },
      ],
      choices: ["Turn the clock around", "Write down one fairer thought"],
      questions: [
        "What do I usually tell myself at night?",
        "What is a fairer version?",
        "How can I make the day after a rough night easier?",
      ],
      reminder:
        "You have gotten through hard days before. Go easy on yourself.",
    },
  },
  {
    title: "Naps, Fatigue, and Daytime Sleepiness",
    purpose:
      "Tell apart tired, fatigued, and sleepy, and explore how daytime rest fits the Veteran's needs.",
    objectives: [
      "Describe the difference between feeling tired, fatigued, and sleepy.",
      "Notice how naps affect the Veteran's nights and days.",
      "Match the kind of rest to the kind of tiredness.",
      "Know when daytime sleepiness should be raised with the care team.",
    ],
    prepare:
      "Remember that medication, illness, and pain can cause daytime sleepiness. Naps may be necessary.",
    checkIn: {
      say: [
        "How have you been talking to yourself on rough nights?",
        "What is your energy like in the afternoon?",
      ],
      coach: "Avoid suggesting that napping is lazy or a mistake.",
    },
    monitoring: {
      say: "The device may not pick up short naps. When did you rest during the day, and how did it feel?",
      coach:
        "Compare days with and without a nap, using the Veteran's memory first.",
    },
    points: [
      [
        "Tired is not always sleepy",
        "Sleepy means you could doze off. Tired or fatigued means low on energy, even if sleep would not come.",
      ],
      [
        "Different needs, different rest",
        "Sleepiness may call for sleep. Fatigue may ease with a pause, food, water, fresh air, or gentle movement.",
      ],
      [
        "Naps can help or get in the way",
        "Some people need them. For others, a long or late nap makes it harder to sleep at night.",
      ],
    ],
    invite:
      "Could we look at some everyday moments and work out what kind of tired each one is?",
    practice: {
      kind: "sort",
      title: "What kind of tired?",
      intro: "Sort each example, then ask what kind of rest would suit it.",
      columns: ["Sleepy", "Low energy", "Both or not sure"],
      items: [
        "Nodding off in front of the TV",
        "Heavy legs after errands",
        "Reading the same line again",
        "Worn out after an argument",
        "Eyes closing after lunch",
        "No drive to start a task",
      ],
      alternative:
        "Ask the Veteran to describe yesterday's lowest point. What did they need, and what did they do?",
    },
    debrief: [
      "Which kind of tired do you feel most?",
      "What kind of rest do you usually choose?",
      "Is there another kind that might suit you better sometimes?",
    ],
    goal: {
      say: [
        "Would you like to try something different at your usual low point?",
        "If you nap, is there anything about the timing you would like to test?",
      ],
      example:
        "When I hit my low point after lunch, I will ask whether I am sleepy or just worn out before I lie down.",
    },
    barriers: [
      [
        "Naps are the only good sleep they get",
        "Do not take them away. Look at the whole 24 hours, and suggest talking with the care team.",
      ],
      [
        "Medication causes sleepiness",
        "Do not suggest changing doses or times. Help the Veteran prepare a question for the prescriber.",
      ],
    ],
    wrap: "We sorted out different kinds of tired. Which one do you want to watch for?",
    safety:
      "Falling asleep while driving, cooking, or talking is a safety concern. Follow the approved procedure and do not wait for the next call.",
    handout: {
      title: "What Kind of Tired Am I?",
      opening: [
        "Sleepy or worn out?",
        "Sleepy means you could doze off. Worn out means low on energy, even if you could not sleep. Each one needs a different kind of rest.",
      ],
      sections: [
        {
          heading: "Match the rest to the need",
          layout: "list",
          steps: [
            "Sleepy: a nap may help. Notice how it affects your night.",
            "Worn out: try a pause, water, a snack, or fresh air.",
            "Drained by people or noise: try some quiet time alone.",
            "Bored or stuck: try a change of place or a little movement.",
          ],
        },
        {
          heading: "If you nap",
          text: "Notice how long it lasts, what time it is, and how you sleep that night. Your own pattern will tell you more than any rule.",
          tip: "If you doze off while driving, cooking, or talking, or if you think a medicine is making you sleepy, call your care team.",
        },
      ],
      choices: [
        "Ask what kind of tired I am",
        "Notice how naps affect my night",
      ],
      questions: [
        "When is my lowest point of the day?",
        "What kind of rest do I need then?",
        "What questions do I have for my care team?",
      ],
      reminder:
        "Needing rest is not laziness. You are learning which kind helps.",
    },
  },
  {
    title: "How Sleep, Stress, and Activity Work Together",
    purpose:
      "Use the Veteran's own experience and trends to explore the two-way links between sleep, stress, and activity.",
    objectives: [
      "Describe one two-way link that matters for the Veteran's sleep.",
      "Trace how one night affected the next day, and the next night.",
      "Consider other explanations for a pattern.",
      "Pick a starting point that might help more than one area, if desired.",
    ],
    prepare:
      "Bring sleep, stress, and activity trends for the same dates, if available.",
    checkIn: {
      say: [
        "What did you learn about the kind of tired you get?",
        "After a stressful day, what is your night usually like?",
      ],
      coach:
        "Focus on the links the Veteran raises. There is no need to cover all three areas equally.",
    },
    monitoring: {
      say: "Let's follow one night into the next day. What do you notice about stress and movement?",
      coach:
        "Trace a short run of days rather than comparing averages. Two things changing together does not show which came first.",
    },
    points: [
      [
        "One night leads into the next day",
        "Poor sleep can make stress harder to handle and activity harder to start.",
      ],
      [
        "And that day leads into the next night",
        "Stress can keep the mind alert, while gentle movement and daylight can help build sleepiness.",
      ],
      [
        "You can step in anywhere",
        "The chain has several links. Choose the one that feels easiest to change.",
      ],
    ],
    invite:
      "Would you like to trace one night, the day that followed, and the night after that?",
    practice: {
      kind: "steps",
      title: "Follow the chain",
      intro:
        "Choose a stretch of two nights that the Veteran remembers. Ask one question at a time.",
      items: [
        "How was the first night?",
        "How did you feel when you got up?",
        "What was your stress like that day?",
        "How much did you move or get outside?",
        "How was the next night?",
        "Where in the chain could you have stepped in?",
      ],
      alternative:
        "Ask which comes first for the Veteran when things slip: the sleep, the stress, or the activity.",
    },
    debrief: [
      "Which link seems strongest for you?",
      "What else was going on that could explain it?",
      "Where would it be easiest to step in?",
    ],
    goal: {
      say: [
        "What is one small step that might help both your day and your night?",
        "How long would you like to try it before you decide?",
      ],
      example:
        "After a rough night, I will take a slow walk around the block instead of staying on the couch.",
    },
    barriers: [
      [
        "Caught in a bad stretch",
        "Look for the smallest possible break in the chain, such as daylight, a meal, or a phone call.",
      ],
      [
        "Different every time",
        "Collect a few more examples before choosing a change.",
      ],
    ],
    wrap: "We traced how your nights and days connect. Where will you step in next time?",
    safety:
      "A run of short nights with rising energy, irritability, or racing thoughts should be reported through the approved procedure.",
    handout: {
      title: "My Night-to-Day Chain",
      opening: [
        "Nights and days are linked",
        "A night can shape your day, and that day can shape the next night. You can step in at any point.",
      ],
      sections: [
        {
          heading: "Follow the chain",
          steps: [
            "How was the night?",
            "How did I feel when I got up?",
            "How stressful was the day?",
            "Did I move around or get outside?",
            "How was the next night?",
          ],
        },
        {
          heading: "Small ways to step in",
          text: "After a rough night: get some daylight. After a stressful day: take ten quiet minutes. After a day indoors: walk to the corner and back.",
          tip: "Several short nights in a row, especially if you feel wound up or unusually energetic, is a reason to contact your care team.",
        },
      ],
      choices: ["Step in during the day", "Step in during the evening"],
      questions: [
        "Which link is strongest for me?",
        "Where is it easiest to step in?",
        "What will I try after a rough night?",
      ],
      reminder: "You only need to change one link for the chain to shift.",
    },
  },
  {
    title: "Recognizing Changes and Early Warning Signs",
    purpose:
      "Help the Veteran recognize meaningful changes from their usual sleep and know when to involve their clinical team.",
    objectives: [
      "Describe the Veteran's usual sleep in a few words.",
      "Name changes in duration, timing, or need for sleep that would matter.",
      "Tell apart an ordinary rough patch and a change to report.",
      "Know who to contact and how, using approved information.",
    ],
    prepare:
      "Review the study's escalation procedure and approved contacts. Know what applies to sleep changes.",
    checkIn: {
      say: [
        "Did you find a place to step in after a rough night?",
        "How would you describe your usual sleep now, compared with when we started?",
      ],
      coach:
        "Ask whether sleep changes have come before a harder time in the past, and only go as far as the Veteran wants.",
    },
    monitoring: {
      say: "What is your usual range here? What would make you stop and think, “This is different”?",
      coach:
        "Do not set number cutoffs. Any decision about clinical meaning belongs to the care team.",
    },
    points: [
      [
        "Sleep can be an early signal",
        "A clear change from your usual pattern can show up before you feel unwell.",
      ],
      [
        "Look at more than hours",
        "Sleeping much less, sleeping much more, a big shift in timing, or needing less sleep and still feeling full of energy can all matter.",
      ],
      [
        "Some changes are for the care team",
        "Coaching is not enough for a large or lasting change. Reaching out early is a good use of the team.",
      ],
    ],
    invite:
      "Could we sort some changes into ones to keep an eye on and ones to report?",
    practice: {
      kind: "sort",
      title: "Watch it, or report it?",
      intro:
        "Discuss each one. If in doubt, put it under “contact my care team.” Follow study guidance when it differs.",
      columns: ["Use my sleep plan", "Contact my care team"],
      items: [
        "One restless night before an appointment",
        "Hardly sleeping for several nights",
        "Sleeping far more than usual",
        "Less sleep but unusually high energy",
        "A late night after a family visit",
        "New nightmares or gasping for air",
      ],
      alternative:
        "Ask the Veteran to describe, in their own words, when they would want someone to step in and help.",
    },
    debrief: [
      "Which of these would be easiest to miss?",
      "Who might notice before you do?",
      "What would make it easier to call?",
    ],
    goal: {
      say: [
        "How would you like to keep an eye on this?",
        "Where will you keep the contact information?",
      ],
      example:
        "Every Sunday, I will ask myself whether my sleep was about the same as usual, and call if it was very different.",
    },
    barriers: [
      [
        "Does not want to bother the care team",
        "Explain that early contact is welcome. Practice what the Veteran might say.",
      ],
      [
        "Feeling great on little sleep",
        "This can be hard to see as a problem. Agree in advance on a sign that means it is time to check in.",
      ],
    ],
    wrap: "You described your usual sleep and the changes worth reporting. What is your cue to make the call?",
    safety:
      "If the Veteran describes one of these changes happening now, follow the approved escalation procedure today.",
    handout: {
      title: "When My Sleep Changes",
      opening: [
        "Know your usual",
        "A clear change in your sleep can be an early sign that you need more support. Catching it early helps.",
      ],
      sections: [
        {
          heading: "Contact your care team if you",
          layout: "list",
          steps: [
            "Hardly sleep for several nights",
            "Sleep much more than usual",
            "Need less sleep but feel full of energy",
            "Notice your sleep times have shifted a lot",
            "Have new nightmares or gasp for air",
          ],
        },
        {
          heading: "What you could say",
          text: "“My sleep has changed. I usually sleep like this, and for the past few days it has been like that. I'd like to talk with someone about it.”",
          tip: "If you are in crisis or worried about your safety, get help right away. Do not wait for your next coaching call.",
        },
      ],
      choices: [
        "Check my sleep once a week",
        "Put the contact number by my bed",
      ],
      questions: [
        "What is my usual sleep like?",
        "Which change would worry me most?",
        "Who will I contact, and how?",
      ],
      reminder:
        "You are not bothering anyone. This is what your care team is for.",
    },
  },
  {
    title: "Troubleshooting Your Sleep Plan",
    purpose:
      "Prepare for disruptions such as stress, illness, travel, or schedule changes, and plan how to return to helpful routines.",
    objectives: [
      "Identify what is most likely to disrupt the Veteran's sleep plan.",
      "Choose a scaled-down version to use during a disruption.",
      "Plan the first step back to the usual routine.",
      "Describe setbacks as a normal part of change.",
    ],
    prepare:
      "Ask about upcoming events, such as holidays, travel, procedures, or anniversaries.",
    checkIn: {
      say: [
        "How did the weekly sleep check go?",
        "What has thrown your sleep off in the past?",
      ],
      coach:
        "Look for times when the Veteran got back on track. How did they do it?",
    },
    monitoring: {
      say: "Can you find a time here when things were off, and then came back? What helped?",
      coach: "Point out recovery as well as disruption.",
    },
    points: [
      [
        "Disruptions are certain",
        "Illness, travel, bad news, and even good news will upset a routine from time to time.",
      ],
      [
        "Keep one thing steady",
        "Holding on to a single anchor makes it easier to come back.",
      ],
      [
        "Coming back is the skill",
        "The aim is a quick, kind return, not a perfect record.",
      ],
    ],
    invite:
      "Shall we choose one likely disruption and make a simple plan for it?",
    practice: {
      kind: "worksheet",
      title: "If this happens, then",
      intro:
        "Pick something that could really happen in the next few months. Keep the plan very small.",
      items: [
        "What might disrupt my sleep",
        "The one thing I will keep steady",
        "What I will let go of for now",
        "My first step back",
        "When I would ask for help",
      ],
      alternative:
        "Tell the story of a time sleep went off track and recovered. What would the Veteran do the same way again?",
    },
    debrief: [
      "How confident do you feel about the first step back?",
      "What might you say to yourself if it takes longer than you hoped?",
      "Who could give you a nudge?",
    ],
    goal: {
      say: [
        "What would you like to have ready before the next disruption?",
        "Where will you keep the plan?",
      ],
      example:
        "When I visit my sister, I will keep my wake-up window and bring my own pillow.",
    },
    barriers: [
      [
        "All-or-nothing thinking",
        "Ask what ten percent of the plan would look like. Then ask for that.",
      ],
      [
        "The disruption does not end",
        "Shift from getting back to normal to building a new normal, with help from the care team if needed.",
      ],
    ],
    wrap: "You have a plan for when life gets in the way. What is your one steady thing?",
    safety:
      "Illness, a hospital stay, or a new medicine can change sleep. Direct questions about these to the care team.",
    handout: {
      title: "Getting Back on Track",
      opening: [
        "Life will get in the way",
        "Stress, travel, illness, and changes in schedule can upset anyone's sleep. A small plan makes it easier to come back.",
      ],
      sections: [
        {
          heading: "My if-then plan",
          layout: "blanks",
          steps: [
            "If this happens, my sleep may be off:",
            "I will keep this one thing steady:",
            "I will let this go for now:",
            "My first step back will be:",
          ],
        },
        {
          heading: "First steps back",
          text: "Get up in your usual window tomorrow. Open the curtains. Eat breakfast. Do one step of your wind-down. That is plenty for the first day.",
          tip: "If your sleep does not settle after a disruption, check in with your care team.",
        },
      ],
      choices: ["Make one if-then plan", "Choose my one steady thing"],
      questions: [
        "What is most likely to disrupt my sleep?",
        "What will I keep steady?",
        "What is my first step back?",
      ],
      reminder: "A setback is a pause, not the end of your progress.",
    },
  },
  {
    title: "My Personal Sleep Plan",
    purpose:
      "Review what the Veteran has learned over nine months and write a personal sleep plan to continue.",
    objectives: [
      "Summarize what the Veteran has learned about their sleep.",
      "Record helpful routines and strategies in one place.",
      "List personal warning signs and when to seek clinical support.",
      "Choose a date to revisit the plan.",
    ],
    prepare:
      "Collect notes on the Veteran's usual pattern, chosen strategies, warning signs, and contacts. Know what follows the final session.",
    checkIn: {
      say: [
        "This is our last sleep session. What would you like to be sure we cover?",
        "What do you know about your sleep now that you did not know before?",
      ],
      coach:
        "Make room for feelings about the ending. Explain clearly what contact or support continues.",
    },
    monitoring: {
      say: "Looking back over the whole program, what does this show about you and your sleep?",
      coach:
        "Let the Veteran describe what they see. Changes in confidence and coping will not appear on the chart.",
    },
    points: [
      [
        "You know your own sleep",
        "You know your usual pattern, what helps, and what throws it off.",
      ],
      [
        "Put the essentials in one place",
        "A short plan is easier to use on a rough night than a stack of handouts.",
      ],
      [
        "Include when to get help",
        "The plan should say which changes mean it is time to contact the care team.",
      ],
    ],
    invite: "Would you like to write your plan together, in your own words?",
    practice: {
      kind: "worksheet",
      title: "My sleep plan",
      intro:
        "Keep each answer to a line or two. Read the whole plan back at the end.",
      items: [
        "What my usual sleep looks like",
        "Habits I will keep most days",
        "What I will do on a difficult night",
        "Changes that mean I should contact my care team",
        "When I will look at this plan again",
      ],
      alternative:
        "Ask the Veteran to explain their plan as if they were teaching it to another Veteran.",
    },
    debrief: [
      "Does this sound like you?",
      "Is anything missing or unrealistic?",
      "What are you most pleased with from the past nine months?",
    ],
    goal: {
      say: [
        "What is the first habit you want to protect?",
        "Who, if anyone, would you like to share the plan with?",
      ],
      example:
        "I will tape my plan inside the closet door and read it on the first of each month.",
    },
    barriers: [
      [
        "Worry about slipping back",
        "Go over the first step back from the last session and add it to the plan.",
      ],
      [
        "The plan is too long",
        "Circle the two most important lines. Those are the plan.",
      ],
    ],
    wrap: "You have a sleep plan built from your own experience. What is the most important line in it?",
    safety:
      "Before ending, confirm that the Veteran knows how to reach their care team about sleep changes.",
    handout: {
      title: "My Sleep Plan",
      opening: [
        "What I know about my sleep",
        "This page brings together what you have learned over the past nine months. Keep it where you will see it.",
      ],
      sections: [
        {
          heading: "Put your plan together",
          layout: "blanks",
          steps: [
            "What my usual sleep looks like",
            "Habits I will keep most days",
            "What I will do on a difficult night",
            "Changes that mean I should call my care team",
          ],
        },
        {
          heading: "Keep it going",
          text: "Pick a date to look at your plan again. Change whatever no longer fits. After a rough patch, start with your easiest habit.",
          tip: "Write your care team's contact information here or keep it with this page.",
        },
      ],
      choices: ["Protect one habit", "Look at my plan every month"],
      questions: [
        "Which habit matters most to me?",
        "What will I do on a difficult night?",
        "Who will I contact if my sleep changes?",
      ],
      reminder:
        "You have learned a great deal about your own sleep. Trust that, and ask for help when you need it.",
    },
  },
];
