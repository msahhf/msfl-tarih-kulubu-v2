import { magazineNoteRepository } from "@/lib/db/repositories";
import { isKnownMagazineIssue } from "@/lib/magazine/notes";
import { createNotesHandler } from "@/lib/notes/route-handler";

const { GET, POST } = createNotesHandler({
  repository: magazineNoteRepository,
  prefix: "dergi",
  isKnownIssue: isKnownMagazineIssue,
});

export { GET, POST };