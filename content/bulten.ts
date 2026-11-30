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
};

/**
 * Yayımdaki sayılar. En yeni sayı en üstte.
 */
export const newsletterIssues: NewsletterIssue[] = [
  {
    slug: "mavera-1",
    title: "Mavera",
    issueNumber: "1",
    period: "1 Aralık 2026",
    description:
      "Görülen âlemin ötesi. Bu sayıda Shenzhen'deki üçlü zirveyi 1945 Yalta'sıyla kıyaslıyor, buhar motorlarının iki bin yıllık yolculuğunda Sanayi Devrimi'nin gizli mimarlarını arıyor, 1962 Küba Füze Krizi'nde kıyametin 90 millik eşiğine bakıyor ve 167 yıllık bir sırrı çözen Türk matematikçi Levent Alpöge'yi portreliyoruz.",
    pdfUrl: "/bulten/mavera-1.pdf",
    publishedAt: "2026-12-01",
  },
];

export function getCurrentNewsletterIssue(): NewsletterIssue | null {
  return newsletterIssues[0] ?? null;
}