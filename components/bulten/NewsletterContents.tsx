import type { NewsletterHighlight } from "@/content/bulten";

/**
 * "Bu sayıda" içindekiler listesi. Numaralı editoryal liste; köşe adı,
 * başlık ve yazar aynı satır hiyerarşisinde verilir.
 */
export function NewsletterContents({
  highlights,
}: {
  highlights?: NewsletterHighlight[];
}) {
  if (!highlights?.length) return null;

  return (
    <section aria-labelledby="bulten-icindekiler" className="space-y-4">
      <div className="flex items-baseline justify-between gap-4 border-b border-border pb-2">
        <h2
          id="bulten-icindekiler"
          className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-gold"
        >
          Bu sayıda
        </h2>
        <span className="text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
          {highlights.length} yazı
        </span>
      </div>

      <ol className="divide-y divide-border/70">
        {highlights.map((item, index) => (
          <li
            key={`${item.section}-${item.title}`}
            className="grid grid-cols-[2.25rem_1fr] gap-x-3 py-3 first:pt-0 last:pb-0 sm:grid-cols-[2.5rem_1fr_auto] sm:items-baseline sm:gap-x-5"
          >
            <span
              aria-hidden="true"
              className="font-display text-xl font-bold leading-none text-gold/70"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0">
              <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-accent">
                {item.section}
              </span>
              <span className="mt-1 block font-display text-base font-bold leading-snug text-foreground">
                {item.title}
              </span>
            </span>
            <span className="col-start-2 mt-1 text-xs text-muted-foreground sm:col-start-auto sm:mt-0 sm:text-right">
              {item.author}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
