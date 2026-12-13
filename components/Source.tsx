import { sources, type SourceCode } from "@/lib/sources";

// A small "Source: S1, S3" line placed under a fact. Each code is a link
// to the IFRS Foundation page; it opens in a new tab.
export function Source({ codes }: { codes: SourceCode[] }) {
  return (
    <p className="source">
      Source:{" "}
      {codes.map((code, i) => (
        <span key={code}>
          {i > 0 && ", "}
          <a href={sources[code].url} target="_blank" rel="noopener noreferrer" title={sources[code].title}>
            {code}
          </a>
        </span>
      ))}
    </p>
  );
}

// The full list of sources used on a page, shown at the bottom.
export function SourceList({ codes }: { codes: SourceCode[] }) {
  return (
    <section>
      <h2>Sources used on this page</h2>
      <ul className="sources-list">
        {codes.map((code) => (
          <li key={code}>
            <strong>{code}</strong> – {sources[code].title}
            <br />
            <a href={sources[code].url} target="_blank" rel="noopener noreferrer">
              {sources[code].url}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
