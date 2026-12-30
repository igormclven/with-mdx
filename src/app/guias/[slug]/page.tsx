import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { getGuideBySlug, guides } from "@/content/guides";

export const dynamicParams = false;

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guias/${guide.slug}` },
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: "article",
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const Content = guide.Content;

  return (
    <article className="page-width max-w-4xl py-12 sm:py-16">
      <Link href="/guias" className="text-sm font-bold text-[var(--accent-strong)] hover:underline">
        ← Volver a las guías
      </Link>
      <div className="mt-6 flex flex-wrap gap-2">
        <Badge>{guide.level}</Badge>
        {guide.topics.map((topic) => (
          <Badge key={topic}>{topic}</Badge>
        ))}
      </div>
      <div className="prose-mdx mt-6">
        <Content />
      </div>
    </article>
  );
}
