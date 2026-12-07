import { describe, expect, it } from "vitest";
import { mergeResearchNotes } from "../utils/researchNotes";

describe("mergeResearchNotes", () => {
  it("stores research when the contact has no notes", () => {
    expect(mergeResearchNotes(null, "Former PM at Acme.")).toBe(
      "[AI Research]\nFormer PM at Acme.\n[/AI Research]",
    );
  });

  it("keeps notes the user wrote before research is saved", () => {
    expect(mergeResearchNotes("Met at ND conference. Follow up in March.", "Former PM at Acme.")).toBe(
      "Met at ND conference. Follow up in March.\n\n[AI Research]\nFormer PM at Acme.\n[/AI Research]",
    );
  });

  it("refreshes an existing research section without dropping the user's notes", () => {
    const existing = [
      "Met at ND conference. Follow up in March.",
      "[AI Research]",
      "Old writeup.",
      "[/AI Research]",
      "Introduced by Sam.",
    ].join("\n\n");

    expect(mergeResearchNotes(existing, "Updated writeup.")).toBe(
      [
        "Met at ND conference. Follow up in March.",
        "[AI Research]\nUpdated writeup.\n[/AI Research]",
        "Introduced by Sam.",
      ].join("\n\n"),
    );
  });

  it("replaces a legacy research block and keeps notes written above it", () => {
    const existing = "Call her next week.\n\n[AI Research]\nOld writeup the previous run saved.";
    expect(mergeResearchNotes(existing, "New writeup.")).toBe(
      "Call her next week.\n\n[AI Research]\nNew writeup.\n[/AI Research]",
    );
  });

  it("does not change notes when research is blank", () => {
    expect(mergeResearchNotes("Keep me", "   ")).toBeUndefined();
  });
});
