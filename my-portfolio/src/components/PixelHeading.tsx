import styles from "./PixelHeading.module.css";

const GLYPHS: Readonly<Record<string, string | undefined>> = {
  B: "M0 0H7V1H8V4H7V6H8V9H7V10H0ZM2 2V4H6V2ZM2 6V8H6V6Z",
  C: "M1 0H8V2H2V8H8V10H1V9H0V1H1Z",
  J: "M2 0H8V9H7V10H1V9H0V6H2V8H6V2H2Z",
  K: "M0 0H2V4H3V3H4V2H5V0H8V2H7V3H6V4H5V6H6V7H7V8H8V10H5V8H4V7H3V6H2V10H0Z",
  L: "M0 0H2V8H8V10H0Z",
  N: "M0 0H2V2H3V3H4V4H5V5H6V0H8V10H6V8H5V7H4V6H3V5H2V10H0Z",
  O: "M1 0H7V1H8V9H7V10H1V9H0V1H1ZM2 2V8H6V2Z",
  P: "M0 0H7V1H8V5H7V6H2V10H0ZM2 2V4H6V2Z",
  T: "M0 0H8V2H5V10H3V2H0Z",
  U: "M0 0H2V8H6V0H8V9H7V10H1V9H0Z",
  S: "M1 0H8V2H2V4H7V5H8V9H7V10H0V8H6V6H1V5H0V1H1Z",
  H: "M0 0H2V4H6V0H8V10H6V6H2V10H0Z",
  D: "M0 0H6V1H7V2H8V8H7V9H6V10H0ZM2 2V8H5V7H6V3H5V2Z",
  F: "M0 0H8V2H2V4H7V6H2V10H0Z",
  W: "M0 0H2V6H3V4H5V6H6V0H8V9H7V10H5V8H3V10H1V9H0Z",
  X: "M0 0H2V2H3V3H5V2H6V0H8V3H7V4H6V6H7V7H8V10H6V8H5V7H3V8H2V10H0V7H1V6H2V4H1V3H0Z",
  E: "M0 0H8V2H2V4H7V6H2V8H8V10H0Z",
  M: "M0 0H2V1H3V3H5V1H6V0H8V10H6V5H5V7H3V5H2V10H0Z",
  R: "M0 0H7V1H8V5H7V6H6V7H7V8H8V10H5V8H4V6H2V10H0ZM2 2V4H6V2Z",
  A: "M2 0H6V1H7V2H8V10H6V7H2V10H0V2H1V1H2ZM2 3V5H6V3Z",
  I: "M1 0H7V2H5V8H7V10H1V8H3V2H1Z",
  Z: "M0 0H8V3H7V4H6V5H5V6H4V7H3V8H8V10H0V7H1V6H2V5H3V4H4V3H5V2H0Z",
};

interface PixelHeadingProps {
  readonly title: string;
  readonly variant?: "page" | "section";
}

export function PixelHeading({ title, variant = "page" }: PixelHeadingProps) {
  const Heading = variant === "section" ? "h2" : "h1";
  const heading = title.toUpperCase();
  const letters = Array.from(heading);

  // Fall back to text for translations outside the pixel alphabet.
  if (letters.some((letter) => letter !== " " && !GLYPHS[letter])) {
    return <Heading className={variant === "section" ? "section-title" : undefined}>{title}</Heading>;
  }

  const width = letters.length * 10 - 2;
  return (
    <Heading className="max-w-xs">
      <span className="sr-only">{heading}</span>
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${width} 10`}
        width={variant === "section" ? width * 1.65 : "100%"}
        className={styles.heading}
        fill="currentColor"
        fillRule="evenodd"
      >
        {letters.map((letter, index) => letter === " " ? null : (
          <path key={index} d={GLYPHS[letter]} transform={`translate(${index * 10} 0)`} />
        ))}
      </svg>
    </Heading>
  );
}
