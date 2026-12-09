import type { CSSProperties, ReactNode } from "react";
import { HUE_CLASS, cx, type Hue } from "@/components/ui/design";

/**
 * Isometric picture of the service: two reports (lost, found) feed the
 * matching engine, an agent verifies, the document is handed back.
 * Hand-built SVG; all colours are tokens or --lp-hero-* variables (Hero.css),
 * so it follows the theme. Motion is CSS only and stops under reduced motion.
 */

type StepLabels = { title: string; side: string };

export type HeroIllustrationLabels = {
  label: string;
  declare: StepLabels;
  find: StepLabels;
  match: StepLabels & { lost: string; found: string; score: string };
  verify: StepLabels;
  return: StepLabels;
};

/* ── Isometric projection ───────────────────────────────────────────────
   World units are tiles of G px. Screen: X = (x − y)·cos30, Y = (x + y)·sin30 − z. */
const G = 60;
const C = Math.cos(Math.PI / 6);
const S = 0.5;
const r = (n: number) => Math.round(n * 10) / 10;

function at(x: number, y: number, z = 0): [number, number] {
  return [r((x - y) * C * G), r((x + y) * S * G - z * G)];
}

const points = (...pts: [number, number][]) => pts.map(([px, py]) => `${px},${py}`).join(" ");

/** Text frames: 1 text px = 1 world px on the face. */
const onTop = (x: number, y: number, z: number) => `matrix(${r3(C)} ${-S} ${r3(C)} ${S} ${at(x, y, z).join(" ")})`;
const onLeft = (x: number, y: number, z: number) => `matrix(${r3(C)} ${S} 0 1 ${at(x, y, z).join(" ")})`;
const onRight = (x: number, y: number, z: number) => `matrix(${r3(C)} ${-S} 0 1 ${at(x, y, z).join(" ")})`;
function r3(n: number) {
  return Math.round(n * 1000) / 1000;
}

type Box = { x: number; y: number; w: number; d: number; h: number; z?: number };

/** The three visible faces of a box (top, left = y-max face, right = x-max face). */
function Faces({ x, y, w, d, h, z = 0 }: Box) {
  const [x1, y1, z1] = [x + w, y + d, z + h];
  return (
    <>
      <polygon className="lp-hero-face-l" points={points(at(x, y1, z), at(x1, y1, z), at(x1, y1, z1), at(x, y1, z1))} />
      <polygon className="lp-hero-face-r" points={points(at(x1, y, z), at(x1, y1, z), at(x1, y1, z1), at(x1, y, z1))} />
      <polygon className="lp-hero-face-t" points={points(at(x, y, z1), at(x1, y, z1), at(x1, y1, z1), at(x, y1, z1))} />
    </>
  );
}

type BlockProps = Box & {
  hue: Hue;
  num: string;
  title: string;
  side: string;
  /** Extra drawing on the top face, in top-face text coordinates. */
  top?: ReactNode;
  /** Extra drawing on the right face. */
  right?: ReactNode;
  /** Light text on the side faces (for the darker violet block). */
  lightSide?: boolean;
};

function Block({ hue, num, title, side, top, right, lightSide, ...box }: BlockProps) {
  const { x, y, w, d, h } = box;
  return (
    <g className={HUE_CLASS[hue]}>
      <polygon className="lp-hero-seat" points={points(at(x - 0.08, y - 0.08), at(x + w + 0.16, y - 0.08), at(x + w + 0.16, y + d + 0.16), at(x - 0.08, y + d + 0.16))} />
      <Faces {...box} />
      <g transform={onTop(x, y + d, h)} className="lp-hero-ink">
        <text className="lp-hero-num" x="14" y="22">
          {num}
        </text>
        <text className="lp-hero-block-title" x="14" y="46">
          {title}
        </text>
        {top}
      </g>
      <g transform={onLeft(x, y + d, h)} className={lightSide ? "lp-hero-ink-light" : "lp-hero-ink"}>
        <text className="lp-hero-mono" x="12" y="20">
          {side}
        </text>
      </g>
      {right && <g transform={onRight(x + w, y + d, h)}>{right}</g>}
    </g>
  );
}

/** Small identity card drawn flat on a top face. */
function IdCard({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className="lp-hero-card" width="62" height="40" />
      <rect className="lp-hero-card-photo" x="7" y="8" width="16" height="22" />
      <rect className="lp-hero-card-line" x="29" y="10" width="26" height="4" />
      <rect className="lp-hero-card-line" x="29" y="19" width="20" height="4" />
      <rect className="lp-hero-card-line" x="29" y="28" width="24" height="3" />
    </g>
  );
}

/** Cubes sliding along a wire from one block to the next. */
function Wire({ hue, from, axis, length }: { hue: Hue; from: [number, number]; axis: "+x" | "-y"; length: number }) {
  const step = axis === "+x" ? [C * G, S * G] : [C * G, -S * G];
  const size = 0.36;
  const [cx0, cy0] = from;
  const style = (i: number) =>
    ({
      "--dx": `${r(step[0] * length)}px`,
      "--dy": `${r(step[1] * length)}px`,
      "--i": i,
      "--f": (i + 0.5) / 3,
    }) as CSSProperties;
  return (
    <g className={HUE_CLASS[hue]}>
      {[0, 1, 2].map((i) => (
        <g key={i} className="lp-hero-travel" style={style(i)}>
          <Faces x={cx0 - size / 2} y={cy0 - size / 2} w={size} d={size} h={size} />
        </g>
      ))}
    </g>
  );
}

/* ── Scene layout (tiles) ─────────────────────────────────────────────── */
const DECLARE: Box = { x: 5.5, y: 12, w: 2.5, d: 2.5, h: 1.3 };
const FIND: Box = { x: 8.75, y: 12, w: 2.5, d: 2.5, h: 1.3 };
const MATCH: Box = { x: 6, y: 6, w: 4.5, d: 4, h: 2.6 };
const VERIFY: Box = { x: 7, y: 1, w: 3, d: 3, h: 1.6 };
const RETURN: Box = { x: 12, y: 1, w: 3, d: 3, h: 1.4 };

/** Floor wires (flat bands): [x, y, w, d] in tiles. */
const WIRES: [number, number, number, number][] = [
  [6.5, 10, 0.5, 2],
  [9.75, 10, 0.5, 2],
  [8.25, 4, 0.5, 2],
  [10, 2.25, 2, 0.5],
];

/** Tinted floor around each block. */
const ZONES: { hue: Hue; box: Box }[] = [
  { hue: "coral", box: DECLARE },
  { hue: "mint", box: FIND },
  { hue: "signal", box: MATCH },
  { hue: "amber", box: VERIFY },
  { hue: "violet", box: RETURN },
];

/** Floor tiles that flash now and then: [x, y, hue, delay s]. */
const PULSES: [number, number, Hue, number][] = [
  [3, 9, "mint", 0],
  [12, 8, "signal", 1.6],
  [4, 15, "coral", 3.2],
  [15, 6, "violet", 4.8],
  [11, 15, "mint", 6.4],
  [3, 4, "amber", 2.4],
];

const MATCH_COLS = 8;

/** Floor-space transform: tile (u, v) → screen. */
const FLOOR = `matrix(${r3(C * G)} ${S * G} ${r3(-C * G)} ${S * G} 0 0)`;

export function HeroIllustration({ labels }: { labels: HeroIllustrationLabels }) {
  const m = labels.match;
  return (
    <svg className="lp-hero-scene" viewBox="-490 120 1260 680" preserveAspectRatio="xMidYMid meet" role="img" aria-label={labels.label}>
      <defs>
        <pattern id="lp-hero-grout" patternUnits="userSpaceOnUse" width="1" height="1">
          <rect className="lp-hero-grout" width="1" height="0.05" />
          <rect className="lp-hero-grout" width="0.05" height="1" />
        </pattern>
      </defs>

      {/* Floor */}
      <g transform={FLOOR}>
        <rect className="lp-hero-floor" x="-30" y="-30" width="80" height="80" />
        {ZONES.map(({ hue, box }) => (
          <rect key={hue} className={cx("lp-hero-zone-out", HUE_CLASS[hue])} x={Math.floor(box.x) - 2} y={Math.floor(box.y) - 2} width={Math.ceil(box.w) + 4} height={Math.ceil(box.d) + 4} />
        ))}
        {ZONES.map(({ hue, box }) => (
          <rect key={hue} className={cx("lp-hero-zone-in", HUE_CLASS[hue])} x={Math.floor(box.x) - 1} y={Math.floor(box.y) - 1} width={Math.ceil(box.w) + 2} height={Math.ceil(box.d) + 2} />
        ))}
        {PULSES.map(([px, py, hue, t]) => (
          <rect key={`${px}-${py}`} className={cx("lp-hero-pulse", HUE_CLASS[hue])} style={{ "--t": `${t}s` } as CSSProperties} x={px} y={py} width="1" height="1" />
        ))}
        <rect x="-30" y="-30" width="80" height="80" fill="url(#lp-hero-grout)" />
        {WIRES.map(([wx, wy, ww, wd]) => (
          <rect key={`${wx}-${wy}`} className="lp-hero-wire" x={wx} y={wy} width={ww} height={wd} />
        ))}
      </g>

      {/* Back to front (painter's order). */}
      <Block
        {...VERIFY}
        hue="amber"
        num="04"
        title={labels.verify.title}
        side={labels.verify.side}
        top={<path className="lp-hero-check" d="M16 80 l14 14 l30 -30" />}
      />
      <Wire hue="signal" from={[8.5, 5.75]} axis="-y" length={1.5} />
      <Wire hue="amber" from={[10.25, 2.5]} axis="+x" length={1.5} />
      <Block
        {...RETURN}
        hue="violet"
        num="05"
        title={labels.return.title}
        side={labels.return.side}
        lightSide
        top={<IdCard x={14} y={62} />}
      />
      <Block
        {...MATCH}
        hue="signal"
        num="03"
        title={m.title}
        side={m.side}
        top={
          <>
            {(
              [
                { label: m.lost, lit: "coral", y: 80 },
                { label: m.found, lit: "mint", y: 134 },
              ] as const
            ).map((row, ri) => (
              <g key={row.label}>
                <text className="lp-hero-mono" x="14" y={row.y}>
                  {row.label}
                </text>
                {Array.from({ length: MATCH_COLS }, (_, i) => (
                  <g key={i}>
                    <rect className="lp-hero-cell-off" x={14 + i * 25} y={row.y + 8} width="19" height="19" />
                    <rect className={cx("lp-hero-cell", HUE_CLASS[row.lit])} style={{ "--c": i * 2 + ri * 5 } as CSSProperties} x={14 + i * 25} y={row.y + 8} width="19" height="19" />
                  </g>
                ))}
              </g>
            ))}
          </>
        }
        right={
          <g className="lp-hero-ink">
            <text className="lp-hero-mono" x="14" y="22">
              {m.score}
            </text>
            {Array.from({ length: 24 }, (_, i) => (
              <g key={i}>
                <rect className="lp-hero-cell-off" x={14 + (i % 6) * 26} y={34 + Math.floor(i / 6) * 26} width="18" height="18" />
                <rect className="lp-hero-cell lp-hero-cell--paper" style={{ "--c": (i * 7) % 17 } as CSSProperties} x={14 + (i % 6) * 26} y={34 + Math.floor(i / 6) * 26} width="18" height="18" />
              </g>
            ))}
          </g>
        }
      />
      {/* Returned documents queued by the hand-back block. */}
      <g className={HUE_CLASS.violet}>
        {[5.4, 6.6, 7.8].map((cy) => (
          <Faces key={cy} x={13.1} y={cy} w={0.8} d={0.8} h={0.8} />
        ))}
      </g>
      <Wire hue="coral" from={[6.75, 11.75]} axis="-y" length={1.5} />
      <Wire hue="mint" from={[10, 11.75]} axis="-y" length={1.5} />
      {/* Papers waiting to be declared. */}
      <g className={HUE_CLASS.coral}>
        {[0, 1, 2].map((i) => (
          <Faces key={i} x={2.6} y={12.6} w={1.6} d={1.6} h={0.12} z={i * 0.2} />
        ))}
      </g>
      <Block {...DECLARE} hue="coral" num="01" title={labels.declare.title} side={labels.declare.side} top={<IdCard x={14} y={62} />} />
      <Block {...FIND} hue="mint" num="02" title={labels.find.title} side={labels.find.side} top={<IdCard x={14} y={62} />} />
    </svg>
  );
}
