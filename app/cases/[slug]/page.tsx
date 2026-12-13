import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/CaseStudy";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getWork, WORKS } from "@/lib/works";

export function generateStaticParams() {
  return WORKS.map((work) => ({ slug: work.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};

  const title = work.ru.metaTitle;
  const description = work.ru.task;

  return {
    title,
    description,
    alternates: { canonical: `/cases/${slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: `/cases/${slug}`,
      type: "article",
      locale: "ru_RU",
      images: [{ url: work.image, alt: work.ru.alt }],
    },
  };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getWork(slug)) notFound();

  return (
    <>
      <Header />
      <main id="content">
        <CaseStudy slug={slug} />
      </main>
      <Footer />
    </>
  );
}
