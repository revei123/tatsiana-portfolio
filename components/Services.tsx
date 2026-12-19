"use client";

import Mascot from "@/components/Mascot";
import { LINKS, telegramHref, visibleServices } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";

const washes = ["bg-cream-2", "bg-sky", "bg-mint", "bg-yellow", "bg-cream-2"];

export default function Services() {
  const { locale, t } = useLanguage();
  const services = visibleServices().filter((service) => service.inPriceList !== false);

  return (
    <section id="services" className="section scroll-mt-28">
      <div className="wrap">
        <div className="mt-2 flex items-end justify-between gap-4">
          <h2 className="display max-w-3xl text-3xl sm:text-5xl">{t.services.title}</h2>
          <Mascot pose="peek" className="h-20 w-auto shrink-0 sm:h-28" title={t.hero.name} />
        </div>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{t.services.lead}</p>

        <div className="mt-8 border-t-[3px] border-ink">
          {services.map((service, index) => {
            const copy = service[locale];
            const lines = service.lines?.[locale];
            const ai = service.id === "ai-process";
            return (
              <article
                key={service.id}
                id={ai ? "ai" : undefined}
                className={`grid gap-4 border-b-[3px] border-ink px-4 py-6 sm:px-6 lg:grid-cols-[4.5rem_minmax(0,1fr)_auto] lg:items-start ${washes[index % washes.length]}`}
              >
                <p className="display text-2xl text-rust">{String(index + 1).padStart(2, "0")}</p>
                <div>
                  <h3 className="display text-2xl sm:text-3xl">{copy.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{copy.summary}</p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wide">{t.services.includes}</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {copy.includes.map((item) => (
                      <li key={item} className="rounded-full border-2 border-ink bg-cream px-3 py-1 text-sm">
                        {item}
                      </li>
                    ))}
                  </ul>
                  {lines && (
                    <ul className="mt-4 space-y-1 text-sm">
                      {lines.map((line) => (
                        <li key={line.label} className="flex flex-col gap-1 border-t border-ink/20 py-2 sm:flex-row sm:justify-between sm:gap-4">
                          <span>{line.label}</span>
                          <span className="font-bold sm:text-right">{line.amount}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {ai && (
                    <div className="mt-6 space-y-6">
                      <div>
                        <h4 className="font-bold">{t.aiOffer.scenariosTitle}</h4>
                        <ol className="mt-3 space-y-3">
                          {t.aiOffer.scenarios.map((item, scenarioIndex) => (
                            <li key={item.title} className="grid gap-1 sm:grid-cols-[2.5rem_minmax(0,1fr)]">
                              <span className="display text-rust">{String(scenarioIndex + 1).padStart(2, "0")}</span>
                              <div>
                                <p className="font-bold">{item.title}</p>
                                <p className="text-sm leading-relaxed text-muted">{item.text}</p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>
                      <div>
                        <h4 className="font-bold">{t.aiOffer.safetyTitle}</h4>
                        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                          {t.aiOffer.safety.map((item) => (
                            <li key={item.title} className="rounded-2xl border-2 border-ink bg-cream px-3 py-3">
                              <p className="font-bold">{item.title}</p>
                              <p className="mt-1 text-sm leading-relaxed">{item.text}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-2">
                        {t.aiOffer.questions.map((item) => (
                          <details key={item.q} className="border-b-2 border-ink">
                            <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 py-2 text-sm font-bold">
                              {item.q}
                              <span className="display text-xl text-rust" aria-hidden="true">
                                +
                              </span>
                            </summary>
                            <p className="pb-3 text-sm leading-relaxed text-muted">{item.a}</p>
                          </details>
                        ))}
                      </div>
                      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <a
                          href={telegramHref(t.aiOffer.ctaText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary w-fit"
                        >
                          {t.aiOffer.cta}
                        </a>
                        <a
                          href={t.services.presentationHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary w-fit"
                        >
                          {t.services.presentation}
                        </a>
                        <a
                          href={LINKS.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary w-fit"
                        >
                          Instagram {LINKS.instagramHandle}
                        </a>
                      </div>
                      <p className="text-sm leading-relaxed text-muted">{t.aiOffer.ctaNote}</p>
                    </div>
                  )}
                </div>
                <p className="sticker text-lg">{service.price[locale]}</p>
              </article>
            );
          })}
        </div>

        <div id="prices" className="scroll-mt-28 mt-14 rounded-[1.6rem] border-[3px] border-ink bg-yellow p-5 shadow-[6px_6px_0_#16140f] sm:p-8">
          <h2 className="display mt-2 text-3xl sm:text-4xl">{t.prices.title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed">{t.prices.lead}</p>
          <table className="mt-6 w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-ink">
                <th scope="col" className="py-2 pr-3 font-bold">
                  {t.prices.service}
                </th>
                <th scope="col" className="py-2 font-bold">
                  {t.prices.price}
                </th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => {
                const lines = service.lines?.[locale];
                return (
                  <tr key={service.id} className="border-b border-ink/30 align-top">
                    <th scope="row" className="py-3 pr-3 font-semibold">
                      {service[locale].title}
                    </th>
                    <td className="py-3 font-bold">
                      {lines ? (
                        <ul>
                          {lines.map((line) => (
                            <li key={line.label}>
                              {line.label} — {line.amount}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        service.price[locale]
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-4 border-t-2 border-ink pt-4 text-sm leading-relaxed">{t.prices.fillNote}</p>
          <p className="mt-2 text-sm leading-relaxed">{t.prices.aiNote}</p>
        </div>
      </div>
    </section>
  );
}
