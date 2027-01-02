const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** The start of "May 2019 – Oct 2026", counted in months. */
export function start(dates: string) {
  const [month, year] = dates.split(' – ')[0].split(' ');
  return Number(year) * 12 + MONTHS.indexOf(month);
}
