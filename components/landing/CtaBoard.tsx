import type { CSSProperties } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { HUE_CLASS, cx } from "@/components/ui/design";
import { DOCUMENT_HUE, type DocumentKind } from "@/lib/constants/landing-samples";

/*
 * Isometric board for the CTA band: a dark base plate carrying a 4×4 grid of
 * raised tiles, one per recent declaration. Geometry is computed once at
 * module load (pure), in plate units: `a` runs down-right, `b` runs down-left,
 * `h` is height above the plate top.
 */

const COS = 0.866;
const ORIGIN = { x: 448, y: 84 };
/** Plate edge, plate thickness, tile pitch, tile edge, tile height, pop lift. */
const PLATE = 372;
const DEPTH = 26;
const PITCH = 88;
const TILE = 78;
const HEIGHT = 24;
const LIFT = 14;
const MARGIN = (PLATE - 4 * PITCH) / 2 + (PITCH - TILE) / 2;

const pt = (a: number, b: number, h = 0) =>
  `${(ORIGIN.x + (a - b) * COS).toFixed(1)},${(ORIGIN.y + (a + b) / 2 - h).toFixed(1)}`;
const poly = (...points: string[]) => points.join(" ");
const xy = (a: number, b: number, h = 0) => pt(a, b, h).split(",").join(" ");

type Tile = { kind: DocumentKind; date: string };

/** Row-major, back corner first. Tile 0 matches the first sample find (tag card). */
const TILES: readonly Tile[] = [
  { kind: "cni", date: "2026-12-08" },
  { kind: "passport", date: "2026-12-07" },
  { kind: "license", date: "2026-12-07" },
  { kind: "student", date: "2026-12-06" },
  { kind: "civil", date: "2026-12-05" },
  { kind: "cni", date: "2026-12-04" },
  { kind: "license", date: "2026-12-04" },
  { kind: "passport", date: "2026-12-03" },
  { kind: "student", date: "2026-12-03" },
  { kind: "cni", date: "2026-12-02" },
  { kind: "civil", date: "2026-12-02" },
  { kind: "license", date: "2026-12-01" },
  { kind: "passport", date: "2026-12-01" },
  { kind: "student", date: "2026-11-30" },
  { kind: "cni", date: "2026-11-30" },
  { kind: "civil", date: "2026-11-29" },
];

/** Tiles that take turns popping up, in order (see lp-cta-pop in CtaBanner.css). */
const POP_ORDER = [0, 6, 9, 3, 14, 8];

const KEYS = TILES.map((tile, index) => {
  const col = index % 4;
  const row = Math.floor(index / 4);
  const a0 = MARGIN + col * PITCH;
  const b0 = MARGIN + row * PITCH;
  const a1 = a0 + TILE;
  const b1 = b0 + TILE;
  const d = 6; // inset of the dish on the top face
  return {
    ...tile,
    index,
    depth: col + row,
    date: new Date(`${tile.date}T12:00:00Z`),
    pop: POP_ORDER.indexOf(index),
    seat: poly(pt(a0, b1), pt(a1, b1), pt(a1, b0), pt(a1, b0, 200), pt(a0, b1, 200)),
    left: poly(pt(a0, b1, HEIGHT), pt(a1, b1, HEIGHT), pt(a1, b1, -LIFT), pt(a0, b1, -LIFT)),
    right: poly(pt(a1, b0, HEIGHT), pt(a1, b1, HEIGHT), pt(a1, b1, -LIFT), pt(a1, b0, -LIFT)),
    top: poly(pt(a0, b0, HEIGHT), pt(a1, b0, HEIGHT), pt(a1, b1, HEIGHT), pt(a0, b1, HEIGHT)),
    dish: poly(pt(a0 + d, b0 + d, HEIGHT), pt(a1 - d, b0 + d, HEIGHT), pt(a1 - d, b1 - d, HEIGHT), pt(a0 + d, b1 - d, HEIGHT)),
    // Text runs along the top face, from its left corner towards its back corner.
    label: `matrix(${COS} -0.5 ${COS} 0.5 ${xy(a0, b1, HEIGHT)})`,
  };
}).sort((x, y) => x.depth - y.depth);

const P = PLATE;
const PLATE_SHAPES = {
  shadow: poly(pt(0, 0, -48), pt(P, 0, -48), pt(P, P, -48), pt(0, P, -48)),
  left: poly(pt(0, P), pt(P, P), pt(P, P, -DEPTH), pt(0, P, -DEPTH)),
  right: poly(pt(P, 0), pt(P, P), pt(P, P, -DEPTH), pt(P, 0, -DEPTH)),
  top: poly(pt(0, 0), pt(P, 0), pt(P, P), pt(0, P)),
  leftLabel: `matrix(${COS} 0.5 0 1 ${xy(0, P)})`,
  rightLabel: `matrix(${COS} -0.5 0 1 ${xy(P, P)})`,
};

/** Decorative isometric board of recent declarations (aria-hidden). */
export function CtaBoard({ className }: { className?: string }) {
  const t = useTranslations("landingCta.board");
  const format = useFormatter();
  const day = (date: Date) => format.dateTime(date, { day: "2-digit", month: "short" }).replace(/\.$/, "");

  return (
    <svg className={cx("lp-cta-board", className)} viewBox="110 40 680 476" aria-hidden focusable={false}>
      <polygon className="lp-cta-shadow" points={PLATE_SHAPES.shadow} />
      <polygon className="lp-cta-plate-left" points={PLATE_SHAPES.left} />
      <polygon className="lp-cta-plate-right" points={PLATE_SHAPES.right} />
      <polygon className="lp-cta-plate-top" points={PLATE_SHAPES.top} />
      <text className="lp-cta-plate-label lp-cta-plate-label--accent" transform={PLATE_SHAPES.leftLabel} x="12" y="17">
        {t("plateLeft")}
      </text>
      <text className="lp-cta-plate-label" transform={PLATE_SHAPES.rightLabel} x="12" y="17">
        {t("plateRight")}
      </text>

      <defs>
        {KEYS.map((key) => (
          <clipPath key={key.index} id={`lp-cta-seat-${key.index}`}>
            <polygon points={key.seat} />
          </clipPath>
        ))}
      </defs>

      {KEYS.map((key) => (
        <g
          key={key.index}
          className={cx("lp-cta-key", HUE_CLASS[DOCUMENT_HUE[key.kind]])}
          clipPath={`url(#lp-cta-seat-${key.index})`}
          data-pop={key.pop >= 0 ? "" : undefined}
          data-rest={key.pop === 0 ? "" : undefined}
          style={key.pop >= 0 ? ({ "--lp-cta-i": key.pop } as CSSProperties) : undefined}
        >
          <g className="lp-cta-key-move">
            <polygon className="lp-cta-key-left" points={key.left} />
            <polygon className="lp-cta-key-right" points={key.right} />
            <polygon className="lp-cta-key-top" points={key.top} />
            <polygon className="lp-cta-key-glow" points={key.top} />
            <polygon className="lp-cta-key-dish" points={key.dish} />
            <g transform={key.label}>
              <text className="lp-cta-key-label" x="10" y="22">
                {t(`kinds.${key.kind}`)}
              </text>
              <text className="lp-cta-key-label" x="10" y="37">
                {day(key.date)}
              </text>
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
