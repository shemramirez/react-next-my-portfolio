import styles from "./PixelHeading.module.css";

const GLYPHS: Readonly<Record<string, string | undefined>> = {
  B: "M0 0H7V1H8V4H7V6H8V9H7V10H0ZM2 2V4H6V2ZM2 6V8H6V6Z",
  C: "M1 0H8V2H2V8H8V10H1V9H0V1H1Z",
  J: "M2 0H8V9H7V10H1V9H0V6H2V8H6V2H2Z",
  O: "M1 0H7V1H8V9H7V10H1V9H0V1H1ZM2 2V8H6V2Z",
  P: "M0 0H7V1H8V5H7V6H2V10H0ZM2 2V4H6V2Z",
  T: "M0 0H8V2H5V10H3V2H0Z",
  U: "M0 0H2V8H6V0H8V9H7V10H1V9H0Z",
  S: "M1 0H8V2H2V4H7V5H8V9H7V10H0V8H6V6H1V5H0V1H1Z",
  H: "M0 0H2V4H6V0H8V10H6V6H2V10H0Z",
  E: "M0 0H8V2H2V4H7V6H2V8H8V10H0Z",
  M: "M0 0H2V1H3V3H5V1H6V0H8V10H6V5H5V7H3V5H2V10H0Z",
  R: "M0 0H7V1H8V5H7V6H6V7H7V8H8V10H5V8H4V6H2V10H0ZM2 2V4H6V2Z",
  A: "M2 0H6V1H7V2H8V10H6V7H2V10H0V2H1V1H2ZM2 3V5H6V3Z",
  I: "M1 0H7V2H5V8H7V10H1V8H3V2H1Z",
  Z: "M0 0H8V3H7V4H6V5H5V6H4V7H3V8H8V10H0V7H1V6H2V5H3V4H4V3H5V2H0Z",
};

interface PixelHeadingProps {
  readonly title: string;
  readonly isName?: boolean;
}

export function PixelHeading({ title, isName = false }: PixelHeadingProps) {
  const heading = title.toUpperCase();
  const rows = isName ? heading.split(" ") : [heading];

  // Use ordinary text for translations outside the hand-drawn alphabet.
  if (Array.from(heading).some((letter) => letter !== " " && !GLYPHS[letter])) {
    return <h1>{title}</h1>;
  }

  const width = Math.max(...rows.map((row) => row.length)) * 10 + 1;
  return (
    <h1 className={isName ? "mt-4 max-w-lg" : "max-w-md"}>
      <span className="sr-only">{heading}</span>
      <svg aria-hidden="true" viewBox={`0 0 ${width} ${isName ? 32 : 17}`} className="w-full overflow-visible" shapeRendering="crispEdges">
        <defs>
          <linearGradient id="sunLetters" x2="0" y2="1">
            <stop stopColor="#fff5b5" />
            <stop offset=".12" stopColor="#fff5b5" />
            <stop offset=".12" stopColor="#ffd264" />
            <stop offset=".6" stopColor="#ffd264" />
            <stop offset=".6" stopColor="#ffa447" />
          </linearGradient>
          <linearGradient id="leafLetters" x2="0" y2="1">
            <stop stopColor="#e5ffc2" />
            <stop offset=".12" stopColor="#e5ffc2" />
            <stop offset=".12" stopColor="#91ecb4" />
            <stop offset=".6" stopColor="#91ecb4" />
            <stop offset=".6" stopColor="#58c8a1" />
          </linearGradient>
        </defs>
        {rows.map((word, row) => (
          <g key={word} transform={`translate(1 ${3 + row * 15})`}>
            {Array.from(word).map((letter, column) => letter === " " ? null : (
              <g key={column} transform={`translate(${column * 10} 0)`}>
                <g className={styles.letter} fillRule="evenodd" stroke="#102f34" strokeWidth="1.6">
                  <path d={GLYPHS[letter]} transform="translate(0 1.5)" fill="#102f34" />
                  <path d={GLYPHS[letter]} fill={(isName ? row === 1 : column >= 5) ? "url(#leafLetters)" : "url(#sunLetters)"} paintOrder="stroke" />
                </g>
              </g>
            ))}
          </g>
        ))}
        {isName && (
          <>
            <g className={styles.sprout}>
              <path fill="#123337" d="M47 6V4H44V1H48V3H49V1H51V0H54V3H52V4H50V6H53V7H54V9H55V14H53V15H44V14H42V9H43V7H44V6Z"/>
              <path fill="#90dc57" d="M45 2h2v1h-2zm5 0h2v1h-2z"/>
              <path fill="#f28346" d="M45 7H52V8H53V10H54V13H52V14H45V13H43V10H44V8H45Z"/>
              <path fill="#ffbc66" d="M45 7H52V8H53V11H44V8H45Z"/>
              <path fill="#123337" d="M46 9h1v2h-1zm5 0h1v2h-1zm-3 2h2v1h-2z"/>
            </g>
            <path className={styles.spark} fill="#ed8534" d="M60 3h1v2h2v1h-2v2h-1V6h-2V5h2zm6 7h1v1h1v1h-1v1h-1v-1h-1v-1h1z"/>
          </>
        )}
      </svg>
    </h1>
  );
}
