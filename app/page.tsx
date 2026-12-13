import Link from "next/link";
import { Source, SourceList } from "@/components/Source";

// HOME PAGE
export default function Home() {
  return (
    <>
      <h1>Getting ready for IFRS 18</h1>
      <p className="lead">
        IFRS 18 <em>Presentation and Disclosure in Financial Statements</em> is a new IFRS
        Accounting Standard about how companies present and disclose information in their financial
        statements, with a focus on the statement of profit or loss.
      </p>
      <p>
        It does not change how companies measure financial performance, but it changes how they
        present and disclose it. The IFRS Foundation says it will affect all companies in all
        industries.
      </p>
      <Source codes={["S3"]} />

      <h2>Four key facts</h2>
      <div className="cards two-col">
        <div className="card">
          <p className="label">Issued</p>
          <p className="value">9 April 2024</p>
          <p>Issued by the International Accounting Standards Board (IASB).</p>
          <Source codes={["S5", "S1"]} />
        </div>

        <div className="card">
          <p className="label">Effective date</p>
          <p className="value">1 January 2027</p>
          <p>
            For annual reporting periods beginning on or after 1 January 2027. Earlier application
            is permitted.
          </p>
          <Source codes={["S1", "S2"]} />
        </div>

        <div className="card">
          <p className="label">What it replaces</p>
          <p className="value">IAS 1</p>
          <p>
            It replaces IAS 1 <em>Presentation of Financial Statements</em>. Unchanged IAS 1
            requirements were moved into IFRS 18 and other Standards (such as IAS 8 and IFRS 7).
          </p>
          <Source codes={["S1", "S3"]} />
        </div>

        <div className="card">
          <p className="label">How it is applied</p>
          <p className="value">Retrospectively</p>
          <p>
            Companies restate comparative information for the prior year, in accordance with IAS 8.
            The new requirements also apply to interim financial statements in the first year.
          </p>
          <Source codes={["S3"]} />
        </div>
      </div>

      <h2>Use this site</h2>
      <ul>
        <li>
          <Link href="/what-changes">What changes</Link> – the five main changes in plain words.
        </li>
        <li>
          <Link href="/your-dates">Your dates</Link> – pick your year-end month to see your first
          IFRS 18 year and the comparative year to restate.
        </li>
        <li>
          <Link href="/checklist">Checklist</Link> – eight transition tasks you can tick off.
        </li>
      </ul>

      <SourceList codes={["S1", "S2", "S3", "S5"]} />
    </>
  );
}
