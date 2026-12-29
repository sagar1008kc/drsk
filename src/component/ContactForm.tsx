'use client';

import { type ChangeEvent, type FormEvent, useState } from 'react';
import { isEmail } from '@/lib/email';

const EMPTY = { name: '', email: '', message: '', company: '' };
const LIMIT = 1000;
const field = 'mt-1.5 block w-full rounded-xl border border-ink-soft/60 bg-white px-4 text-base text-ink focus:border-field focus:outline focus:outline-2 focus:outline-offset-0 focus:outline-field';

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const change = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === 'message' ? value.slice(0, LIMIT) : value }));
    setError('');
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (state === 'sending') return;
    if (!form.name.trim() || !form.message.trim()) return setError('Please fill in your name and a message.');
    if (!isEmail(form.email.trim())) return setError('Please check your email address.');
    setState('sending');
    setError('');
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = (await response.json().catch(() => null)) as { error?: string; message?: string } | null;
      if (!response.ok) throw new Error(data?.error || data?.message || 'Your message could not be sent. Please try again.');
      setForm(EMPTY);
      setState('sent');
    } catch (err) {
      setState('idle');
      setError(err instanceof TypeError ? 'No connection. Your message is still here, please try again.' : (err as Error).message);
    }
  };

  if (state === 'sent') {
    return (
      <div role="status" className="rounded-2xl bg-paper-dim p-6 sm:p-10">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Message sent</h2>
        <p className="mt-3 text-lg leading-relaxed text-ink-soft">Thank you. We usually reply within one or two business days.</p>
        <button type="button" onClick={() => setState('idle')} className="button mt-6 ring-1 ring-inset ring-ink hover:bg-white">Write another message</button>
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <label className="block font-semibold">Name<input name="name" autoComplete="name" value={form.name} onChange={change} className={`${field} h-12 font-normal`} /></label>
      <label className="block font-semibold">Email<input name="email" type="email" inputMode="email" autoComplete="email" value={form.email} onChange={change} className={`${field} h-12 font-normal`} /></label>
      <label className="block font-semibold">
        Message
        <textarea name="message" rows={6} maxLength={LIMIT} value={form.message} onChange={change} className={`${field} resize-y py-3 font-normal leading-relaxed`} />
        {form.message.length >= 800 ? <span className="mt-1 block text-right text-[0.9375rem] font-normal text-ink-soft">{form.message.length} of {LIMIT}</span> : null}
      </label>
      {/* Hidden from people. The server drops messages that fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden"><label>Company<input name="company" tabIndex={-1} autoComplete="off" value={form.company} onChange={change} /></label></div>
      {error ? <p role="alert" className="rounded-xl border border-red-700 bg-red-50 px-4 py-3 text-red-900">{error}</p> : null}
      <button type="submit" disabled={state === 'sending'} className="button w-full bg-field text-white hover:bg-field-deep disabled:opacity-70 sm:w-fit">{state === 'sending' ? 'Sending…' : 'Send message'}</button>
    </form>
  );
}
