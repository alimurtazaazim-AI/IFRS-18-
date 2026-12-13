// The IFRS Foundation pages that every fact on this site comes from.
// Each page links to its sources by the short code (S1, S2 ...).
// To add a source, copy one entry and change the code, title and address.

export type SourceCode = "S1" | "S2" | "S3" | "S4" | "S5";

export const sources: Record<SourceCode, { title: string; url: string }> = {
  S1: {
    title:
      "IFRS Foundation – IFRS 18 Presentation and Disclosure in Financial Statements (standard page)",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  S2: {
    title: "IFRS Foundation – Primary Financial Statements (completed project page)",
    url: "https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/",
  },
  S3: {
    title: "IFRS Foundation – IFRS 18 Project Summary, April 2024 (PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf",
  },
  S4: {
    title: "IFRS Foundation – IFRS 18 on one page, April 2024 (PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/ifrs18-one-page-april2024.pdf",
  },
  S5: {
    title: "IFRS Foundation – IFRS 18 supporting materials page",
    url: "https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/",
  },
};
