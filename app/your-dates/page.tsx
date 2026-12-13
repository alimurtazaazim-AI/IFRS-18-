"use client"; // this page reacts to the month you pick, so it runs in the browser

import { useState } from "react";
import { Source, SourceList } from "@/components/Source";
import { ifrs18Dates, monthNames } from "@/lib/dates";

export default function YourDates() {
  // The month picked in the drop-down (1 = January ... 12 = December). Starts on June.
  const [yearEndMonth, setYearEndMonth] = useState(6);
  const { firstYear, comparativeYear } = ifrs18Dates(yearEndMonth);

  return (
    <>
      <h1>Your dates</h1>
      <p className="lead">
        Pick the month your financial year ends. The page shows your first IFRS 18 year and the
        comparative year you will need to restate.
      </p>

      <label htmlFor="year-end">My financial year ends in</label>
      <select
        id="year-end"
        value={yearEndMonth}
        onChange={(e) => setYearEndMonth(Number(e.target.value))}
      >
        {monthNames.map((name, i) => (
          <option key={name} value={i + 1}>
            {name}
          </option>
        ))}
      </select>

      <div className="cards two-col">
        <div className="card">
          <p className="label">Your first IFRS 18 year</p>
          <p className="value" data-testid="first-year">
            {firstYear.start} to {firstYear.end}
          </p>
          <p>
            The first annual period beginning on or after 1 January 2027, when IFRS 18 becomes
            effective.
          </p>
          <Source codes={["S1", "S2"]} />
        </div>

        <div className="card">
          <p className="label">Comparative year to restate</p>
          <p className="value" data-testid="comparative-year">
            {comparativeYear.start} to {comparativeYear.end}
          </p>
          <p>
            IFRS 18 is applied retrospectively: comparative information for the prior year is
            restated in accordance with IAS 8.
          </p>
          <Source codes={["S3"]} />
        </div>
      </div>

      <div className="note">
        <p>
          <strong>Please note</strong>
        </p>
        <p>
          This assumes a normal 12-month financial year and that you do not choose to apply IFRS 18
          early (earlier application is permitted).
        </p>
        <p>
          IFRS 18 also applies to interim financial statements in the first year, so interim
          reports in your first IFRS 18 year will need the new requirements too.
        </p>
        <p>
          Check with your local regulator when IFRS 18 must be applied where you report. This site
          does not cover local adoption.
        </p>
      </div>

      <SourceList codes={["S1", "S2", "S3"]} />
    </>
  );
}
