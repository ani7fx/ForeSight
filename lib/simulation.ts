import {
  CampaignInput,
  SegmentMetrics,
  SegmentName,
  SegmentResult,
  SimulationResult,
  VariantComparisonResult,
} from "@/lib/types";

const segmentPreferences: Record<
  SegmentName,
  {
    favoredPlatforms: string[];
    preferredKeywords: string[];
    dislikedKeywords: string[];
    preferredCtas: string[];
    tone: "playful" | "practical" | "value" | "trusted" | "premium";
  }
> = {
  "Gen Z trend-driven shoppers": {
    favoredPlatforms: ["Instagram", "TikTok", "YouTube"],
    preferredKeywords: ["new", "drop", "trend", "viral", "fresh", "now"],
    dislikedKeywords: ["enterprise", "workflow", "premium pricing"],
    preferredCtas: ["shop now", "try it", "see more"],
    tone: "playful",
  },
  "Busy parents looking for convenience": {
    favoredPlatforms: ["Facebook", "Instagram", "Email"],
    preferredKeywords: ["fast", "easy", "save time", "family", "simple"],
    dislikedKeywords: ["complicated", "luxury", "exclusive"],
    preferredCtas: ["get started", "start your first week", "learn more"],
    tone: "practical",
  },
  "Budget-conscious students": {
    favoredPlatforms: ["TikTok", "Instagram", "YouTube"],
    preferredKeywords: ["free", "save", "budget", "deal", "student"],
    dislikedKeywords: ["premium", "exclusive", "enterprise"],
    preferredCtas: ["try free", "start free", "see pricing"],
    tone: "value",
  },
  "Health-conscious millennials": {
    favoredPlatforms: ["Instagram", "Email", "YouTube"],
    preferredKeywords: ["healthy", "wellness", "clean", "balanced", "better"],
    dislikedKeywords: ["cheap", "hack", "instant"],
    preferredCtas: ["learn more", "start now", "see how it works"],
    tone: "trusted",
  },
  "B2B decision-makers": {
    favoredPlatforms: ["LinkedIn", "Email", "YouTube"],
    preferredKeywords: ["roi", "efficiency", "clarity", "growth", "pipeline"],
    dislikedKeywords: ["viral", "cute", "trendy"],
    preferredCtas: ["book a demo", "book a live walkthrough", "see the platform"],
    tone: "trusted",
  },
  "Luxury-oriented professionals": {
    favoredPlatforms: ["Instagram", "LinkedIn", "YouTube"],
    preferredKeywords: ["premium", "elevated", "crafted", "exclusive", "designed"],
    dislikedKeywords: ["cheap", "basic", "budget"],
    preferredCtas: ["discover more", "explore the collection", "book a private demo"],
    tone: "premium",
  },
};

const clamp = (value: number, min = 0, max = 100) =>
  Math.max(min, Math.min(max, Math.round(value)));

const hashString = (value: string) =>
  value
    .toLowerCase()
    .split("")
    .reduce((acc, char, index) => acc + char.charCodeAt(0) * (index + 3), 0);

const countMatches = (text: string, keywords: string[]) => {
  const normalized = text.toLowerCase();
  return keywords.reduce(
    (count, keyword) => count + (normalized.includes(keyword.toLowerCase()) ? 1 : 0),
    0,
  );
};

const scoreHeadline = (headline: string) => {
  const words = headline.trim().split(/\s+/).filter(Boolean).length;
  let score = 62;
  if (words >= 3 && words <= 7) score += 12;
  if (headline.length <= 45) score += 8;
  if (headline.includes("?")) score -= 2;
  if (headline.includes("!")) score += 3;
  return score;
};

const scoreBody = (body: string) => {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  let score = 58;
  if (words >= 16 && words <= 32) score += 12;
  if (words > 45) score -= 10;
  if (body.toLowerCase().includes("because")) score += 4;
  return score;
};

const scoreCta = (cta: string) => {
  if (!cta.trim()) return 42;
  const normalized = cta.toLowerCase();
  let score = 58;
  if (normalized.split(/\s+/).length <= 5) score += 10;
  if (/(start|book|try|get|discover|explore|see)/.test(normalized)) score += 10;
  if (/(click here|submit|learn)/.test(normalized) && normalized.length < 10) score -= 5;
  return score;
};

const buildReactions = (
  segment: SegmentName,
  metrics: SegmentMetrics,
  campaign: CampaignInput,
) => {
  const preference = segmentPreferences[segment];
  const reactions: string[] = [];

  if (metrics.attention >= 75) {
    reactions.push(`"${campaign.headline}" feels scroll-stopping for me.`);
  } else {
    reactions.push("It is relevant, but the opening hook could be sharper.");
  }

  if (metrics.clickLikelihood >= 70) {
    reactions.push("I understand what to do next and would probably click through.");
  } else {
    reactions.push("I get the idea, but I would need a stronger reason to act.");
  }

  const toneReaction: Record<typeof preference.tone, string> = {
    playful: "The vibe feels current enough to fit my feed.",
    practical: "I like when the value is obvious right away.",
    value: "I notice quickly when the offer sounds worth it.",
    trusted: "Clear proof and clarity matter more to me than hype.",
    premium: "I respond better when the message feels elevated and polished.",
  };

  reactions.push(toneReaction[preference.tone]);
  return reactions.slice(0, 3);
};

const buildSegmentSummary = (segment: SegmentName, metrics: SegmentMetrics) => {
  if (metrics.overall >= 78) return `${segment} shows strong fit and likely responds to the current framing.`;
  if (metrics.overall >= 65) return `${segment} is moderately engaged, but the message still has friction.`;
  return `${segment} needs clearer positioning or a better-tailored angle to convert.`;
};

export function runSimulation(
  campaign: CampaignInput,
  selectedSegments: SegmentName[],
): SimulationResult {
  const combinedText = `${campaign.headline} ${campaign.bodyCopy} ${campaign.cta} ${campaign.targetAudience}`;
  const headlineBase = scoreHeadline(campaign.headline);
  const bodyBase = scoreBody(campaign.bodyCopy);
  const ctaBase = scoreCta(campaign.cta);

  const segments: SegmentResult[] = selectedSegments.map((segment) => {
    const preferences = segmentPreferences[segment];
    const seed = hashString(`${segment}-${campaign.platform}-${campaign.headline}-${campaign.bodyCopy}`);
    const positiveHits = countMatches(combinedText, preferences.preferredKeywords);
    const negativeHits = countMatches(combinedText, preferences.dislikedKeywords);
    const platformFit = preferences.favoredPlatforms.includes(campaign.platform) ? 10 : -6;
    const ctaFit = preferences.preferredCtas.some((item) =>
      campaign.cta.toLowerCase().includes(item.split(" ")[0]),
    )
      ? 8
      : campaign.cta
        ? 0
        : -4;
    const targetFit = campaign.targetAudience.toLowerCase().includes(segment.split(" ")[0].toLowerCase())
      ? 5
      : 0;
    const variation = (seed % 11) - 5;

    const attention = clamp(headlineBase + platformFit + positiveHits * 3 - negativeHits * 4 + variation);
    const engagement = clamp(bodyBase + platformFit + positiveHits * 4 - negativeHits * 3 + targetFit + variation);
    const clickLikelihood = clamp(ctaBase + ctaFit + positiveHits * 3 - negativeHits * 2 + variation);
    const purchaseConsideration = clamp(
      48 +
        Math.round(attention * 0.18 + engagement * 0.22 + clickLikelihood * 0.18) +
        positiveHits * 2 -
        negativeHits * 3,
    );
    const overall = clamp(
      attention * 0.28 + engagement * 0.3 + clickLikelihood * 0.2 + purchaseConsideration * 0.22,
    );

    const metrics = {
      attention,
      engagement,
      clickLikelihood,
      purchaseConsideration,
      overall,
    };

    return {
      segment,
      score: overall,
      metrics,
      reactions: buildReactions(segment, metrics, campaign),
      summary: buildSegmentSummary(segment, metrics),
    };
  });

  const averages = segments.reduce(
    (acc, segment) => {
      acc.attention += segment.metrics.attention;
      acc.engagement += segment.metrics.engagement;
      acc.clickLikelihood += segment.metrics.clickLikelihood;
      acc.purchaseConsideration += segment.metrics.purchaseConsideration;
      acc.overall += segment.metrics.overall;
      return acc;
    },
    { attention: 0, engagement: 0, clickLikelihood: 0, purchaseConsideration: 0, overall: 0 },
  );

  const count = segments.length || 1;
  const ranked = [...segments].sort((a, b) => b.score - a.score);
  const overallScore = clamp(averages.overall / count);
  const attentionScore = clamp(averages.attention / count);
  const engagementScore = clamp(averages.engagement / count);
  const clickLikelihood = clamp(averages.clickLikelihood / count);
  const purchaseConsideration = clamp(averages.purchaseConsideration / count);

  const strongestSignal =
    attentionScore > engagementScore
      ? "Strong hook, but message clarity is weaker deeper in the funnel."
      : "The message lands better after the first glance than in the opening hook.";
  const audienceSignal =
    ranked[0]?.segment === "Gen Z trend-driven shoppers" || ranked[0]?.segment === "Budget-conscious students"
      ? "Likely to perform better with younger audiences."
      : "Likely to resonate more with higher-intent or practical audiences.";
  const ctaSignal = campaign.cta.trim()
    ? clickLikelihood >= 70
      ? "CTA is clear and action-oriented."
      : "CTA is too generic for the current promise."
    : "Missing CTA lowers expected click intent.";

  const insights = [
    `${ranked[0]?.segment ?? "Top segment"} responds best to the platform-message fit.`,
    attentionScore >= 75
      ? "The headline is concise and likely to stop the scroll."
      : "The headline is serviceable, but it lacks punch for crowded feeds.",
    purchaseConsideration >= 70
      ? "The value proposition feels believable enough to drive consideration."
      : "Interest is present, but the leap from awareness to intent remains weak.",
  ];

  const weakestSegment = ranked.at(-1)?.segment ?? selectedSegments[0];
  const improvements = [
    clickLikelihood >= 70
      ? "Test a more benefit-led CTA for even sharper conversion intent."
      : "Swap in a more specific CTA tied to the outcome you promise.",
    engagementScore >= 72
      ? "Add one short proof point or credibility cue to strengthen trust."
      : "Tighten the body copy so the primary benefit lands in the first sentence.",
    weakestSegment
      ? `Consider tailoring a separate variant for ${weakestSegment.toLowerCase()}.`
      : "Create one segment-specific variant to improve audience fit.",
  ];

  const whyThisScore = [
    `Headline length and punch contributed most to the ${attentionScore} attention score.`,
    `Platform-to-segment alignment drove engagement up or down across the selected personas.`,
    `CTA specificity and value clarity shaped the ${clickLikelihood} click-likelihood prediction.`,
  ];

  return {
    overallScore,
    confidence: selectedSegments.length >= 3 ? "High" : "Moderate",
    attentionScore,
    engagementScore,
    clickLikelihood,
    purchaseConsideration,
    bestSegment: ranked[0]?.segment ?? selectedSegments[0],
    weakestSegment,
    insights,
    improvements,
    comparisonCard: [strongestSignal, audienceSignal, ctaSignal],
    whyThisScore,
    segments,
  };
}

export function compareVariants(
  variantA: string,
  variantB: string,
  selectedSegments: SegmentName[],
): VariantComparisonResult {
  const buildScore = (variant: string, segment: SegmentName) => {
    const preferences = segmentPreferences[segment];
    const hits = countMatches(variant, preferences.preferredKeywords);
    const misses = countMatches(variant, preferences.dislikedKeywords);
    return clamp(
      56 +
        (variant.length < 80 ? 12 : 2) +
        hits * 7 -
        misses * 6 +
        ((hashString(`${segment}-${variant}`) % 9) - 4),
    );
  };

  const bySegment = selectedSegments.map((segment) => {
    const a = buildScore(variantA.toLowerCase(), segment);
    const b = buildScore(variantB.toLowerCase(), segment);
    return {
      segment,
      a,
      b,
      winner: a === b ? "Tie" : a > b ? "A" : "B",
    } as const;
  });

  const avgA = clamp(bySegment.reduce((sum, item) => sum + item.a, 0) / (bySegment.length || 1));
  const avgB = clamp(bySegment.reduce((sum, item) => sum + item.b, 0) / (bySegment.length || 1));
  const winner = avgA === avgB ? "Tie" : avgA > avgB ? "A" : "B";

  return {
    winner,
    summary:
      winner === "Tie"
        ? "Both variants perform similarly, so segment-specific rollout is the better lever."
        : `Variant ${winner} wins overall because it aligns more closely with the selected segment motivations.`,
    overall: [
      { label: "Message fit", a: avgA, b: avgB },
      { label: "Hook strength", a: clamp(avgA + 3), b: clamp(avgB + 3) },
      { label: "Clarity", a: clamp(avgA - 4), b: clamp(avgB - 4) },
    ],
    bySegment,
  };
}
