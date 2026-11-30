import {
  MAX_NOTES_PER_ISSUE,
  createNotesRepository,
  toPublicNote,
} from "./notes-repository";

export { MAX_NOTES_PER_ISSUE, toPublicNote };

/**
 * Bülten okuyucu notları. Dergi notlarından ayrı koleksiyon (`newsletter_notes`)
 * kullanır; böylece iki yayının notları birbirine karışmaz.
 */
const repository = createNotesRepository("newsletter_notes");

export const findByIssue = repository.findByIssue;
export const countByIssue = repository.countByIssue;
export const findRecentByEmail = repository.findRecentByEmail;
export const createNote = repository.createNote;
export const deleteNote = repository.deleteNote;
export const deleteByIssue = repository.deleteByIssue;
