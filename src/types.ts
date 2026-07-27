export type Platform = 'youtube' | 'shorts' | 'tiktok' | 'reels' | 'linkedin' | 'x';

export type Tone = 'viral' | 'professional' | 'educational' | 'high_energy' | 'storytelling' | 'clickbait';

export interface TitleOption {
  title: string;
  type: 'High CTR' | 'Keyword Heavy' | 'Curiosity Hook' | 'Short & Punchy' | 'Question Format';
  characterCount: number;
  score: number;
  explanation: string;
}

export interface TimestampChapter {
  time: string;
  label: string;
}

export interface DescriptionData {
  hook: string;
  summary: string;
  timestamps?: TimestampChapter[];
  callToAction: string;
  hashtags: string[];
  fullFormattedText: string;
}

export interface TagsData {
  primary: string[];
  secondary: string[];
  longtail: string[];
  commaSeparatedList: string;
  totalCharacterCount: number;
}

export interface ThumbnailIdea {
  concept: string;
  textOverlay: string;
  visualElements: string;
  colorPalette: string[];
  aiImagePrompt: string;
}

export interface SeoAnalysis {
  seoScore: number;
  readabilityScore: number;
  searchIntent: string;
  keyRecommendations: string[];
  bestPostingTimeTip: string;
  targetKeywords: string[];
}

export interface SeoGenerationResult {
  id?: string;
  createdAt?: string;
  topic: string;
  platform: Platform;
  tone: Tone;
  titles: TitleOption[];
  description: DescriptionData;
  tags: TagsData;
  hashtags: string[];
  thumbnailIdeas: ThumbnailIdea[];
  seoAnalysis: SeoAnalysis;
  viralHooks: string[];
}

export interface GenerateSeoRequest {
  topic: string;
  details: string;
  platform: Platform;
  tone: Tone;
  targetAudience?: string;
  language?: string;
  includeTimestamps?: boolean;
}
