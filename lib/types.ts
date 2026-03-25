export const PLATFORM_OPTIONS = [
  "Instagram",
  "TikTok",
  "Facebook",
  "YouTube",
  "Email",
  "LinkedIn",
] as const;

export const SEGMENT_OPTIONS = [
  "Gen Z trend-driven shoppers",
  "Busy parents looking for convenience",
  "Budget-conscious students",
  "Health-conscious millennials",
  "B2B decision-makers",
  "Luxury-oriented professionals",
] as const;

export type Platform = (typeof PLATFORM_OPTIONS)[number];
export type SegmentName = (typeof SEGMENT_OPTIONS)[number];

export type CampaignInput = {
  campaignName: string;
  productName: string;
  targetAudience: string;
  platform: Platform;
  headline: string;
  bodyCopy: string;
  cta: string;
};

export type SegmentMetrics = {
  attention: number;
  engagement: number;
  clickLikelihood: number;
  purchaseConsideration: number;
  overall: number;
};

export type SegmentResult = {
  segment: SegmentName;
  score: number;
  metrics: SegmentMetrics;
  reactions: string[];
  summary: string;
};

export type SimulationResult = {
  overallScore: number;
  confidence: "Moderate" | "High";
  attentionScore: number;
  engagementScore: number;
  clickLikelihood: number;
  purchaseConsideration: number;
  bestSegment: SegmentName;
  weakestSegment: SegmentName;
  insights: string[];
  improvements: string[];
  comparisonCard: string[];
  whyThisScore: string[];
  segments: SegmentResult[];
};

export type VariantComparisonResult = {
  winner: "A" | "B" | "Tie";
  summary: string;
  overall: {
    label: string;
    a: number;
    b: number;
  }[];
  bySegment: {
    segment: SegmentName;
    a: number;
    b: number;
    winner: "A" | "B" | "Tie";
  }[];
};
