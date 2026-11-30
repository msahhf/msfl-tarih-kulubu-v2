import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { MagazineReader } from "@/components/magazine/MagazineReader";
import { newsletterIssues } from "@/content/bulten";

type NewsletterIssuePageProps = {
  params: Promise<{ slug: string }>;
};

function findIssue(slug: string) {
  return newsletterIssues.find((issue) => issue.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: NewsletterIssuePageProps): Promise<Metadata> {
  const { slug } = await params;
  const issue = findIssue(slug);
  if (!issue) return { title: "Sayı Bulunamadı" };

  return {
    title: `${issue.title} · Sayı ${issue.issueNumber}`,
    description: issue.description,
    alternates: { canonical: `/bulten/${issue.slug}` },
  };
}

export default async function NewsletterIssuePage({
  params,
}: NewsletterIssuePageProps) {
  const { slug } = await params;
  const issue = findIssue(slug);

  if (!issue) notFound();

  return (
    <Container className="py-10 sm:py-14">
      <header className="border-b border-border pb-8">
        <Link
          href="/bulten"
          className="text-xs font-semibold uppercase tracking-[0.22em] text-gold transition-colors hover:text-accent"
        >
          ← Tüm sayılar
        </Link>
        <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
          {issue.title}
        </h1>
        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Sayı {issue.issueNumber} · {issue.period}
        </p>
        {issue.isSample && (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gold-bright/15 px-3 py-1 text-xs font-semibold text-gold-bright border border-gold-bright/30">
            <span className="relative flex h-4 w-4">
              <span className="absolute inset-0 flex items-center justify-center">
                <svg
                  className="h-3 w-3 text-gold-bright"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            </span>
            Örnek Sayı
          </p>
        )}
        <p className="mt-4 max-w-2xl text-[1.025rem] leading-relaxed text-muted-foreground">
          {issue.description}
        </p>
      </header>

      <div className="mt-10">
        <MagazineReader
          issue={issue}
          label="Bülten"
          notesApi="/api/bulten/notlar"
        />
      </div>
    </Container>
  );
}