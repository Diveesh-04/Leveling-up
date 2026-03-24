export type LevelUpTaskDefinition = {
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  xp_reward: number;
};

// Predefined questline based on your Level-Up System guide
export const LEVEL_UP_TASKS: LevelUpTaskDefinition[] = [
  // 🏋 PHYSICAL LEVEL (Body Stats Upgrade)
  {
    title: '8,000–10,000 steps',
    description: 'Hit at least 8k–10k steps today.',
    category: 'Physical Level',
    priority: 'medium',
    xp_reward: 10,
  },
  {
    title: 'Drink 3–4L water',
    description: 'Stay hydrated with 3–4 liters of water.',
    category: 'Physical Level',
    priority: 'medium',
    xp_reward: 10,
  },
  {
    title: 'Sleep 7+ hours',
    description: 'Get at least 7 hours of quality sleep.',
    category: 'Physical Level',
    priority: 'high',
    xp_reward: 10,
  },
  {
    title: 'Eat 100g+ protein',
    description: 'Hit your protein goal to move toward 70kg lean.',
    category: 'Physical Level',
    priority: 'high',
    xp_reward: 10,
  },
  {
    title: '10 min stretching/mobility',
    description: 'Do mobility or stretching for at least 10 minutes.',
    category: 'Physical Level',
    priority: 'low',
    xp_reward: 10,
  },
  {
    title: 'Progressive overload workout',
    description: 'Gym session with logged weights and progressive overload.',
    category: 'Physical Level',
    priority: 'high',
    xp_reward: 20,
  },
  {
    title: 'Compound lifts session',
    description: 'Focus on squats, deadlifts, bench press, pull-ups, and overhead press.',
    category: 'Physical Level',
    priority: 'high',
    xp_reward: 20,
  },
  {
    title: '5 min cold shower after workout',
    description: 'Finish your workout with a 5-minute cold shower for mental toughness.',
    category: 'Physical Level',
    priority: 'medium',
    xp_reward: 15,
  },
  {
    title: 'Weekly boss fight: increase at least one lift',
    description: 'Increase the weight on at least one main lift this week.',
    category: 'Physical Level (Weekly)',
    priority: 'urgent',
    xp_reward: 40,
  },
  {
    title: 'Weekly weigh-in: track body weight',
    description: 'Track your body weight and move toward 70kg lean.',
    category: 'Physical Level (Weekly)',
    priority: 'medium',
    xp_reward: 20,
  },

  // 🧠 INTELLIGENCE LEVEL (High IQ System)
  {
    title: '30 min deep reading',
    description: 'Read non-fiction deeply for at least 30 minutes.',
    category: 'Intelligence Level',
    priority: 'medium',
    xp_reward: 15,
  },
  {
    title: '20 min problem solving',
    description: 'Do math, logic, or coding problems for 20 minutes.',
    category: 'Intelligence Level',
    priority: 'high',
    xp_reward: 15,
  },
  {
    title: 'Learn 5 new English words',
    description: 'Learn and review 5 new English words (IELTS 8.0 target).',
    category: 'Intelligence Level',
    priority: 'medium',
    xp_reward: 10,
  },
  {
    title: 'Write 1 paragraph',
    description: 'Write one clear paragraph to improve thinking and communication.',
    category: 'Intelligence Level',
    priority: 'medium',
    xp_reward: 10,
  },
  {
    title: 'Weekly: solve 20+ coding problems',
    description: 'Complete at least 20 easy/medium coding problems this week.',
    category: 'Intelligence Level (Weekly)',
    priority: 'high',
    xp_reward: 50,
  },
  {
    title: 'Weekly: watch 1 deep tech lecture',
    description: 'Watch one deep lecture on AI, cybersecurity, or cloud.',
    category: 'Intelligence Level (Weekly)',
    priority: 'medium',
    xp_reward: 30,
  },
  {
    title: 'Teach someone what you learned',
    description: 'Explain a concept you learned to someone else.',
    category: 'Intelligence Level',
    priority: 'high',
    xp_reward: 20,
  },

  // 🧘 MENTAL TOUGHNESS LEVEL
  {
    title: 'Wake up at 5:00 AM',
    description: 'Wake up at 5:00 AM, no excuses.',
    category: 'Mental Toughness',
    priority: 'urgent',
    xp_reward: 20,
  },
  {
    title: 'No phone for first 60 minutes',
    description: 'Avoid your phone for the first hour of the day.',
    category: 'Mental Toughness',
    priority: 'high',
    xp_reward: 15,
  },
  {
    title: '10 min meditation',
    description: 'Sit and meditate for at least 10 minutes.',
    category: 'Mental Toughness',
    priority: 'medium',
    xp_reward: 15,
  },
  {
    title: 'No smoking day',
    description: 'Stay 100% smoke-free today.',
    category: 'Mental Toughness',
    priority: 'urgent',
    xp_reward: 30,
  },

  // Dopamine control
  {
    title: 'No random scrolling',
    description: 'Avoid mindless scrolling and dopamine traps.',
    category: 'Mental Toughness',
    priority: 'high',
    xp_reward: 15,
  },
  {
    title: 'No junk content',
    description: 'Avoid useless content; consume only high-quality input.',
    category: 'Mental Toughness',
    priority: 'medium',
    xp_reward: 15,
  },
  {
    title: 'Social media ≤ 30 min',
    description: 'Keep total social media usage under 30 minutes.',
    category: 'Mental Toughness',
    priority: 'medium',
    xp_reward: 15,
  },

  // 💰 SKILL & MONEY LEVEL (Developer / Hacker Mode)
  {
    title: '1 hour React/TypeScript',
    description: 'Code or study React and TypeScript for at least 1 hour.',
    category: 'Skill & Money',
    priority: 'high',
    xp_reward: 20,
  },
  {
    title: '1 hour backend (Django REST)',
    description: 'Build or study backend with Django REST for at least 1 hour.',
    category: 'Skill & Money',
    priority: 'high',
    xp_reward: 20,
  },
  {
    title: 'Build 1 small feature',
    description: 'Implement a small feature in one of your projects.',
    category: 'Skill & Money',
    priority: 'high',
    xp_reward: 25,
  },
  {
    title: 'Push code to GitHub',
    description: 'Push at least one commit with real progress to GitHub.',
    category: 'Skill & Money',
    priority: 'medium',
    xp_reward: 20,
  },
  {
    title: 'Weekly: deploy 1 feature',
    description: 'Ship a feature to production or a live demo this week.',
    category: 'Skill & Money (Weekly)',
    priority: 'high',
    xp_reward: 40,
  },
  {
    title: 'Weekly: study 1 cybersecurity concept',
    description: 'Deep dive into one concrete cybersecurity topic this week.',
    category: 'Skill & Money (Weekly)',
    priority: 'medium',
    xp_reward: 30,
  },
  {
    title: 'Weekly: improve 1 resume section',
    description: 'Refine or improve at least one part of your resume.',
    category: 'Skill & Money (Weekly)',
    priority: 'medium',
    xp_reward: 25,
  },

  // 📈 SOCIAL LEVEL
  {
    title: 'Speak confidently today',
    description: 'Have at least one interaction where you speak clearly and confidently.',
    category: 'Social Level',
    priority: 'medium',
    xp_reward: 10,
  },
  {
    title: 'Maintain eye contact',
    description: 'Practice strong eye contact in your interactions.',
    category: 'Social Level',
    priority: 'medium',
    xp_reward: 10,
  },
  {
    title: 'Improve posture',
    description: 'Stay aware of and correct your posture throughout the day.',
    category: 'Social Level',
    priority: 'low',
    xp_reward: 10,
  },
  {
    title: 'Read aloud 10 minutes',
    description: 'Read out loud for 10 minutes to boost speaking and IELTS skills.',
    category: 'Social Level',
    priority: 'medium',
    xp_reward: 15,
  },

  // ⚔ ELITE MODE (Optional Hard Mode)
  {
    title: 'Elite Mode: one clean meal only',
    description: 'Eat only one clean, high-quality meal today.',
    category: 'Elite Mode',
    priority: 'urgent',
    xp_reward: 35,
  },
  {
    title: 'Elite Mode: no sugar',
    description: 'Zero sugar intake for the entire day.',
    category: 'Elite Mode',
    priority: 'urgent',
    xp_reward: 30,
  },
  {
    title: 'Elite Mode: +30 min extra study',
    description: 'Do an extra 30 minutes of focused study beyond your normal routine.',
    category: 'Elite Mode',
    priority: 'high',
    xp_reward: 25,
  },
  {
    title: 'Elite Mode: weekly digital detox',
    description: 'Take a deep digital detox block this week (no social, no junk content).',
    category: 'Elite Mode (Weekly)',
    priority: 'high',
    xp_reward: 40,
  },
];

