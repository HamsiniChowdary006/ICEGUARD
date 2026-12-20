import React, { useEffect, useState } from 'react';
import { Smartphone, Maximize2, X, ArrowRight } from 'lucide-react';
import { REAL_SCREENSHOTS } from '../data/iceguardData';

export default function RealScreenshotsGallery() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  return (
    <section id="real-screenshots" className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <Smartphone size={15} /> Real Android captures
            </p>
            <h2 className="section-title">The Android build, unedited.</h2>
          </div>
          <p className="section-lead">
            These are real captures from the Jetpack Compose Android build behind ICEGUARD. Each
            preview screen above maps directly to one of these source screens. Open any capture to
            inspect it full size.
          </p>
        </div>

        <div className="gallery-grid">
          {REAL_SCREENSHOTS.map((shot, index) => (
            <button
              type="button"
              key={shot.file}
              className="capture-card"
              aria-label={`Open full-size capture: ${shot.title}`}
              onClick={() => setSelected(shot)}
            >
              <span className="capture-image">
                <img src={shot.file} alt="" loading="lazy" />
              </span>
              <span className="capture-body">
                <span className="capture-top">
                  <span className="capture-index">{String(index + 1).padStart(2, '0')}</span>
                  <Maximize2 size={15} aria-hidden="true" />
                </span>
                <strong className="capture-title">{shot.title}</strong>
                <span className="capture-source mono">{shot.sourceFile}</span>
                <span className="capture-map">{shot.iceguardMapping}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="lightbox-backdrop" onClick={() => setSelected(null)}>
          <div
            className="lightbox-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="lightbox-image">
              <img src={selected.file} alt={`${selected.title} Android capture`} />
            </div>

            <div className="lightbox-copy">
              <div className="lightbox-top">
                <span className="source-chip">{selected.sourceFile}</span>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setSelected(null)}
                  aria-label="Close image viewer"
                >
                  <X size={20} />
                </button>
              </div>
              <h3 id="lightbox-title">{selected.title}</h3>
              <p>{selected.iceguardMapping}</p>
              <div className="lightbox-flow">
                <span>ICEGUARD Android screen</span>
                <ArrowRight size={15} aria-hidden="true" />
                <span>Himalayan cold-zone adaptation</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
