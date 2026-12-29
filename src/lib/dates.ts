const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const AXIS = { from: 2008, to: 2027 };

/** "May 2019 – Oct 2026" as a place on the axis, in percent. */
export function span(dates: string, now = new Date()) {
  const year = (s: string) => {
    if (s === 'Present') return now.getUTCFullYear() + (now.getUTCMonth() + 1) / 12;
    const [m, y] = s.split(' ');
    return Number(y) + MONTHS.indexOf(m) / 12;
  };
  const [start, end] = dates.split(' – ').map(year);
  const at = (y: number) => ((Math.min(y, AXIS.to) - AXIS.from) / (AXIS.to - AXIS.from)) * 100;
  return { left: at(start), width: at(end) - at(start) };
}
