import type { ReactNode } from "react";

const INK = "#0b2a3f";
const CREAM = "#fff6e6";
const RED = "#b92f27";
const YELLOW = "#f2b01e";
const GREEN = "#0f6b57";
const LEAF = "#3f9a6d";
const CLAY = "#a83c0c";
const BLUE = "#2f7fc4";
const SKIN = ["#5a3825", "#7b4a30", "#43291b"];

/** Stands with their feet at x, y. */
function Person({ x, y, wears, skin = 0, scale = 1, children }: { x: number; y: number; wears: string; skin?: number; scale?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-7-26h14l-1 26h-5l-1-18-1 18h-5z" fill={INK} />
      <path d="M-11-24c-1-20 2-29 11-29s12 9 11 29z" fill={wears} />
      <circle cy="-62" r="8.5" fill={SKIN[skin]} />
      <path d="M-9-63a9 9 0 0 1 18 0c-4-4-14-4-18 0z" fill="#17110e" />
      {children}
    </g>
  );
}

const arm = (d: string, skin = 0) => <path d={d} fill="none" stroke={SKIN[skin]} strokeWidth="5" strokeLinecap="round" />;

function Tree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-3 0c1-18 0-28-14-38l4-3C-4-35-1-32 0-42c1 10 4 7 13 1l4 3C3-28 2-18 3 0z" fill="#5b3a22" />
      <path d="M-40-40c-2-12 8-16 14-14 3-11 17-14 26-7 9-7 23-4 26 7 6-2 16 2 14 14-14 5-66 5-80 0z" fill={GREEN} />
    </g>
  );
}

function Building({ x, y, width, wall, roof, children }: { x: number; y: number; width: number; wall: string; roof: string; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0v-52h${width}V0z`} fill={wall} />
      <path d={`M-8-52 10-74h${width - 20}l18 22z`} fill={roof} />
      {children}
    </g>
  );
}

const ground = <path d="M0 262c70-16 130-12 200-4s140 8 200-6v68H0z" fill={LEAF} />;

function Scene({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

export function PhysicsScene() {
  return (
    <Scene label="The sun shines on solar panels, which pump clean water for a family and light a clinic">
      <g transform="translate(66 62)">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M-4-36 0-50 4-36z" transform={`rotate(${i * 30})`} fill={YELLOW} />
        ))}
        <circle r="29" fill={YELLOW} />
      </g>
      <path d="M96 92l34 42M110 80l42 40M82 102l24 40" stroke={YELLOW} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 11" />
      {ground}
      <Tree x={372} y={258} scale={0.9} />
      <Building x={252} y={258} width={104} wall={CREAM} roof={CLAY}>
        <path d="M44 0v-34h18V0z" fill={INK} />
        <path d="M12-40h20v18H12zM74-40h20v18H74z" fill={YELLOW} stroke={INK} strokeWidth="2.5" />
        <path d="M49-68h8v-7h6v7h8v6h-8v7h-6v-7h-8z" transform="translate(-7 3)" fill="#fff" />
      </Building>
      <g>
        <path d="M150 190v72" stroke={INK} strokeWidth="6" />
        <path d="M94 196 126 138h90l-32 58z" fill={BLUE} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M105 177h90M116 157h90M124 196l32-58M154 196l32-58" stroke={CREAM} strokeWidth="2" />
      </g>
      <path d="M184 204c30 22 44 24 74 22" fill="none" stroke={INK} strokeWidth="3" strokeDasharray="7 6" />
      <path d="M150 244H62v12" fill="none" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <path d="M62 260v14" stroke={BLUE} strokeWidth="5" strokeLinecap="round" />
      <path d="M50 276h24v20H50zM57 270h10v6H57z" fill={YELLOW} stroke={INK} strokeWidth="2.5" />
      <Person x={28} y={292} wears={RED}>
        {arm("M8-44 28-24")}
      </Person>
      <Person x={98} y={292} wears={BLUE} skin={1} scale={0.72}>
        {arm("M-8-44-24-26", 1)}
      </Person>
    </Scene>
  );
}

export function TechnologyScene() {
  return (
    <Scene label="A phone links a clinic, a school and a farm, while a health worker and young people use their own phones">
      {ground}
      <path d="M200 120C150 60 110 90 74 150M200 120c50-60 90-30 126 30" fill="none" stroke={INK} strokeWidth="3" strokeDasharray="7 7" />
      <Building x={26} y={252} width={92} wall={CREAM} roof={BLUE}>
        <path d="M37 0v-32h18V0z" fill={INK} />
        <path d="M10-40h18v16H10zM64-40h18v16H64z" fill="#9bd4f5" stroke={INK} strokeWidth="2.5" />
        <path d="M43-70h6v-6h6v6h6v6h-6v6h-6v-6h-6z" transform="translate(-6 4)" fill="#fff" />
      </Building>
      <Building x={282} y={252} width={92} wall={YELLOW} roof={RED}>
        <path d="M37 0v-32h18V0z" fill={INK} />
        <path d="M10-40h18v16H10zM64-40h18v16H64z" fill={CREAM} stroke={INK} strokeWidth="2.5" />
        <path d="M46-74v-34h26l-6 8 6 8H48" fill={GREEN} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      </Building>
      <rect x="152" y="34" width="96" height="172" rx="16" fill={INK} />
      <rect x="160" y="46" width="80" height="146" rx="8" fill="#eaf7ff" />
      <path d="M200 98c-26-16-24-36-11-36 6 0 10 4 11 9 1-5 5-9 11-9 13 0 15 20-11 36z" fill={RED} />
      <path d="M172 116h56v18h-56z" fill={BLUE} />
      <path d="M200 116v18" stroke={CREAM} strokeWidth="2.5" />
      <path d="M200 182c0-16-4-24-18-28 14-2 18 4 18 12 0-8 4-14 18-12-14 4-18 12-18 28z" fill={LEAF} />
      <Person x={126} y={290} wears="#fff" skin={2}>
        {arm("M8-44 20-36", 2)}
        <path d="M17-48h9v15h-9z" fill={INK} />
        <path d="M-2-42h4v4h4v4H2v4h-4v-4h-4v-4h4z" fill={GREEN} />
      </Person>
      <Person x={200} y={294} wears={YELLOW} skin={1}>
        {arm("M-8-44-18-34M8-44 18-34", 1)}
        <path d="M-17-40h34v-19h-34z" transform="translate(0 14) scale(.8)" fill={INK} />
      </Person>
      <Person x={272} y={290} wears={RED}>
        {arm("M-8-44-20-36")}
        <path d="M-26-48h9v15h-9z" fill={INK} />
      </Person>
      <path d="M326 294c0-14-3-20-12-23 9-1 12 3 12 9 0-6 3-10 12-9-9 3-12 9-12 23zM360 290c0-14-3-20-12-23 9-1 12 3 12 9 0-6 3-10 12-9-9 3-12 9-12 23z" fill={GREEN} />
    </Scene>
  );
}

export function ArtScene() {
  return (
    <Scene label="A painter finishes a mural of hands, a tree and the sun while a poet speaks to a crowd holding a placard">
      {ground}
      <path d="M36 48h250v212H36z" fill={CREAM} stroke={INK} strokeWidth="4" />
      <path d="M38 50h246v84c-60 30-150-20-246 22z" fill="#8fd3f7" />
      <circle cx="228" cy="92" r="24" fill={YELLOW} />
      <path d="M38 200c70-44 160-6 246-36v94H38z" fill={GREEN} />
      <path d="M38 226c80-30 150 6 246-22v54H38z" fill={YELLOW} />
      <g transform="translate(140 214)">
        <path d="M-54 44c0-34 10-48 26-58l8 8c-12 10-12 24-10 50zM54 44c0-34-10-48-26-58l-8 8c12 10 12 24 10 50z" fill={SKIN[1]} />
        <Tree x={0} y={4} scale={1.7} />
      </g>
      <path d="M258 260 274 116M286 260 274 116M263 214h18M267 178h12" stroke={CLAY} strokeWidth="5" strokeLinecap="round" />
      <Person x={274} y={196} wears={BLUE} skin={2} scale={0.9}>
        {arm("M-8-44-26-58", 2)}
        <path d="M-26-58-36-68" stroke={INK} strokeWidth="3" />
        <path d="M-34-62-44-72l3-6 11 10z" fill={RED} />
      </Person>
      <Person x={336} y={290} wears={RED} skin={1} scale={1.15}>
        {arm("M-8-44-14-52M8-44 22-62", 1)}
        <path d="M-17-54v54" stroke={INK} strokeWidth="2.5" />
        <circle cx="-17" cy="-56" r="4" fill={INK} />
      </Person>
      <path d="M321 226c-5-4-5-10 0-14M314 231c-9-7-9-17 0-24" fill="none" stroke={RED} strokeWidth="3.5" strokeLinecap="round" />
      <Person x={64} y={296} wears={YELLOW} />
      <Person x={112} y={298} wears={RED} skin={2}>
        {arm("M8-44 16-66", 2)}
        <path d="M16-60v-28" stroke={CLAY} strokeWidth="3.5" />
        <path d="M-16-118h64v32h-64z" fill="#fff" stroke={INK} strokeWidth="3" />
        <text x="16" y="-96" textAnchor="middle" fontSize="17" fontWeight="700" fill={INK}>
          HAKI
        </text>
      </Person>
      <Person x={162} y={296} wears={BLUE} skin={1} />
      <Person x={208} y={298} wears="#fff">
        {arm("M-8-44-16-66")}
      </Person>
    </Scene>
  );
}
