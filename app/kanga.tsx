import type { ReactNode, Ref } from "react";
import type { Cloth, Motif } from "../lib/kanga.ts";

const CREAM = "#fff6e6";

const around = (count: number, draw: (degrees: number) => ReactNode) =>
  Array.from({ length: count }, (_, i) => draw((360 * i) / count));

/** Every motif fits a box from -50 to 50. */
const draw: Record<Motif, (main: string, accent: string) => ReactNode> = {
  // A baraza: people meeting under one tree.
  tree: (main, accent) => (
    <>
      <path d="M-4 24C-2 8-6 0-20-8l5-5C-6-8-2-6 0-14 2-6 6-8 15-13l5 5C6 0 2 8 4 24z" fill={main} />
      <path d="M-46-14C-50-28-36-34-30-32-28-46-10-50 0-42 10-50 28-46 30-32 36-34 50-28 46-14 40-6 28-8 22-12 12-4-12-4-22-12-28-8-40-6-46-14z" fill={main} />
      {[-28, -14, 0, 14, 28].map((x) => (
        <circle key={x} cx={x} cy={Math.abs(x) / 7 - 27} r="4" fill={accent} />
      ))}
      {[-36, -18, 0, 18, 36].map((x, i) => (
        <g key={x} transform={`translate(${x} ${34 - Math.abs(x) / 9})`} fill={i % 2 ? accent : main}>
          <circle cy="-4" r="5" />
          <path d="M-8 14a8 11 0 0 1 16 0z" />
        </g>
      ))}
    </>
  ),
  // The shield and spears on Kenya's flag.
  shield: (main, accent) => (
    <>
      {[-1, 1].map((side) => (
        <g key={side} transform={`rotate(${side * 34})`} fill={accent}>
          <path d="M-1.8-40h3.6v88h-3.6z" />
          <path d="M0-56 5-42 0-34-5-42z" />
        </g>
      ))}
      <path d="M0-48C20-32 28-16 28 0S20 32 0 48C-20 32-28 16-28 0S-20-32 0-48z" fill={main} stroke={CREAM} strokeWidth="3" />
      <path d="M-26-10C-14-6-14 6-26 10-28 4-28-4-26-10zM26-10C14-6 14 6 26 10 28 4 28-4 26-10z" fill={accent} />
      <path d="M0-34 5-20 0-10-5-20zM0 34 5 20 0 10-5 20z" fill={CREAM} />
      <circle r="6" fill={CREAM} />
    </>
  ),
  // Poetry, music and protest all start with a voice.
  microphone: (main, accent) => (
    <>
      <rect x="-13" y="-46" width="26" height="54" rx="13" fill={main} />
      {[-32, -22, -12].map((y) => (
        <path key={y} d={`M-13 ${y}h26`} stroke={accent} strokeWidth="3.5" />
      ))}
      <path d="M-21-8v5a21 21 0 0 0 42 0v-5M0 18v24M-15 44h30" fill="none" stroke={main} strokeWidth="6" strokeLinecap="round" />
      {[-1, 1].map((side) => (
        <path
          key={side}
          d="M27-36a22 22 0 0 1 0 26M36-44a36 36 0 0 1 0 42"
          transform={`scale(${side} 1)`}
          fill="none"
          stroke={accent}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
    </>
  ),
  // A kiondo basket seen from above, its threads drawn as circuit traces.
  basket: (main, accent) => (
    <>
      <circle r="31" fill={accent} />
      {[14, 22, 30].map((r, i) => (
        <circle key={r} r={r} fill="none" stroke={main} strokeWidth="5" strokeDasharray={`${(Math.PI * r) / 12}`} strokeDashoffset={i * 3} />
      ))}
      {around(8, (d) => (
        <g key={d} transform={`rotate(${d})`}>
          <path d="M0-30v-10" stroke={main} strokeWidth="4" />
          <circle cy="-43" r="5" fill={main} />
          <circle cy="-43" r="2" fill={CREAM} />
        </g>
      ))}
      <circle r="8" fill={main} />
    </>
  ),
  // The sun as a nucleus.
  orbit: (main, accent) => (
    <>
      {[0, 60, 120].map((d) => (
        <g key={d} transform={`rotate(${d})`}>
          <ellipse rx="47" ry="17" fill="none" stroke={main} strokeWidth="4" />
          <circle cx="47" r="5.5" fill={main} />
        </g>
      ))}
      {around(12, (d) => (
        <path key={d} d="M-4-12 0-23 4-12z" transform={`rotate(${d})`} fill={accent} />
      ))}
      <circle r="14" fill={accent} stroke={main} strokeWidth="3" />
    </>
  ),
  // Two equal weights on one point.
  balance: (main, accent) => (
    <>
      <path d="M-48-30v60L0 0zM48-30v60L0 0z" fill={main} />
      <path d="M0-46 18-24 0-2-18-24zM0 46 18 24 0 2-18 24z" fill={accent} />
      <circle cx="-34" r="6" fill={accent} />
      <circle cx="34" r="6" fill={accent} />
    </>
  ),
  // The cashew, the best known kanga motif.
  cashew: (main, accent) => (
    <>
      <path d="M-4 47C-28 47-42 29-38 6-34-18-12-26 0-48 26-48 42-32 38-18 34-6 20-8 20-20 12-14 34-4 34 18 34 36 18 47-4 47z" fill={main} />
      <path d="M-4 38C-22 38-32 24-28 7-25-8-12-14-4-24-2-8 24-2 24 18 24 31 11 38-4 38z" fill={accent} />
      <circle cx="-3" cy="15" r="12" fill={main} />
      <circle cx="-3" cy="15" r="5" fill={accent} />
    </>
  ),
  // Threads going over and under.
  weave: (main, accent) =>
    [-32, 0, 32].flatMap((y, row) =>
      [-32, 0, 32].map((x, column) => {
        const over = (row + column) % 2 === 0;
        return (
          <rect
            key={`${x} ${y}`}
            x={x - (over ? 15 : 8)}
            y={y - (over ? 8 : 15)}
            width={over ? 30 : 16}
            height={over ? 16 : 30}
            rx="4"
            fill={over ? main : accent}
          />
        );
      }),
    ),
  petals: (main, accent) => (
    <>
      {around(8, (d) => (
        <path key={d} d="M0-10C-14-24-8-42 0-48 8-42 14-24 0-10z" transform={`rotate(${d})`} fill={d % 90 ? accent : main} />
      ))}
      <circle r="8" fill={main} />
    </>
  ),
};

const BAND = 52;

type Props = {
  cloth: Cloth;
  /** Unique on the page. */
  id: string;
  width: number;
  height: number;
  ref?: Ref<SVGSVGElement>;
};

/** A kanga has three parts: the border (pindo), the centre (mji) and the saying (jina). */
export default function Kanga({ cloth, id, width: w, height: h, ref }: Props) {
  const [border, field, main, accent] = cloth.colours;
  const across = Math.round(w / BAND);
  const down = Math.round(h / BAND);
  const stepX = w / across;
  const stepY = h / down;
  const trim: [number, number][] = [];
  for (let i = 0; i < across; i++) trim.push([(i + 0.5) * stepX, stepY / 2], [(i + 0.5) * stepX, h - stepY / 2]);
  for (let i = 1; i < down - 1; i++) trim.push([stepX / 2, (i + 0.5) * stepY], [w - stepX / 2, (i + 0.5) * stepY]);

  const inner = { x: stepX, y: stepY, w: w - 2 * stepX, h: h - 2 * stepY };
  const strip = 40;
  const centreY = inner.y + (inner.h - strip) / 2;
  const medallion = Math.min(inner.w, inner.h - strip) * 0.0079;
  const fontSize = Math.min(24, (inner.w - 20) / (cloth.saying.length * 0.68));
  // The hem and top edge sag a little, as cloth does between pegs.
  const outline = `M0 0Q${w / 2} 14 ${w} 0V${h - 8}Q${w * 0.83} ${h + 2} ${w * 0.66} ${h - 6}T${w * 0.33} ${h - 6}T0 ${h - 8}z`;

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={`Kanga printed with the words "${cloth.saying}"`}
    >
      <defs>
        <clipPath id={`${id}-edge`}>
          <path d={outline} />
        </clipPath>
        <clipPath id={`${id}-field`}>
          <rect x={inner.x} y={inner.y} width={inner.w} height={inner.h - strip} />
        </clipPath>
        <linearGradient id={`${id}-folds`}>
          {[0, 0.13, 0, 0.09, 0, 0.15, 0.02, 0.1, 0].map((opacity, i, all) => (
            <stop key={i} offset={i / (all.length - 1)} stopColor="#0b2a3f" stopOpacity={opacity} />
          ))}
        </linearGradient>
        <g id={`${id}-trim`}>{draw[cloth.trim](CREAM, field === CREAM ? accent : field)}</g>
        <g id={`${id}-motif`}>{draw[cloth.motif](main, accent)}</g>
      </defs>
      <g clipPath={`url(#${id}-edge)`}>
        <rect width={w} height={h} fill={border} />
        {trim.map(([x, y]) => (
          <use key={`${x} ${y}`} href={`#${id}-trim`} transform={`translate(${x} ${y}) scale(.4)`} />
        ))}
        <rect x={inner.x} y={inner.y} width={inner.w} height={inner.h} fill={field} />
        <g clipPath={`url(#${id}-field)`}>
          <g transform={`translate(${w / 2} ${centreY})`}>
            {around(20, (d) => (
              <path key={d} d={`M0 0L${-0.079 * w} ${-w}H${0.079 * w}z`} transform={`rotate(${d})`} fill={accent} opacity=".3" />
            ))}
            <circle r={58 * medallion} fill={field} />
            <use href={`#${id}-motif`} transform={`scale(${medallion})`} />
          </g>
        </g>
        <rect x={inner.x} y={inner.y + inner.h - strip} width={inner.w} height={strip} fill={CREAM} />
        <text
          x={w / 2}
          y={inner.y + inner.h - strip / 2}
          dy=".35em"
          textAnchor="middle"
          fontFamily="var(--sans), Arial, sans-serif"
          fontSize={fontSize}
          fontWeight="700"
          fill={border}
        >
          {cloth.saying.toUpperCase()}
        </text>
        <rect x={inner.x} y={inner.y} width={inner.w} height={inner.h} fill="none" stroke={CREAM} strokeWidth="4" />
        <rect width={w} height={h} fill={`url(#${id}-folds)`} />
      </g>
    </svg>
  );
}
