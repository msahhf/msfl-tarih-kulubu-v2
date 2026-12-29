export type NewsletterHighlight = {
  /** Bülten içindeki köşe adı (ör. "Küresel Bakış", "Portre"). */
  section: string;
  title: string;
  author: string;
};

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
   * koyun ve aşağıdaki listeye kaydı ekleyin. Vercel/Netlify public klasörü
   * statik olarak CDN üzerinden yayınlanır; ayrı bir backend veya veritabanı
   * gerekmez.
   *
   * Çok büyük dosyalarda (yaklaşık 100 MB üzeri) PDF, ImageKit gibi mevcut
   * medya altyapısına yüklenip mutlak bir URL olarak da verilebilir. PDF.js
   * için uzak sunucunun CORS başlıklarına izin vermesi gerekir.
   */
  pdfUrl: string;
  /** Arşiv kartlarında ve sayı başlığında kullanılan kapak görseli. */
  coverImage?: string;
  /** Sayıdaki yazıların kısa içindekiler listesi. */
  highlights?: NewsletterHighlight[];
  publishedAt?: string;
};

/**
 * Yayımdaki sayılar. En yeni sayı en üstte.
 *
 * Mavera haftalık bir bülten: her yeni sayıda PDF'i `public/bulten/`
 * altına koyup kaydı buraya eklemek yeterli. Liste tarihe göre otomatik
 * sıralanır; açılış sayfası her zaman en yeni sayıyı gösterir, önceki
 * sayılar arşivde kalır.
 */
export const newsletterIssues: NewsletterIssue[] = [
  {
    slug: "mavera-5",
    title: "Mavera",
    issueNumber: "5",
    period: "29 Aralık 2026",
    description:
      "1961'den bu yana ABD'nin Küba'ya yönelik ilk doğrudan saldırısından insanlık tarihini değiştiren barutun serüvenine; sınıfsız bir düşten 20. yüzyıl haritalarına uzanan komünizmin hikâyesinden Doğu Türkistan'ın isimsiz kahramanlarına: beşinci sayıda çatışmanın, dönüşümün ve hafızanın izini sürüyoruz.",
    highlights: [
      {
        section: "Panoramik",
        title:
          "Küba Kıyılarında Yeni Fırtına: 1961'den Bu Yana İlk Doğrudan ABD Saldırısı, Stratejik Hesaplar ve Karayipler'de Tırmanan Kriz",
        author: "Selim Bayraktaroğlu",
      },
      {
        section: "Çarklar Algoritmalar",
        title:
          "İnsanlık Tarihinin Kanlı Kalemi: Çin'in Simya Metinlerinden Dumansız Baruta, Savaşın Seyrini Değiştiren Barutun Tarihi",
        author: "Reşad Mahir Akçin",
      },
      {
        section: "Kırılma Noktası",
        title:
          "Sınıfsız Bir Düşten 20. Yüzyıl Haritalarına: Tarım Devrimi'nden Soğuk Savaş'a Komünizmin Tarihi",
        author: "Mehmet Yiğithan Aydın",
      },
      {
        section: "Portre",
        title:
          "Bir Kişinin Değil, Bir Halkın Portresi: Doğu Türkistan'da Gündelik Acı, Kimlik Mücadelesi ve İsimsiz Kahramanlar",
        author: "İzzet Furkan Sucuoğlu",
      },
    ],
    pdfUrl: "/bulten/mavera-5.pdf",
    coverImage: "/bulten/mavera-5-kapak.webp",
    publishedAt: "2026-12-29",
  },
  {
    slug: "mavera-4",
    title: "Mavera",
    issueNumber: "4",
    period: "22 Aralık 2026",
    description:
      "Doral'da toplanan 21. G20 Liderler Zirvesi'nin perde arkasından gökyüzünün yeni ağır sikletleri KAAN, F-35, J-20 ve Su-57'nin karşılaştırmasına; 1789 Fransız Meclisi'nin oturma düzeninden doğup iki buçuk asırdır siyaseti şekillendiren sağ ve sol kavramlarından yapay zekâ çağının mimarı Jensen Huang'a: dördüncü sayıda diplomasinin, gücün ve geleceğin izini sürüyoruz.",
    highlights: [
      {
        section: "Panoramik",
        title:
          "Doral'da Çatlakların Gölgesinde Küresel Diplomasi: 21. G20 Liderler Zirvesi",
        author: "Selim Bayraktaroğlu",
      },
      {
        section: "Çarklar Algoritmalar",
        title:
          "Gökyüzünün Yeni Ağır Sikletleri: KAAN, F-35, J-20 ve Su-57",
        author: "Mehmet Yiğithan Aydın",
      },
      {
        section: "Kırılma Noktası",
        title:
          "İki Buçuk Asırdır Dünya Siyasetini Etkileyen İki Kavram: Sağ ve Sol",
        author: "Reşad Mahir Akçin",
      },
      {
        section: "Portre",
        title: "Yapay Zekâ Çağının Mimarı: Jensen Huang",
        author: "İzzet Furkan Sucuoğlu",
      },
    ],
    pdfUrl: "/bulten/mavera-4.pdf",
    coverImage: "/bulten/mavera-4-kapak.webp",
    publishedAt: "2026-12-22",
  },
  {
    slug: "mavera-3",
    title: "Mavera",
    issueNumber: "3",
    period: "15 Aralık 2026",
    description:
      "Rusya ile NATO arasında olası bir savaşın tetikleyeceği nükleer gölgeden kopan tedarik zincirlerine; Brugge'ün taş sokaklarında doğup dünyanın ekonomik kalbine dönüşen borsaların yüzyıllara yayılan hikâyesinden, kapalı bir Yahudi gettosundan Avrupa'nın zirvesine yükselen Rothschild hanedanına ve ardında eşsiz bir entelektüel miras bırakan İlber Ortaylı'ya: üçüncü sayıda çatışmanın, sermayenin ve hafızanın izini sürüyoruz.",
    highlights: [
      {
        section: "Panoramik",
        title: "Olası Bir Savaş: NATO – Rusya",
        author: "Kerem Ünsal",
      },
      {
        section: "Çarklar Algoritmalar",
        title: "Finansın Can Damarı: Borsalar Nasıl Kuruldu?",
        author: "Selim Bayraktaroğlu",
      },
      {
        section: "Kırılma Noktası",
        title: "Kapalı Bir Yahudi Gettosundan Avrupa'nın Zirvesine: Rothschildler",
        author: "Muhammed İbrahim Aksakal",
      },
      {
        section: "Portre",
        title: "Türklüğün Tarih Yıldızı: İlber Ortaylı",
        author: "Eren Can",
      },
    ],
    pdfUrl: "/bulten/mavera-3.pdf",
    coverImage: "/bulten/mavera-3-kapak.webp",
    publishedAt: "2026-12-15",
  },
  {
    slug: "mavera-2",
    title: "Mavera",
    issueNumber: "2",
    period: "8 Aralık 2026",
    description:
      "Gölgedeki dev Palantir'in veri imparatorluğundan Neuralink'in biyolojik eşitsizliğe açılan kapısına, Avustralya'nın ceza kolonilerinden muasır ulusa uzanan hikâyesinden Warren Buffett'ın ardında bıraktığı mirasa: ikinci sayıda küresel iktidarın görünmeyen çarklarını izliyoruz.",
    highlights: [
      {
        section: "Küresel Bakış",
        title: "Gölgedeki Dev: Palantir",
        author: "Selim Bayraktaroğlu",
      },
      {
        section: "Çarklar Algoritmalar",
        title:
          "Gözün Ötesindeki İpler: Neuralink, Teknofeodalizm ve Yeni Biyolojik Eşitsizlik",
        author: "Mehmet Yiğithan Aydın",
      },
      {
        section: "Panoramik",
        title: "Hapishaneden Muasır Ulusa: Avustralya",
        author: "Selim Bayraktaroğlu",
      },
      {
        section: "Portre",
        title: "Omaha'nın Bilgesi'ne Veda: Sabrın ve Değerin Mimarı Warren Buffett",
        author: "İzzet Furkan Sucuoğlu",
      },
    ],
    pdfUrl: "/bulten/mavera-2.pdf",
    coverImage: "/bulten/mavera-2-kapak.webp",
    publishedAt: "2026-12-08",
  },
  {
    slug: "mavera-1",
    title: "Mavera",
    issueNumber: "1",
    period: "1 Aralık 2026",
    description:
      "Görülen âlemin ötesi. Bu sayıda Shenzhen'deki üçlü zirveyi 1945 Yalta'sıyla kıyaslıyor, buhar motorlarının iki bin yıllık yolculuğunda Sanayi Devrimi'nin gizli mimarlarını arıyor, 1962 Küba Füze Krizi'nde kıyametin 90 millik eşiğine bakıyor ve 167 yıllık bir sırrı çözen Türk matematikçi Levent Alpöge'yi portreliyoruz.",
    pdfUrl: "/bulten/mavera-1.pdf",
    coverImage: "/bulten/mavera-1-kapak.webp",
    publishedAt: "2026-12-01",
  },
].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));

/** En yeni sayı — bülten açılış sayfasının varsayılanı. */
export function getCurrentNewsletterIssue(): NewsletterIssue | null {
  return newsletterIssues[0] ?? null;
}

export function getNewsletterIssue(slug: string): NewsletterIssue | null {
  return newsletterIssues.find((issue) => issue.slug === slug) ?? null;
}

/**
 * Bir sayının komşuları. `newer` daha yeni, `older` daha eski sayıdır;
 * uçlarda ilgili taraf `null` döner.
 */
export function getNewsletterNeighbors(slug: string): {
  newer: NewsletterIssue | null;
  older: NewsletterIssue | null;
} {
  const index = newsletterIssues.findIndex((issue) => issue.slug === slug);
  if (index === -1) return { newer: null, older: null };

  return {
    newer: index > 0 ? newsletterIssues[index - 1] : null,
    older:
      index < newsletterIssues.length - 1 ? newsletterIssues[index + 1] : null,
  };
}

/** Arşivde gösterilecek sayılar — en yeniden en eskiye. */
export function getNewsletterArchive(excludeSlug?: string): NewsletterIssue[] {
  return excludeSlug
    ? newsletterIssues.filter((issue) => issue.slug !== excludeSlug)
    : newsletterIssues;
}
