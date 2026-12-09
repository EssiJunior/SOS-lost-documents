/**
 * Pixel mark: a little ID card drawn on a 10 × 10 grid with a blinking
 * "cursor" square, in currentColor. Decorative (the link carries the name).
 */
export function BrandMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" shapeRendering="crispEdges" aria-hidden focusable="false" className="site-header__mark">
      <rect width="10" height="10" fill="currentColor" />
      {/* card */}
      <rect x="1" y="2" width="6" height="5" fill="var(--paper)" />
      <rect x="2" y="3" width="2" height="2" fill="currentColor" />
      <rect x="2" y="5" width="2" height="1" fill="currentColor" opacity="0.55" />
      <rect x="5" y="3" width="1" height="1" fill="currentColor" />
      <rect x="5" y="5" width="1" height="1" fill="currentColor" />
      {/* caret */}
      <rect x="8" y="2" width="1" height="6" fill="var(--signal)" className="site-header__caret" />
    </svg>
  );
}
