"use client";

import { ChangeEvent, ReactNode, useMemo, useState } from "react";
import {
  BarChart3,
  BrainCircuit,
  ChevronDown,
  Download,
  ImagePlus,
  Sparkles,
  Target,
  Trophy,
  WandSparkles,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SectionCard, ProgressBar, ScorePill } from "@/components/ui";
import { demoCampaigns } from "@/lib/demo-data";
import { compareVariants, runSimulation } from "@/lib/simulation";
import { CampaignInput, PLATFORM_OPTIONS, SEGMENT_OPTIONS, SegmentName, SimulationResult } from "@/lib/types";

const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-100";

const defaultCampaign: CampaignInput = {
  campaignName: "",
  productName: "",
  targetAudience: "",
  platform: "Instagram",
  headline: "",
  bodyCopy: "",
  cta: "",
};

const defaultSegments: SegmentName[] = [
  "Gen Z trend-driven shoppers",
  "Busy parents looking for convenience",
];

const segmentDisplayNames: Record<SegmentName, string> = {
  "Gen Z trend-driven shoppers": "Gen Z shoppers",
  "Busy parents looking for convenience": "Busy parents",
  "Budget-conscious students": "Budget students",
  "Health-conscious millennials": "Health millennials",
  "B2B decision-makers": "B2B decision-makers",
  "Luxury-oriented professionals": "Luxury professionals",
};

export default function HomePage() {
  const [campaign, setCampaign] = useState<CampaignInput>(defaultCampaign);
  const [selectedSegments, setSelectedSegments] = useState<SegmentName[]>(defaultSegments);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [variantA, setVariantA] = useState("Dinner handled in 10 minutes.");
  const [variantB, setVariantB] = useState("Healthy meals without the weekday scramble.");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showWhy, setShowWhy] = useState(false);

  const comparison = useMemo(
    () => compareVariants(variantA, variantB, selectedSegments),
    [selectedSegments, variantA, variantB],
  );

  const applySample = (index = 0) => {
    const sample = demoCampaigns[index];
    setCampaign(sample.campaign);
    setSelectedSegments(sample.segments);
    setResult(runSimulation(sample.campaign, sample.segments));
    setVariantA(sample.campaign.headline);
    setVariantB(`${sample.campaign.headline} ${sample.campaign.cta}`.trim());
    setImagePreview(null);
  };

  const toggleSegment = (segment: SegmentName) => {
    setSelectedSegments((current) => {
      if (current.includes(segment)) {
        return current.length > 2 ? current.filter((item) => item !== segment) : current;
      }
      return current.length >= 4 ? current : [...current, segment];
    });
  };

  const updateField = <K extends keyof CampaignInput>(key: K, value: CampaignInput[K]) => {
    setCampaign((current) => ({ ...current, [key]: value }));
  };

  const runCurrentSimulation = () => {
    setResult(runSimulation(campaign, selectedSegments));
  };

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const exportJson = () => {
    if (!result) return;
    const payload = {
      campaign,
      selectedSegments,
      result,
      comparison,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${campaign.campaignName || "foresight-simulation"}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const isReady =
    campaign.campaignName &&
    campaign.productName &&
    campaign.targetAudience &&
    campaign.headline &&
    campaign.bodyCopy;

  const metricsData = result
    ? [
        { metric: "Attention", value: result.attentionScore },
        { metric: "Engagement", value: result.engagementScore },
        { metric: "Clicks", value: result.clickLikelihood },
        { metric: "Consideration", value: result.purchaseConsideration },
      ]
    : [];

  return (
    <main className="min-h-screen bg-grain">
      <div className="mx-auto max-w-[1800px] px-4 py-8 sm:px-6 lg:px-10 2xl:px-14">
        <section className="relative overflow-hidden rounded-[32px] border border-white/60 bg-slate-950 px-6 py-10 text-white shadow-soft sm:px-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.22),transparent_28%),radial-gradient(circle_at_85%_15%,rgba(45,212,191,0.18),transparent_22%)]" />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-100">
                <BrainCircuit className="h-4 w-4 text-cyan-300" />
                Pre-launch simulation layer for marketing teams
              </div>
              <div className="space-y-4">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
                  Simulate audience reactions before you spend real ad budget.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-300">
                  ForeSight helps teams pressure-test messaging, creatives, and segment fit with synthetic personas before launch.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => applySample(0)}
                  className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                >
                  Sample Demo Data
                </button>
                <button
                  type="button"
                  onClick={runCurrentSimulation}
                  disabled={!isReady}
                  className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Run Simulation
                </button>
              </div>
            </div>

            <div className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-300">Positioning</p>
                <span className="rounded-full bg-teal-400/15 px-3 py-1 text-xs font-semibold text-teal-200">
                  Decision-support, not replacement testing
                </span>
              </div>
              <p className="text-sm leading-7 text-slate-200">
                Use synthetic audience simulations to identify weak hooks, segment mismatches, and messaging opportunities before live A/B tests.
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                <MiniCard label="Core promise" value="Faster creative decisions" />
                <MiniCard label="Demo strength" value="Believable end-to-end UX" />
                <MiniCard label="Prototype logic" value="Explainable local heuristics" />
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-8 xl:grid-cols-[0.78fr_1.22fr]">
          <SectionCard>
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-700">Campaign input</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-950">Build a believable test campaign</h2>
              </div>
              <div className="hidden gap-2 sm:flex">
                {demoCampaigns.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => applySample(index)}
                    className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Campaign name">
                <input className={inputClass} value={campaign.campaignName} onChange={(e) => updateField("campaignName", e.target.value)} placeholder="Spring Launch Pulse" />
              </Field>
              <Field label="Product / service">
                <input className={inputClass} value={campaign.productName} onChange={(e) => updateField("productName", e.target.value)} placeholder="PrepPulse Meal Kits" />
              </Field>
              <Field label="Target audience">
                <input className={inputClass} value={campaign.targetAudience} onChange={(e) => updateField("targetAudience", e.target.value)} placeholder="Busy households who want healthier dinners" />
              </Field>
              <Field label="Platform">
                <select className={inputClass} value={campaign.platform} onChange={(e) => updateField("platform", e.target.value as CampaignInput["platform"])}>
                  {PLATFORM_OPTIONS.map((platform) => (
                    <option key={platform} value={platform}>
                      {platform}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Ad headline" className="md:col-span-2">
                <input className={inputClass} value={campaign.headline} onChange={(e) => updateField("headline", e.target.value)} placeholder="Dinner handled in 10 minutes." />
              </Field>
              <Field label="Ad body copy" className="md:col-span-2">
                <textarea className={`${inputClass} min-h-32 resize-y`} value={campaign.bodyCopy} onChange={(e) => updateField("bodyCopy", e.target.value)} placeholder="Describe the value proposition, tone, and why someone should care." />
              </Field>
              <Field label="CTA">
                <input className={inputClass} value={campaign.cta} onChange={(e) => updateField("cta", e.target.value)} placeholder="Start your first week" />
              </Field>
              <Field label="Image creative" hint="Local preview only">
                <label className={`${inputClass} flex cursor-pointer items-center gap-3`}>
                  <ImagePlus className="h-4 w-4 text-blue-700" />
                  <span className="text-slate-600">Upload creative</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </label>
              </Field>
            </div>

            {imagePreview ? (
              <div className="mt-4 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
                <img src={imagePreview} alt="Campaign creative preview" className="h-60 w-full object-cover" />
              </div>
            ) : null}

            <div className="mt-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-700">Synthetic audiences</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-950">Choose 2 to 4 personas</h3>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                  {selectedSegments.length}/4 selected
                </span>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {SEGMENT_OPTIONS.map((segment) => {
                  const active = selectedSegments.includes(segment);
                  return (
                    <button
                      key={segment}
                      type="button"
                      onClick={() => toggleSegment(segment)}
                      className={`rounded-2xl border p-4 text-left transition ${active ? "border-blue-300 bg-blue-50" : "border-slate-200 bg-white hover:border-slate-300"}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-medium text-slate-900">{segment}</span>
                        <span className={`h-3 w-3 rounded-full ${active ? "bg-blue-600" : "bg-slate-200"}`} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={runCurrentSimulation}
                disabled={!isReady}
                className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Sparkles className="h-4 w-4" />
                Run Simulation
              </button>
              <button
                type="button"
                onClick={() => applySample(0)}
                className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
              >
                Sample Demo Data
              </button>
            </div>
          </SectionCard>
          <div className="space-y-8">
            <SectionCard className="overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-700">Simulation output</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950">Executive-ready readout</h2>
                </div>
                {result ? (
                  <button
                    type="button"
                    onClick={exportJson}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
                  >
                    <Download className="h-4 w-4" />
                    Export JSON
                  </button>
                ) : null}
              </div>

              {result ? (
                <div className="mt-6 space-y-6">
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <ScorePill label="Campaign score" value={result.overallScore} tone="blue" />
                    <ScorePill label="Confidence" value={result.confidence} tone="gold" />
                    <ScorePill label="Best segment" value={segmentDisplayNames[result.bestSegment]} tone="teal" />
                    <ScorePill label="Weakest segment" value={segmentDisplayNames[result.weakestSegment]} />
                  </div>

                  <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                      <div className="mb-4 flex items-center gap-2">
                        <Target className="h-4 w-4 text-blue-700" />
                        <p className="font-semibold text-slate-900">Core metrics</p>
                      </div>
                      <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart data={metricsData} outerRadius="72%">
                            <PolarGrid stroke="#dbeafe" />
                            <PolarAngleAxis dataKey="metric" tick={{ fill: "#334155", fontSize: 12 }} />
                            <Radar dataKey="value" stroke="#155eef" fill="#155eef" fillOpacity={0.28} />
                            <Tooltip />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <ProgressBar label="Predicted attention" value={result.attentionScore} />
                      <ProgressBar label="Predicted engagement" value={result.engagementScore} />
                      <ProgressBar label="Predicted click likelihood" value={result.clickLikelihood} />
                      <ProgressBar label="Predicted purchase consideration" value={result.purchaseConsideration} />
                      <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-950 to-slate-800 p-5 text-white">
                        <div className="flex items-center gap-2 text-cyan-200">
                          <Trophy className="h-4 w-4" />
                          Comparison card
                        </div>
                        <div className="mt-4 space-y-3 text-sm leading-7 text-slate-200">
                          {result.comparisonCard.map((item) => (
                            <p key={item}>• {item}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-2">
                    <InsightCard
                      title="Key insights"
                      icon={<WandSparkles className="h-4 w-4 text-blue-700" />}
                      items={result.insights}
                    />
                    <InsightCard
                      title="Suggested improvements"
                      icon={<Sparkles className="h-4 w-4 text-teal-700" />}
                      items={result.improvements}
                    />
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white">
                    <button
                      type="button"
                      onClick={() => setShowWhy((current) => !current)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left"
                    >
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Explainability</p>
                        <p className="mt-1 font-semibold text-slate-900">Why this score?</p>
                      </div>
                      <ChevronDown className={`h-4 w-4 text-slate-500 transition ${showWhy ? "rotate-180" : ""}`} />
                    </button>
                    {showWhy ? (
                      <div className="border-t border-slate-200 px-5 py-4 text-sm leading-7 text-slate-600">
                        {result.whyThisScore.map((item) => (
                          <p key={item}>• {item}</p>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : (
                <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                  <BarChart3 className="mx-auto h-10 w-10 text-slate-400" />
                  <h3 className="mt-4 text-xl font-semibold text-slate-900">Simulation dashboard will appear here</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Load sample data or enter a campaign to generate synthetic audience predictions, persona reactions, and a segment comparison view.
                  </p>
                </div>
              )}
            </SectionCard>
          </div>
        </section>

        <section className="mt-8 grid gap-8 xl:grid-cols-[0.82fr_1.18fr]">
          <SectionCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-700">Variant comparison</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-950">Creative A vs Creative B</h2>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                Winner: Variant {comparison.winner}
              </span>
            </div>

            <div className="mt-6 grid gap-4">
              <Field label="Variant A">
                <textarea className={`${inputClass} min-h-28 resize-y`} value={variantA} onChange={(e) => setVariantA(e.target.value)} placeholder="Enter creative or message A" />
              </Field>
              <Field label="Variant B">
                <textarea className={`${inputClass} min-h-28 resize-y`} value={variantB} onChange={(e) => setVariantB(e.target.value)} placeholder="Enter creative or message B" />
              </Field>
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Summary</p>
              <p className="mt-2 text-sm leading-7 text-slate-700">{comparison.summary}</p>
            </div>

            <div className="mt-6 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparison.overall} barCategoryGap={18}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="label" tick={{ fill: "#475569", fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "#475569", fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="a" fill="#155eef" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="b" fill="#14b8a6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>

          <SectionCard>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-700">Persona reactions</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">Segment-by-segment breakdown</h2>
            </div>

            {result ? (
              <div className="mt-6 space-y-4">
                <div className="h-72 rounded-3xl border border-slate-200 bg-slate-50 p-3">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={result.segments.map((segment) => ({ name: segment.segment.split(" ")[0], score: segment.score }))}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" tick={{ fill: "#475569", fontSize: 12 }} />
                      <YAxis domain={[0, 100]} tick={{ fill: "#475569", fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="score" radius={[10, 10, 0, 0]}>
                        {result.segments.map((segment) => (
                          <Cell
                            key={segment.segment}
                            fill={segment.segment === result.bestSegment ? "#155eef" : segment.segment === result.weakestSegment ? "#f97360" : "#14b8a6"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {result.segments.map((segment) => {
                  const comparisonItem = comparison.bySegment.find((item) => item.segment === segment.segment);
                  return (
                    <div key={segment.segment} className="rounded-3xl border border-slate-200 bg-white p-5">
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="text-lg font-semibold text-slate-950">{segment.segment}</h3>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                              Score {segment.score}
                            </span>
                            {segment.segment === result.bestSegment ? (
                              <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">Best performing</span>
                            ) : null}
                          </div>
                          <p className="mt-3 text-sm leading-7 text-slate-600">{segment.summary}</p>
                        </div>
                        {comparisonItem ? (
                          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                            Variant winner for this segment: <span className="font-semibold text-slate-900">{comparisonItem.winner}</span>
                          </div>
                        ) : null}
                      </div>

                      <div className="mt-4 grid gap-4 lg:grid-cols-2">
                        <div className="space-y-3">
                          <ProgressBar label="Attention" value={segment.metrics.attention} />
                          <ProgressBar label="Engagement" value={segment.metrics.engagement} />
                          <ProgressBar label="Click likelihood" value={segment.metrics.clickLikelihood} />
                          <ProgressBar label="Purchase consideration" value={segment.metrics.purchaseConsideration} />
                        </div>
                        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Synthetic persona reactions</p>
                          <div className="mt-3 space-y-3 text-sm leading-7 text-slate-700">
                            {segment.reactions.map((reaction) => (
                              <p key={reaction}>• {reaction}</p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                <p className="text-sm leading-7 text-slate-600">
                  Run a simulation to unlock persona reactions, segment-level metrics, and the comparison visualization.
                </p>
              </div>
            )}
          </SectionCard>
        </section>
      </div>
    </main>
  );
}

function Field({
  label,
  children,
  className = "",
  hint,
}: {
  label: string;
  children: ReactNode;
  className?: string;
  hint?: string;
}) {
  return (
    <label className={`grid gap-2 ${className}`}>
      <span className="flex items-center justify-between text-sm font-medium text-slate-700">
        <span>{label}</span>
        {hint ? <span className="text-xs text-slate-400">{hint}</span> : null}
      </span>
      {children}
    </label>
  );
}

function MiniCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-2 font-medium">{value}</p>
    </div>
  );
}

function InsightCard({
  title,
  items,
  icon,
}: {
  title: string;
  items: string[];
  icon: ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex items-center gap-2">
        {icon}
        <p className="font-semibold text-slate-900">{title}</p>
      </div>
      <div className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
        {items.map((item) => (
          <p key={item}>• {item}</p>
        ))}
      </div>
    </div>
  );
}
