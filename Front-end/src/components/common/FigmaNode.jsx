import { memo } from 'react';

// Renders a render-tree produced by tools/gen.py from the .fig file.
const IMG = (v) =>
  typeof v === 'string' ? v.replace(/__IMG__([0-9a-f]+)/g, '/images/$1.webp') : v;

function fixStyle(s = {}) {
  const o = { ...s };
  if (o.backgroundImage) o.backgroundImage = IMG(o.backgroundImage);
  if (typeof o.fontSize === 'number') o.fontSize = `${o.fontSize}px`;
  if (o.fontFamily) o.fontFamily = `'${o.fontFamily}', 'Poppins', sans-serif`;
  return o;
}

function Vec({ n }) {
  const w = n.w || 0.01;
  const h = n.h || 0.01;
  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      style={{ position: 'absolute', left: n.x, top: n.y, overflow: 'visible', ...n.s }}
      aria-hidden="true"
    >
      {n.p.map((p, i) => (
        <path key={i} d={p.d} fill={p.f} fillRule={p.r} stroke={p.stroke} strokeWidth={p.sw} />
      ))}
    </svg>
  );
}

const FigmaNode = memo(function FigmaNode({ n, root = false, homeActive = false, inNavigation = false, inDarkBanner = false }) {
  if (n.k === 'v') return <Vec n={n} />;
  const navigation = inNavigation || n.n === 'Navigation';
  const darkBanner =
    inDarkBanner ||
    (n.n === 'Bannar' &&
      n.ch?.some((child) => child.n === 'BG' && child.s?.backgroundColor === 'rgba(0,38,3,0.8)'));
  const base = {
    position: root ? 'relative' : 'absolute',
    left: root ? 0 : n.x,
    top: root ? 0 : n.y,
  };
  if (n.w != null) base.width = n.w;
  if (n.h != null) base.height = n.h;
  if (n.k === 't') {
    const style = { ...base, ...fixStyle(n.s), margin: 0 };
    if (navigation && n.n === 'Home' && !homeActive) style.color = '#999999';
    if (darkBanner && n.n === 'Shop Now') style.color = '#ffffff';
    return (
      <div style={style}>
        {n.r ? n.r.map((r, i) => <span key={i} style={fixStyle(r.s)}>{r.t}</span>) : n.c}
      </div>
    );
  }
  return (
    <div style={{ ...base, ...fixStyle(n.s) }}>
      {n.ch && n.ch.map((c, i) => (
        <FigmaNode
          key={i}
          n={c}
          homeActive={homeActive}
          inNavigation={navigation}
          inDarkBanner={darkBanner}
        />
      ))}
    </div>
  );
});

export default FigmaNode;
