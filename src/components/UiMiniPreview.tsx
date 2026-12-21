import React from 'react';
import type { BaseTile } from '../types/promptforge';

interface UiMiniPreviewProps {
  kind: 'aesthetic' | 'layout' | 'palette' | 'typography' | 'density';
  item: BaseTile;
}

/**
 * Renders live, genuine miniature HTML/CSS interfaces inside every Software UI Design tile
 * so laymen visually understand each aesthetic, layout, palette, and density choice at a glance.
 */
export const UiMiniPreview: React.FC<UiMiniPreviewProps> = ({ kind, item }) => {
  if (kind === 'aesthetic') {
    const id = item.id;
    if (id === 'dark_studio') {
      return (
        <div className="mini-ui-canvas" style={{ background: '#0b0c10', color: '#f3f4f6' }}>
          <div className="mini-bar" style={{ background: '#141720', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="mini-dots">
              <span className="mini-dot" style={{ background: '#f5a623' }} />
              <span className="mini-dot" style={{ background: '#64748b' }} />
            </div>
            <span style={{ width: 22, height: 3, borderRadius: 2, background: '#f5a623' }} />
          </div>
          <div className="mini-row">
            <div className="mini-block" style={{ width: '32%', background: '#12151e', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="mini-line" style={{ width: '80%', background: 'rgba(255,255,255,0.22)' }} />
              <div className="mini-line" style={{ width: '60%', background: 'rgba(255,255,255,0.1)' }} />
              <div className="mini-line" style={{ width: '70%', background: 'rgba(255,255,255,0.1)' }} />
            </div>
            <div className="mini-block" style={{ flex: 1, background: '#151822', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="mini-line" style={{ width: '55%', height: 5, background: '#f3f4f6' }} />
              <div className="mini-line" style={{ width: '88%', background: 'rgba(255,255,255,0.16)' }} />
              <div style={{ display: 'flex', gap: 4, marginTop: 'auto' }}>
                <div style={{ flex: 1, height: 22, borderRadius: 3, background: '#1f2433', border: '1px solid rgba(255,255,255,0.07)' }} />
                <div style={{ flex: 1, height: 22, borderRadius: 3, background: 'rgba(245,166,35,0.18)', border: '1px solid rgba(245,166,35,0.4)' }} />
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (id === 'warm_editorial') {
      return (
        <div className="mini-ui-canvas" style={{ background: '#faf7f2', color: '#1c1917' }}>
          <div className="mini-bar" style={{ background: '#fff', border: '1px solid #e7e2da' }}>
            <span style={{ fontWeight: 700, fontSize: 6.5, letterSpacing: '0.04em' }}>JOURNAL</span>
            <span style={{ width: 16, height: 4, borderRadius: 2, background: '#d95d39' }} />
          </div>
          <div className="mini-block" style={{ flex: 1, background: '#ffffff', border: '1px solid #e7e2da', padding: 8 }}>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: 10, fontWeight: 700, lineHeight: 1.1, color: '#1c1917' }}>
              Calm Clarity
            </div>
            <div className="mini-line" style={{ width: '92%', background: '#d6d1c9', marginTop: 4 }} />
            <div className="mini-line" style={{ width: '74%', background: '#e5e0d8' }} />
            <div style={{ marginTop: 'auto', display: 'flex', gap: 5 }}>
              <span style={{ padding: '2px 6px', borderRadius: 3, background: '#1c1917', color: '#faf7f2', fontSize: 6 }}>Read</span>
              <span style={{ padding: '2px 6px', borderRadius: 3, border: '1px solid #d6d1c9', color: '#57534e', fontSize: 6 }}>Save</span>
            </div>
          </div>
        </div>
      );
    }

    if (id === 'bento_modular') {
      return (
        <div className="mini-ui-canvas" style={{ background: '#0e1116', gap: 4 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 4, flex: 1 }}>
            <div style={{ borderRadius: 6, background: '#171c26', border: '1px solid rgba(255,255,255,0.08)', padding: 6, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#34d399' }}>94%</span>
              <div className="mini-line" style={{ width: '75%', background: 'rgba(255,255,255,0.2)' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ flex: 1, borderRadius: 6, background: '#1b2230', border: '1px solid rgba(255,255,255,0.08)', padding: 4 }}>
                <div className="mini-line" style={{ width: '65%', background: '#38bdf8' }} />
              </div>
              <div style={{ flex: 1, borderRadius: 6, background: '#171c26', border: '1px solid rgba(255,255,255,0.08)', padding: 4 }}>
                <div className="mini-line" style={{ width: '80%', background: 'rgba(255,255,255,0.25)' }} />
              </div>
            </div>
          </div>
          <div style={{ height: 22, borderRadius: 6, background: '#171c26', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', padding: '0 6px', gap: 4 }}>
            <span style={{ width: 8, height: 8, borderRadius: 99, background: '#34d399' }} />
            <div className="mini-line" style={{ width: '55%', background: 'rgba(255,255,255,0.28)' }} />
          </div>
        </div>
      );
    }

    if (id === 'frosted_glass') {
      return (
        <div
          className="mini-ui-canvas"
          style={{
            background: 'radial-gradient(circle at 20% 20%, #1d4e68 0%, #0d1524 55%, #192638 100%)',
          }}
        >
          <div
            className="mini-block"
            style={{
              flex: 1,
              background: 'rgba(255,255,255,0.11)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.26)',
              borderRadius: 8,
              padding: 7,
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="mini-line" style={{ width: 42, height: 5, background: 'rgba(255,255,255,0.85)' }} />
              <div style={{ width: 14, height: 14, borderRadius: 99, background: 'rgba(56,189,248,0.45)', border: '1px solid rgba(255,255,255,0.5)' }} />
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              <div style={{ flex: 1, height: 26, borderRadius: 5, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)' }} />
              <div style={{ flex: 1, height: 26, borderRadius: 5, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)' }} />
            </div>
          </div>
        </div>
      );
    }

    if (id === 'neo_brutal') {
      return (
        <div className="mini-ui-canvas" style={{ background: '#f5efdf', color: '#111', gap: 6 }}>
          <div
            style={{
              background: '#f5a623',
              border: '2px solid #111',
              boxShadow: '2px 2px 0 #111',
              padding: '3px 6px',
              fontWeight: 800,
              fontSize: 7.5,
            }}
          >
            WORKSPACE
          </div>
          <div className="mini-row" style={{ gap: 6 }}>
            <div style={{ flex: 1, background: '#fff', border: '2px solid #111', boxShadow: '2px 2px 0 #111', padding: 5 }}>
              <div style={{ height: 5, width: '75%', background: '#111', marginBottom: 4 }} />
              <div style={{ height: 3, width: '90%', background: '#777' }} />
            </div>
            <div style={{ width: 34, background: '#38bdf8', border: '2px solid #111', boxShadow: '2px 2px 0 #111' }} />
          </div>
        </div>
      );
    }

    // Swiss minimal
    return (
      <div className="mini-ui-canvas" style={{ background: '#f5f5f3', color: '#111', padding: 9 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #111', paddingBottom: 4 }}>
          <span style={{ fontWeight: 800, fontSize: 8, letterSpacing: '-0.03em' }}>01 / GRID</span>
          <span style={{ width: 6, height: 6, borderRadius: 99, background: '#e11d48' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, flex: 1, marginTop: 4 }}>
          <div style={{ borderRight: '1px solid #d4d4d0', paddingRight: 4 }}>
            <div style={{ fontSize: 13, fontWeight: 800, lineHeight: 1 }}>Aa</div>
            <div className="mini-line" style={{ width: '80%', background: '#999', marginTop: 5 }} />
          </div>
          <div>
            <div className="mini-line" style={{ width: '90%', background: '#111', marginBottom: 4 }} />
            <div className="mini-line" style={{ width: '65%', background: '#a1a1aa' }} />
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'layout') {
    const id = item.id;
    const panel = { background: '#1a1e29', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4 };
    const accent = { background: 'rgba(56,189,248,0.22)', border: '1px solid rgba(56,189,248,0.45)', borderRadius: 4 };

    return (
      <div className="mini-ui-canvas" style={{ background: '#0c0e14', padding: 8 }}>
        {id === 'sidebar_workspace' && (
          <div className="mini-row" style={{ height: '100%' }}>
            <div style={{ ...panel, width: '28%', padding: 4, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div className="mini-line" style={{ background: '#38bdf8', width: '80%' }} />
              <div className="mini-line" style={{ background: 'rgba(255,255,255,0.2)' }} />
              <div className="mini-line" style={{ background: 'rgba(255,255,255,0.15)' }} />
            </div>
            <div style={{ ...panel, flex: 1, padding: 6, display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div className="mini-line" style={{ width: '45%', height: 5, background: '#f3f4f6' }} />
              <div style={{ ...accent, flex: 1 }} />
            </div>
          </div>
        )}
        {id === 'split_workbench' && (
          <div className="mini-row" style={{ height: '100%' }}>
            <div style={{ ...panel, flex: 1.25, padding: 5, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', gap: 3 }}>
                <div style={{ flex: 1, height: 18, ...panel }} />
                <div style={{ flex: 1, height: 18, ...panel }} />
              </div>
              <div style={{ display: 'flex', gap: 3 }}>
                <div style={{ flex: 1, height: 18, ...panel }} />
                <div style={{ flex: 1, height: 18, ...panel }} />
              </div>
            </div>
            <div style={{ ...accent, flex: 0.9, padding: 5, display: 'flex', flexDirection: 'column', gap: 3 }}>
              <div className="mini-line" style={{ width: '60%', background: '#38bdf8' }} />
              <div className="mini-line" style={{ width: '90%', background: 'rgba(255,255,255,0.3)' }} />
              <div className="mini-line" style={{ width: '75%', background: 'rgba(255,255,255,0.2)' }} />
            </div>
          </div>
        )}
        {id === 'bento_dashboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 4, flex: 1 }}>
            <div style={{ ...accent, gridColumn: 'span 2' }} />
            <div style={{ ...panel }} />
            <div style={{ ...panel }} />
            <div style={{ ...panel, gridColumn: 'span 2' }} />
          </div>
        )}
        {id === 'hero_editorial' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, flex: 1 }}>
            <div style={{ ...accent, flex: 1.3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
              <div className="mini-line" style={{ width: '50%', height: 5, background: '#f3f4f6' }} />
              <div className="mini-line" style={{ width: '32%', background: '#38bdf8' }} />
            </div>
            <div style={{ display: 'flex', gap: 4, flex: 0.7 }}>
              <div style={{ ...panel, flex: 1 }} />
              <div style={{ ...panel, flex: 1 }} />
              <div style={{ ...panel, flex: 1 }} />
            </div>
          </div>
        )}
        {id === 'kanban_board' && (
          <div className="mini-row" style={{ height: '100%' }}>
            {[0, 1, 2].map((col) => (
              <div key={col} style={{ ...panel, flex: 1, padding: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <div className="mini-line" style={{ width: '65%', background: col === 1 ? '#38bdf8' : 'rgba(255,255,255,0.3)' }} />
                <div style={{ height: 14, borderRadius: 2, background: 'rgba(255,255,255,0.08)' }} />
                <div style={{ height: 14, borderRadius: 2, background: 'rgba(255,255,255,0.08)' }} />
              </div>
            ))}
          </div>
        )}
        {id === 'feed_inspector' && (
          <div className="mini-row" style={{ height: '100%' }}>
            <div style={{ ...panel, width: '42%', padding: 4, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ height: 11, borderRadius: 2, background: 'rgba(56,189,248,0.28)' }} />
              <div style={{ height: 11, borderRadius: 2, background: 'rgba(255,255,255,0.07)' }} />
              <div style={{ height: 11, borderRadius: 2, background: 'rgba(255,255,255,0.07)' }} />
            </div>
            <div style={{ ...panel, flex: 1, padding: 5, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div className="mini-line" style={{ width: '55%', height: 5, background: '#f3f4f6' }} />
              <div className="mini-line" style={{ width: '90%', background: 'rgba(255,255,255,0.2)' }} />
              <div className="mini-line" style={{ width: '80%', background: 'rgba(255,255,255,0.14)' }} />
            </div>
          </div>
        )}
      </div>
    );
  }

  if (kind === 'palette') {
    const bg = item.meta?.bg || '#0b0c10';
    const surface = item.meta?.surface || '#151822';
    const accent = item.meta?.accent || '#f5a623';
    const text = item.meta?.text || '#f3f4f6';

    return (
      <div className="mini-ui-canvas" style={{ background: bg, color: text, padding: 8, justifyContent: 'space-between' }}>
        <div style={{ background: surface, borderRadius: 6, padding: 7, border: '1px solid rgba(128,128,128,0.2)', display: 'flex', flexDirection: 'column', gap: 5, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 700, fontSize: 8.5, color: text }}>Surface</span>
            <span style={{ width: 22, height: 9, borderRadius: 99, background: accent }} />
          </div>
          <div className="mini-line" style={{ width: '78%', background: text, opacity: 0.35 }} />
          <div style={{ display: 'flex', gap: 4, marginTop: 'auto' }}>
            <span style={{ flex: 1, height: 12, borderRadius: 3, background: bg, border: '1px solid rgba(128,128,128,0.25)' }} />
            <span style={{ flex: 1, height: 12, borderRadius: 3, background: surface, border: '1px solid rgba(128,128,128,0.25)' }} />
            <span style={{ flex: 1, height: 12, borderRadius: 3, background: accent }} />
            <span style={{ flex: 1, height: 12, borderRadius: 3, background: text }} />
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'typography') {
    const fontMap: Record<string, string> = {
      geometric_sans: "'Plus Jakarta Sans', sans-serif",
      editorial_serif: "Georgia, 'Times New Roman', serif",
      precision_mono: "'JetBrains Mono', monospace",
      friendly_rounded: "'Plus Jakarta Sans', ui-rounded, sans-serif",
    };
    return (
      <div className="mini-ui-canvas" style={{ background: '#11141c', padding: 10, justifyContent: 'center' }}>
        <div style={{ fontFamily: fontMap[item.id] || 'sans-serif', fontSize: 22, fontWeight: 700, color: '#f3f4f6', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
          Ag 42
        </div>
        <div style={{ fontFamily: fontMap[item.id] || 'sans-serif', fontSize: 8.5, color: '#9ca3af', marginTop: 4 }}>
          Clarity at every scale
        </div>
      </div>
    );
  }

  // Density
  const gapMap: Record<string, number> = { airy: 8, balanced: 5, pro_dense: 2.5 };
  const rowCount = item.id === 'airy' ? 2 : item.id === 'balanced' ? 3 : 5;
  return (
    <div className="mini-ui-canvas" style={{ background: '#0e1017', padding: item.id === 'airy' ? 12 : item.id === 'balanced' ? 8 : 5, gap: gapMap[item.id] || 5, justifyContent: 'center' }}>
      {Array.from({ length: rowCount }).map((_, idx) => (
        <div
          key={idx}
          style={{
            flex: 1,
            borderRadius: 3,
            background: '#191d28',
            border: '1px solid rgba(255,255,255,0.09)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 6px',
            gap: 5,
          }}
        >
          <span style={{ width: 5, height: 5, borderRadius: 99, background: idx === 0 ? '#38bdf8' : 'rgba(255,255,255,0.22)' }} />
          <div className="mini-line" style={{ width: `${55 + ((idx * 13) % 35)}%`, background: 'rgba(255,255,255,0.25)' }} />
        </div>
      ))}
    </div>
  );
};
