export default function Landscape() {
  return (
    <svg aria-hidden="true" viewBox="0 0 360 320" className="w-full max-w-96">
      <defs>
        <clipPath id="frame">
          <rect x="20" width="320" height="320" rx="76" />
        </clipPath>
      </defs>
      <g clipPath="url(#frame)">
        <path fill="#e2eae1" d="M20 0h320v320H20z" />
        <circle cx="235" cy="106" r="62" fill="#f07042" />
        <path stroke="#faf9f4" strokeWidth="5" strokeLinecap="round" d="M51 77h80m-48-12h72m105 81h54" />
        <path fill="#80aa98" d="M0 204Q94 188 147 107h43Q229 170 360 210v125H0Z" />
        <path fill="#faf9f4" d="M115 147q17-17 32-40h43q12 19 38 40l-35-11 6 16-32-20-25 18 5-14Z" />
        <path fill="#357565" d="M0 177Q70 157 190 224T360 196v140H0Z" />
        <path fill="#123c34" d="M0 288Q90 275 179 228T360 182v154H0Z" />
        <path fill="none" stroke="#92bb9f" opacity=".65" d="M0 302Q90 289 179 242T360 196M0 316Q90 303 179 256T360 210M0 330Q90 317 179 270T360 224" />
      </g>
    </svg>
  );
}
