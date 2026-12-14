import { useId, type ReactNode } from "react";
import { outlineFor, readableOn } from "@/lib/color";
import type { Customization, JerseyDesign, LetteringStyle, Sport } from "@/lib/types";

/*
 * Vector product renders. Each sport gets its own garment silhouette
 * (tee, polo, tank, button-front, hockey sweater, raglan) with fabric
 * shading, mesh texture and stitching. Name/number lettering is rendered
 * live from the customization, which powers the product-page preview.
 */

export type JerseyView = "front" | "back" | "detail";
type Silhouette = "tee" | "polo" | "tank" | "baseball" | "hockey" | "raglan";

const SILHOUETTE_BY_SPORT: Record<Sport, Silhouette> = {
  Football: "tee",
  Cricket: "polo",
  Basketball: "tank",
  Baseball: "baseball",
  Hockey: "hockey",
  Esports: "raglan",
};

/** `charWidth` is the average uppercase glyph width in em, used to fit names on the arc. */
const LETTERING: Record<LetteringStyle, { family: string; weight: number; italic?: boolean; nameSpacing: number; charWidth: number }> = {
  block: { family: "var(--font-archivo), 'Arial Black', Arial, sans-serif", weight: 800, nameSpacing: 3, charWidth: 0.74 },
  classic: { family: "Georgia, 'Times New Roman', serif", weight: 700, nameSpacing: 2, charWidth: 0.76 },
  modern: { family: "var(--font-inter), Arial, sans-serif", weight: 700, italic: true, nameSpacing: 1, charWidth: 0.7 },
};

/* ---------- Geometry ---------- */

/** Quadratic control Y so the curve between two points at y0 dips to `depth` at its midpoint. */
const dip = (y0: number, depth: number) => 2 * depth - y0;

type Shape = {
  outline: string;
  sleeves: string[];
  cuffs: string[];
  hem: string;
  /** Neck interior visible in the front view. */
  neckInside?: string;
  seams: string[];
  nameArc: string;
  /** Usable length of the name arc, in viewBox units. */
  nameWidth: number;
  numberY: number;
};

function teeShape(view: JerseyView, neck: "crew" | "v-neck" | "collar", longSleeve: boolean): Shape {
  const front = view !== "back";
  const neckPath =
    !front || neck === "collar"
      ? `Q200 ${dip(46, front ? 68 : 56)} 250 46`
      : neck === "v-neck"
        ? "L200 100 L250 46"
        : `Q200 ${dip(46, 80)} 250 46`;
  const sleeveRight = longSleeve ? "L300 62 L360 150 L378 300 L342 306 L316 190 L284 150" : "L300 62 L352 112 L326 168 L284 150";
  const sleeveLeft = longSleeve ? "L116 150 L84 190 L58 306 L22 300 L40 150 L100 62" : "L116 150 L74 168 L48 112 L100 62";
  const outline = `M150 46 ${neckPath} ${sleeveRight} L286 410 Q200 424 114 410 ${sleeveLeft} Z`;
  const sleeves = longSleeve
    ? [
        "M100 62 L40 150 L22 300 L58 306 L84 190 L116 150 Q112 100 100 62 Z",
        "M300 62 L360 150 L378 300 L342 306 L316 190 L284 150 Q288 100 300 62 Z",
      ]
    : ["M100 62 L48 112 L74 168 L116 150 Q112 100 100 62 Z", "M300 62 L352 112 L326 168 L284 150 Q288 100 300 62 Z"];
  const cuffs = longSleeve
    ? ["M22 300 L58 306 L60 292 L24 286 Z", "M378 300 L342 306 L340 292 L376 286 Z"]
    : ["M48 112 L74 168 L85 163 L59 107 Z", "M352 112 L326 168 L315 163 L341 107 Z"];
  const neckInside = front
    ? neck === "v-neck"
      ? `M150 46 Q200 ${dip(46, 58)} 250 46 L200 100 Z`
      : `M150 46 Q200 ${dip(46, 58)} 250 46 Q200 ${dip(46, neck === "collar" ? 68 : 80)} 150 46 Z`
    : undefined;
  return {
    outline,
    sleeves,
    cuffs,
    hem: "M114 410 Q200 424 286 410 L286 398 Q200 412 114 398 Z",
    neckInside,
    seams: ["M150 46 L100 62", "M250 46 L300 62", "M116 398 Q200 412 284 398"],
    nameArc: "M100 142 Q200 112 300 142",
    nameWidth: 176,
    numberY: 270,
  };
}

function tankShape(view: JerseyView): Shape {
  const depth = view === "back" ? 70 : 120;
  return {
    outline: `M140 40 Q200 ${dip(40, depth)} 260 40 L284 44 Q286 122 318 172 L314 412 Q200 426 86 412 L82 172 Q114 122 116 44 Z`,
    sleeves: [],
    cuffs: [],
    hem: "M86 412 Q200 426 314 412 L314 400 Q200 414 86 400 Z",
    neckInside: view === "back" ? undefined : `M140 40 Q200 ${dip(40, 62)} 260 40 Q200 ${dip(40, 120)} 140 40 Z`,
    seams: ["M88 400 Q200 414 312 400"],
    nameArc: "M112 128 Q200 102 288 128",
    nameWidth: 150,
    numberY: 262,
  };
}

function hockeyShape(view: JerseyView): Shape {
  const neck = view === "back" ? `Q200 ${dip(44, 58)} 248 44` : "L200 98 L248 44";
  return {
    outline: `M152 44 ${neck} L306 58 L372 214 L380 262 L326 278 L292 176 L300 416 Q200 430 100 416 L108 176 L74 278 L20 262 L28 214 L94 58 Z`,
    sleeves: ["M94 58 L28 214 L20 262 L74 278 L108 176 Q112 110 94 58 Z", "M306 58 L372 214 L380 262 L326 278 L292 176 Q288 110 306 58 Z"],
    cuffs: ["M20 262 L74 278 L77 266 L23 250 Z", "M380 262 L326 278 L323 266 L377 250 Z"],
    hem: "M100 416 Q200 430 300 416 L300 404 Q200 418 100 404 Z",
    neckInside: view === "back" ? undefined : `M152 44 Q200 ${dip(44, 56)} 248 44 L200 98 Z`,
    seams: ["M152 44 L94 58", "M248 44 L306 58"],
    nameArc: "M100 136 Q200 106 300 136",
    nameWidth: 180,
    numberY: 268,
  };
}

function shapeFor(silhouette: Silhouette, view: JerseyView, design: JerseyDesign): Shape {
  switch (silhouette) {
    case "tank":
      return tankShape(view);
    case "hockey":
      return hockeyShape(view);
    case "polo":
      return teeShape(view, "collar", Boolean(design.longSleeve));
    case "baseball":
      return teeShape(view, "crew", false);
    default:
      return teeShape(view, design.neckline ?? "crew", Boolean(design.longSleeve));
  }
}

/* ---------- Patterns ---------- */

function PatternLayer({ design, ids }: { design: JerseyDesign; ids: Ids }): ReactNode {
  const { accent, pattern } = design;
  switch (pattern) {
    case "stripes":
      return (
        <g fill={accent}>
          {[44, 100, 156, 212, 268, 324].map((x) => (
            <rect key={x} x={x} y="20" width="28" height="430" />
          ))}
        </g>
      );
    case "pinstripe":
      return (
        <g stroke={accent} strokeWidth="2.4" opacity="0.9">
          {Array.from({ length: 27 }, (_, index) => 18 + index * 14).map((x) => (
            <line key={x} x1={x} y1="20" x2={x} y2="450" />
          ))}
        </g>
      );
    case "hoops":
      return (
        <g fill={accent}>
          {[118, 190, 262, 334].map((y) => (
            <rect key={y} x="0" y={y} width="400" height="36" />
          ))}
        </g>
      );
    case "sash":
      return <path d="M268 20 L330 20 L128 450 L66 450 Z" fill={accent} />;
    case "halves":
      return <rect x="200" y="20" width="200" height="430" fill={accent} />;
    case "chevron":
      return (
        <g fill={accent}>
          {[0, 1, 2].map((index) => {
            const y = 150 + index * 48;
            return (
              <path
                key={index}
                d={`M0 ${y} L200 ${y + 70} L400 ${y} L400 ${y + 22} L200 ${y + 92} L0 ${y + 22} Z`}
                opacity={1 - index * 0.22}
              />
            );
          })}
        </g>
      );
    case "fade":
      return <rect x="0" y="20" width="400" height="430" fill={`url(#${ids.fade})`} />;
    case "shards":
      return (
        <g fill={accent}>
          <path d="M20 330 L190 190 L214 214 L44 370 Z" opacity="0.95" />
          <path d="M190 450 L380 214 L400 250 L238 450 Z" opacity="0.85" />
          <path d="M120 130 L262 60 L276 84 L140 160 Z" opacity="0.55" />
          <path d="M230 300 L330 236 L338 252 L240 318 Z" opacity="0.6" />
        </g>
      );
    default:
      return null;
  }
}

/* ---------- Marks ---------- */

function Crest({
  x,
  y,
  scale = 1,
  fill,
  stroke,
  label,
}: {
  x: number;
  y: number;
  scale?: number;
  fill: string;
  stroke: string;
  label: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 -17 L14 -12 L14 2 Q14 13 0 19 Q-14 13 -14 2 L-14 -12 Z" fill={fill} stroke={stroke} strokeWidth="2" />
      <text y="4.5" textAnchor="middle" fontSize="10" fontWeight="800" fill={stroke} fontFamily="Arial, sans-serif" letterSpacing="0.5">
        {label}
      </text>
    </g>
  );
}

function BrandMark({ x, y, color }: { x: number; y: number; color: string }) {
  // Abstract "K" stripe mark — the store's own logo, not a team crest.
  return (
    <g transform={`translate(${x} ${y})`} fill={color}>
      <path d="M-9 -10 h5 v20 h-5z" />
      <path d="M-2 0 L8 -10 h6 L4 0 l10 10 h-6z" />
    </g>
  );
}

/* ---------- Main component ---------- */

type Ids = {
  clip: string;
  fade: string;
  volume: string;
  light: string;
  mesh: string;
  blur: string;
  arc: string;
  frontArc: string;
  sleeveClip: string;
};

export type JerseyRenderProps = {
  design: JerseyDesign;
  sport: Sport;
  view?: JerseyView;
  customization?: Customization;
  /** Show placeholder lettering where name/number are empty (customizer preview). */
  ghost?: boolean;
  /** Short wordmark for basketball/baseball fronts. */
  wordmark?: string;
  crestLabel?: string;
  title: string;
  className?: string;
};

export function JerseyRender({
  design,
  sport,
  view = "front",
  customization,
  ghost,
  wordmark,
  crestLabel = "KL",
  title,
  className,
}: JerseyRenderProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ids: Ids = {
    clip: `c${uid}`,
    fade: `f${uid}`,
    volume: `v${uid}`,
    light: `l${uid}`,
    mesh: `m${uid}`,
    blur: `b${uid}`,
    arc: `a${uid}`,
    frontArc: `fa${uid}`,
    sleeveClip: `s${uid}`,
  };
  const silhouette = SILHOUETTE_BY_SPORT[sport];
  const shape = shapeFor(silhouette, view, design);
  const isBack = view === "back";
  const { base, accent, trim } = design;

  // Lettering sits mostly on the base colour; pick a fill that stays readable there.
  const letterFill = readableOn(base, [trim, accent, "#ffffff", "#0f1115"], 3);
  const letterStroke = outlineFor(letterFill);
  const style = LETTERING[customization?.style ?? "block"];
  const name = customization?.name?.trim().toUpperCase() ?? "";
  const number = customization?.number?.trim() ?? "";
  const showName = name || (ghost ? "YOUR NAME" : "");
  const showNumber = number || (ghost ? "10" : "");
  // Shrink long names so they always fit the shoulders: width ≈ chars × (size × charWidth + spacing).
  const nameChars = Math.max(showName.length, 1);
  const nameSize = Math.max(14, Math.min(34, (shape.nameWidth - nameChars * style.nameSpacing) / (nameChars * style.charWidth)));
  const markColor = readableOn(base, [trim, accent], 2.2);

  const viewBox = view === "detail" ? "118 30 164 150" : "0 0 400 460";

  const content = (
    <>
      <defs>
        <clipPath id={ids.clip}>
          <path d={shape.outline} />
        </clipPath>
        <clipPath id={ids.sleeveClip}>
          {shape.sleeves.map((d) => (
            <path key={d} d={d} />
          ))}
        </clipPath>
        <linearGradient id={ids.fade} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.25" stopColor={accent} stopOpacity="0" />
          <stop offset="1" stopColor={accent} stopOpacity="1" />
        </linearGradient>
        <linearGradient id={ids.volume} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.26" />
          <stop offset="0.2" stopColor="#000" stopOpacity="0.04" />
          <stop offset="0.42" stopColor="#fff" stopOpacity="0.09" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.82" stopColor="#000" stopOpacity="0.07" />
          <stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={ids.light} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="0.3" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.85" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.12" />
        </linearGradient>
        <pattern id={ids.mesh} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="0.75" fill="#000" fillOpacity="0.09" />
        </pattern>
        <filter id={ids.blur} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <path id={ids.arc} d={shape.nameArc} />
        <path id={ids.frontArc} d="M122 158 Q200 132 278 158" />
      </defs>

      {/* Floor shadow */}
      {view !== "detail" && <ellipse cx="200" cy="440" rx="150" ry="9" fill="#000" opacity="0.14" filter={`url(#${ids.blur})`} />}

      {/* Garment */}
      <path d={shape.outline} fill={base} />
      <g clipPath={`url(#${ids.clip})`}>
        {/* Asymmetric patterns mirror on the back, as on a real garment. */}
        <g transform={isBack ? "translate(400 0) scale(-1 1)" : undefined}>
          <PatternLayer design={design} ids={ids} />
        </g>

        {/* Silhouette-specific trims */}
        {silhouette === "hockey" && (
          <g>
            <g clipPath={`url(#${ids.sleeveClip})`}>
              <rect x="0" y="196" width="400" height="22" fill={accent} />
              <rect x="0" y="224" width="400" height="8" fill={trim} />
            </g>
            <rect x="0" y="352" width="400" height="22" fill={accent} />
            <rect x="0" y="380" width="400" height="8" fill={trim} />
          </g>
        )}
        {silhouette === "raglan" && shape.sleeves.map((d) => <path key={d} d={d} fill="#000" fillOpacity="0.12" />)}

        {/* Side mesh panels and fabric texture */}
        <rect x="0" y="0" width="400" height="460" fill={`url(#${ids.mesh})`} />
        {(silhouette === "tee" || silhouette === "raglan") && (
          <g fill={`url(#${ids.mesh})`}>
            <rect x="108" y="150" width="22" height="260" />
            <rect x="270" y="150" width="22" height="260" />
          </g>
        )}

        {/* Cuffs and hem */}
        {shape.cuffs.map((d) => (
          <path key={d} d={d} fill={trim} />
        ))}
        <path d={shape.hem} fill={trim} opacity={silhouette === "hockey" ? 0 : 0.9} />

        {/* Volume shading */}
        <rect x="0" y="0" width="400" height="460" fill={`url(#${ids.volume})`} />
        <rect x="0" y="0" width="400" height="460" fill={`url(#${ids.light})`} />
        {shape.sleeves.map((d) => (
          <path key={`shade-${d}`} d={d} fill="#000" fillOpacity="0.08" />
        ))}

        {/* Soft folds */}
        <g filter={`url(#${ids.blur})`} fill="none" strokeLinecap="round">
          <path d="M126 176 Q150 214 136 262" stroke="#000" strokeOpacity="0.12" strokeWidth="7" />
          <path d="M274 176 Q252 214 266 262" stroke="#000" strokeOpacity="0.12" strokeWidth="7" />
          <path d="M160 330 Q200 350 244 326" stroke="#000" strokeOpacity="0.08" strokeWidth="8" />
          <path d="M176 120 Q200 160 196 220" stroke="#fff" strokeOpacity="0.1" strokeWidth="10" />
        </g>

        {/* Stitching */}
        <g fill="none" stroke="#fff" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="3 3">
          {shape.seams.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>

      {/* Neck */}
      {shape.neckInside && (
        <g>
          <path d={shape.neckInside} fill={base} />
          <path d={shape.neckInside} fill="#000" fillOpacity="0.4" />
        </g>
      )}
      <Neckline silhouette={silhouette} design={design} view={view} />

      {/* Front graphics */}
      {!isBack && (
        <FrontGraphics
          silhouette={silhouette}
          design={design}
          markColor={markColor}
          letterFill={letterFill}
          letterStroke={letterStroke}
          crestLabel={crestLabel}
          wordmark={wordmark}
          number={number}
          frontArcId={ids.frontArc}
          style={style}
        />
      )}

      {/* Back lettering */}
      {isBack && (
        <g opacity={1}>
          {showName && (
            <text
              fontFamily={style.family}
              fontWeight={style.weight}
              fontStyle={style.italic ? "italic" : undefined}
              fontSize={nameSize}
              letterSpacing={style.nameSpacing}
              fill={letterFill}
              stroke={letterStroke}
              strokeOpacity="0.5"
              strokeWidth="1.5"
              paintOrder="stroke"
              opacity={name ? 1 : 0.3}
            >
              <textPath href={`#${ids.arc}`} startOffset="50%" textAnchor="middle">
                {showName}
              </textPath>
            </text>
          )}
          {showNumber && (
            <text
              x="200"
              y={shape.numberY}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily={style.family}
              fontWeight={style.weight}
              fontStyle={style.italic ? "italic" : undefined}
              fontSize={showNumber.length > 1 ? 150 : 160}
              letterSpacing={showNumber.length > 1 ? -1 : 0}
              fill={letterFill}
              stroke={letterStroke}
              strokeOpacity="0.55"
              strokeWidth="3"
              paintOrder="stroke"
              opacity={number ? 1 : 0.3}
            >
              {showNumber}
            </text>
          )}
          {!showName && !showNumber && <BrandMark x={200} y={silhouette === "tank" ? 92 : 84} color={markColor} />}
        </g>
      )}

      {/* Outline */}
      <path d={shape.outline} fill="none" stroke="#0f1115" strokeOpacity="0.2" strokeWidth="1.5" strokeLinejoin="round" />
    </>
  );

  return (
    <svg viewBox={viewBox} className={className} role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      {content}
    </svg>
  );
}

function Neckline({ silhouette, design, view }: { silhouette: Silhouette; design: JerseyDesign; view: JerseyView }) {
  const { base, trim } = design;
  const isBack = view === "back";
  if (silhouette === "tank") {
    const depth = isBack ? 70 : 120;
    return (
      <g fill="none" stroke={trim} strokeWidth="8" strokeLinecap="round">
        <path d={`M140 40 Q200 ${dip(40, depth)} 260 40`} />
        <path d="M284 44 Q286 122 318 172" />
        <path d="M116 44 Q114 122 82 172" />
      </g>
    );
  }
  if (silhouette === "hockey") {
    if (isBack) return <path d={`M152 44 Q200 ${dip(44, 58)} 248 44`} fill="none" stroke={trim} strokeWidth="9" strokeLinecap="round" />;
    return (
      <g>
        <path d="M152 44 L200 98 L248 44" fill="none" stroke={trim} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
        <g stroke={design.accent} strokeWidth="2.4" strokeLinecap="round">
          {[56, 68, 80].map((y) => (
            <path
              key={y}
              d={`M${200 - (98 - y) * 0.6} ${y} L${200 + (98 - y) * 0.6} ${y + 8} M${200 + (98 - y) * 0.6} ${y} L${200 - (98 - y) * 0.6} ${y + 8}`}
            />
          ))}
        </g>
      </g>
    );
  }
  const collar = silhouette === "polo" || design.neckline === "collar";
  if (collar) {
    if (isBack) {
      return (
        <path d={`M146 44 Q200 ${dip(44, 56)} 254 44 L254 56 Q200 ${dip(56, 68)} 146 56 Z`} fill={base} stroke={trim} strokeWidth="3" />
      );
    }
    return (
      <g>
        <path d="M192 70 L208 70 L208 150 L192 150 Z" fill={base} stroke="#000" strokeOpacity="0.2" strokeWidth="1.2" />
        {[96, 126].map((y) => (
          <circle key={y} cx="200" cy={y} r="3.4" fill="#f3f1ea" stroke="#000" strokeOpacity="0.25" />
        ))}
        <path d="M144 44 Q170 52 200 72 L178 106 Q156 80 138 54 Z" fill={base} stroke={trim} strokeWidth="3" strokeLinejoin="round" />
        <path d="M256 44 Q230 52 200 72 L222 106 Q244 80 262 54 Z" fill={base} stroke={trim} strokeWidth="3" strokeLinejoin="round" />
        <path
          d="M144 44 Q170 52 200 72 L178 106 Q156 80 138 54 Z M256 44 Q230 52 200 72 L222 106 Q244 80 262 54 Z"
          fill="#000"
          fillOpacity="0.06"
        />
      </g>
    );
  }
  if (!isBack && design.neckline === "v-neck") {
    return <path d="M150 46 L200 100 L250 46" fill="none" stroke={trim} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />;
  }
  const depth = isBack ? 56 : silhouette === "baseball" ? 80 : 80;
  return <path d={`M150 46 Q200 ${dip(46, depth)} 250 46`} fill="none" stroke={trim} strokeWidth="9" strokeLinecap="round" />;
}

function FrontGraphics({
  silhouette,
  design,
  markColor,
  letterFill,
  letterStroke,
  crestLabel,
  wordmark,
  number,
  frontArcId,
  style,
}: {
  silhouette: Silhouette;
  design: JerseyDesign;
  markColor: string;
  letterFill: string;
  letterStroke: string;
  crestLabel: string;
  wordmark?: string;
  number: string;
  frontArcId: string;
  style: (typeof LETTERING)[LetteringStyle];
}) {
  const { base, trim } = design;
  if (silhouette === "tank") {
    return (
      <g>
        {wordmark && (
          <text
            fontFamily={style.family}
            fontWeight={800}
            fontSize="28"
            letterSpacing="2"
            fill={letterFill}
            stroke={letterStroke}
            strokeOpacity="0.4"
            strokeWidth="1.2"
            paintOrder="stroke"
          >
            <textPath href={`#${frontArcId}`} startOffset="50%" textAnchor="middle">
              {wordmark.toUpperCase()}
            </textPath>
          </text>
        )}
        <text
          x="200"
          y="246"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={style.family}
          fontWeight={style.weight}
          fontStyle={style.italic ? "italic" : undefined}
          fontSize="104"
          letterSpacing="-1"
          fill={letterFill}
          stroke={letterStroke}
          strokeOpacity="0.5"
          strokeWidth="2.5"
          paintOrder="stroke"
        >
          {number || "23"}
        </text>
      </g>
    );
  }
  if (silhouette === "baseball") {
    return (
      <g>
        {/* Placket with piping and buttons */}
        <rect x="191" y="78" width="18" height="340" fill={base} />
        <g stroke={trim} strokeWidth="2.6">
          <line x1="191" y1="78" x2="191" y2="418" />
          <line x1="209" y1="78" x2="209" y2="418" />
        </g>
        {[110, 160, 210, 260, 310, 360].map((y) => (
          <circle key={y} cx="200" cy={y} r="3.6" fill="#f6f4ee" stroke="#000" strokeOpacity="0.3" />
        ))}
        {wordmark && (
          <text
            x="200"
            y="182"
            textAnchor="middle"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontStyle="italic"
            fontWeight={700}
            fontSize="40"
            fill={letterFill}
            stroke={letterStroke}
            strokeOpacity="0.35"
            strokeWidth="1.2"
            paintOrder="stroke"
            transform="rotate(-7 200 182)"
          >
            {wordmark}
          </text>
        )}
        {number && (
          <text
            x="150"
            y="262"
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily={style.family}
            fontWeight={style.weight}
            fontSize="44"
            fill={letterFill}
            stroke={letterStroke}
            strokeOpacity="0.4"
            strokeWidth="1.5"
            paintOrder="stroke"
          >
            {number}
          </text>
        )}
      </g>
    );
  }
  if (silhouette === "hockey") {
    return (
      <g transform="translate(200 214)">
        <circle r="46" fill={trim} />
        <circle r="38" fill={base} stroke={design.accent} strokeWidth="4" />
        <text
          y="10"
          textAnchor="middle"
          fontFamily="var(--font-archivo), Arial Black, sans-serif"
          fontWeight={800}
          fontSize="30"
          fill={markColor}
        >
          {crestLabel}
        </text>
      </g>
    );
  }
  const crestY = silhouette === "polo" ? 150 : 140;
  return (
    <g>
      <BrandMark x={150} y={crestY} color={markColor} />
      <Crest x={250} y={crestY} fill={base} stroke={markColor} label={crestLabel} />
    </g>
  );
}
