import React, { useState } from 'react';
import { Smartphone, Maximize2, X, ArrowRight } from 'lucide-react';
import { REAL_SCREENSHOTS } from '../data/iceguardData';

export default function RealScreenshotsGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="real-screenshots" className="section">
      <div className="container">
        <span className="section-kicker">
          <Smartphone size={14} /> Real Android App Captures
        </span>
        <h2 className="section-title">
          Actual Jetpack Compose Screenshots from the AEGIS Mobile App
        </h2>
        <p className="section-subtitle">
          Every screen in our interactive ICEGUARD preview maps directly to a working Jetpack
          Compose screen in <code className="mono">aegis-android</code>. Click any screenshot to
          inspect it full-size.
        </p>

        <div className="gallery-grid">
          {REAL_SCREENSHOTS.map((shot) => (
            <div
              key={shot.file}
              className="glass-card screenshot-card"
              onClick={() => setSelected(shot)}
              style={{ cursor: 'pointer' }}
            >
              <div className="screenshot-thumb-wrap">
                <img src={shot.file} alt={shot.title} loading="lazy" />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <strong style={{ fontSize: '0.94rem' }}>{shot.title}</strong>
                  <Maximize2 size={14} color="#38bdf8" />
                </div>
                <div className="mono" style={{ fontSize: '0.72rem', color: '#38bdf8', marginBottom: 6 }}>
                  {shot.aegisScreen}
                </div>
                <p style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.45 }}>
                  {shot.iceguardMapping}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selected && (
          <div className="lightbox-backdrop" onClick={() => setSelected(null)}>
            <div
              className="glass-card lightbox-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ background: '#040913', borderRadius: 18, padding: 8, border: '1px solid rgba(125,211,252,0.2)' }}>
                <img
                  src={selected.file}
                  alt={selected.title}
                  style={{ width: '100%', borderRadius: 12, display: 'block' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span className="badge badge-cyan">{selected.aegisScreen}</span>
                  <button
                    className="btn btn-secondary"
                    style={{ padding: '0.35rem 0.6rem' }}
                    onClick={() => setSelected(null)}
                    aria-label="Close modal"
                  >
                    <X size={16} />
                  </button>
                </div>
                <h3 style={{ fontSize: '1.45rem', marginBottom: 10 }}>{selected.title}</h3>
                <p style={{ color: '#cbd5e1', fontSize: '0.96rem', marginBottom: 16 }}>
                  {selected.iceguardMapping}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem', color: '#38bdf8' }}>
                  <span>AEGIS Android UI</span>
                  <ArrowRight size={14} />
                  <span>ICEGUARD Himalayan Adaptation</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
