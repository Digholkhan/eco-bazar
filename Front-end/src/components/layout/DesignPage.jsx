import { useEffect, useRef, useState } from 'react';
import FigmaNode from '../common/FigmaNode.jsx';

// Renders a 1920px-wide Figma frame and scales it to fit narrower viewports.
export default function DesignPage({ tree }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);
  const homeActive = /^0[1-5]_Homepage/.test(tree.n);
  useEffect(() => {
    const fit = () => setScale(Math.min(1, window.innerWidth / tree.w));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [tree.w]);
  return (
    <div style={{ width: tree.w * scale, height: tree.h * scale, overflow: 'hidden', margin: '0 auto' }}>
      <div ref={ref} style={{ width: tree.w, height: tree.h, transform: `scale(${scale})`, transformOrigin: '0 0' }}>
        <FigmaNode n={tree} root homeActive={homeActive} />
      </div>
    </div>
  );
}
