import { expect, it } from 'vitest';
import { start } from './dates';
import { EARLIER, JOBS } from './portfolio';

it('reads the start of a job', () => {
  expect(start('Jan 2024 – Oct 2026')).toBe(2024 * 12);
  expect(start('Oct 2026 – Present')).toBe(2026 * 12 + 9);
});

it('lists the jobs from the latest to the oldest', () => {
  const starts = [...JOBS, ...EARLIER].map((j) => start(j.dates));
  expect(starts.every(Number.isFinite)).toBe(true);
  expect(starts).toEqual([...starts].sort((a, b) => b - a));
});
