const BUMPS = 18;
const BASE_RADIUS = 0.43;

function cookiePath() {
  const bump = BASE_RADIUS * Math.sin(Math.PI / BUMPS) * 1.02;
  const point = (index: number) => {
    const angle = (index / BUMPS) * Math.PI * 2;
    return `${(0.5 + BASE_RADIUS * Math.cos(angle)).toFixed(4)} ${(0.5 + BASE_RADIUS * Math.sin(angle)).toFixed(4)}`;
  };
  const arcs = Array.from({ length: BUMPS }, (_, i) => `A${bump.toFixed(4)} ${bump.toFixed(4)} 0 0 1 ${point(i + 1)}`);
  return `M${point(0)}${arcs.join("")}Z`;
}

/** Defines the scalloped cookie-cutter outline used by the `.cookie` class. Rendered once in the layout. */
export function CookieClip() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <clipPath id="cookie" clipPathUnits="objectBoundingBox">
        <path d={cookiePath()} />
      </clipPath>
    </svg>
  );
}
