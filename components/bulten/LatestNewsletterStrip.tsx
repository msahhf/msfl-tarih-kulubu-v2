import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { getCurrentNewsletterIssue } from "@/content/bulten";

/**
 * Ana sayfada son bülteni duyuran ince şerit. Bülten listesi boşsa
 * (henüz sayı yayımlanmadıysa) hiçbir şey çizmez.
 */
export function LatestNewsletterStrip() {
  const issue = getCurrentNewsletterIssue();
  if (!issue) return null;

  return (
    <section
      aria-label="Son bülten"
      className="border-b border-border bg-surface"
    >
      <Container className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5">
        <span className="bg-accent px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-accent-foreground">
          Yeni bülten
        </span>
        <p className="min-w-0 flex-1 text-sm leading-relaxed text-muted-foreground">
          <Link
            href="/bulten"
            className="font-display text-base font-bold text-foreground transition-colors hover:text-accent"
          >
            {issue.title} #{issue.issueNumber}
          </Link>{" "}
          <span className="text-muted-foreground">
            · {issue.period} — haftalık bültenin yeni sayısı yayında.
          </span>
        </p>
        <Link
          href="/bulten"
          className="text-sm font-semibold text-accent underline decoration-gold/50 underline-offset-4 transition-colors hover:decoration-accent"
        >
          Bülteni oku →
        </Link>
      </Container>
    </section>
  );
}
