import { expect, it } from 'vitest';
import { span } from './dates';
import { EARLIER, JOBS } from './portfolio';

it('puts every job on the axis', () => {
  for (const j of [...JOBS, ...EARLIER]) { const s = span(j.dates, new Date('2026-12-29')); expect(s.left, j.role).toBeGreaterThanOrEqual(0); expect(s.width, j.role).toBeGreaterThan(0); expect(s.left + s.width).toBeLessThanOrEqual(100.001); }
  expect(span('Jan 2008 – Jan 2027')).toEqual({ left: 0, width: 100 });
  expect(span('Oct 2026 – Present', new Date('2030-01-01')).width).toBeGreaterThan(0);
});
