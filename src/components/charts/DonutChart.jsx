import { fmt } from "../../utils/helpers";

export default function DonutChart({ slices = [], size = 130 }) {
  if (slices.length === 0) {
    return (
      <svg viewBox="0 0 120 120" width={size} height={size}>
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="#232636"
          strokeWidth="2"
        />
        <circle cx="60" cy="60" r="28" fill="#1a1d27" />
      </svg>
    );
  }

  const total = slices.reduce((s, d) => s + d.value, 0) || 1;
  const toRad = (a) => (a * Math.PI) / 180;
  const r = 50,
    cx = 60,
    cy = 60;
  let angle = -90;

  const paths = slices.map((s) => {
    const pct = s.value / total;
    const start = angle;
    angle += pct * 360;
    const x1 = cx + r * Math.cos(toRad(start));
    const y1 = cy + r * Math.sin(toRad(start));
    const x2 = cx + r * Math.cos(toRad(angle - 0.5));
    const y2 = cy + r * Math.sin(toRad(angle - 0.5));
    const largeArc = pct > 0.5 ? 1 : 0;
    return {
      d: `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`,
      color: s.color,
      label: s.label,
      value: s.value,
    };
  });

  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      style={{ flexShrink: 0 }}
    >
      <circle cx={cx} cy={cy} r={28} fill="#1a1d27" />

      {paths.map((p, i) => (
        <path key={i} d={p.d} fill={p.color} opacity={0.88}>
          <title>
            {p.label}: {fmt(p.value)}
          </title>
        </path>
      ))}

      <circle cx={cx} cy={cy} r={27} fill="#1a1d27" />
    </svg>
  );
}
