"use client";

import { ReactNode } from "react";

export function SectionCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-soft backdrop-blur ${className}`}>
      {children}
    </div>
  );
}

export function ScorePill({
  label,
  value,
  tone = "blue",
  className = "",
}: {
  label: string;
  value: string | number;
  tone?: "blue" | "teal" | "gold";
  className?: string;
}) {
  const styles = {
    blue: "border-blue-100 bg-blue-50 text-blue-700",
    teal: "border-teal-100 bg-teal-50 text-teal-700",
    gold: "border-amber-100 bg-amber-50 text-amber-700",
  }[tone];

  return (
    <div className={`rounded-2xl border px-4 py-3 ${styles} ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em]">{label}</p>
      <p className="mt-2 text-[1.75rem] font-semibold leading-tight tracking-tight text-balance">{value}</p>
    </div>
  );
}

export function ProgressBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>{label}</span>
        <span className="font-medium text-slate-900">{value}</span>
      </div>
      <div className="h-2.5 rounded-full bg-slate-100">
        <div
          className="h-2.5 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 transition-all duration-700"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
