"use client";

import { cn } from "@/lib/utils";

interface CTABannerProps {
  headline?: string;
  subtext?: string;
  buttonLabel?: string;
  buttonUrl?: string;
  variant?: "dark" | "light";
}

export function CTABanner({
  headline = "Ready to get started?",
  subtext = "Join thousands of teams using Builder to ship faster.",
  buttonLabel = "Start for free",
  buttonUrl = "https://www.builder.io/signup",
  variant = "dark",
}: CTABannerProps) {
  const isDark = variant === "dark";

  return (
    <section
      className={cn(
        "px-6 py-16 text-center",
        isDark ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      )}
    >
      <div className="mx-auto max-w-2xl">
        <h2 className="text-3xl font-bold">{headline}</h2>
        {subtext && (
          <p
            className={cn(
              "mt-4 text-base",
              isDark ? "text-gray-400" : "text-gray-600"
            )}
          >
            {subtext}
          </p>
        )}
        {buttonLabel && buttonUrl && (
          <div className="mt-8">
            <a
              href={buttonUrl}
              className={cn(
                "inline-block rounded-md px-6 py-3 text-sm font-semibold shadow transition-colors",
                isDark
                  ? "bg-white text-gray-900 hover:bg-gray-100"
                  : "bg-gray-900 text-white hover:bg-gray-800"
              )}
            >
              {buttonLabel}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
