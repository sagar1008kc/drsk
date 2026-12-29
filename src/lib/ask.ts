import { BOOKS, CERTIFICATES, CODE, DEGREES, EARLIER, JOBS, SKILLS } from '@/lib/portfolio';
import { PRODUCTS } from '@/lib/products';

export const SECTIONS = { experience: 'Experience', projects: 'Projects', skills: 'Skills', education: 'Education', certifications: 'Certifications', books: 'Books' } as const;
export type SectionId = keyof typeof SECTIONS;
type Entry = { section: SectionId; title: string; text: string };

/** Everything the page says, as short entries. Answers only ever come from here. */
export const ENTRIES: Entry[] = [
  ...[...JOBS, ...EARLIER].map((j) => ({ section: 'experience' as const, title: j.role, text: `${j.org} ${j.place} ${j.dates}` })),
  ...PRODUCTS.map((p) => ({ section: 'projects' as const, title: p.name, text: `${p.host} ${p.what} ${p.after}` })),
  ...CODE.map((c) => ({ section: 'projects' as const, title: c.name, text: c.what })),
  ...SKILLS.flatMap(([group, items]) => items.map((title) => ({ section: 'skills' as const, title, text: group }))),
  ...DEGREES.map((d) => ({ section: 'education' as const, title: d.degree, text: `${d.field} ${d.school}` })),
  ...CERTIFICATES.map((c) => ({ section: 'certifications' as const, title: c.name, text: `${c.by} certificate certified` })),
  ...BOOKS.map((b) => ({ section: 'books' as const, title: b.title, text: `${b.what} author Amazon` })),
];

const NAMES: Record<string, SectionId | 'contact' | 'print'> = {
  experience: 'experience', jobs: 'experience', job: 'experience', work: 'experience', career: 'experience',
  projects: 'projects', project: 'projects', products: 'projects', code: 'projects',
  skills: 'skills', skill: 'skills', tools: 'skills', stack: 'skills',
  education: 'education', degree: 'education', degrees: 'education', university: 'education',
  certifications: 'certifications', certification: 'certifications', certificates: 'certifications', certs: 'certifications',
  books: 'books', book: 'books',
  contact: 'contact', email: 'contact', hire: 'contact',
  resume: 'print', cv: 'print', pdf: 'print', print: 'print',
};

/** Other words for the same thing. */
const SAME: [RegExp, string][] = [
  [/\bk8s\b/gi, 'Kubernetes'], [/\bgcp\b/gi, 'Google Cloud'], [/\bpostgresql\b/gi, 'Postgres'], [/\bnext(js| js)\b/gi, 'Next.js'], [/\breactjs\b/gi, 'React'],
  [/\b(open ?ai|chatgpt)\b/gi, 'GPT'], [/\banthropic\b/gi, 'Claude'], [/\bretrieval[- ]augmented generation\b/gi, 'RAG'], [/\bmodel context protocol\b/gi, 'MCP'], [/\bph\.?d\b/gi, 'Doctor'], [/\bdoctorate\b/gi, 'Doctor'],
];
/** Words that are also everyday English. In a job description they only count in this form. */
const STRICT: Record<string, RegExp> = {
  React: /\bReact\b/, Functions: /azure functions/i, Monitor: /azure monitor/i, Streaming: /(token|response|llm) streaming|streaming responses/i,
  'Tool use': /tool[- ](use|calling)/i, 'AI Search': /azure (ai|cognitive) search/i, 'Container Apps': /container apps/i, ADK: /\bADK\b/, AKS: /\bAKS\b/, RAG: /\bRAG\b/, GPT: /\bGPT\b/i,
};
const SMALL = new Set('a an and any are as at be by can could dr sk did do does ever for from give has have he her him his how i in is it know knows me my of on or she show tell that the their them they this to us use used uses using was what when where which who why with worked years you your about much many experienced skilled good open find list'.split(' '));

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const same = (s: string) => SAME.reduce((t, [from, to]) => t.replace(from, to), s);
/** From four letters on, the start of a word is enough: "agent" finds "agents". */
const has = (text: string, word: string) => new RegExp(`(^|[^\\p{L}\\p{N}])${escape(word)}${word.length > 3 ? '' : '(?![\\p{L}\\p{N}])'}`, 'iu').test(text);

export type Group = { section: SectionId; titles: string[] };
export type Answer =
  | { kind: 'open'; target: SectionId | 'contact' | 'print' }
  | { kind: 'found' | 'job'; groups: Group[]; count: number }
  | { kind: 'none'; words: string };

const group = (entries: Entry[]): Group[] =>
  (Object.keys(SECTIONS) as SectionId[]).map((section) => ({ section, titles: [...new Set(entries.filter((e) => e.section === section).map((e) => e.title))] })).filter((g) => g.titles.length);

export const isJobDescription = (text: string) => text.trim().split(/\s+/).length > 25;

/** Looks up a section, a word or a question, or compares a whole job description with the skills and certificates. */
export function ask(input: string): Answer | null {
  const text = same(input.trim());
  if (!text) return null;
  if (isJobDescription(text)) {
    const hits = ENTRIES.filter((e) => (e.section === 'skills' || e.section === 'certifications') && (STRICT[e.title] ?? new RegExp(`(^|[^\\p{L}\\p{N}])${escape(e.title)}(?![\\p{L}\\p{N}])`, 'iu')).test(text));
    return hits.length ? { kind: 'job', groups: group(hits), count: hits.length } : { kind: 'none', words: 'this job description' };
  }
  const words = text.toLowerCase().split(/[^\p{L}\p{N}.+#-]+/u).map((w) => w.replace(/^[.-]+|[.-]+$/g, '')).filter((w) => w && !SMALL.has(w));
  if (words.length === 1 && Object.hasOwn(NAMES, words[0])) return { kind: 'open', target: NAMES[words[0]] };
  const search = words.filter((w) => !Object.hasOwn(NAMES, w));
  const wanted = search.length ? search : words;
  const scored = ENTRIES.map((e) => ({ e, n: wanted.filter((w) => has(`${e.title} ${e.text}`, w)).length })).filter((x) => x.n);
  if (!scored.length) return { kind: 'none', words: wanted.join(' ') || input.trim() };
  const best = Math.max(...scored.map((x) => x.n));
  const hits = scored.filter((x) => x.n === best).map((x) => x.e);
  return { kind: 'found', groups: group(hits), count: hits.length };
}
