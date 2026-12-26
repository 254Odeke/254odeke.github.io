// The sky's colour from Rayleigh scattering: air scatters short wavelengths far more than long ones.
// shortcut: single scattering only, no haze or ozone. Use a full atmosphere model if accuracy ever matters.

type RGB = [number, number, number];

/** Vertical optical depth of clean air at 680, 550 and 440 nm (red, green, blue). */
const DEPTH = [0.68, 0.55, 0.44].map((micrometres) => 0.00864 * micrometres ** -4.08);

/** The darkest the sky may get, so that dark text stays readable on it. */
const MIN_LUMINANCE = 0.36;

/** How much air light crosses at an angle above the horizon, relative to straight up (Kasten and Young, 1989). */
export function airMass(degrees: number): number {
  return 1 / (Math.sin((degrees * Math.PI) / 180) + 0.50572 * (degrees + 6.07995) ** -1.6364);
}

export function luminance([r, g, b]: RGB): number {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Sunlight scattered once towards the viewer by a flat layer of air (Chandrasekhar's single-scattering result). */
function scattered(view: number, sun: number): RGB {
  const toEye = airMass(view);
  const fromSun = airMass(sun);
  return DEPTH.map((depth) =>
    Math.abs(toEye - fromSun) < 1e-6
      ? depth * toEye * Math.exp(-depth * toEye)
      : (toEye / (toEye - fromSun)) * (Math.exp(-depth * fromSun) - Math.exp(-depth * toEye)),
  ) as RGB;
}

/** The eye treats the pale horizon at midday as white, so colours are balanced against it. */
const WHITE = scattered(1, 90);

/** Light between blue and green stimulates both, which is why a clear sky looks cyan-blue and not violet. */
const BLUE_INTO_GREEN = 0.5;

/** Deepens the colour the way a photograph does. */
const CONTRAST = 1.6;

/** Linear RGB, 0 to 1, of the sky at a viewing height with the sun at another height. */
export function skyColour(view: number, sun: number): RGB {
  const [r, g, b] = scattered(view, sun).map((channel, i) => channel / WHITE[i]);
  const seen = [r, g + BLUE_INTO_GREEN * Math.max(0, b - g), b];
  const peak = Math.max(...seen);
  const colour = seen.map((channel) => (channel / peak) ** CONTRAST) as RGB;
  const lum = luminance(colour);
  const white = Math.max(0, (MIN_LUMINANCE - lum) / (1 - lum));
  return colour.map((channel) => channel + (1 - channel) * white) as RGB;
}

export function toCss(colour: RGB): string {
  const channels = colour.map((c) => Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)));
  return `rgb(${channels.join(" ")})`;
}

/** A CSS gradient from high in the sky down to the horizon. */
export function skyGradient(sun: number): string {
  const stops = [70, 45, 25, 12, 5, 1].map((view, i, all) => `${toCss(skyColour(view, sun))} ${(100 * i) / (all.length - 1)}%`);
  return `linear-gradient(${stops.join(", ")})`;
}
