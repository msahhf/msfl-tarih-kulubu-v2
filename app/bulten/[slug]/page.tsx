import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { MagazineReader } from "@/components/magazine/MagazineReader";
import { NewsletterArchive } from "@/components/bulten/NewsletterArchive";
import { PdfOpenLink } from "@/components/bulten/PdfOpenLink";
import {
  getCurrentNewsletterIssue,
  getNewsletterArchive,
  getNewsletterIssue,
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
    title: `${issue.title} · Sayı ${issue.issueNumber}`,
    description: issue.description,
    alternates: { canonical: `/bulten/${issue.slug}` },
    openGraph: {
      type: "article",
      title: `${issue.title} · Sayı ${issue.issueNumber}`,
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

  const otherIssues = getNewsletterArchive(issue.slug);
  const newestIssue = getCurrentNewsletterIssue();
  const isNewest = newestIssue?.slug === issue.slug;

  return (
    <Container className="py-10 sm:py-14">
      <div className="space-y-12">
        <header className="border-b border-border pb-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <Link
              href="/bulten"
              className="text-xs font-semibold uppercase tracking-[0.22em] text-gold transition-colors hover:text-accent"
            >
              ← Tüm sayılar
            </Link>
            {newestIssue &&
              (isNewest ? (
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                  En yeni sayı: #{newestIssue.issueNumber}
                </span>
              ) : (
                <Link
                  href="/bulten"
                  className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-accent"
                >
                  En yeni sayı: #{newestIssue.issueNumber} →
                </Link>
              ))}
          </div>

          <p className="mt-5 text-[0.66rem] font-semibold uppercase tracking-[0.32em] text-gold">
            Haftalık Bülten · {issue.period}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
            {issue.title}
          </h1>
          <p className="mt-4 max-w-2xl text-[1.025rem] leading-relaxed text-muted-foreground">
            {issue.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <span>Sayı {issue.issueNumber}</span>
              <span className="hidden sm:inline">·</span>
              <span>{issue.period}</span>
              <span className="hidden sm:inline">·</span>
              <span>{newsletterIssues.length} sayı yayında</span>
            </div>
            <PdfOpenLink href={issue.pdfUrl} />
          </div>
        </header>

        <MagazineReader
          issue={issue}
          label="Bülten"
          notesApi="/api/bulten/notlar"
        />

        {otherIssues.length > 0 && (
          <NewsletterArchive issues={otherIssues} title="Diğer sayılar" />
        )}

        <p className="max-w-3xl border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
          Bülten görüntüleyici yalnızca görünen sayfaları hazırlar; büyük
          dosyalarda bile tüm sayfalar aynı anda yüklenmez. Klavye ile
          ilerlemek için ok tuşlarını, yakınlaştırmak için{" "}
          <kbd className="border border-border-strong bg-surface px-1.5 py-0.5 text-xs">
            +
          </kbd>{" "}
          ve{" "}
          <kbd className="border border-border-strong bg-surface px-1.5 py-0.5 text-xs">
            −
          </kbd>{" "}
          tuşlarını kullanabilirsiniz.
        </p>
      </div>
    </Container>
  );
}
