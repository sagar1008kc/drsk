export type Product = {
  name: string;
  host: string;
  href: string;
  image: string;
  /** The color of its dot, labels and button. */
  accent: string;
  hook: string;
  what: string;
  parts: { name: string; what: string }[];
};

/** The live products, for the portfolio. The pictures in public/products are 1600 x 925. */
export const PRODUCTS: Product[] = [
  {
    name: 'Pilot My Career',
    host: 'pilotmycareer.com',
    href: 'https://www.pilotmycareer.com/',
    image: '/products/pilot-my-career.webp',
    accent: '#a99bff',
    hook: 'Practice the interview before it counts.',
    what: 'A live AI interviewer, a system design lab and resume tools for people in tech.',
    parts: [
      { name: 'Mock Interview', what: 'Talk with Aantee, the AI interviewer: system design, coding, technical or behavioral, with an honest report.' },
      { name: 'Design Lab', what: 'Draw a system, send it ten times the traffic and see what breaks. 32 systems and 45 lessons.' },
      { name: 'Resume Builder', what: 'Match a resume to the job, fix what is missing, and download a PDF or DOCX.' },
      { name: 'Career Insights', what: 'Over 70 questions with strong answers, 8 illustrated guides, project stories and a weekly planner.' },
    ],
  },
  {
    name: 'Avianaa',
    host: 'avianaa.com',
    href: 'https://www.avianaa.com/',
    image: '/products/avianaa.webp',
    accent: '#ffd25e',
    hook: 'Learn, play and grow.',
    what: 'Learning adventures for children, with games, stars and certificates.',
    parts: [
      { name: 'Little Learners', what: 'Letters, numbers, clocks and spelling, with stories about feelings. Ages 3 to 10.' },
      { name: 'Quizzy Quest', what: 'Math, English and science in 12 levels, each with a certificate to earn.' },
      { name: 'Superpower Academy', what: 'Feelings, friends, safety and money, with 22 badges to collect.' },
      { name: 'Games and Brain Gym', what: 'Chess, Connect Four, Sudoku, and quick puzzles for memory and logic.' },
    ],
  },
  {
    name: 'AuctionPing',
    host: 'auctionping.com',
    href: 'https://auctionping.com/',
    image: '/products/auctionping.webp',
    accent: '#4fd1b5',
    hook: 'Discover auctions. Stay informed.',
    what: 'Texas foreclosure, trustee and tax-sale auctions in one place. Formerly Get Auction List.',
    parts: [
      { name: 'Auction List', what: 'Filter by county, city and sale month, read from official county notices.' },
      { name: 'Auction Updates', what: 'New sales, postponements and cancellations by email.' },
    ],
  },
];
