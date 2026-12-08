import Link from "next/link";
import type { NewsletterIssue } from "@/content/bulten";
import { NewsletterCoverThumb } from "./NewsletterCover";

/**
 * Bülten arşivi — her sayı kapağı, dönemi ve kısa tanıtımıyla arşiv fişi
 * düzeninde listelenir. En yeni sayı açılışta gösterildiği için arşiv onu
 * dışarıda bırakır.
 */
export function NewsletterArchive({
  issues,
  title = "Bülten Arşivi",
  emptyMessage,
}: {
  issues: NewsletterIssue[];
  title?: string;
  emptyMessage?: string;
}) {
  return (
    <section aria-labelledby="bulten-arsivi" className="space-y-5">
      <div className="flex items-end justify-between gap-4 border-b border-border pb-3">
        <h2
          id="bulten-arsivi"
          className="font-display text-2xl font-bold text-foreground"
        >
          {title}
        </h2>
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {issues.length} sayı
        </span>
      </div>

      {issues.length === 0 ? (
        <p className="border border-dashed border-border-strong bg-surface/60 p-6 text-sm leading-relaxed text-muted-foreground">
          {emptyMessage ??
            "Önceki sayılar yayımlandıkça burada listelenecek. Mavera her hafta yeni bir sayıyla çıkar."}
        </p>
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {issues.map((issue) => (
            <li
              key={issue.slug}
              className="group flex flex-col gap-4 py-5 sm:flex-row sm:items-start sm:gap-6"
            >
              <NewsletterCoverThumb
                issue={issue}
                href={`/bulten/${issue.slug}`}
              />
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-gold">
                    Sayı #{issue.issueNumber} · {issue.period}
                  </p>
                  <span className="text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
                    Haftalık bülten
                  </span>
                </div>

                <p className="mt-1 font-display text-xl font-bold text-foreground">
                  {issue.title}
                </p>
                <p className="mt-2 line-clamp-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {issue.description}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-3 text-sm font-semibold">
                  <Link
                    href={`/bulten/${issue.slug}`}
                    className="text-accent underline decoration-gold/50 underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    Sayıyı aç
                  </Link>
                  <a
                    href={issue.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent"
                  >
                    PDF olarak aç
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
