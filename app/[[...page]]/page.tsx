import { fetchOneEntry, getBuilderSearchParams, isPreviewing } from "@builder.io/sdk-react";
import { notFound } from "next/navigation";
import { BuilderContent } from "@/components/builder-content";
import { BUILDER_API_KEY } from "@/lib/builder";
import { NoApiKey } from "@/components/no-api-key";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ page?: string[] }>;
  searchParams: Promise<Record<string, string>>;
}

export default async function Page({ params, searchParams }: PageProps) {
  if (!BUILDER_API_KEY) {
    return <NoApiKey />;
  }

  const { page } = await params;
  const resolvedSearchParams = await searchParams;

  const urlPath = "/" + (page?.join("/") ?? "");

  const content = await fetchOneEntry({
    model: "page",
    apiKey: BUILDER_API_KEY,
    options: getBuilderSearchParams(resolvedSearchParams),
    userAttributes: { urlPath },
  });

  if (!content && !isPreviewing()) {
    notFound();
  }

  return <BuilderContent content={content} />;
}
