import { useReveal } from "../lib/hooks";
import { valori } from "../data/content";
import { Card, TitoloSezione } from "./ui";

export default function Valori() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="valori"
      className="relative px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <TitoloSezione
          numero="02"
          occhiello="Valori"
          titolo={
            <>
              Cosa conta per me
              <br />
              <span className="text-ink-faint">quando costruisco un'app.</span>
            </>
          }
        />

        <div className="grid gap-6 md:grid-cols-2">
          {valori.map((v, i) => (
            <div
              key={v.id}
              data-reveal
              style={{ "--reveal-delay": `${i * 110}ms` } as React.CSSProperties}
            >
              <Card>
                <article className="flex h-full flex-col p-8 md:p-10">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <h3 className="display text-2xl md:text-3xl">{v.titolo}</h3>
                    <span className="font-mono text-xs text-ink-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mb-8 flex-1 text-[0.95rem] leading-relaxed text-ink-dim">
                    {v.testo}
                  </p>

                  <p className="border-t border-line pt-5 text-sm text-ciano/80">
                    {v.prova}
                  </p>
                </article>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
