import en from "@/locales/en.json";

export function PixelBrand() {
  return (
    <svg aria-hidden="true" viewBox="0 0 26 16" className="w-13 sm:w-16" shapeRendering="crispEdges">
      <path fill="currentColor" d="M2 5h8v2H3v2h5v1h2v4H8v2H0v-2h7v-2H2v-1H0V7h2zM12 5h8v2h2v4h-3v2h2v1h1v2h-4v-2h-2v-2h-1v4h-3zm3 2v3h4V7z" fillRule="evenodd"/>
      <path fill="var(--grass)" d="M14 5V3h-3V1h4v2h1V1h2V0h3v2h-2v1h-2v2z"/>
      <path fill="#ed7340" d="M23 13h3v3h-3z" />
    </svg>
  );
}

export function NightSwitch() {
  return (
    <label className="grid size-10 cursor-pointer place-items-center rounded-lg border border-line bg-panel focus-within:outline-2 focus-within:outline-offset-2">
      <input id="night-mode" className="sr-only" type="checkbox" role="switch" aria-label={en.navigation.nightMode} />
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-6" shapeRendering="crispEdges">
        <g className="day-only">
          <path fill="#e16b24" d="M9 0h2v3H9zm0 17h2v3H9zM0 9h3v2H0zm17 0h3v2h-3zM3 3h2v2H3zm12 12h2v2h-2zM3 15h2v2H3zM15 3h2v2h-2zM7 5h6v2h2v6h-2v2H7v-2H5V7h2z"/>
          <path fill="#ffd04d" d="M8 6h4v2h2v4h-2v2H8v-2H6V8h2z"/>
        </g>
        <path className="night-only" fill="#ffdf92" d="M7 2h4v2H8v3H7v4h2v2h3v1h4v-2h2v3h-2v2h-3v1H7v-2H4v-3H2V7h2V4h3zM14 3h2v2h2v1h-2v2h-2V6h-2V5h2z"/>
      </svg>
    </label>
  );
}
