"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { telegramHref } from "@/lib/content";
import { getWork, type WorkCategory } from "@/lib/works";
import { useLanguage } from "@/lib/i18n";

const badgeClass: Record<WorkCategory, string> = {
  client: "bg-mint",
  own: "bg-sky",
  demo: "bg-yellow",
  automation: "bg-cream-2",
};

export default function CaseStudy({ slug }: { slug: string }) {
  const { locale, t } = useLanguage();
  const work = getWork(slug);

  useEffect(() => {
    if (!work) return;
    document.title = work[locale].metaTitle;
  }, [locale, work]);

  if (!work) return null;

  const copy = work[locale];
  const orderText =
    locale === "ru"
      ? `Здравствуйте! Хочу обсудить решение, похожее на «${copy.title}».`
      : `Hello! I would like to discuss a solution like “${copy.title}”.`;

  return (
    <article className="section pb-8 pt-8 sm:pt-12">
      <div className="wrap">
        <Link href="/#works" className="inline-flex min-h-12 items-center text-sm font-bold underline decoration-coral decoration-2 underline-offset-4">
          {t.caseStudy.back}
        </Link>
        <p
          className={`mt-4 w-fit rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink ${badgeClass[work.category]}`}
        >
          {t.works.badges[work.category]}
        </p>
        <h1 className="display mt-3 max-w-4xl text-3xl sm:text-5xl">{copy.title}</h1>
        <p className="mt-3 max-w-3xl text-sm font-semibold leading-relaxed text-muted">{work.params[locale]}</p>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
          <div className="work-shot relative aspect-[16/10]">
            <Image
              src={work.image}
              alt={copy.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover object-top"
            />
          </div>
          <div className="space-y-4 text-sm leading-relaxed">
            <div>
              <h2 className="font-bold text-rust">{t.works.task}</h2>
              <p className="mt-1">{copy.task}</p>
            </div>
            <div>
              <h2 className="font-bold text-rust">{t.works.solution}</h2>
              <p className="mt-1">{copy.solution}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <section className="rounded-[1.4rem] border-[3px] border-ink bg-cream-2 p-5 shadow-[5px_5px_0_#16140f]">
            <h2 className="display text-2xl">{t.caseStudy.built}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              {copy.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-[1.4rem] border-[3px] border-ink bg-cream-2 p-5 shadow-[5px_5px_0_#16140f]">
            <h2 className="display text-2xl">{t.caseStudy.stack}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              {copy.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-4 rounded-[1.4rem] border-[3px] border-ink bg-cream-2 p-5 shadow-[5px_5px_0_#16140f]">
          <h2 className="font-bold text-rust">{t.works.result}</h2>
          <p className="mt-1 text-sm leading-relaxed">{copy.result}</p>
          <h2 className="mt-4 font-bold text-rust">{t.works.check}</h2>
          <p className="mt-1 text-sm leading-relaxed">{copy.check}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {work.highlight && (
              <a href={work.highlight.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-fit">
                {work.highlight[locale]}
              </a>
            )}
            {work.live && (
              <a
                href={work.live}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn w-fit ${work.highlight ? "btn-secondary" : "btn-primary"}`}
              >
                {t.works.openSite}
              </a>
            )}
            {work.github && (
              <a href={work.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-fit">
                GitHub
              </a>
            )}
            {work.extra?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary w-fit"
              >
                {link[locale]}
              </a>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-[1.6rem] border-[3px] border-ink bg-yellow p-5 shadow-[6px_6px_0_#16140f] sm:p-8">
          <h2 className="display text-2xl sm:text-3xl">{t.caseStudy.ctaTitle}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed">{t.caseStudy.ctaText}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={telegramHref(orderText)} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-fit">
              {t.caseStudy.ctaButton}
            </a>
            <a
              href={telegramHref(t.hero.screenReviewText)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary w-fit"
            >
              {t.hero.screenReview}
            </a>
          </div>
        </section>
      </div>
    </article>
  );
}
