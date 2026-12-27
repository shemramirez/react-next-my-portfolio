const TREE_POSITIONS = [2, 13, 23, 50, 64, 89, 129, 155, 169, 180];

export function PixelHorizon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 360 58" preserveAspectRatio="xMidYMax slice"
      className="h-36 w-full sm:h-auto" shapeRendering="crispEdges">
      <defs>
        <g id="fir">
          <path fill="var(--forest)" d="M-1 0h2v4h2v4h2v3H3v2h3v4h2v3H1v6h-2v-6h-7v-3h2v-4h3v-2h-2V8h2V4h2Z" />
          <path fill="var(--leaves)" d="M-1 4h1v6h-3V8h2zm-2 10h2v3h-4v-2h2z"/>
        </g>
        <g id="palm">
          <path fill="var(--soil)" d="M0 0h3v9H1v9h-2v8h-4V16h2V8h1V0z" />
          <path fill="var(--forest)" d="M0 0h-3v-3h-7v2h-3v3h-3v5h3V5h5V3h6v2h-4v3h-2v6h3v-3h3V8h5v-4h4v3h3v5h3V5h-2V2H8V0h6v2h3v-4h-3v-2H6v2H4v-4h3v-4H2v2H0v3h-2v-3h-4v-2h-5v3h4v2h4v3H0Z" />
          <path fill="var(--leaves)" d="M-10-3h6v1h-6zm14 1h7v1H4zM1-7h2v4H1z" />
        </g>
        <g id="mushroom">
          <path fill="#ffe1af" d="M-1 0h2v4h-2z"/>
          <path fill="#e85e38" d="M-4 0v-3h2v-2h4v2h2v3z"/>
          <path fill="#fff1c5" d="M-2-3h1v1h-1zm3 1h1v1H1z"/>
        </g>
        <pattern id="soil" width="16" height="7" patternUnits="userSpaceOnUse">
          <path fill="var(--soil)" d="M0 0h16v7H0z"/>
          <path fill="#000" opacity=".2" d="M1 1h4v2H1zm9 3h3v2h-3z"/>
        </pattern>
      </defs>

      <g className="night-only" fill="#ffe4a1">
        <path d="M50 5h1v1h-1zM92 16h1v1h-1zM126 8h1v1h-1zM202 12h1v1h-1zM218 4h1v1h-1zM272 18h1v1h-1zM318 8h1v1h-1z"/>
        <path d="M145 11h1v2h2v1h-2v2h-1v-2h-2v-1h2zm102-5h1v2h2v1h-2v2h-1V9h-2V8h2z"/>
      </g>
      <path fill="var(--ridge)" d="M0 22h14v-5h10v-4h18v4h8v4h8v4h9v4h16v5h27v-5h9v-4h8v-4h16v4h9v5h14v4h33v-4h17v-5h11v-5h11v-4h18v4h9v5h13v5h25v-6h11v-5h8v-5h9v-4h16v6h13v42H0Z"/>
      <path fill="var(--leaves)" d="M0 34h29v-4h25v4h10v4h35v-4h16v-4h12v4h8v4h14v4h36v-3h20v-5h26v-3h30v3h10v4h20v-5h20v-4h19v5h30v24H0Z"/>
      {TREE_POSITIONS.map((x) => (
        <use key={x} href="#fir" transform={`translate(${x} 48) scale(${x % 3 === 0 ? 1.4 : 0.85}) translate(0 -26)`} />
      ))}

      <path fill="var(--ridge)" d="M234 40h126v7H234z"/>
      <path fill="var(--window)" d="M255 43h18v1h-18zm37-2h14v1h-14zm14 3h19v1h-19z"/>
      {[229, 252, 288, 332, 351].map((x) => (
        <use key={x} href="#palm" transform={`translate(${x} 48) scale(${x % 2 ? 1.12 : 0.74}) translate(0 -26)`} />
      ))}
      {/* A little hillside workshop */}
      <path fill="var(--soil)" d="M188 32h28v16h-28zm21-13h4v12h-4z"/>
      <path fill="#b45b38" d="M185 33v-3h4v-3h4v-3h4v-3h10v3h4v3h4v3h4v3z"/>
      <path fill="#ffad67" d="M185 30h4v-3h4v-3h4v-3h10v2h-10v3h-4v3h-4v3h-4z"/>
      <path fill="var(--forest)" d="M185 33h34v2h-34zm14 5h6v10h-6z"/>
      <path fill="var(--window)" className="cabin-light" d="M191 38h5v5h-5zm17 0h5v5h-5zm-7 2h2v3h-2z"/>
      <path fill="var(--forest)" d="M0 45h23v-2h20v2h32v2h27v-4h11v2h17v2h22v-2h12v2h65v-2h30v2h19v-3h21v2h28v-2h33v14H0z"/>
      {[38, 77, 143, 174, 220, 255, 288, 336].map((x) => <use href="#mushroom" key={x} x={x} y="43"/>)}
      <path fill="url(#soil)" d="M0 50h360v8H0z"/>
      <path fill="var(--grass)" d="M0 47h360v3H0zM8 50h6v2H8zm79 0h4v2h-4zm72 0h11v2h-11zm58 0h8v2h-8zm85 0h6v2h-6z"/>
    </svg>
  );
}
