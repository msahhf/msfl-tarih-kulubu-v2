import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { MagazineReader } from "@/components/magazine/MagazineReader";
import { NewsletterArchive } from "@/components/bulten/NewsletterArchive";
import { NewsletterContents } from "@/components/bulten/NewsletterContents";
import { NewsletterCover } from "@/components/bulten/NewsletterCover";
import { NewsletterIssueNav } from "@/components/bulten/NewsletterIssueNav";
import {
  getNewsletterArchive,
  getNewsletterIssue,
  getNewsletterNeighbors,
  newsletterIssues,
} from "@/content/bulten";

type NewsletterIssuePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return newsletterIssues.map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata({
  params,
}: NewsletterIssuePageProps): Promise<Metadata> {
  const { slug } = await params;
  const issue = getNewsletterIssue(slug);
  if (!issue) return { title: "Sayı Bulunamadı" };

  return {
    title: `${issue.title} · Sayı #${issue.issueNumber}`,
    description: issue.description,
    alternates: { canonical: `/bulten/${issue.slug}` },
    openGraph: {
      type: "article",
      title: `${issue.title} · Sayı #${issue.issueNumber}`,
      description: issue.description,
      ...(issue.coverImage ? { images: [{ url: issue.coverImage }] } : {}),
    },
  };
}

export default async function NewsletterIssuePage({
  params,
}: NewsletterIssuePageProps) {
  const { slug } = await params;
  const issue = getNewsletterIssue(slug);

  if (!issue) notFound();

  const { older, newer } = getNewsletterNeighbors(issue.slug);
  const otherIssues = getNewsletterArchive(issue.slug);

  return (
    <Container className="py-10 sm:py-14">
      <div className="space-y-12">
        <header className="space-y-8">
          <Link
            href="/bulten"
            className="text-xs font-semibold uppercase tracking-[0.22em] text-gold transition-colors hover:text-accent"
          >
            ← Tüm sayılar
          </Link>

          <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
            <div className="mx-auto w-full max-w-xs lg:col-span-4 lg:mx-0">
              <NewsletterCover issue={issue} priority />
            </div>

            <div className="space-y-5 lg:col-span-8">
              <div>
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-gold">
                  Haftalık Bülten · Sayı #{issue.issueNumber}
                </p>
                <h1 className="mt-2 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
                  {issue.title}
                </h1>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {issue.period}
                </p>
              </div>

              <p className="max-w-2xl text-[1.025rem] leading-relaxed text-muted-foreground">
                {issue.description}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <a
                  href={issue.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-accent underline decoration-gold/50 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  PDF olarak aç
                </a>
                {newer ? (
                  <Link
                    href={`/bulten/${newer.slug}`}
                    className="text-muted-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent"
                  >
                    En yeni sayı: #{newer.issueNumber}
                  </Link>
                ) : (
                  <span className="text-muted-foreground">
                    Bu, bültenin en yeni sayısı.
                  </span>
                )}
              </div>
            </div>
          </div>
        </header>

        {issue.highlights?.length ? (
          <div className="mx-auto max-w-3xl">
            <NewsletterContents highlights={issue.highlights} />
          </div>
        ) : null}

        <section
          id="oku"
          aria-label={`${issue.title} sayı ${issue.issueNumber} okuyucu`}
          className="scroll-mt-24"
        >
          <MagazineReader
            issue={issue}
            label="Bülten"
            notesApi="/api/bulten/notlar"
          />
        </section>

        <NewsletterIssueNav older={older} newer={newer} />

        <NewsletterArchive
          issues={otherIssues}
          title="Diğer sayılar"
          emptyMessage="Bu sayı bültenin ilk sayısı; yeni sayılar yayımlandıkça burada listelenecek."
        />
      </div>
    </Container>
  );
}
