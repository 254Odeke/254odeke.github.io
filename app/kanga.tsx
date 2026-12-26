import type { ReactNode, Ref } from "react";
import type { Cloth, Motif } from "../lib/kanga.ts";

const around = (count: number, draw: (degrees: number) => ReactNode) =>
  Array.from({ length: count }, (_, i) => draw((360 * i) / count));

/** Every motif fits a box from -50 to 50. */
const draw: Record<Motif, (main: string, accent: string) => ReactNode> = {
  // People round a shared space.
  gathering: (main, accent) => (
    <>
      <circle r="17" fill={accent} />
      <circle r="9" fill={main} />
      {around(8, (d) => (
        <g key={d} transform={`rotate(${d})`}>
          <circle cy="-43" r="6" fill={main} />
          <path d="M-11-23a11 11 0 0 1 22 0z" fill={main} />
        </g>
      ))}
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
  // Rays and rings.
  sun: (main, accent) => (
    <>
      {around(12, (d) => (
        <path key={d} d="M-6-28 0-49 6-28z" transform={`rotate(${d})`} fill={main} />
      ))}
      <circle r="24" fill={main} />
      <circle r="17" fill={accent} />
      <circle r="8" fill={main} />
    </>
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

const CREAM = "#fff6e6";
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
  const medallion = Math.min(inner.w, inner.h - strip) * 0.0072;
  const fontSize = Math.min(24, (inner.w - 20) / (cloth.saying.length * 0.68));
  // The hem and top edge sag a little, as cloth does between pegs.
  const outline = `M0 0Q${w / 2} 14 ${w} 0V${h - 8}Q${w * 0.83} ${h + 2} ${w * 0.66} ${h - 6}T${w * 0.33} ${h - 6}T0 ${h - 8}z`;

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={`Printed cloth with the Swahili saying "${cloth.saying}"`}
    >
      <defs>
        <clipPath id={`${id}-edge`}>
          <path d={outline} />
        </clipPath>
        <clipPath id={`${id}-field`}>
          <rect x={inner.x} y={inner.y} width={inner.w} height={inner.h - strip} />
        </clipPath>
        <pattern id={`${id}-dots`} width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="6.5" cy="6.5" r="2.4" fill={main} />
          <circle cx="19.5" cy="19.5" r="2.4" fill={accent} />
        </pattern>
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
        <rect x={inner.x} y={inner.y} width={inner.w} height={inner.h - strip} fill={`url(#${id}-dots)`} />
        <g clipPath={`url(#${id}-field)`}>
          {[inner.x, inner.x + inner.w].flatMap((x) =>
            [inner.y, inner.y + inner.h - strip].map((y) => (
              <g key={`${x} ${y}`} transform={`translate(${x} ${y}) scale(${medallion * 0.8})`}>
                <circle r="56" fill={field} />
                <use href={`#${id}-motif`} />
              </g>
            )),
          )}
        </g>
        <g transform={`translate(${w / 2} ${centreY}) scale(${medallion})`}>
          <circle r="58" fill={field} />
          <use href={`#${id}-motif`} />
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
