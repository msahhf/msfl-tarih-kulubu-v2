import Link from "next/link";
import type { NewsletterIssue } from "@/content/bulten";

/**
 * Sayı altı gezinme — arşivdeki önceki ve daha yeni sayıya köprü.
 * Uçlarda ilgili yön boş bırakılır, düzen bozulmaz.
 */
export function NewsletterIssueNav({
  older,
  newer,
}: {
  older: NewsletterIssue | null;
  newer: NewsletterIssue | null;
}) {
  return (
    <nav
      aria-label="Bülten sayıları arasında gezinme"
      className="grid gap-4 border-t border-border pt-6 sm:grid-cols-2"
    >
      {older ? (
        <Link
          href={`/bulten/${older.slug}`}
          className="group border border-border bg-surface p-5 transition-colors hover:border-gold"
        >
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-gold">
            ← Önceki sayı
          </span>
          <span className="mt-2 block font-display text-lg font-bold text-foreground group-hover:text-accent">
            {older.title} #{older.issueNumber}
          </span>
          <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-muted-foreground">
            {older.period}
          </span>
        </Link>
      ) : (
        <div aria-hidden="true" className="hidden sm:block" />
      )}

      {newer ? (
        <Link
          href={`/bulten/${newer.slug}`}
          className="group border border-border bg-surface p-5 text-left transition-colors hover:border-gold sm:text-right"
        >
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-gold">
            Daha yeni sayı →
          </span>
          <span className="mt-2 block font-display text-lg font-bold text-foreground group-hover:text-accent">
            {newer.title} #{newer.issueNumber}
          </span>
          <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-muted-foreground">
            {newer.period}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}
