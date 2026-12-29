import Image from 'next/image';
import type { BOOKS } from '@/lib/portfolio';

/** A hardcover in space: two boards, a round spine and the block of pages between them. */
export default function BookShape({ book, sizes, priority }: { book: (typeof BOOKS)[number]; sizes: string; priority?: boolean }) {
  const cloth = { background: book.spine, color: book.onSpine };
  return (
    <span className="book-stage block">
      <span className="book block">
        <span className="book-shadow" />
        <span className="book-back" style={cloth} />
        <span className="book-pages" />
        <span className="book-top" />
        <span className="book-spine" style={cloth} aria-hidden><span className="font-bold uppercase">{book.title}</span></span>
        <span className="book-front" style={cloth}><Image src={book.image} alt="" fill priority={priority} draggable={false} sizes={sizes} className="object-cover" /></span>
      </span>
    </span>
  );
}
