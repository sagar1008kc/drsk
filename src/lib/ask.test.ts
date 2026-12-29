import { expect, it } from 'vitest';
import { ask, ENTRIES } from './ask';

const titles = (q: string) => { const a = ask(q); return a && 'groups' in a ? a.groups.flatMap((g) => g.titles) : []; };

it('opens a section by its name or an everyday word for it', () => {
  expect(ask('Experience')).toEqual({ kind: 'open', target: 'experience' });
  expect(ask('show me the certs')).toEqual({ kind: 'open', target: 'certifications' });
  expect(ask('contact')).toEqual({ kind: 'open', target: 'contact' });
  expect(ask('  ')).toBeNull();
});

it('answers a question from what the page says', () => {
  expect(titles('Does Dr. SK know Kubernetes?')).toEqual(['Kubernetes']);
  expect(titles('k8s')).toEqual(['Kubernetes']);
  expect(titles('azure')).toEqual(expect.arrayContaining(['Cosmos DB', 'Azure DevOps Engineer']));
  expect(titles('agents')).toContain('Load-Bearing AI Agents');
  expect(titles('doctorate')).toEqual(['Doctor of Business Administration']);
});

it('never claims something that is not there', () => {
  expect(ask('Java')).toEqual({ kind: 'none', words: 'java' });
  expect(ask('Rust or Go')?.kind).toBe('none');
  expect(ask('constructor')?.kind).toBe('none');
  expect(ask('.*')?.kind).toBe('none');
});

it('compares a job description, without being fooled by everyday words', () => {
  const jd = 'We are looking for an engineer who can react quickly, monitor business functions and improve streaming of information across teams. You will build LLM applications in Python with LangGraph and retrieval-augmented generation, deploy to K8s on GCP, and work with PostgreSQL and Java every day.';
  const found = titles(jd);
  expect(ask(jd)?.kind).toBe('job');
  expect(found.sort()).toEqual(['Kubernetes', 'LangGraph', 'Postgres', 'Python', 'RAG']);
  expect(ask('We need a pastry chef who loves early mornings, sourdough, croissants, cakes and people, and who wants to lead a small team in a busy bakery near the river in town.')?.kind).toBe('none');
});

it('finds every entry by its own title', () => {
  for (const e of ENTRIES) { const a = ask(e.title); expect(a && a.kind !== 'none', e.title).toBe(true); }
});
