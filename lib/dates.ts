// Date working for the "Your dates" page.
//
// The rule (Source S1, S2, S3): IFRS 18 applies to annual reporting periods
// beginning on or after 1 January 2027. The comparative year for the prior
// period is restated (Source S3).
//
// For a 12-month financial year that ends in a given month, the year always
// begins on the 1st of the NEXT month. So the first IFRS 18 year is the first
// such year that begins in 2027 or later:
//   - December year-end -> 1 January 2027 to 31 December 2027
//   - June year-end     -> 1 July 2027 to 30 June 2028
// The comparative year is the 12 months just before that.

export const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export type Period = { start: string; end: string };

// Number of days in a month (month is 1 to 12).
function daysInMonth(year: number, month: number): number {
  // Day 0 of the next month is the last day of this month.
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

// Writes a date as, for example, "1 July 2027".
function formatDate(day: number, month: number, year: number): string {
  return `${day} ${monthNames[month - 1]} ${year}`;
}

// yearEndMonth is 1 (January) to 12 (December).
export function ifrs18Dates(yearEndMonth: number): {
  firstYear: Period;
  comparativeYear: Period;
} {
  // The month the financial year starts (the month after the year-end month).
  const startMonth = yearEndMonth === 12 ? 1 : yearEndMonth + 1;
  // The first year starting on or after 1 January 2027 starts in 2027.
  const startYear = 2027;
  // A December year-end finishes in the same calendar year; any other month finishes the next year.
  const endYear = yearEndMonth === 12 ? startYear : startYear + 1;

  const period = (offset: number): Period => ({
    start: formatDate(1, startMonth, startYear - offset),
    end: formatDate(daysInMonth(endYear - offset, yearEndMonth), yearEndMonth, endYear - offset),
  });

  return {
    firstYear: period(0),
    comparativeYear: period(1),
  };
}
