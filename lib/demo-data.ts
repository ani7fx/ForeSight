import { CampaignInput, SegmentName } from "@/lib/types";

export const demoCampaigns: Array<{
  label: string;
  campaign: CampaignInput;
  segments: SegmentName[];
}> = [
  {
    label: "Smart meal prep launch",
    campaign: {
      campaignName: "Weeknight Win",
      productName: "PrepPulse",
      targetAudience: "Time-poor households who want healthier dinners",
      platform: "Instagram",
      headline: "Dinner handled in 10 minutes.",
      bodyCopy:
        "PrepPulse delivers pre-portioned ingredients and fast recipes so busy families can eat well without the usual evening scramble.",
      cta: "Start your first week",
    },
    segments: [
      "Busy parents looking for convenience",
      "Health-conscious millennials",
      "Budget-conscious students",
    ],
  },
  {
    label: "B2B workflow tool",
    campaign: {
      campaignName: "Pipeline Clarity",
      productName: "FlowLedger",
      targetAudience: "Ops and revenue teams at growing B2B companies",
      platform: "LinkedIn",
      headline: "See every deal risk before it slows revenue.",
      bodyCopy:
        "FlowLedger gives go-to-market leaders one live view of bottlenecks, forecast gaps, and next-best actions across the pipeline.",
      cta: "Book a live walkthrough",
    },
    segments: [
      "B2B decision-makers",
      "Luxury-oriented professionals",
      "Health-conscious millennials",
    ],
  },
  {
    label: "Campus finance app",
    campaign: {
      campaignName: "Money Without Guesswork",
      productName: "SplitWiseUp",
      targetAudience: "Students juggling rent, food, and social spend",
      platform: "TikTok",
      headline: "Stop wondering where your money went.",
      bodyCopy:
        "SplitWiseUp turns messy spending into simple weekly plans, instant alerts, and money streaks that actually feel motivating.",
      cta: "Try the free planner",
    },
    segments: [
      "Budget-conscious students",
      "Gen Z trend-driven shoppers",
      "Busy parents looking for convenience",
    ],
  },
];
