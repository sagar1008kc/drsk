# SK Creation

Website of SK Creation, an independent software studio: [skcreation.org](https://www.skcreation.org)

| Page | What it is |
|---|---|
| `/` | The studio and its products |
| `/portfolio` | Sagar Khatri: experience, projects, skills, education, certifications and books. Each section opens and closes, has its own link (`/portfolio#experience`), and all of them are printed |
| `/contact` | Contact form, sent by email |
| `/privacy`, `/terms`, `/disclaimer` | Legal texts |

Old addresses redirect to these pages, see `next.config.js`.

## Change the content

- Products: `src/lib/products.ts`
- Portfolio: `src/lib/portfolio.ts`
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

`supabase/` holds the database files of the earlier site. The website no longer uses them.
