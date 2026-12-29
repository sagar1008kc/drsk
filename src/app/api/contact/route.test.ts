import { beforeEach, expect, it, vi } from 'vitest';

const send = vi.hoisted(() => vi.fn());
vi.mock('@/lib/mail', () => ({
  getNotificationInboxEmail: () => 'team@example.com',
  sendHtmlEmail: send,
  sendWebsiteQuoteCustomerConfirmation: vi.fn(),
}));

import { POST } from './route';

let visitor = 0;
const post = (body: object, ip = `10.0.0.${++visitor}`) =>
  POST(new Request('http://localhost/api/contact', { method: 'POST', headers: { 'x-forwarded-for': ip }, body: JSON.stringify(body) }));
const MESSAGE = { name: 'Ann', email: 'ann@example.com', message: 'Hello', company: '' };

beforeEach(() => send.mockReset().mockResolvedValue(true));

it('sends the message to the team, with the visitor as reply address', async () => {
  expect((await post(MESSAGE)).status).toBe(200);
  expect(send).toHaveBeenCalledOnce();
  expect(send.mock.calls[0][0]).toMatchObject({ to: 'team@example.com', replyTo: 'ann@example.com' });
  expect(send.mock.calls[0][0].html).toContain('Hello');
});

it('does not pass HTML from the message on', async () => {
  await post({ ...MESSAGE, message: '<img src=x onerror=alert(1)>' });
  expect(send.mock.calls[0][0].html).not.toContain('<img src=x');
});

it('refuses missing fields and wrong addresses', async () => {
  expect((await post({ ...MESSAGE, message: ' ' })).status).toBe(400);
  expect((await post({ ...MESSAGE, email: 'ann' })).status).toBe(400);
  expect(send).not.toHaveBeenCalled();
});

it('drops messages with the hidden field filled in', async () => {
  expect((await post({ ...MESSAGE, company: 'Bot Inc' })).status).toBe(200);
  expect(send).not.toHaveBeenCalled();
});

it('says so when the mail was not sent', async () => {
  send.mockResolvedValue(false);
  expect((await post(MESSAGE)).status).toBe(500);
});

it('stops after six messages in an hour', async () => {
  for (let i = 0; i < 6; i++) expect((await post(MESSAGE, '10.1.1.1')).status).toBe(200);
  expect((await post(MESSAGE, '10.1.1.1')).status).toBe(429);
});
