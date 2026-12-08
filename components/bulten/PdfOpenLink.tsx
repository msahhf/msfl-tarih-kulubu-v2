/**
 * Sayının PDF'ini yeni sekmede açan ikincil eylem düğmesi. Bülten açılışında
 * ve sayı sayfalarında aynı görünümü korur.
 */
export function PdfOpenLink({ href }: { href: string }) {
  return (
    <a
      href={href}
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
  );
}
