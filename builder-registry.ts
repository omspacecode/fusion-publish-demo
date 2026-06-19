"use client";

import type { RegisteredComponent } from "@builder.io/sdk-react";
import { HeroSection } from "@/components/builder/HeroSection";
import { FeatureCard } from "@/components/builder/FeatureCard";
import { CTABanner } from "@/components/builder/CTABanner";
import { AnimatedBanner } from "@/components/builder/AnimatedBanner";

export const REGISTERED_COMPONENTS: RegisteredComponent[] = [
  {
    component: HeroSection,
    name: "Hero Section",
    inputs: [
      { name: "title", type: "string", defaultValue: "Welcome to Builder" },
      {
        name: "subtitle",
        type: "string",
        defaultValue:
          "Build and publish pages visually with your own components.",
      },
      { name: "ctaText", type: "string", defaultValue: "Get Started" },
      { name: "ctaUrl", type: "url", defaultValue: "#" },
      {
        name: "backgroundClass",
        type: "string",
        defaultValue: "bg-gradient-to-br from-blue-600 to-indigo-700",
        helperText: "Any Tailwind gradient/background class(es)",
      },
    ],
  },
  {
    component: FeatureCard,
    name: "Feature Card",
    inputs: [
      { name: "icon", type: "string", defaultValue: "⚡" },
      { name: "title", type: "string", defaultValue: "Feature Title" },
      {
        name: "description",
        type: "longText",
        defaultValue:
          "Describe what this feature does and why it matters to your users.",
      },
    ],
  },
  {
    component: CTABanner,
    name: "CTA Banner",
    inputs: [
      { name: "headline", type: "string", defaultValue: "Ready to get started?" },
      {
        name: "subtext",
        type: "string",
        defaultValue: "Join thousands of teams using Builder to ship faster.",
      },
      { name: "buttonLabel", type: "string", defaultValue: "Start for free" },
      {
        name: "buttonUrl",
        type: "url",
        defaultValue: "https://www.builder.io/signup",
      },
      {
        name: "variant",
        type: "enum",
        defaultValue: "dark",
        enum: ["dark", "light"],
      },
    ],
  },
  {
    component: AnimatedBanner,
    name: "Animated Banner",
    inputs: [
      {
        name: "headline",
        type: "string",
        defaultValue: "Launch beautifully with Builder",
      },
      {
        name: "subtext",
        type: "string",
        defaultValue:
          "A high-converting banner with lightweight JavaScript animations.",
      },
      {
        name: "badgeText",
        type: "string",
        defaultValue: "New",
      },
      {
        name: "buttonLabel",
        type: "string",
        defaultValue: "Start building",
      },
      {
        name: "buttonUrl",
        type: "url",
        defaultValue: "https://www.builder.io/signup",
      },
    ],
  },
];
