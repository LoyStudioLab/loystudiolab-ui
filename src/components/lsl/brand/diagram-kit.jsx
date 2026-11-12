// @lsl/diagram-kit · managed by loystudiolab-ui · change upstream, not here.
/*
  Primitives for explanatory diagrams in the system's own geometry (case covers,
  before/after, how-it-works). Diagrams explain; they are not fake screenshots (W5).
  Studio diagrams use solid ink fills (finished, shown work); Lab diagrams are outline
  only, like the Lab triangle. Pass `open` to draw a part as an outline.
  All parts take SVG coordinates inside a DiagramFrame (default viewBox 400 x 280).
*/
const FG = "rgb(var(--lsl-fg))"
const FG2 = "rgb(var(--lsl-fg-2))"
const RAISED = "rgb(var(--lsl-raised))"

export function DiagramFrame({ label, viewBox = "0 0 400 280", children, className = "" }) {
  return (
    <svg viewBox={viewBox} className={`block h-auto w-full bg-paper-alt ${className}`} role="img" aria-label={label}>
      {children}
    </svg>
  )
}

// A sheet of paper with text lines.
export function DiagramSheet({ x = 0, y = 0, w = 78, h = 100, lines = 5 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} fill={RAISED} stroke={FG} strokeWidth="2" />
      {Array.from({ length: lines }, (_, l) => (
        <rect key={l} x="12" y={16 + l * 14} width={l % 2 ? w * 0.5 : w * 0.7} height="3" fill={FG2} />
      ))}
    </g>
  )
}

// A phone outline with an optional ink header bar and a title.
export function DiagramPhone({ x = 0, y = 0, w = 122, h = 224, title, open = false, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} fill={RAISED} stroke={FG} strokeWidth="3" strokeDasharray={open ? "6 5" : undefined} />
      {title && (
        <>
          <rect width={w} height="30" fill={open ? RAISED : FG} stroke={open ? FG : undefined} strokeWidth={open ? 2 : undefined} />
          <text x="12" y="20" fontFamily="var(--lsl-font-display)" fontSize="12" fontWeight="600" letterSpacing="1.5" fill={open ? FG : RAISED}>
            {title}
          </text>
        </>
      )}
      {children}
    </g>
  )
}

// A horizontal arrow from (x1, y) to (x2, y).
export function DiagramArrow({ x1, x2, y }) {
  const dir = x2 > x1 ? 1 : -1
  return (
    <g>
      <path d={`M${x1} ${y} H${x2}`} stroke={FG} strokeWidth="2.5" />
      <path d={`M${x2 - 8 * dir} ${y - 7} L${x2} ${y} L${x2 - 8 * dir} ${y + 7}`} fill="none" stroke={FG} strokeWidth="2.5" />
    </g>
  )
}

// An uppercase caption inside a diagram.
export function DiagramLabel({ x, y, children, anchor = "start" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily="var(--lsl-font-body)" fontSize="11" fontWeight="600" letterSpacing="1" fill={FG2}>
      {String(children).toUpperCase()}
    </text>
  )
}

// A checklist row: a box (checked = solid) and a line.
export function DiagramCheckRow({ x = 0, y = 0, checked = false, open = false, width = 70 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="14" height="14" fill={checked && !open ? FG : RAISED} stroke={FG} strokeWidth="2" />
      <rect x="22" y="5" width={width} height="4" fill={FG2} />
    </g>
  )
}
