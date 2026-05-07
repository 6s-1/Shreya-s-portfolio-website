import React from 'react';

export default function OverlayPanel({ open, rect, onClose, children }) {
  if (!open) return null;

  const topGap = 48;
  const bottomGap = 80;

  const style = rect
    ? {
        position: 'fixed',
        top: rect.top + window.scrollY + topGap,
        left: rect.left + window.scrollX,
        width: rect.width,
        height: Math.max(0, window.innerHeight - rect.top - topGap - bottomGap),
        zIndex: 60,
      }
    : {
        position: 'fixed',
        inset: `12% 4% ${bottomGap}px 4%`,
        zIndex: 60,
      };

  return (
    <div>
      {/* Backdrop (non-clickable) */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.45)',
          zIndex: 50,
          // keep backdrop but do not close on click to avoid duplicate/hidden back controls
        }}
      />

      {/* Panel sized and positioned to match clicked card */}
      <div style={style} className="transition-all duration-300">
        <div className="h-full w-full rounded-xl overflow-hidden glass-morphism" style={{ 
          backgroundColor: 'rgba(255,255,255,0.03)', 
          backdropFilter: 'blur(18px) saturate(160%)',
          boxShadow: '0 0 60px rgba(20, 184, 166, 0.25), 0 0 40px rgba(34, 211, 238, 0.15), 0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.1)',
          border: '1px solid rgba(20, 184, 166, 0.3)'
        }}>
          <div className="h-full w-full p-4 relative">
            {/* Inset fill to show this panel is not full-screen */}
            <div style={{
              position: 'absolute',
              inset: '10px',
              borderRadius: '10px',
              pointerEvents: 'none',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.03), inset 0 -6px 24px rgba(0,0,0,0.25)',
              border: '1px solid rgba(255,255,255,0.04)'
            }} />

            <div className="h-full overflow-auto relative z-10">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
