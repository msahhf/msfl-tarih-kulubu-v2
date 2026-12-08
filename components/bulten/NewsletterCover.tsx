import Image from "next/image";
import Link from "next/link";
import type { NewsletterIssue } from "@/content/bulten";

/**
 * Bülten kapağı — ince altın çerçeve ve sayı rozetiyle müze vitrini etkisi.
 * Kapak görseli yoksa (yeni sayı yüklenirken) ölçüleri koruyan bir yer
 * tutucu çizilir; sayfa düzeni kaymaz.
 */
export function NewsletterCover({
  issue,
  priority = false,
  className,
}: {
  issue: NewsletterIssue;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute -inset-2 border border-gold/30"
        />
        <div className="relative overflow-hidden border border-border-strong bg-surface shadow-lg">
          {issue.coverImage ? (
            <Image
              src={issue.coverImage}
              alt={`${issue.title} ${issue.issueNumber}. sayı kapağı`}
              width={760}
              height={1076}
              priority={priority}
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 320px, 80vw"
              className="h-auto w-full"
            />
          ) : (
            <div className="flex aspect-[760/1076] items-end bg-gradient-to-b from-surface to-border/40 p-6">
              <span className="font-display text-3xl font-bold text-foreground/70">
                {issue.title}
              </span>
            </div>
          )}
        </div>
        <p className="absolute -top-3 left-4 bg-accent px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-accent-foreground shadow-md">
          {issue.issueNumber}. Bültenimiz
        </p>
      </div>
      <figcaption className="mt-4 flex items-baseline justify-between gap-3 border-t border-border pt-3 text-[0.66rem] uppercase tracking-[0.18em] text-muted-foreground">
        <span>Sayı #{issue.issueNumber}</span>
        <span>{issue.period}</span>
      </figcaption>
    </figure>
  );
}

/** Arşiv kartlarındaki küçük kapak — karta tıklanabilir. */
export function NewsletterCoverThumb({
  issue,
  href,
}: {
  issue: NewsletterIssue;
  href: string;
}) {
  return (
    <Link
      href={href}
      aria-label={`${issue.title} ${issue.issueNumber}. sayıyı aç`}
      className="group block shrink-0"
    >
      <div className="relative overflow-hidden border border-border-strong bg-surface shadow-sm transition-shadow group-hover:shadow-md">
        {issue.coverImage ? (
          <Image
            src={issue.coverImage}
            alt=""
            aria-hidden="true"
            width={760}
            height={1076}
            sizes="160px"
            className="h-40 w-auto object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-40 w-28 items-end bg-gradient-to-b from-surface to-border/40 p-3">
            <span className="font-display text-lg font-bold text-foreground/70">
              {issue.issueNumber}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}
