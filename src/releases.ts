// Works out which books are new from the "released:" line in their files.

/** How many months a book stays on the New Releases page. */
export const NEW_FOR_MONTHS = 6;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const iso = (year: number, month: number, day: number) => [year, String(month).padStart(2, '0'), String(day).padStart(2, '0')].join('-');

/**
 * The date in a "released:" line, as YYYY-MM-DD: "October 3, 2026", "Scheduled for January 1, 2027", or "June 2025",
 * which counts as the 1st. Undefined when there's no date, such as "Coming soon".
 */
export function releaseDate(released: string): string | undefined {
  const match = released.match(/([A-Z][a-z]+) (?:(\d{1,2}), )?(\d{4})\b/);
  const month = match ? MONTHS.indexOf(match[1]) + 1 : 0;
  return match && month ? iso(Number(match[3]), month, Number(match[2] ?? 1)) : undefined;
}

/** The books that came out in the past few months, newest first. `today` is YYYY-MM-DD. */
export function newReleases<T extends { released: string }>(books: T[], today: string): T[] {
  const [year, month, day] = today.split('-').map(Number);
  const months = year * 12 + month - 1 - NEW_FOR_MONTHS;
  const oldest = iso(Math.floor(months / 12), (months % 12) + 1, day);
  return books
    .map((book) => ({ book, date: releaseDate(book.released) }))
    .filter(({ date }) => date !== undefined && date >= oldest && date <= today)
    .sort((a, b) => b.date!.localeCompare(a.date!))
    .map(({ book }) => book);
}
