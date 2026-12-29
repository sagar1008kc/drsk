export type Product = { name: string; host: string; href: string; what: string };

/** The live products, for the portfolio. */
export const PRODUCTS: Product[] = [
  {
    name: 'Pilot My Career',
    host: 'pilotmycareer.com',
    href: 'https://www.pilotmycareer.com/',
    what: 'AI mock interviews, a system design lab, a resume builder and guides for people in tech.',
  },
  {
    name: 'Get Auction List',
    host: 'getauctionlist.com',
    href: 'https://getauctionlist.com/',
    what: 'Texas foreclosure and trustee sales in one table, with links to the official records and an AI assistant.',
  },
  {
    name: 'Avianaa',
    host: 'avianaa.com',
    href: 'https://www.avianaa.com/',
    what: 'Memory games, tic-tac-toe and picture books for children.',
  },
];
