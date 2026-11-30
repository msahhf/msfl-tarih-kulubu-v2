import {
  MAX_NOTES_PER_ISSUE,
  createNotesRepository,
  toPublicNote,
} from "./notes-repository";

export { MAX_NOTES_PER_ISSUE, toPublicNote };

/**
 * Dergi okuyucu notları. Koleksiyon adı `magazine_notes`; davranış
 * `notes-repository` içindeki ortak uygulamadan gelir.
 */
const repository = createNotesRepository("magazine_notes");

export const findByIssue = repository.findByIssue;
export const countByIssue = repository.countByIssue;
export const findRecentByEmail = repository.findRecentByEmail;
export const createNote = repository.createNote;
export const deleteNote = repository.deleteNote;
export const deleteByIssue = repository.deleteByIssue;
