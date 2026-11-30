import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { MagazineEmptyState } from "@/components/magazine/MagazineEmptyState";
import { MagazineReader } from "@/components/magazine/MagazineReader";
import { getCurrentNewsletterIssue, newsletterIssues } from "@/content/bulten";

export const metadata: Metadata = {
  title: "Bülten",
  description:
    "Haftalık bülten: gündem, gelişen olaylar ve tarih hakkında — sayfa çevirme, yakınlaştırma, tam ekran ve okuyucu notlarıyla tarayıcıda okuyun.",
};

export default function BultenPage() {
  const currentIssue = getCurrentNewsletterIssue();
  const archive = newsletterIssues.slice(1);

  return (
    <Container className="py-10 sm:py-14">
      {currentIssue ? (
        <div className="space-y-12">
          <header className="border-b border-border pb-8">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.32em] text-gold">
              Haftalık Yayın · {currentIssue.period}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
              {currentIssue.title}
            </h1>
            <p className="mt-4 max-w-2xl text-[1.025rem] leading-relaxed text-muted-foreground">
              {currentIssue.description}
            </p>
            {currentIssue.isSample && (
              <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gold-bright/15 px-3 py-1 text-xs font-semibold text-gold-bright border border-gold-bright/30">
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
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <span>Sayı {currentIssue.issueNumber}</span>
              <span className="hidden sm:inline">·</span>
              <span>{currentIssue.period}</span>
              <span className="hidden sm:inline">·</span>
              <span>{newsletterIssues.length} sayı arşivde</span>
            </div>
          </header>

          <MagazineReader
            issue={currentIssue}
            label="Bülten"
            notesApi="/api/bulten/notlar"
          />

          {archive.length > 0 && (
            <section aria-labelledby="bulten-arsivi" className="space-y-5 pt-4">
              <div className="flex items-end justify-between gap-4 border-b border-border pb-3">
                <h2
                  id="bulten-arsivi"
                  className="font-display text-2xl font-bold text-foreground"
                >
                  Bülten Arşivi
                </h2>
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {archive.length} sayı
                </span>
              </div>

              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {archive.map((issue) => (
                  <li
                    key={issue.slug}
                    className="border border-border border-l-2 border-l-gold bg-surface p-5"
                  >
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-gold">
                      Sayı {issue.issueNumber} · {issue.period}
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-foreground">
                      {issue.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {issue.description}
                    </p>
                    {issue.isSample && (
                      <span className="inline-flex items-center gap-1 mt-3 rounded-full bg-gold-bright/15 px-2.5 py-0.5 text-xs font-semibold text-gold-bright border border-gold-bright/30">
                        Örnek Sayı
                      </span>
                    )}
                    <Link
                      href={`/bulten/${issue.slug}`}
                      className="mt-4 inline-flex text-sm font-semibold text-accent underline underline-offset-4 decoration-gold/50 transition-colors hover:decoration-accent"
                    >
                      Sayıyı aç
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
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
      ) : (
        <MagazineEmptyState />
      )}
    </Container>
  );
}