"use client";

import { Content, isPreviewing } from "@builder.io/sdk-react";
import type { BuilderContent as BuilderContentType } from "@builder.io/sdk-react";
import { BUILDER_API_KEY } from "@/lib/builder";
import { REGISTERED_COMPONENTS } from "@/builder-registry";

interface BuilderContentProps {
  content: BuilderContentType | null;
}

export function BuilderContent({ content }: BuilderContentProps) {
  if (!content && !isPreviewing()) return null;

  return (
    <Content
      content={content ?? undefined}
      model="page"
      apiKey={BUILDER_API_KEY}
      customComponents={REGISTERED_COMPONENTS}
    />
  );
}
