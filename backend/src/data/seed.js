export const CATEGORIES = [
  {
    id: 'relationships',
    name: 'Relationships',
    shortLabel: 'Relationships',
    description: 'Unspoken feelings, commitment, trust, and navigating love with honesty.',
  },
  {
    id: 'family',
    name: 'Family',
    shortLabel: 'Family',
    description: 'Setting boundaries, caring for aging parents, and generational differences.',
  },
  {
    id: 'career',
    name: 'Career',
    shortLabel: 'Career',
    description: 'Work burnout, leaving a stable job, difficult managers, and finding purpose.',
  },
  {
    id: 'education',
    name: 'Education',
    shortLabel: 'Education',
    description: 'Choosing a major, graduate school doubts, burnout, and changing direction.',
  },
  {
    id: 'mental-wellbeing',
    name: 'Mental Wellbeing',
    shortLabel: 'Mental Health',
    description: 'Quiet loneliness, overthinking, grief, and finding steady ground again.',
  },
  {
    id: 'friendship',
    name: 'Friendship',
    shortLabel: 'Friendship',
    description: 'Outgrowing close friends, one-sided effort, and making real connections.',
  },
  {
    id: 'life-decisions',
    name: 'Life Decisions',
    shortLabel: 'Personal Growth',
    description: 'Moving cities, starting over in your 30s, and choosing the unfamiliar path.',
  },
  {
    id: 'money',
    name: 'Money & Finance',
    shortLabel: 'Money & Finance',
    description: 'Financial anxiety, splitting costs fairly, debt, and redefining enough.',
  },
];

const hoursAgo = (h) => new Date(Date.now() - h * 3600 * 1000).toISOString();

export const SEED_DISCUSSIONS = [
  {
    id: 'disc-best-friend-feelings',
    featured: true,
    category: 'relationships',
    title: 'Should I tell my best friend that I have feelings for her?',
    excerpt:
      "We have been friends for almost four years. Recently, I started seeing her differently. I'm scared that telling her might ruin our friendship. What should I do?",
    description:
      "We have been friends for almost four years. Recently, I started seeing her differently. I'm scared that telling her might ruin our friendship. What should I do?\n\nWe talk almost every evening—mostly small things about work, books we're reading, or random errands. Nothing dramatic changed, except a few months ago I realized I look forward to hearing from her more than anyone else in my life.",
    authorAlias: 'Anonymous',
    createdAt: hoursAgo(2),
    views: 128,
    helpfulVotes: 46,
    tags: ['friendship-to-love', 'vulnerability', 'honesty'],
    responses: [
      {
        id: 'resp-101',
        authorAlias: 'Stranger #284',
        text: 'How you say it matters far more than whether you say it. Be calm, remove pressure, and let her know you value the friendship above all.',
        createdAt: hoursAgo(1.5),
        helpfulVotes: 31,
        replies: [],
      },
    ],
  },
];
