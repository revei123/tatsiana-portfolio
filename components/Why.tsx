"use client";

import { useLanguage } from "@/lib/i18n";

const spots = ["bg-yellow", "bg-sky", "bg-mint", "bg-coral", "bg-cream-2"];

export default function Why() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="wrap">
        <h2 className="display mt-2 max-w-3xl text-3xl sm:text-5xl">{t.why.title}</h2>
        <ol className="mt-8 space-y-4">
          {t.why.items.map((item, index) => (
            <li
              key={item.title}
              className={`grid gap-3 rounded-[1.4rem] border-[3px] border-ink p-5 shadow-[5px_5px_0_#16140f] sm:grid-cols-[auto_1fr] sm:items-center ${spots[index % spots.length]} ${index % 2 ? "sm:ml-10" : "sm:mr-10"}`}
            >
              <p className="display text-3xl">{String(index + 1).padStart(2, "0")}</p>
              <div>
                <h3 className="display text-xl sm:text-2xl">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10 rounded-[1.4rem] border-[3px] border-ink bg-cream-2 p-5 shadow-[5px_5px_0_#16140f] sm:p-7">
          <h3 className="display text-2xl sm:text-3xl">{t.qc.title}</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {t.qc.items.map((item) => (
              <li key={item.title}>
                <h4 className="font-bold">{item.title}</h4>
                <p className="mt-1 text-sm leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
