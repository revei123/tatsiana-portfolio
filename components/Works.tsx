"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { WORKS, type WorkCategory } from "@/lib/works";
import { useLanguage } from "@/lib/i18n";

const FILTERS = ["all", "client", "demo", "automation"] as const;
type FilterId = (typeof FILTERS)[number];

const badgeClass: Record<WorkCategory, string> = {
  client: "bg-mint",
  own: "bg-sky",
  demo: "bg-yellow",
  automation: "bg-cream-2",
};

export default function Works() {
  const { locale, t } = useLanguage();
  const [active, setActive] = useState<FilterId>("all");

  const visible = WORKS.filter((work) => active === "all" || work.category === active);

  function onTabsKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = FILTERS.indexOf(active);
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % FILTERS.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + FILTERS.length) % FILTERS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = FILTERS.length - 1;
    else return;
    event.preventDefault();
    const id = FILTERS[next];
    setActive(id);
    document.getElementById(`work-tab-${id}`)?.focus();
  }

  return (
    <section id="works" className="section scroll-mt-28 bg-ink text-cream">
      <div className="wrap">
        <h2 className="display mt-2 max-w-3xl text-3xl text-cream sm:text-5xl">{t.works.title}</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream-on-ink">{t.works.lead}</p>

        <div
          role="tablist"
          aria-label={t.works.filtersLabel}
          className="mt-8 flex flex-wrap gap-2"
          onKeyDown={onTabsKeyDown}
        >
          {FILTERS.map((id) => {
            const selected = active === id;
            return (
              <button
                key={id}
                id={`work-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="work-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(id)}
                className={`inline-flex min-h-12 items-center rounded-full border-2 px-4 text-sm font-bold ${
                  selected ? "border-yellow bg-yellow text-ink" : "border-cream bg-transparent text-cream"
                }`}
              >
                {t.works.filters[id]}
              </button>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          {t.works.shown.replace("{count}", String(visible.length))}
        </p>

        <div id="work-panel" role="tabpanel" aria-labelledby={`work-tab-${active}`} className="mt-10 space-y-12">
          {visible.map((work, index) => {
            const copy = work[locale];
            const shotHref = work.live ?? work.github ?? work.highlight?.href ?? `/cases/${work.slug}`;
            const shotExternal = shotHref.startsWith("http");
            return (
              <article
                key={work.slug}
                className={`work-row grid items-center gap-6 lg:grid-cols-2 ${index % 2 === 1 ? "lg:[&>a]:order-2" : ""}`}
              >
                <a
                  href={shotHref}
                  {...(shotExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="work-shot relative block aspect-[16/10]"
                >
                  <Image
                    src={work.image}
                    alt={copy.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover object-top"
                  />
                </a>
                <div>
                  <p
                    className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink ${badgeClass[work.category]}`}
                  >
                    {t.works.badges[work.category]}
                  </p>
                  <h3 className="display mt-3 text-2xl text-cream sm:text-3xl">{copy.title}</h3>
                  <p className="mt-3 text-sm font-semibold leading-relaxed text-cream">{work.params[locale]}</p>
                  <dl className="mt-4 space-y-3 text-sm leading-relaxed text-cream-on-ink">
                    <div>
                      <dt className="font-bold text-yellow">{t.works.task}</dt>
                      <dd>{copy.task}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-yellow">{t.works.solution}</dt>
                      <dd>{copy.solution}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-yellow">{t.works.result}</dt>
                      <dd>{copy.result}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-yellow">{t.works.check}</dt>
                      <dd>{copy.check}</dd>
                    </div>
                  </dl>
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
                    <Link href={`/cases/${work.slug}`} className="btn btn-secondary w-fit">
                      {t.works.openCase}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
