export type Product = { name: string; host: string; href: string; before: string; after: string; what: string };

/** The live products, for the home page and the portfolio. */
export const PRODUCTS: Product[] = [
  {
    name: 'Pilot My Career',
    host: 'pilotmycareer.com',
    href: 'https://www.pilotmycareer.com/',
    before: 'Guessing what an interviewer will ask',
    after: 'A live practice interview, with a report on what to improve',
    what: 'AI mock interviews, a system design lab, a resume builder and guides for people in tech.',
  },
  {
    name: 'Get Auction List',
    host: 'getauctionlist.com',
    href: 'https://getauctionlist.com/',
    before: 'Texas foreclosure notices spread over county PDFs and clerk sites',
    after: 'One table you can filter by county, city, ZIP and sale month',
    what: 'Texas foreclosure and trustee sales in one table, with links to the official records and an AI assistant.',
  },
  {
    name: 'Avianaa',
    host: 'avianaa.com',
    href: 'https://www.avianaa.com/',
    before: 'Another hour of passive screen time',
    after: 'Small games and books that a child and a parent can enjoy together',
    what: 'Memory games, tic-tac-toe and picture books for children.',
  },
];
