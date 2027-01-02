# SK Creation

Website of SK Creation, books and portfolio of Dr. SK: [skcreation.org](https://www.skcreation.org)

| Page | What it is |
|---|---|
| `/` | Motto, four tech books with a link to the book site, and three books on everyday life with a link to the Amazon author page. Each book links to Amazon |
| `/portfolio` | Dr. SK: experience, projects, skills, education, certifications, and the contact form with its privacy note. The name and the list of sections fit one screen. Each section opens in black, step by step along a line, and has its own link (`/portfolio#experience`). All but the form are printed |

Old addresses redirect to these pages, see `next.config.js`.

## Change the content

- Books, each with its hook: `BOOKS` (tech) and `LIFE_BOOKS` (everyday life) in `src/lib/portfolio.ts`
- Portfolio: `src/lib/portfolio.ts`, its products: `src/lib/products.ts`, with pictures in `public/products`
- Social and email links: `src/lib/links.ts`
- Colors and font: `tailwind.config.ts`

## Run it

```bash
npm install
npm run dev
```

Before a release:

```bash
npm run lint && npm run typecheck && npm test && npm run build
```

## Settings

The contact form needs one mail service. Set these in Vercel, never in the code.

| Name | For |
|---|---|
| `RESEND_API_KEY`, `RESEND_FROM_EMAIL` | Mail through Resend |
| `ZOHO_MAIL_USER`, `ZOHO_MAIL_PASS` | Mail through Zoho |
| `NOTIFICATION_TO_EMAIL` | Who receives the messages |
| `NEXT_PUBLIC_SITE_URL` | Address of the site |
