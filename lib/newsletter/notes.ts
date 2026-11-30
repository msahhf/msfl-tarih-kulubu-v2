import { newsletterIssues } from "@/content/bulten";
import { newsletterNoteRepository } from "@/lib/db/repositories";
import type { PublicMagazineNote } from "@/types/magazine-note";

/** Yalnızca yayımdaki (kayıtlı) sayılara not bırakılabilir. */
export function isKnownNewsletterIssue(slug: string): boolean {
  return newsletterIssues.some((issue) => issue.slug === slug);
}

export function findNewsletterIssue(slug: string) {
  return newsletterIssues.find((issue) => issue.slug === slug) ?? null;
}

/**
 * Bir sayının okuyucu notlarını istemciye güvenli biçimde döndürür.
 * Veritabanı erişilemezse bülten sayfası çökmesin diye boş liste döner.
 */
export async function listNewsletterNotes(
  issueSlug: string
): Promise<PublicMagazineNote[]> {
  if (!isKnownNewsletterIssue(issueSlug)) return [];

  try {
    const notes = await newsletterNoteRepository.findByIssue(issueSlug);
    return notes.map(newsletterNoteRepository.toPublicNote);
  } catch (error) {
    console.error("Bülten okuyucu notları yüklenemedi:", error);
    return [];
  }
}