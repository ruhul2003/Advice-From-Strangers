export const CATEGORIES = [
  {
    id: 'relationships',
    name: 'Relationships',
    shortLabel: 'Relationships',
    icon: 'Heart',
    description: 'Unspoken feelings, commitment, trust, and navigating love with honesty.',
    promptIdeas: ['Long-distance doubts', 'Confessing feelings', 'Rebuilding trust'],
  },
  {
    id: 'family',
    name: 'Family',
    shortLabel: 'Family',
    icon: 'Home',
    description: 'Setting boundaries, caring for aging parents, and generational differences.',
    promptIdeas: ['Family expectations', 'Holiday tension', 'Supporting siblings'],
  },
  {
    id: 'career',
    name: 'Career',
    shortLabel: 'Career',
    icon: 'Briefcase',
    description: 'Work burnout, leaving a stable job, difficult managers, and finding purpose.',
    promptIdeas: ['Switching industries', 'Salary vs. peace', 'Imposter syndrome'],
  },
  {
    id: 'education',
    name: 'Education',
    shortLabel: 'Education',
    icon: 'GraduationCap',
    description: 'Choosing a major, graduate school doubts, burnout, and changing direction.',
    promptIdeas: ['Dropping a degree', 'Returning to school', 'Academic pressure'],
  },
  {
    id: 'mental-wellbeing',
    name: 'Mental Wellbeing',
    shortLabel: 'Mental Health',
    icon: 'Sun',
    description: 'Quiet loneliness, overthinking, grief, and finding steady ground again.',
    promptIdeas: ['Feeling stuck', 'Asking for help', 'Managing burnout'],
  },
  {
    id: 'friendship',
    name: 'Friendship',
    shortLabel: 'Friendship',
    icon: 'Users',
    description: 'Outgrowing close friends, one-sided effort, and making real connections.',
    promptIdeas: ['Drifting apart', 'Honest conversations', 'Adult friendships'],
  },
  {
    id: 'life-decisions',
    name: 'Life Decisions',
    shortLabel: 'Personal Growth',
    icon: 'Compass',
    description: 'Moving cities, starting over in your 30s, and choosing the unfamiliar path.',
    promptIdeas: ['Relocating alone', 'Big crossroads', 'Letting go of fear'],
  },
  {
    id: 'money',
    name: 'Money & Finance',
    shortLabel: 'Money & Finance',
    icon: 'Wallet',
    description: 'Financial anxiety, splitting costs fairly, debt, and redefining enough.',
    promptIdeas: ['Lending to family', 'Lifestyle creep', 'Starting from zero'],
  },
];

export const CATEGORY_MAP = CATEGORIES.reduce((acc, cat) => {
  acc[cat.id] = cat;
  return acc;
}, {});
