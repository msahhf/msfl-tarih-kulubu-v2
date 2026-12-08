import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { MagazineEmptyState } from "@/components/magazine/MagazineEmptyState";
import { MagazineReader } from "@/components/magazine/MagazineReader";
import { NewsletterArchive } from "@/components/bulten/NewsletterArchive";
import {
  getCurrentNewsletterIssue,
  getNewsletterArchive,
} from "@/content/bulten";

export const metadata: Metadata = {
  title: "Bülten",
  description:
    "Mavera — haftalık bülten. Gündem, gelişen olaylar ve tarih: sayfa çevirme, yakınlaştırma, tam ekran ve okuyucu notlarıyla tarayıcıda okuyun.",
};

export default function BultenPage() {
  const currentIssue = getCurrentNewsletterIssue();
  const archive = getNewsletterArchive(currentIssue?.slug);

  return (
    <Container className="py-10 sm:py-14">
      {currentIssue ? (
        <div className="space-y-12">
          <header className="border-b border-border pb-8">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.32em] text-gold">
              Haftalık Bülten · {currentIssue.period}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
              {currentIssue.title}
            </h1>
            <p className="mt-4 max-w-2xl text-[1.025rem] leading-relaxed text-muted-foreground">
              {currentIssue.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <span>Sayı {currentIssue.issueNumber}</span>
                <span className="hidden sm:inline">·</span>
                <span>{currentIssue.period}</span>
                {archive.length > 0 && (
                  <>
                    <span className="hidden sm:inline">·</span>
                    <span>{archive.length} sayı arşivde</span>
                  </>
                )}
              </div>
              <a
                href={currentIssue.pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-border-strong px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                PDF olarak aç
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-3.5 w-3.5"
                >
                  <path
                    d="M5 11 11 5M6 5h5v5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </header>

          <MagazineReader
            issue={currentIssue}
            label="Bülten"
            notesApi="/api/bulten/notlar"
          />

          {archive.length > 0 && <NewsletterArchive issues={archive} />}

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
