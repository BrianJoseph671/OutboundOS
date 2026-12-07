const RESEARCH_START = "[AI Research]";
const RESEARCH_END = "[/AI Research]";

/**
 * Keep user-written notes when a research run stores its writeup in `notes`.
 * A previous generated section is replaced. Text before that section, and text
 * after a closed section, is left in place. Blank research does not change notes.
 */
export function mergeResearchNotes(
  existingNotes: string | null | undefined,
  research: string,
): string | undefined {
  const trimmed = research.trim();
  if (!trimmed) return undefined;

  const block = `${RESEARCH_START}\n${trimmed}\n${RESEARCH_END}`;
  const prior = (existingNotes ?? "").trim();
  if (!prior) return block;

  const start = prior.indexOf(RESEARCH_START);
  const end = prior.indexOf(RESEARCH_END);

  if (start !== -1 && end > start) {
    const before = prior.slice(0, start).trim();
    const after = prior.slice(end + RESEARCH_END.length).trim();
    return [before, block, after].filter((part) => part.length > 0).join("\n\n");
  }

  if (start !== -1) {
    const before = prior.slice(0, start).trim();
    return before ? `${before}\n\n${block}` : block;
  }

  return `${prior}\n\n${block}`;
}
