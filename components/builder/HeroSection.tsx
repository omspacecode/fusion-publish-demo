"use client";

import { cn } from "@/lib/utils";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaUrl?: string;
  backgroundClass?: string;
}

export function HeroSection({
  title = "Welcome to Builder",
  subtitle = "Build and publish pages visually with your own components.",
  ctaText = "Get Started",
  ctaUrl = "#",
  backgroundClass = "bg-gradient-to-br from-blue-600 to-indigo-700",
}: HeroSectionProps) {
  return (
    <section className={cn("py-24 px-6 text-center text-white", backgroundClass)}>
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mt-6 text-lg leading-8 text-blue-100">{subtitle}</p>
        )}
        {ctaText && ctaUrl && (
          <div className="mt-10">
            <a
              href={ctaUrl}
              className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow hover:bg-blue-50 transition-colors"
            >
              {ctaText}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
