import type en from "@/locales/en.json";
import styles from "./Landscape.module.css";

export function Landscape({ labels }: { labels: typeof en.home }) {
  return (
    <figure className={styles.world}>
      <div className={styles.scene}>
        <label className={styles.control}>
          <input type="checkbox" className="sr-only" aria-label={labels.pauseScene} />
          <svg aria-hidden="true" viewBox="0 0 12 12" fill="currentColor" className="size-4">
            <path className={styles.pause} d="M2 1h3v10H2zM7 1h3v10H7z" />
            <path className={styles.play} d="M2 1v10l9-5z" />
          </svg>
        </label>
        <svg aria-hidden="true" viewBox="0 0 120 100" shapeRendering="crispEdges" className="w-full">
          <defs>
            <g id="pine" fill="var(--pines, #103832)">
              <path d="M-1 0h2v4h2v4h2v3H3v2h2v3h2v4H1v6h-2v-6h-6v-4h2v-3h2v-2h-2V8h2V4h2Z" />
              <path fill="var(--needles, #246258)" d="M-1 4h1v5h-3V8h2zm-2 10h2v2h-2v2h-2v-2h2z" />
            </g>
            <g id="car">
              <path fill="#153c39" d="M0 3h2V1h34v2h2v12H0zM4 15h5v2H4zm24 0h5v2h-5z" />
              <path fill="#fff0c8" d="M1 4h2V2h32v2h2v9H1z" />
              <path fill="#ec6033" d="M1 10h36v3H1zM6 0h9v1H6zm18 0h6v1h-6z" />
              <path fill="#245952" d="M3 5h5v4H3zm8 0h6v4h-6zm9 0h6v4h-6zm9 0h5v4h-5z" />
              <path fill="#ffce76" d="M4 6h3v2H4zm8 0h4v2h-4zm9 0h4v2h-4z" />
              <path fill="#ad452d" d="M9 4h1v9H9zm18 0h1v9h-1z" />
            </g>
          </defs>

          {/* Sunset and drifting clouds */}
          <path fill="var(--skyTop, #a7d6cc)" d="M0 0h120v100H0z" />
          <path fill="var(--skyMid, #c8e1ca)" d="M0 16h120v48H0z" />
          <path fill="var(--skyLow, #ffe0ac)" d="M0 29h120v34H0z" />
          <path fill="var(--skyEdge, #ffb27b)" d="M0 43h120v20H0z" />
          <path className="day-only" fill="#f56b3c" d="M79 11h12v2h4v3h3v4h2v12h-2v4h-3v3h-4v2H79v-2h-4v-3h-3v-4h-2V20h2v-4h3v-3h4z" />
          <g className="night-only" fill="#fff1b3">
            <path d="M81 10h6v2h-5v3h-3v4h-1v6h2v4h4v2h6v-1h4v-3h3v5h-3v3h-5v2H78v-2h-5v-4h-3V18h3v-4h4v-2h4z"/>
            <path d="M26 5h1v2h2v1h-2v2h-1V8h-2V7h2zM91 16h1v2h2v1h-2v2h-1v-2h-2v-1h2zM13 30h1v1h-1zM45 6h1v1h-1zM109 12h1v1h-1zM62 17h1v1h-1z"/>
          </g>
          <g className={styles.clouds} fill="var(--cloud, #fff5d9)">
            <path d="M-10 20H3v-3h6v-4h10v2h4v4h7v2h10v2h-50zM27 26h18v1H27zM52 8h7V6h6v2h7v2H52z" />
            <path d="M86 28h11v-3h7v-4h12v3h5v3h12v4H86zM101 34h19v1h-19z"/>
          </g>
          <path fill="#245952" d="M34 12h3v2h2v-2h3v1h-2v2h-4v-2h-2zm10 5h2v1h2v-1h2v1h-2v1h-2v-1h-2z"/>

          <g className={styles.japan}>
            {/* Snow line, foothills and lake */}
            <path fill="var(--peak, #538f88)" d="M0 58v-6h10v-3h8v-3h7v-3h6v-4h5v-4h4v-4h4v-4h4v-4h12v3h4v4h4v4h4v4h5v4h6v3h6v3h9v3h12v7z" />
            <path fill="var(--shade, #397671)" d="M0 58v-5h16v-3h10v-3h9v-4h6v-4h5v-5h5v-5h5v4h-2v5h-3v6h-3v4h-3v4h-5v6z" />
            <path fill="var(--snow, #fff6db)" d="M36 35h4v-4h4v-4h4v-4h12v3h4v4h4v4h4v4h-5v-2h-4v-3h-3v4h-3v-5h-4v3h-4v4h-3v-5h-3v3h-7z" />
            <path fill="var(--ice, #b6dbd3)" d="M44 31h4v-4h4v-2h4v3h-3v4h-4v3h-3v-1h-3v3h-7v-2h4v-4z" />
            <path fill="var(--hill, #26645b)" d="M0 39h9v3h9v3h7v3h10v3h9v2h9v3h20v-3h8v-3h9v-4h7v-3h7v-4h9v-3h7v31H0z" />
            <path fill="var(--water, #7dbab0)" d="M0 57h120v30H0z" />
            <path fill="var(--reflection, #457e78)" d="M0 58h39v2H24v2h-9v2H0zm120 0H96v2h8v2h16zM0 71h120v16H0z" />
            <path className={styles.ripples} fill="var(--glint, #ffe2a5)" d="M75 58h18v1H75zm6 3h17v1H81zm-13 3h21v1H68zm9 3h16v1H77zm-43-6h15v1H34zm-9 6h13v1H25zm23 4h15v1H48z" />

            {/* Elevated railway */}
            <path fill="#193f38" d="M0 81h120v4H0zm14 4h6v15h-6zm36 0h6v15h-6zm36 0h6v15h-6z" />
            <path fill="#36665a" d="M0 82h120v1H0zm15 5h2v13h-2zm36 0h2v13h-2zm36 0h2v13h-2z" />
            <g className={styles.train}>
              <use href="#car" x="0" y="64" />
              <use href="#car" x="39" y="64" />
              <path fill="#ffdc83" d="M76 75h2v2h-2z" />
            </g>
            <path fill="var(--pines, #103832)" d="M0 85h19v3h13v4h14v3h17v-2h15v-3h11v-4h16v-4h15v18H0z" />
            <use href="#pine" x="3" y="46" transform="scale(1.35)" />
            <use href="#pine" x="15" y="64" />
            <use href="#pine" x="25" y="74" />
            <use href="#pine" x="99" y="68" />
            <use href="#pine" x="76" y="34" transform="scale(1.5)" />
            <path fill="#ffb574" d="M29 89h2v2h-2zm6 5h2v2h-2zm47-2h2v2h-2zm12-8h2v2h-2z" />
          </g>
          <g className={styles.island}>
            <path fill="var(--peak, #9d7366)" d="M0 39h13v-5h8v-4h12v4h7v5h7v4h6v4h11v4h15v14H0z"/>
            <path fill="var(--hill, #365e53)" d="M0 48h18v-4h9v-3h6v4h12v4h10v5h7v7H0zM120 39h-10v4h-9v4h-6v5h-9v8h34z"/>
            <path fill="var(--water, #53acaa)" d="M0 58h120v42H0z"/>
            <path fill="var(--reflection, #378888)" d="M0 59h54v2H35v2H20v2H0zm120-1H94v3h12v3h14zM0 78h120v16H0z"/>
            <path className={styles.ripples} fill="var(--glint, #ffe39a)" d="M75 59h16v2H75zm-7 5h22v1H68zm6 4h20v1H74zm-5 5h17v2H69zm-26 6h15v1H43zm50-2h11v1H93z"/>
            <g className={styles.sail}>
              <path fill="#fff3d3" d="M54 48h2v18H42v-3h3v-4h3v-4h3v-4h3z"/>
              <path fill="#fa804d" d="M58 53h2v4h2v4h2v5h-6z"/>
              <path fill="#193e43" d="M39 68h30v2h-3v2H43v-2h-4z"/>
            </g>
            <path fill="var(--shade, #ffcb8e)" d="M0 73h18v4h12v4h18v3h17v4h24v-4h12v-3h19v19H0z"/>
            <path fill="var(--pines, #123d38)" d="M0 76h10v3h13v4h17v4h12v4h22v3h12v-4h11v-4h13v-5h10v19H0z"/>
            <use href="#palm" transform="translate(22 37) scale(1.8)"/>
            <use href="#palm" transform="translate(109 56) scale(-1.15 1.15)"/>
            <path fill="#ff9667" d="M10 85h3v3h-3zm19 3h2v2h-2zm8 4h3v2h-3zm56 1h2v2h-2z"/>
          </g>
        </svg>
      </div>
      <label className={styles.switchScene} title={labels.switchScene}>
        <input className="sr-only" type="checkbox" value="philippines" aria-label={labels.switchScene} />
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="currentColor">
          <path d="M2 4h9V1l4 4-4 4V6H2zm12 8H5v3l-4-4 4-4v3h9z" />
        </svg>
      </label>
    </figure>
  );
}
