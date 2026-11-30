import { newsletterNoteRepository } from "@/lib/db/repositories";
import { isKnownNewsletterIssue } from "@/lib/newsletter/notes";
import { createNotesHandler } from "@/lib/notes/route-handler";

const { GET, POST } = createNotesHandler({
  repository: newsletterNoteRepository,
  prefix: "bulten",
  isKnownIssue: isKnownNewsletterIssue,
});

export { GET, POST };