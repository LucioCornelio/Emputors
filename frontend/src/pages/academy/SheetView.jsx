import { createElement, Suspense, useRef, useState, useEffect } from 'react';
import { C } from './theme';
import './sheets.css';

// One screen tactical sheet (content/academy/sheets, Tailwind + recharts). It fills the window under the
// navbar; "Full screen" is meant for a second monitor while playing (keys 1 to 4 switch its tabs).
const SheetView = ({ tab }) => {
  const box = useRef(null);
  const [full, setFull] = useState(false);
  useEffect(() => {
    const on = () => setFull(document.fullscreenElement === box.current);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);
  const toggle = () => (full ? document.exitFullscreen() : box.current?.requestFullscreen?.());

  return (
    <div>
      <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '8px' }}>
        <button onClick={toggle} style={{ background: C.cardAlt, color: C.gold, border: `1px solid ${C.border}`, borderRadius: '6px', padding: '6px 12px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}>
          Full screen
        </button>
      </div>
      <div ref={box} className={full ? 'tw-sheet' : 'tw-sheet tw-page'} style={{ height: full ? '100vh' : undefined, minHeight: full ? undefined : 'max(760px, calc(100vh - 120px))', display: 'flex', flexDirection: 'column', background: '#020617', borderRadius: full ? 0 : '10px', overflow: 'hidden', border: full ? 'none' : `1px solid ${C.border}` }}>
        <Suspense fallback={<div style={{ padding: '40px 0', color: C.textDim, textAlign: 'center' }}>Loading...</div>}>
          <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>{createElement(tab.component)}</div>
        </Suspense>
      </div>
    </div>
  );
};

export default SheetView;
