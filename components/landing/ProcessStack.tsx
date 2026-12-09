import type { CSSProperties } from "react";
import { HUE_CLASS, type Hue } from "@/components/ui/design";

/** The five steps of the service, top slab first. */
export type ProcessStepId = "declare" | "report" | "match" | "verify" | "return";

/* ── Isometric geometry (SVG user units) ───────────────── */
const VIEW_W = 560;
const VIEW_H = 520;
/** Centre x of every slab, half-width and half-height of its top face, thickness. */
const CX = 352;
const W = 170;
const H = 98;
const T = 14;
/** Centre y of the top slab and vertical distance between slabs. */
const Y0 = 110;
const STEP = 70;
/** Leader line: from the label column to the slab's left corner. */
const LEADER_X = 118;

/** Vertical position of slab `index`, in % of the stack's height (used to place the labels). */
export const slabTop = (index: number) => `${((Y0 + STEP * index) / VIEW_H) * 100}%`;

type Point = [number, number];

/** Point on a slab's top face: a runs towards the right corner, b towards the left one (0..1), z lifts it. */
const at = (cy: number, a: number, b: number, z = 0): Point => [CX + (a - b) * W, cy - H + (a + b) * H - z];

const pts = (...points: Point[]) => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

/** A small box standing on the slab: square base at (a, b) with side s, height h, raised by z. */
type Box = { a: number; b: number; s: number; h: number; z?: number };

/** Props on each slab. Lower slabs are hidden by the one above where a and b are both under ~0.72, so their props sit along the front edges. */
const PROPS: Record<ProcessStepId, { boxes: Box[]; links?: [number, number][] }> = {
  // A stack of forms and a card: the declaration being filled in.
  declare: {
    boxes: [
      { a: 0.34, b: 0.37, s: 0.26, h: 3 },
      { a: 0.36, b: 0.35, s: 0.26, h: 3, z: 3 },
      { a: 0.34, b: 0.36, s: 0.26, h: 3, z: 6 },
      { a: 0.68, b: 0.28, s: 0.1, h: 12 },
      { a: 0.6, b: 0.62, s: 0.2, h: 3 },
    ],
  },
  // Found documents and a location pin.
  report: {
    boxes: [
      { a: 0.12, b: 0.78, s: 0.14, h: 3 },
      { a: 0.78, b: 0.2, s: 0.14, h: 3 },
      { a: 0.32, b: 0.78, s: 0.14, h: 3 },
      { a: 0.865, b: 0.865, s: 0.05, h: 14 },
      { a: 0.85, b: 0.85, s: 0.08, h: 7, z: 14 },
    ],
  },
  // Two documents linked to a matching hub.
  match: {
    boxes: [
      { a: 0.14, b: 0.8, s: 0.14, h: 4 },
      { a: 0.8, b: 0.14, s: 0.14, h: 4 },
      { a: 0.8, b: 0.8, s: 0.1, h: 10 },
    ],
    links: [
      [0, 2],
      [1, 2],
    ],
  },
  // Rising checks, and a stamped file.
  verify: {
    boxes: [
      { a: 0.2, b: 0.8, s: 0.16, h: 3 },
      { a: 0.25, b: 0.85, s: 0.06, h: 6, z: 3 },
      { a: 0.8, b: 0.12, s: 0.12, h: 5 },
      { a: 0.8, b: 0.3, s: 0.12, h: 8 },
      { a: 0.8, b: 0.48, s: 0.12, h: 11 },
      { a: 0.8, b: 0.66, s: 0.12, h: 14 },
    ],
  },
  // A parcel handed back, and the documents it carries.
  return: {
    boxes: [
      { a: 0.18, b: 0.8, s: 0.14, h: 3 },
      { a: 0.8, b: 0.2, s: 0.14, h: 3 },
      { a: 0.74, b: 0.74, s: 0.18, h: 14 },
      { a: 0.79, b: 0.79, s: 0.08, h: 6, z: 14 },
    ],
  },
};

function IsoBox({ cy, box, index }: { cy: number; box: Box; index: number }) {
  const { a, b, s, h, z = 0 } = box;
  const top = h + z;
  const p0 = at(cy, a, b, top);
  const p1 = at(cy, a + s, b, top);
  const p2 = at(cy, a + s, b + s, top);
  const p3 = at(cy, a, b + s, top);
  const q1 = at(cy, a + s, b, z);
  const q2 = at(cy, a + s, b + s, z);
  const q3 = at(cy, a, b + s, z);
  return (
    <g className="lp-process-bit" style={{ "--n": index, "--h": `${h + 4}px` } as CSSProperties}>
      <polygon points={pts(p3, p2, q2, q3)} fill="var(--bit-left)" />
      <polygon points={pts(p1, p2, q2, q1)} fill="var(--bit-right)" />
      <polygon points={pts(p0, p1, p2, p3)} fill="var(--bit-top)" />
    </g>
  );
}

function Slab({ id, hue, index, active, onSelect }: { id: ProcessStepId; hue: Hue; index: number; active: boolean; onSelect: () => void }) {
  const cy = Y0 + STEP * index;
  const { boxes, links = [] } = PROPS[id];
  const centre = (box: Box) => at(cy, box.a + box.s / 2, box.b + box.s / 2, box.h + (box.z ?? 0));
  return (
    <g className={`lp-process-slab ${HUE_CLASS[hue]}`} data-active={active} onClick={onSelect}>
      <line className="lp-process-leader" x1={LEADER_X} x2={CX - W} y1={cy} y2={cy} />
      <g className="lp-process-slab-move">
        <polygon points={pts([CX - W, cy], [CX, cy + H], [CX, cy + H + T], [CX - W, cy + T])} fill="var(--slab-left)" />
        <polygon points={pts([CX + W, cy], [CX, cy + H], [CX, cy + H + T], [CX + W, cy + T])} fill="var(--slab-right)" />
        <polygon points={pts([CX, cy - H], [CX + W, cy], [CX, cy + H], [CX - W, cy])} fill="var(--slab-top)" />
        <polygon className="lp-process-rim" points={pts(at(cy, 0.04, 0.04), at(cy, 0.96, 0.04), at(cy, 0.96, 0.96), at(cy, 0.04, 0.96))} />
        {links.map(([from, to]) => {
          const [x1, y1] = centre(boxes[from]);
          const [x2, y2] = centre(boxes[to]);
          return <line key={`${from}-${to}`} className="lp-process-link" x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
        {boxes.map((box, i) => (
          <IsoBox key={i} cy={cy} box={box} index={i} />
        ))}
      </g>
    </g>
  );
}

type ProcessStackProps = {
  layers: { id: ProcessStepId; hue: Hue }[];
  active: number;
  onSelect: (index: number) => void;
};

/** Decorative isometric stack: one thin slab per step, the active one slides out. Clicks are a shortcut; the tabs are the accessible control. */
export function ProcessStack({ layers, active, onSelect }: ProcessStackProps) {
  return (
    <svg className="lp-process-svg" viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} aria-hidden focusable={false}>
      {/* Bottom slab first so upper slabs overlap the ones below. */}
      {layers
        .map((layer, index) => ({ ...layer, index }))
        .reverse()
        .map(({ id, hue, index }) => (
          <Slab key={id} id={id} hue={hue} index={index} active={index === active} onSelect={() => onSelect(index)} />
        ))}
    </svg>
  );
}
