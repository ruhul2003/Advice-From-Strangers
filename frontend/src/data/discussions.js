const hoursAgo = (h) => new Date(Date.now() - h * 3600 * 1000).toISOString();
const daysAgo = (d) => new Date(Date.now() - d * 24 * 3600 * 1000).toISOString();

export const INITIAL_DISCUSSIONS = [
  {
    id: 'disc-best-friend-feelings',
    featured: true,
    isSample: true,
    category: 'relationships',
    title: 'Should I tell my best friend that I have feelings for her?',
    excerpt:
      "We have been friends for almost four years. Recently, I started seeing her differently. I'm scared that telling her might ruin our friendship. What should I do?",
    description: `We have been friends for almost four years. Recently, I started seeing her differently. I'm scared that telling her might ruin our friendship. What should I do?

We talk almost every evening—mostly small things about work, books we're reading, or random errands. Nothing dramatic changed, except a few months ago I realized I look forward to hearing from her more than anyone else in my life.

Part of me feels like keeping quiet protects what we have. Another part of me feels dishonest sitting across from her at coffee pretending my feelings are purely platonic. If she doesn't feel the same way, I don't want to make things awkward or put pressure on her. Has anyone been on either side of this?`,
    authorAlias: 'Anonymous',
    createdAt: hoursAgo(2),
    views: 128,
    helpfulVotes: 46,
    tags: ['friendship-to-love', 'vulnerability', 'honesty'],
    responses: [
      {
        id: 'resp-101',
        authorAlias: 'Stranger #284',
        text: `I was on the receiving end of this five years ago. My closest friend told me calmly over a walk—no grand confession, no ultimatum, just "I've realized I have feelings for you, and I wanted to be honest rather than hide it. No pressure at all, and I value our friendship above anything."

I didn't feel the same way romantically, and yes, things felt slightly tender for about three weeks. Because he gave me space and didn't act resentful, we stayed best friends. He's actually giving a toast at my wedding next month. How you say it matters far more than whether you say it.`,
        createdAt: hoursAgo(1.6),
        helpfulVotes: 31,
        replies: [
          {
            id: 'reply-101-1',
            authorAlias: 'Stranger #519',
            text: 'That phrasing—"no pressure, and I value our friendship above anything"—makes all the difference. It removes the guilt from the other person.',
            createdAt: hoursAgo(1.1),
          },
        ],
      },
      {
        id: 'resp-102',
        authorAlias: 'Stranger #147',
        text: `Ask yourself what regret weighs more in five years: a few months of potential awkwardness, or watching her start dating someone else while you never spoke up. Silence feels safe in the short term, but unspoken feelings slowly turn friendship into quiet performance anyway.`,
        createdAt: hoursAgo(1.4),
        helpfulVotes: 19,
        replies: [],
      },
      {
        id: 'resp-103',
        authorAlias: 'Stranger #603',
        text: `Before you say anything, check whether you're prepared for either answer. If you tell her and she needs a little distance to process, can you give her that without pulling away completely? If yes, then have an honest, low-stakes conversation in person when neither of you is rushed.`,
        createdAt: hoursAgo(0.9),
        helpfulVotes: 14,
        replies: [],
      },
      {
        id: 'resp-104',
        authorAlias: 'Stranger #812',
        text: `I waited six years to tell my best friend. When I finally did, she laughed and said she had given up waiting two years earlier and assumed I only saw her as a sister. We've been together for three years now. Even if the answer hadn't been yes, the relief of living honestly is worth it.`,
        createdAt: hoursAgo(0.5),
        helpfulVotes: 24,
        replies: [],
      },
    ],
  },
  {
    id: 'disc-career-golden-handcuffs',
    featured: false,
    isSample: true,
    category: 'career',
    title: 'I earn well in a job that drains every bit of my curiosity. Would leaving at 31 be reckless?',
    excerpt:
      'On paper everything looks ideal—good salary, remote flexibility, respectful boss. Yet every Sunday evening I feel a quiet dread that I am spending my best years on work I do not care about.',
    description: `On paper everything looks ideal—good salary, remote flexibility, respectful boss. Yet every Sunday evening I feel a quiet dread that I am spending my best years on work I do not care about.

I work in enterprise operations. Nothing is toxic, nobody is mistreating me, and I know how fortunate that is in this economy. That almost makes me feel guilty for wanting to leave.

I have about 10 months of living expenses saved and an offer to join a much smaller climate-tech team at a 28% pay cut. My partner is supportive, though naturally cautious. Am I romanticizing meaningful work, or is staying out of comfort a slower kind of mistake?`,
    authorAlias: 'Stranger #409',
    createdAt: hoursAgo(5),
    views: 214,
    helpfulVotes: 38,
    tags: ['career-change', 'burnout', 'purpose'],
    responses: [
      {
        id: 'resp-201',
        authorAlias: 'Stranger #072',
        text: `I took a 25% pay cut at 32 to leave corporate consulting for a smaller organization. Two realities were true at once: the money adjustment was sharper than I expected for the first six months, AND my Sunday dread vanished within two weeks.

With 10 months of savings, you aren't being reckless—you've literally built the runway for a deliberate decision. Just make sure you've talked to people actually working at the climate-tech company so you know the day-to-day isn't a different flavor of the same stress.`,
        createdAt: hoursAgo(4.2),
        helpfulVotes: 27,
        replies: [],
      },
      {
        id: 'resp-202',
        authorAlias: 'Stranger #934',
        text: `Before jumping, ask whether you want a new job or whether you've let work become your primary source of identity and curiosity. Sometimes a low-stress, well-paid job is the best sponsor for a deeply fulfilling life outside 9-to-5. Only leave if it's truly the 40 hours draining you, not a lack of creative outlets elsewhere.`,
        createdAt: hoursAgo(3.1),
        helpfulVotes: 22,
        replies: [
          {
            id: 'reply-202-1',
            authorAlias: 'Stranger #409',
            text: 'That is a fair challenge. Looking honestly, even when my evenings are free, I feel too mentally flattened by the work itself to enjoy them.',
            createdAt: hoursAgo(2.4),
          },
        ],
      },
    ],
  },
  {
    id: 'disc-family-parents-aging',
    featured: false,
    isSample: true,
    category: 'family',
    title: 'My parents expect me to move back to our hometown as they get older, but my entire life is elsewhere.',
    excerpt:
      'I am an only child and live a four-hour flight away. Every visit ends in guilt and unspoken tension about when I am "finally coming home."',
    description: `I am an only child and live a four-hour flight away. Every visit ends in guilt and unspoken tension about when I am "finally coming home."

My dad recently had a minor health scare—nothing life-threatening, thankfully, but it made their mortality suddenly real for all of us. I love them deeply, and they sacrificed a lot for my education. At the same time, my career, my closest friends, and the person I'm building a life with are all here.

Moving back would mean starting over professionally in a small town where there are almost no opportunities in my field. Staying feels selfish. How do other only children carry this without breaking under the guilt?`,
    authorAlias: 'Stranger #188',
    createdAt: hoursAgo(9),
    views: 176,
    helpfulVotes: 52,
    tags: ['aging-parents', 'boundaries', 'guilt'],
    responses: [
      {
        id: 'resp-301',
        authorAlias: 'Stranger #650',
        text: `As an only child who went through this in my late 30s: there is a middle ground between moving back permanently and disappearing. We set up a rhythm—I fly in for one long weekend every six weeks, we hired a trusted local helper twice a week for errands and yard work, and I handle all their medical scheduling remotely.

Guilt often comes from feeling powerless. Turning vague guilt into a concrete support plan helped both me and my parents breathe easier.`,
        createdAt: hoursAgo(7.5),
        helpfulVotes: 41,
        replies: [],
      },
      {
        id: 'resp-302',
        authorAlias: 'Stranger #311',
        text: `Have an explicit conversation rather than letting it live in hints at the airport. Tell them how much you love them, why relocating isn't feasible for your livelihood right now, and ask what specific support would actually make them feel safer day-to-day. Sometimes parents say "move home" when what they really mean is "we're scared of being forgotten."`,
        createdAt: hoursAgo(6),
        helpfulVotes: 29,
        replies: [],
      },
    ],
  },
  {
    id: 'disc-mental-wellbeing-loneliness',
    featured: false,
    isSample: true,
    category: 'mental-wellbeing',
    title: 'How do you deal with the quiet loneliness of having people around you, yet feeling completely unseen?',
    excerpt:
      'I have coworkers, acquaintances, and group chats that stay active, yet I cannot name a single person I could call at 10 p.m. when things feel heavy.',
    description: `I have coworkers, acquaintances, and group chats that stay active, yet I cannot name a single person I could call at 10 p.m. when things feel heavy.

On the outside I seem put-together—I show up to birthdays, remember people's big milestones, and keep conversations light. Maybe I've gotten too good at being the "easygoing" friend who never needs anything.

Now that I'm actually struggling with persistent anxiety and sleeplessness, I don't even know how to break character and tell someone I'm not doing okay without feeling like a burden.`,
    authorAlias: 'Stranger #741',
    createdAt: hoursAgo(14),
    views: 302,
    helpfulVotes: 67,
    tags: ['loneliness', 'vulnerability', 'anxiety'],
    responses: [
      {
        id: 'resp-401',
        authorAlias: 'Stranger #215',
        text: `You become known when you let yourself be slightly inconvenient once. Start small—pick the one person in your circle who listens well and text them: "Hey, I've been having a rough couple of weeks and could really use a quiet coffee or walk if you're free."

Most good friends are quietly waiting for permission to drop the polite small talk too. You aren't a burden for being human.`,
        createdAt: hoursAgo(12),
        helpfulVotes: 54,
        replies: [],
      },
      {
        id: 'resp-402',
        authorAlias: 'Stranger #508',
        text: `Being the "low-maintenance friend" often teaches people that you don't need care, even when you're starving for it. Also consider talking to a therapist if you can—not as a substitute for friendship, but as a place to practice saying true things out loud before bringing them to the people you love.`,
        createdAt: hoursAgo(10.5),
        helpfulVotes: 33,
        replies: [],
      },
      {
        id: 'resp-403',
        authorAlias: 'Stranger #890',
        text: `I felt this exact way two winters ago. I sent one honest voice note to a friend I hadn't seen in months, admitting I was barely keeping up. She replied in ten minutes saying she'd been crying in her car that same afternoon and felt too embarrassed to tell anyone. Vulnerability is contagious in the best way.`,
        createdAt: hoursAgo(8),
        helpfulVotes: 45,
        replies: [],
      },
    ],
  },
  {
    id: 'disc-education-masters-doubt',
    featured: false,
    isSample: true,
    category: 'education',
    title: 'Halfway through my graduate degree and realizing I chose it to delay adulthood, not because I love the field.',
    excerpt:
      'I have three semesters left and no debt thanks to a stipend, yet every research meeting feels like wearing someone else’s coat.',
    description: `I have three semesters left and no debt thanks to a stipend, yet every research meeting feels like wearing someone else's coat.

Everyone around me assumes I'll finish, publish, and pursue a PhD or industry research role. Leaving now feels like throwing away two years of effort and disappointing my advisor, who has been genuinely kind. Staying feels like signing up for another year and a half of going through the motions.

When is pushing through a degree wise discipline, and when is it sunk-cost fallacy?`,
    authorAlias: 'Stranger #356',
    createdAt: daysAgo(1),
    views: 154,
    helpfulVotes: 29,
    tags: ['grad-school', 'sunk-cost', 'direction'],
    responses: [
      {
        id: 'resp-501',
        authorAlias: 'Stranger #442',
        text: `Since you have a stipend and no debt, ask what finishing actually unlocks outside academia. A completed master's degree opens doors in completely adjacent fields where nobody cares what your thesis was about—only that you finished something hard.

Give yourself permission to decouple "finishing this degree" from "staying in this field forever." Finish at an 80% pace that protects your sanity, then pivot cleanly on graduation day.`,
        createdAt: hoursAgo(20),
        helpfulVotes: 25,
        replies: [],
      },
      {
        id: 'resp-502',
        authorAlias: 'Stranger #119',
        text: `On the flip side, three semesters is 1.5 years of your twenties—not nothing. Talk candidly with a career counselor or people who left your program early. If your mental health is eroding, leaving with a clean transition plan is far smarter than burning out to please an advisor's expectations.`,
        createdAt: hoursAgo(17),
        helpfulVotes: 16,
        replies: [],
      },
    ],
  },
  {
    id: 'disc-friendship-outgrowing',
    featured: false,
    isSample: true,
    category: 'friendship',
    title: 'Is it okay to quietly let a 10-year friendship fade when there was no big betrayal, just growing exhaustion?',
    excerpt:
      'Nothing dramatic happened between us. Yet every time we hang out, I come home feeling drained, critiqued, and smaller than when I arrived.',
    description: `Nothing dramatic happened between us. Yet every time we hang out, I come home feeling drained, critiqued, and smaller than when I arrived.

We met in college and shared a lot of formative years. Lately, though, every conversation turns into subtle comparisons, gossip about mutual acquaintances, or cynicism whenever I share good news.

Part of me feels like true friends talk things out instead of fading away. Another part of me knows I've tried gently naming it twice and nothing changed. Do long friendships require a formal breakup, or is stepping back gently the kinder route?`,
    authorAlias: 'Stranger #625',
    createdAt: daysAgo(1.4),
    views: 243,
    helpfulVotes: 44,
    tags: ['boundaries', 'adult-friendship', 'letting-go'],
    responses: [
      {
        id: 'resp-601',
        authorAlias: 'Stranger #773',
        text: `Not every friendship is meant to be permanent; some are meant for a season, and honoring what it once was doesn't require tolerating ongoing disrespect now.

If you've already tried addressing it gently and saw no shift, slowly matching her energy—being warmer at a distance, declining half the invitations, keeping meetups shorter—is completely valid. You don't owe a dramatic courtroom closing statement when quiet distance does the job kindly.`,
        createdAt: daysAgo(1.1),
        helpfulVotes: 37,
        replies: [],
      },
    ],
  },
  {
    id: 'disc-life-decisions-city-move',
    featured: false,
    isSample: true,
    category: 'life-decisions',
    title: 'Thinking about moving to a new city alone at 29. How do you tell fear apart from intuition?',
    excerpt:
      'Everything in my current city is comfortable and predictable, which is exactly why I feel like I am standing still. Still, the thought of starting from scratch terrifies me.',
    description: `Everything in my current city is comfortable and predictable, which is exactly why I feel like I am standing still. Still, the thought of starting from scratch terrifies me.

I have a job that lets me transfer to another office, enough savings for the move, and no dependents. Every time I start looking at apartments in the new city, I feel a rush of excitement followed immediately by panic: what if I'm lonely for a whole year, hate the weather, and realize my restlessness followed me there?

How did you know when it was time to pack up and leave?`,
    authorAlias: 'Stranger #904',
    createdAt: daysAgo(2),
    views: 198,
    helpfulVotes: 35,
    tags: ['relocation', 'starting-over', 'intuition'],
    responses: [
      {
        id: 'resp-701',
        authorAlias: 'Stranger #261',
        text: `Here's a simple test that worked for me: fear feels loud, urgent, and obsessed with worst-case scenarios ("what if I'm lonely?"). Intuition feels quiet and persistent—it keeps coming back calmly months later even when life is fine.

Also, a move at 29 is a two-way door, not a life sentence. Give yourself a 12-month experiment. If after a full year of trying you miss home, moving back isn't failure—it's clarity.`,
        createdAt: daysAgo(1.7),
        helpfulVotes: 32,
        replies: [],
      },
      {
        id: 'resp-702',
        authorAlias: 'Stranger #532',
        text: `Expect the first six months to be awkward and lonely—that's normal, not a sign you made the wrong call. Join one recurring weekly thing right away (a running club, pottery studio, volunteer shift) so your new city has familiar faces by month three.`,
        createdAt: daysAgo(1.3),
        helpfulVotes: 18,
        replies: [],
      },
    ],
  },
  {
    id: 'disc-money-income-gap',
    featured: false,
    isSample: true,
    category: 'money',
    title: 'My partner earns three times what I do, and splitting everything 50/50 is quietly putting me in debt.',
    excerpt:
      'I love them and want to pull my weight, so I have been saying yes to dinners, trips, and a nicer apartment I cannot realistically afford.',
    description: `I love them and want to pull my weight, so I have been saying yes to dinners, trips, and a nicer apartment I cannot realistically afford.

We moved in together eight months ago. They chose a neighborhood close to their office and assumed we'd split rent and shared expenses down the middle. At the time I didn't want to look insecure or like I was expecting a handout, so I agreed.

Now my savings are gone and I'm carrying credit card balance for the first time in my life, while they're planning another international trip. How do I bring this up honestly without making it feel transactional or accusatory?`,
    authorAlias: 'Stranger #482',
    createdAt: daysAgo(2.5),
    views: 287,
    helpfulVotes: 61,
    tags: ['finances', 'couples', 'honesty'],
    responses: [
      {
        id: 'resp-801',
        authorAlias: 'Stranger #104',
        text: `Bring this up this week—waiting until resentment builds or debt grows is far harder on a relationship than an honest budget talk.

Frame it around your reality, not their generosity: "I love building a life with you, and I made a mistake agreeing to a 50/50 split on this lifestyle. On my income, keeping up is draining my savings. We can either scale our shared expenses to fit my budget, or split fixed costs proportionally to what we each earn." A caring partner will want to know immediately.`,
        createdAt: daysAgo(2.1),
        helpfulVotes: 58,
        replies: [],
      },
      {
        id: 'resp-802',
        authorAlias: 'Stranger #837',
        text: `Proportional splitting (e.g. each paying the same percentage of your income into a joint account for rent and groceries) saved my relationship. 50/50 on vastly different incomes means one person lives comfortably and the other lives in quiet panic. That isn't equal.`,
        createdAt: daysAgo(1.9),
        helpfulVotes: 39,
        replies: [],
      },
    ],
  },
  {
    id: 'disc-relationships-silent-doubt',
    featured: false,
    isSample: true,
    category: 'relationships',
    title: 'My partner is genuinely kind and dependable, yet I keep wondering if something essential is missing.',
    excerpt:
      'There are no red flags, no fights, no cruelty. Just a quiet flatness I am afraid to name out loud because everyone says good partners are rare.',
    description: `There are no red flags, no fights, no cruelty. Just a quiet flatness I am afraid to name out loud because everyone says good partners are rare.

We have been together for three years. On every practical measure, we work well—we divide chores fairly, respect each other's families, and share similar values. Yet lately I feel like roommates who happen to share a calendar.

How do you know if a relationship just needs intentional effort and novelty again, versus realizing you aren't deeply compatible long-term?`,
    authorAlias: 'Stranger #165',
    createdAt: hoursAgo(6),
    views: 94,
    helpfulVotes: 15,
    tags: ['long-term', 'clarity', 'intimacy'],
    responses: [],
  },
  {
    id: 'disc-life-decisions-creative-pause',
    featured: false,
    isSample: true,
    category: 'life-decisions',
    title: 'For people who stepped away from a path you spent your whole twenties chasing—how did you rebuild identity?',
    excerpt:
      'I spent seven years trying to break into a competitive creative field. I am ready to pivot to something steadier, yet grieving the version of me that tried.',
    description: `I spent seven years trying to break into a competitive creative field. I am ready to pivot to something steadier, yet grieving the version of me that tried.

Nobody forced me out; I'm simply tired of the constant financial uncertainty and watching my peers build lives while I hustle for the next contract. Choosing stability feels mature, yet part of me whispers that I'm quitting right before things might have clicked.

If you made peace with letting go of an old dream, what helped you stop seeing it as a defeat?`,
    authorAlias: 'Stranger #691',
    createdAt: hoursAgo(4),
    views: 68,
    helpfulVotes: 12,
    tags: ['identity', 'pivot', 'letting-go'],
    responses: [],
  },
];
