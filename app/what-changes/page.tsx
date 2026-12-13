import type { Metadata } from "next";
import { Source, SourceList } from "@/components/Source";
import type { SourceCode } from "@/lib/sources";

export const metadata: Metadata = { title: "What changes – IFRS 18 Ready" };

// The five main changes. To edit the wording, change the text between the quotes.
const changes: { title: string; text: string[]; sources: SourceCode[] }[] = [
  {
    title: "Five categories in the statement of profit or loss",
    text: [
      "Income and expenses are classified into five categories: operating, investing, financing, income taxes and discontinued operations.",
      "Operating is the default category: anything not classified in another category goes there, including unusual or volatile items.",
      "Banks, insurers and other companies whose main business is investing or lending classify some of those items in operating instead.",
    ],
    sources: ["S3", "S4"],
  },
  {
    title: "Two new required subtotals",
    text: [
      "Companies must present two new defined subtotals: operating profit, and profit before financing and income taxes.",
      "These give every statement of profit or loss a consistent structure, so investors can compare companies more easily.",
      "The overall profit figure itself does not change.",
    ],
    sources: ["S1", "S3"],
  },
  {
    title: "Management-defined performance measures (MPMs)",
    text: [
      "MPMs are subtotals of income and expenses, not specified by IFRS Accounting Standards, that a company uses in public communications outside the financial statements to show management's view of its performance (for example, adjusted profit).",
      "Companies must disclose them in a single note, including a reconciliation to the most directly comparable IFRS subtotal, showing the tax effect and the effect on non-controlling interests.",
      "Measures that are not subtotals of income and expenses, such as free cash flow, are not MPMs.",
    ],
    sources: ["S1", "S3"],
  },
  {
    title: "Better grouping of information (aggregation and disaggregation)",
    text: [
      "New principles say to group items that share characteristics, separate items that do not, and avoid hiding material information in too much or too little detail.",
      "Operating expenses are presented by nature, by function, or a mix, whichever gives the most useful summary.",
      "Companies presenting expenses by function must disclose in the notes the depreciation, amortisation, employee benefits, impairment losses and inventory write-downs in each line item.",
    ],
    sources: ["S1", "S3"],
  },
  {
    title: "Limited changes to the statement of cash flows",
    text: [
      "IFRS 18 came with limited amendments to IAS 7 Statement of Cash Flows.",
      "Operating profit becomes the starting point for operating cash flows under the indirect method.",
      "For most companies, interest and dividends paid generally go in financing activities, and interest and dividends received generally go in investing activities.",
    ],
    sources: ["S3"],
  },
];

export default function WhatChanges() {
  return (
    <>
      <h1>What changes</h1>
      <p className="lead">
        The five main changes from IAS 1 to IFRS 18, each in plain words. IFRS 18 changes
        presentation and disclosure, not measurement.
      </p>
      <Source codes={["S3"]} />

      <div className="cards">
        {changes.map((change, i) => (
          <div className="card" key={change.title}>
            <h3>
              <span className="number">{i + 1}</span>
              {change.title}
            </h3>
            {change.text.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
            <Source codes={change.sources} />
          </div>
        ))}
      </div>

      <SourceList codes={["S1", "S3", "S4"]} />
    </>
  );
}
