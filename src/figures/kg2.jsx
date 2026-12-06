import { Axes, Figure, sx, sy } from './kit.jsx';

// Közgazdaságtan 2. ZH figures, own drawings. Each figure gets its own data ranges (qm, pm) mapped onto the 0..200 plot.
// The question text carries the reading task, so labels stay neutral (no "elastic", "ceiling", "burden" …).
const mk = (qm, pm) => {
  const X = (q) => sx((q / qm) * 200), Y = (p) => sy((p / pm) * 200);
  const pt = (q, p) => `${X(q).toFixed(1)} ${Y(p).toFixed(1)}`;
  const line = (a, b, cls = 'fig-curve') => <path className={cls} d={`M${pt(...a)}L${pt(...b)}`} />;
  const poly = (ps, cls) => <path className={cls} d={`M${ps.map((p) => pt(...p)).join('L')}Z`} />;
  const t = (q, p, s, o = {}) => <text x={X(q) + (o.dx ?? 4)} y={Y(p) + (o.dy ?? -4)} textAnchor={o.a ?? 'start'}>{s}</text>;
  const yl = (p, s, dy = 4) => <text x={sx(0) - 4} y={Y(p) + dy} textAnchor="end">{s}</text>;
  const xl = (q, s) => <text x={X(q)} y={sy(0) + 14} textAnchor="middle">{s}</text>;
  const dash = (...segs) => <path className="fig-dash" d={segs.map(([a, b]) => `M${pt(...a)}L${pt(...b)}`).join('')} />;
  return { X, Y, pt, line, poly, t, yl, xl, dash };
};
const PQ = () => <Axes x="Q" y="P" />;

const TrBars = () => {
  const g = mk(100, 100);
  return (
    <Figure label="Lefelé lejtő keresleti görbe; az ár P1-ről P2-re emelkedik. Az N téglalap a magasabb árból származó nyereség, a nagyobb V téglalap az elmaradt eladások vesztesége">
      <PQ />
      {g.poly([[0, 60], [0, 70], [30, 70], [30, 60]], 'fig-a1')}
      {g.poly([[30, 0], [30, 60], [40, 60], [40, 0]], 'fig-a0')}
      {g.line([0, 100], [100, 0], 'fig-bold')}
      {g.dash([[0, 60], [40, 60]], [[40, 60], [40, 0]])}
      {g.t(80, 20, 'D', { dy: -6 })}
      {g.t(15, 70, 'N', { a: 'middle', dx: 0, dy: -5 })}{g.t(35, 30, 'V', { a: 'middle', dx: 0 })}
      {g.yl(60, 'P₁')}{g.yl(70, 'P₂', 0)}{g.xl(30, 'Q₂')}{g.xl(40, 'Q₁')}
    </Figure>
  );
};

const Burden = () => {
  const g = mk(70, 140);
  return (
    <Figure label="Meredek keresleti és lapos kínálati görbe; a piros szakasz az adó. A vevők ára PD sokat emelkedik P0-hoz képest, az eladók ára PS alig csökken">
      <PQ />
      {g.line([0, 140], [70, 0], 'fig-bold')}{g.line([0, 40], [70, 57.5])}
      {g.t(66, 8, 'D', { a: 'end' })}{g.t(70, 57.5, 'S', { a: 'end', dy: -6 })}
      {g.dash([[0, 67.1], [36.4, 67.1]], [[0, 51.1], [44.4, 51.1]], [[0, 49.1], [36.4, 49.1]], [[44.4, 51.1], [44.4, 0]])}
      <path className="fig-red" d={`M${g.pt(36.4, 49.1)}L${g.pt(36.4, 67.1)}`} />
      <circle className="fig-dot" cx={g.X(44.4)} cy={g.Y(51.1)} r="3.4" />
      {g.yl(67.1, 'PD', 0)}{g.yl(51.1, 'P₀', -3)}{g.yl(49.1, 'PS', 9)}
    </Figure>
  );
};

const CeilFloor = () => {
  const g = mk(100, 100);
  return (
    <Figure label="Keresleti és kínálati görbe, E az egyensúly P0 árral és Q0 mennyiséggel; egy vízszintes W vonal az egyensúlyi ár alatt">
      <PQ />
      {g.line([0, 100], [100, 0])}{g.line([0, 20], [80, 100])}
      {g.t(100, 0, 'D', { a: 'end', dy: -6 })}{g.t(80, 100, 'S', { a: 'end', dx: -6, dy: 10 })}
      {g.dash([[0, 60], [40, 60]], [[40, 60], [40, 0]])}
      {g.line([0, 40], [100, 40], 'fig-bold')}
      <circle className="fig-dot" cx={g.X(40)} cy={g.Y(60)} r="3.4" />{g.t(40, 60, 'E', { dx: 6, dy: -6 })}
      {g.t(100, 40, 'W', { a: 'end', dy: -5 })}
      {g.yl(60, 'P₀')}{g.yl(40, 'W')}{g.xl(40, 'Q₀')}
    </Figure>
  );
};

const SurplusAreas = () => {
  const g = mk(100, 100);
  return (
    <Figure label="Keresleti és kínálati görbe az egyensúlyi ár vonalával; az X háromszög a keresleti görbe alatt és az ár fölött, az Y háromszög a kínálati görbe fölött és az ár alatt van">
      <PQ />
      {g.poly([[0, 90], [0, 50], [40, 50]], 'fig-a1')}{g.poly([[0, 10], [0, 50], [40, 50]], 'fig-a2')}
      {g.line([0, 90], [90, 0])}{g.line([0, 10], [90, 100])}
      {g.t(90, 0, 'D', { a: 'end', dy: -6 })}{g.t(90, 100, 'S', { a: 'end', dx: -6, dy: 10 })}
      {g.dash([[0, 50], [100, 50]], [[40, 50], [40, 0]])}
      {g.t(10, 63, 'X', { a: 'middle', dx: 0 })}{g.t(10, 37, 'Y', { a: 'middle', dx: 0, dy: 6 })}
    </Figure>
  );
};

// Thin double-headed arrow between two points of the same vertical.
const Gap = ({ g, q, a, b }) => {
  const [lo, hi] = a < b ? [a, b] : [b, a], x = g.X(q), y1 = g.Y(hi), y2 = g.Y(lo);
  return <path className="fig-thin" d={`M${x} ${y1}V${y2}M${x - 3} ${y1 + 5}L${x} ${y1}L${x + 3} ${y1 + 5}M${x - 3} ${y2 - 5}L${x} ${y2}L${x + 3} ${y2 - 5}`} />;
};
const Efficiency = () => {
  const g = mk(100, 100);
  return (
    <Figure label="Keresleti és kínálati görbe, metszéspontjuk Q1-nél. Q2 az egyensúlyi mennyiség alatt, Q3 fölötte van; mindkettőnél nyíl jelöli a két görbe közötti távolságot">
      <PQ />
      {g.line([0, 90], [90, 0])}{g.line([0, 10], [90, 100])}
      {g.t(90, 0, 'D', { a: 'end', dy: -6 })}{g.t(90, 100, 'S', { a: 'end', dx: -6, dy: 10 })}
      {g.dash([[20, 0], [20, 30]], [[40, 0], [40, 50]], [[60, 0], [60, 30]])}
      <Gap g={g} q={20} a={30} b={70} /><Gap g={g} q={60} a={30} b={70} />
      <circle className="fig-dot" cx={g.X(40)} cy={g.Y(50)} r="3.4" />
      {g.xl(20, 'Q₂')}{g.xl(40, 'Q₁')}{g.xl(60, 'Q₃')}
    </Figure>
  );
};

const TaxWedge = () => {
  const g = mk(110, 100);
  return (
    <Figure label="Adóval terhelt piac: eredeti D1 és adóval lefelé tolt D2 (szaggatott) keresleti görbe, S kínálati görbe. F, G, H és K színezett, betűzött területek">
      <PQ />
      {g.poly([[0, 90], [0, 57], [66, 57]], 'fig-a1')}{g.poly([[0, 42], [0, 57], [66, 57], [66, 42]], 'fig-a3')}
      {g.poly([[0, 20], [0, 42], [66, 42]], 'fig-a2')}{g.poly([[66, 57], [66, 42], [84, 48]], 'fig-a4')}
      {g.line([0, 90], [110, 35], 'fig-bold')}
      <path className="fig-dash" d={`M${g.pt(0, 75)}L${g.pt(110, 20)}`} />
      {g.line([0, 20], [110, 56.7])}
      {g.t(110, 35, 'D₁', { a: 'end', dy: -6 })}{g.t(110, 20, 'D₂', { a: 'end', dy: -6 })}{g.t(110, 56.7, 'S', { a: 'end', dy: -6 })}
      {g.dash([[0, 48], [5, 48]], [[66, 42], [66, 0]], [[84, 48], [84, 0]])}
      {g.t(20, 68, 'F', { a: 'middle', dx: 0 })}{g.t(33, 49.5, 'G', { a: 'middle', dx: 0, dy: 4 })}
      {g.t(25, 29, 'H', { a: 'middle', dx: 0, dy: 3 })}{g.t(72, 49, 'K', { a: 'middle', dx: 0, dy: 3 })}
      {g.yl(90, 'Pmax')}{g.yl(57, 'PD', -2)}{g.yl(48, 'P₀', 3)}{g.yl(42, 'PS', 10)}{g.yl(20, 'Pmin')}
      {g.xl(66, 'Q₁')}{g.xl(84, 'Q₀')}
    </Figure>
  );
};

// Two small panels side by side: parabola and inverted U, same horizontal axis.
const LafferPair = () => {
  const panel = (x0, name, fn) => {
    const w = 200, h = 130, top = 38, X = (v) => x0 + v * w, Y = (v) => top + h - v * h;
    const d = Array.from({ length: 41 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 40).toFixed(1)} ${Y(fn(i / 40)).toFixed(1)}`).join('');
    return (
      <g>
        <path className="fig-axis" d={`M${x0} ${top - 6}V${top + h}H${x0 + w + 8}`} />
        <text x={x0 + 4} y={top - 12}>{name}</text>
        <text x={x0 + w / 2} y={top + h + 22} textAnchor="middle">az adó mértéke</text>
        <path className="fig-bold" d={d} />
      </g>
    );
  };
  return (
    <svg className="fig fig-wide" viewBox="0 0 520 210" role="img" aria-label="Két panel, mindkettő vízszintes tengelye az adó mértéke. A bal panel függőleges tengelye a holtteher-veszteség, görbéje egyre meredekebben emelkedik; a jobb panelé az adóbevétel, görbéje fordított U alakú">
      {panel(30, 'holtteher-veszteség', (x) => x * x)}
      {panel(290, 'adóbevétel', (x) => 4 * x * (1 - x) * 0.95)}
    </svg>
  );
};

export default {
  'kg2-tr-bars': TrBars, 'kg2-burden': Burden, 'kg2-ceil-floor': CeilFloor, 'kg2-surplus-areas': SurplusAreas,
  'kg2-efficiency': Efficiency, 'kg2-tax-wedge': TaxWedge, 'kg2-laffer-pair': LafferPair,
};
