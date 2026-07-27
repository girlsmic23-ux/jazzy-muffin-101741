import { Platform, Tone } from '../types';

export interface PresetSample {
  id: string;
  label: string;
  iconName: string;
  topic: string;
  details: string;
  platform: Platform;
  tone: Tone;
  targetAudience: string;
}

export const PRESET_SAMPLES: PresetSample[] = [
  {
    id: 'tech-review',
    label: 'Tech Review',
    iconName: 'Smartphone',
    topic: 'iPhone 16 Pro Max Camera Review after 30 Days',
    details: 'Testing the 5x optical zoom, 4K 120fps video recording, battery life performance in daily usage, and comparing low light photos against Samsung S24 Ultra. Includes camera tips and pros & cons.',
    platform: 'youtube',
    tone: 'viral',
    targetAudience: 'Tech enthusiasts, smartphone buyers, photographers',
  },
  {
    id: 'coding-tutorial',
    label: 'Coding & AI',
    iconName: 'Code',
    topic: 'Build an AI Agent in 15 Minutes with Python & Gemini API',
    details: 'Step-by-step tutorial showing developers how to install the new @google/genai SDK, set up function calling, and deploy an automated web research agent. Source code included in Github.',
    platform: 'youtube',
    tone: 'educational',
    targetAudience: 'Software engineers, computer science students, AI builders',
  },
  {
    id: 'fitness-workout',
    label: 'Fitness & Health',
    iconName: 'Dumbbell',
    topic: '10-Min Morning Full Body Workout (No Equipment Needed)',
    details: 'High intensity home workout routine targeting core, legs, and upper body. No dumbbells or gym required. Perfect for busy professionals wanting to burn calories fast.',
    platform: 'shorts',
    tone: 'high_energy',
    targetAudience: 'Beginner exercisers, busy workers, home workout fans',
  },
  {
    id: 'finance-crypto',
    label: 'Finance & Investing',
    iconName: 'TrendingUp',
    topic: '5 Money Mistakes to Avoid in Your 20s (Financial Freedom Guide)',
    details: 'Explaining compound interest, index fund investing, emergency funds, credit card debt traps, and budgeting strategies with realistic numbers and actionable money advice.',
    platform: 'youtube',
    tone: 'storytelling',
    targetAudience: 'Young adults, university students, early career professionals',
  },
  {
    id: 'cooking-recipe',
    label: 'Food & Cooking',
    iconName: 'Utensils',
    topic: 'Creamy Garlic Butter Pasta in 12 Minutes (One Pan Meal)',
    details: 'Quick gourmet pasta recipe using simple kitchen ingredients: parmesan, heavy cream, garlic, parsley, and fettuccine. Easy weeknight dinner hack.',
    platform: 'tiktok',
    tone: 'viral',
    targetAudience: 'Home cooks, students, busy parents, food lovers',
  }
];
