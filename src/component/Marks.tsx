const COLS = [0, 118, 196, 292, 346];
const WIDTHS = [96, 58, 74, 34, 62];
const ROWS = 9;
const CHOSEN = 5;
/** Always the same "random" numbers from 0 to 1, so that server and browser draw the same picture. */
const noise = (n: number) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};

/** What the studio does, as a picture: scattered pieces become a table, and one row stands out. */
export default function Marks() {
  return (
    <svg viewBox="-20 -20 448 400" aria-hidden className="h-auto w-full overflow-visible">
      {Array.from({ length: ROWS }, (_, row) =>
        COLS.map((x, col) => {
          const n = row * COLS.length + col;
          const style = {
            '--x': `${((noise(n) - 0.5) * 420).toFixed(0)}px`,
            '--y': `${((noise(n + 99) - 0.5) * 300).toFixed(0)}px`,
            '--r': `${((noise(n + 199) - 0.5) * 260).toFixed(0)}deg`,
            '--d': `${(0.35 + noise(n + 299) * 0.45).toFixed(2)}s`,
          } as React.CSSProperties;
          return (
            <rect key={n} x={x} y={row * 42} width={WIDTHS[col]! - ((row * 7 + col * 5) % 4) * 6} height={14} rx={3} style={style} className={row === CHOSEN ? 'mark mark-chosen fill-white' : 'mark fill-white [fill-opacity:0.3]'} />
          );
        })
      )}
    </svg>
  );
}
