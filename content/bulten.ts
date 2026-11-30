export type NewsletterIssue = {
  slug: string;
  title: string;
  issueNumber: string;
  period: string;
  description: string;
  /**
   * Aynı origin'den servis edilen PDF yolu.
   *
   * Yeni sayı eklemek için PDF dosyasını `public/bulten/<slug>.pdf` altına
   * koyun ve aşağıdaki listeye kaydı ekleyin. Vercel'de public klasörü statik
   * olarak CDN üzerinden yayınlanır; ayrı bir backend veya veritabanı gerekmez.
   *
   * Çok büyük dosyalarda (yaklaşık 100 MB üzeri) PDF, ImageKit gibi mevcut
   * medya altyapısına yüklenip mutlak bir URL olarak da verilebilir. PDF.js
   * için uzak sunucunun CORS başlıklarına izin vermesi gerekir.
   */
  pdfUrl: string;
  publishedAt?: string;
  /** Örnek/dem taslak sayılar için — "Örnek Sayı" etiketi gösterir. */
  isSample?: boolean;
};

/**
 * Yayımdaki sayılar. İlk sayı yayımlanana kadar liste bilinçli olarak boş:
 * örnek/deneme PDF'leri gerçek kulüp yayını gibi gösterilmez.
 *
 * Gerçek sayılar eklendikçe bu liste güncellenir; en yeni en üstte.
 */
export const newsletterIssues: NewsletterIssue[] = [
  {
    slug: "bulten-ornek-01",
    title: "Haftalık Bülten",
    issueNumber: "01",
    period: "19–25 Kasım 2026",
    description:
      "Gündem, gelişen olaylar ve tarih hakkında — haftalık özet. Bu örnek sayı bülten okuyucusunu tanıtmak içindir; içeriği yer tutucudur.",
    pdfUrl: "/bulten/ornek-sayi-01.pdf",
    publishedAt: "2026-11-24",
    isSample: true,
  },
];

export function getCurrentNewsletterIssue(): NewsletterIssue | null {
  return newsletterIssues[0] ?? null;
}