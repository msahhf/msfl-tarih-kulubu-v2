import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { MagazineEmptyState } from "@/components/magazine/MagazineEmptyState";
import { MagazineReader } from "@/components/magazine/MagazineReader";
import { NewsletterArchive } from "@/components/bulten/NewsletterArchive";
import { NewsletterContents } from "@/components/bulten/NewsletterContents";
import { NewsletterCover } from "@/components/bulten/NewsletterCover";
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
        <div className="space-y-14">
          {/* Açılış: en yeni sayı. Arşivdeki diğer sayılar altta listelenir. */}
          <header className="grid gap-10 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
            <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:mx-0 xl:col-span-4">
              <NewsletterCover issue={currentIssue} priority />
            </div>

            <div className="space-y-6 lg:col-span-7 xl:col-span-8">
              <div>
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.32em] text-gold">
                  Haftalık Bülten · Sayı #{currentIssue.issueNumber}
                </p>
                <h1 className="mt-3 font-display text-5xl font-bold leading-none tracking-tight text-foreground sm:text-6xl">
                  {currentIssue.title}
                </h1>
                <p className="serif-quote mt-3 text-xl sm:text-2xl">
                  görülen âlemin ötesi
                </p>
                <div aria-hidden="true" className="rule-double mt-5 w-28" />
              </div>

              <p className="max-w-2xl text-[1.025rem] leading-relaxed text-muted-foreground">
                {currentIssue.description}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <LinkButton href="#oku">Bülteni oku</LinkButton>
                <a
                  href={currentIssue.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block rounded-sm border border-border-strong px-6 py-3 font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  PDF olarak aç
                </a>
                <Link
                  href={`/bulten/${currentIssue.slug}`}
                  className="px-2 py-3 text-sm font-semibold text-accent underline decoration-gold/50 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  Sayfa bağlantısı
                </Link>
              </div>

              <dl className="flex flex-wrap gap-x-8 gap-y-2 border-t border-border pt-4 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <div className="flex gap-2">
                  <dt className="sr-only">Dönem</dt>
                  <dd>{currentIssue.period}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="sr-only">Yayım sıklığı</dt>
                  <dd>Her hafta yeni sayı</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="sr-only">Arşiv</dt>
                  <dd>{archive.length} sayı arşivde</dd>
                </div>
              </dl>
            </div>
          </header>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 xl:col-span-4">
              <NewsletterContents highlights={currentIssue.highlights} />
            </div>
            <div className="lg:col-span-7 xl:col-span-8">
              <div className="border border-border bg-surface p-5 text-sm leading-relaxed text-muted-foreground">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-gold">
                  Okuma ipuçları
                </p>
                <p className="mt-2">
                  Sayfalar arasında ok tuşlarıyla ilerleyebilir,{" "}
                  <kbd className="border border-border-strong bg-background px-1.5 py-0.5 text-xs">
                    +
                  </kbd>{" "}
                  ve{" "}
                  <kbd className="border border-border-strong bg-background px-1.5 py-0.5 text-xs">
                    −
                  </kbd>{" "}
                  tuşlarıyla yakınlaştırabilirsiniz. Görüntüleyici yalnızca
                  görünen sayfaları hazırlar; büyük dosyalarda bile tüm sayfalar
                  aynı anda yüklenmez.
                </p>
              </div>
            </div>
          </div>

          <section
            id="oku"
            aria-label={`${currentIssue.title} sayı ${currentIssue.issueNumber} okuyucu`}
            className="scroll-mt-24"
          >
            <MagazineReader
              issue={currentIssue}
              label="Bülten"
              notesApi="/api/bulten/notlar"
            />
          </section>

          <NewsletterArchive
            issues={archive}
            emptyMessage="Mavera&apos;nın önceki sayıları yayımlandıkça burada listelenecek."
          />

          <p className="max-w-3xl border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
            Mavera, Mustafa Saffet Fen Lisesi Tarih Kulübü&apos;nün haftalık
            bültenidir. Her sayı gündemi, gelişen olayları ve tarihi aynı
            editoryal çizgide buluşturur; yeni sayı yayımlandığında bu sayfa
            otomatik olarak en güncel sayıyı açar.
          </p>
        </div>
      ) : (
        <MagazineEmptyState />
      )}
    </Container>
  );
}
