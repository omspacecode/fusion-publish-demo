"use client";

import { useEffect, useState } from "react";

interface AnimatedBannerProps {
  headline?: string;
  subtext?: string;
  buttonLabel?: string;
  buttonUrl?: string;
  badgeText?: string;
}

export function AnimatedBanner({
  headline = "Launch beautifully with Builder",
  subtext = "A high-converting banner with lightweight JavaScript animations.",
  buttonLabel = "Start building",
  buttonUrl = "https://www.builder.io/signup",
  badgeText = "New",
}: AnimatedBannerProps) {
  const [time, setTime] = useState(0);

  useEffect(() => {
    let frame = 0;
    const startedAt = performance.now();

    const tick = (now: number) => {
      setTime((now - startedAt) / 1000);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  const gradientPositionX = 50 + Math.sin(time * 0.45) * 35;
  const badgeTranslateY = Math.sin(time * 2) * 7;
  const buttonScale = 1 + Math.sin(time * 2.6) * 0.03;

  return (
    <section
      className="relative overflow-hidden px-6 py-16 text-white"
      style={{
        backgroundImage:
          "linear-gradient(120deg, rgb(30 41 59), rgb(37 99 235), rgb(168 85 247))",
        backgroundSize: "220% 220%",
        backgroundPosition: `${gradientPositionX}% 50%`,
      }}
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        {badgeText && (
          <div
            className="mb-5 rounded-full border border-white/30 bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-widest"
            style={{ transform: `translateY(${badgeTranslateY}px)` }}
          >
            {badgeText}
          </div>
        )}

        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">{headline}</h2>

        {subtext && (
          <p className="mt-4 max-w-2xl text-base text-blue-100 sm:text-lg">{subtext}</p>
        )}

        {buttonLabel && buttonUrl && (
          <a
            href={buttonUrl}
            className="mt-8 rounded-md bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-lg transition-colors hover:bg-blue-50"
            style={{ transform: `scale(${buttonScale})` }}
          >
            {buttonLabel}
          </a>
        )}
      </div>
    </section>
  );
}
