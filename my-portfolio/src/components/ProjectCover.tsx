function Receipt() {
  return (
    <g transform="rotate(-12 180 110)">
      <rect x="104" y="37" width="152" height="167" rx="20" fill="#0c4039" />
      <rect x="104" y="30" width="152" height="165" rx="20" fill="#237461" />
      <path d="M121 51h118" stroke="#103e35" strokeWidth="9" strokeLinecap="round"/>
      <path fill="#fffdf1" d="M128 51h104v110l-13-6-13 6-13-6-13 6-13-6-13 6-13-6-13 6z"/>
      <path stroke="#cad9cd" strokeWidth="4" d="M144 76h42m16 0h13m-71 13h30m28 0h13m-71 13h37m21 0h13"/>
      <path stroke="#103e35" strokeWidth="6" d="M144 128h33m12 0h26"/>
      <circle cx="243" cy="148" r="32" fill="#fe784b"/>
      <path d="m229 148 10 10 18-21" fill="none" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6"/>
    </g>
  );
}

function Chart() {
  return (
    <g>
      <path d="M0 63h360M0 110h360M0 157h360M60 0v220M120 0v220M180 0v220M240 0v220M300 0v220" stroke="#fff" opacity=".13"/>
      <path d="M-5 183C81 182 68 110 145 130S235 64 301 70Q335 72 365 26" stroke="#f6e9cc" strokeWidth="2" fill="none"/>
      {[144,112,128,86,61,94,49].map((y, i) => (
        <g key={y} transform={`translate(${66 + 38*i} ${y})`} fill={i === 2 || i === 5 ? "#ff855d" : "#9ddbc0"}>
          <rect x="-1" y="-22" width="2" height="88"/>
          <rect x="-9" width="18" height="43" rx="3"/>
        </g>
      ))}
    </g>
  );
}

function TransitPass() {
  return (
    <g transform="rotate(12 180 110)">
      <rect x="80" y="54" width="200" height="126" rx="16" fill="#883f30"/>
      <rect x="80" y="46" width="200" height="126" rx="16" fill="#fff3d9"/>
      <path d="M80 129h200v27q0 16-16 16H96q-16 0-16-16Z" fill="#144a43"/>
      <path d="M98 150h160" stroke="#f7dfbd" strokeWidth="2"/>
      {[108,154,200,246].map(x => <circle key={x} cx={x} cy="150" r="5" fill="#fff3d9"/>)}
      <rect x="103" y="65" width="48" height="46" rx="8" fill="#144a43"/>
      <rect x="109" y="73" width="36" height="19" rx="3" fill="#fff3d9"/>
      <path stroke="#144a43" strokeWidth="6" d="M111 110v7m32-7v7"/>
      <circle cx="113" cy="102" r="3" fill="#fff3d9"/>
      <circle cx="141" cy="102" r="3" fill="#fff3d9"/>
      <path d="M221 80q7 9 0 18m9-25q12 16 0 32m10-39q17 23 0 46" stroke="#db5e37" strokeWidth="4" strokeLinecap="round" fill="none"/>
    </g>
  );
}

const COVERS: Record<string, { background: string; Art: () => React.ReactNode }> = {
  pos: { background: "#c6dfce", Art: Receipt },
  "gaitame-fx": { background: "#12493f", Art: Chart },
  "nfc-bus": { background: "#f5a17c", Art: TransitPass },
};

export function ProjectCover({ id }: { id: string }) {
  if (!COVERS[id]) return null;
  const { background, Art } = COVERS[id];
  return (
    <svg aria-hidden="true" viewBox="0 0 360 220" style={{ background }}
      className="w-full rounded-lg">
      <Art />
    </svg>
  );
}
