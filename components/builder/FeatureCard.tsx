"use client";

import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon?: string;
  title?: string;
  description?: string;
  className?: string;
}

export function FeatureCard({
  icon = "⚡",
  title = "Feature Title",
  description = "Describe what this feature does and why it matters to your users.",
  className,
}: FeatureCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className
      )}
    >
      <div className="mb-4 text-3xl">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
