import React, { useEffect, useState } from 'react';
import {
  Snowflake,
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Menu,
  X,
  MapPin,
  CheckCircle2,
  Cloud,
} from 'lucide-react';
import Snowfield from './components/Snowfield';
import MobileAppPreview from './components/MobileAppPreview';
import MeshSimulator from './components/MeshSimulator';
import RealScreenshotsGallery from './components/RealScreenshotsGallery';
import ArchitectureDocs from './components/ArchitectureDocs';
import { TEAM_FROSTBYTE } from './data/iceguardData';

const NAV_LINKS = [
  { href: '#app-preview', label: 'App preview' },
  { href: '#mesh-simulator', label: 'Mesh simulator' },
  { href: '#real-screenshots', label: 'Real captures' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#aws-deploy', label: 'AWS deploy' },
];

function Brand({ compact = false }) {
  return (
    <a href="#top" className="brand" aria-label="ICEGUARD, back to top">
      <span className="brand-mark" aria-hidden="true">
        <Snowflake size={22} strokeWidth={2.2} />
      </span>
      <span className="brand-text">
        <span className="brand-title">ICEGUARD</span>
        {!compact && <span className="brand-sub">Team FrostByte · AWS WinterHacks 2026</span>}
      </span>
    </a>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site">
      <Snowfield />
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="site-content">
        <header className="navbar">
          <nav className="container navbar-inner" aria-label="Primary">
            <Brand />

            <div className="nav-links">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>

            <div className="nav-actions">
              <a href="#app-preview" className="btn btn-primary btn-nav">
                Open live demo <ArrowDown size={15} />
              </a>
              <button
                type="button"
                className="menu-toggle"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </nav>

          {menuOpen && (
            <div id="mobile-nav" className="mobile-nav">
              <div className="container mobile-nav-inner">
                {NAV_LINKS.map((link) => (
                  <a key={link.href} href={link.href} onClick={closeMenu}>
                    {link.label}
                  </a>
                ))}
                <a href="#app-preview" className="btn btn-primary" onClick={closeMenu}>
                  Open live demo <ArrowDown size={16} />
                </a>
              </div>
            </div>
          )}
        </header>

        <main id="main">
          <header id="top" className="hero">
            <div className="container hero-grid">
              <div className="hero-copy">
                <p className="eyebrow">
                  <span className="status-dot" aria-hidden="true" />
                  Offline rescue for the Indian Himalayas
                </p>

                <h1 className="hero-title">
                  Rescue gets through when the signal doesn’t.
                </h1>

                <p className="hero-lede">
                  ICEGUARD turns Android phones into an offline emergency network for snowbound
                  mountain passes — relaying SOS packets phone to phone and guiding ITBP, BRO and
                  SDRF teams to the last known location.
                </p>

                <div className="hero-actions">
                  <a href="#app-preview" className="btn btn-primary btn-lg">
                    Try the app preview <ArrowDown size={17} />
                  </a>
                  <a href="#mesh-simulator" className="btn btn-outline btn-lg">
                    Watch an SOS relay
                  </a>
                </div>

                <dl className="hero-facts" aria-label="ICEGUARD at a glance">
                  <div>
                    <dt>Cell signal needed</dt>
                    <dd>0%</dd>
                  </div>
                  <div>
                    <dt>Search area reduced</dt>
                    <dd>87.1%</dd>
                  </div>
                  <div>
                    <dt>Range per BLE hop</dt>
                    <dd>~265 m</dd>
                  </div>
                </dl>
              </div>

              <div className="hero-visual">
                <div className="field-card">
                  <div className="field-card-head">
                    <div>
                      <p className="field-kicker">
                        <span className="status-dot" aria-hidden="true" /> Live field demo
                      </p>
                      <h2>Kunzum Pass sector</h2>
                    </div>
                    <span className="region-chip">
                      <MapPin size={13} /> Spiti Valley
                    </span>
                  </div>

                  <div className="map-frame">
                    <div className="map-topline">
                      <span>BLE store-and-forward route</span>
                      <span className="mono">32.398° N · 77.636° E</span>
                    </div>

                    <svg
                      className="relay-map"
                      viewBox="0 0 560 300"
                      role="img"
                      aria-label="Map showing an SOS packet travelling from a stranded trekker at Kunzum Pass through a passing trekker and a BRO convoy to an AWS-connected gateway."
                    >
                      <defs>
                        <linearGradient id="heroMapFade" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#f4f9ff" />
                          <stop offset="100%" stopColor="#e8f2ff" />
                        </linearGradient>
                        <path
                          id="heroRelayRoute"
                          d="M 68 214 C 124 198, 144 112, 226 132 S 326 188, 404 96 S 468 72, 498 52"
                        />
                      </defs>

                      <rect x="0" y="0" width="560" height="300" fill="url(#heroMapFade)" />

                      <g fill="none" stroke="#d4e3f7" strokeWidth="1.15" strokeLinecap="round">
                        <path d="M-20 58 C 60 18, 130 78, 220 43 S 390 8, 580 68" />
                        <path d="M-20 86 C 70 46, 150 106, 245 72 S 400 42, 580 98" />
                        <path d="M-10 130 C 90 86, 190 151, 290 111 S 440 81, 590 141" />
                        <path d="M-10 176 C 110 131, 200 196, 320 151 S 460 126, 590 186" />
                        <path d="M0 224 C 120 179, 220 248, 350 197 S 480 171, 590 232" />
                        <path d="M28 286 C 150 234, 260 306, 390 254 S 510 229, 610 286" />
                        <ellipse cx="110" cy="60" rx="48" ry="18" />
                        <ellipse cx="110" cy="60" rx="28" ry="9" />
                        <ellipse cx="458" cy="218" rx="56" ry="22" />
                        <ellipse cx="458" cy="218" rx="32" ry="11" />
                      </g>

                      <use
                        href="#heroRelayRoute"
                        fill="none"
                        stroke="#a7c8f5"
                        strokeWidth="2"
                        strokeDasharray="3 8"
                        strokeLinecap="round"
                      />
                      <use
                        href="#heroRelayRoute"
                        fill="none"
                        stroke="#1d5fd6"
                        strokeWidth="2.2"
                        strokeDasharray="14 150"
                        strokeLinecap="round"
                        opacity="0.7"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from="164"
                          to="0"
                          dur="3.2s"
                          repeatCount="indefinite"
                        />
                      </use>

                      <g fill="#1d5fd6">
                        <circle r="4" opacity="0.9">
                          <animateMotion dur="4.8s" repeatCount="indefinite" begin="0s">
                            <mpath href="#heroRelayRoute" />
                          </animateMotion>
                        </circle>
                        <circle r="3" opacity="0.65">
                          <animateMotion dur="4.8s" repeatCount="indefinite" begin="1.6s">
                            <mpath href="#heroRelayRoute" />
                          </animateMotion>
                        </circle>
                        <circle r="3" opacity="0.65">
                          <animateMotion dur="4.8s" repeatCount="indefinite" begin="3.2s">
                            <mpath href="#heroRelayRoute" />
                          </animateMotion>
                        </circle>
                      </g>

                      {/* Origin: stranded trekker */}
                      <g>
                        <circle cx="68" cy="214" r="24" fill="none" stroke="#f05a2a" strokeWidth="1.4" opacity="0.45">
                          <animate attributeName="r" values="14;27;14" dur="2.8s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.55;0;0.55" dur="2.8s" repeatCount="indefinite" />
                        </circle>
                        <circle cx="68" cy="214" r="12" fill="#ffffff" stroke="#f05a2a" strokeWidth="3" />
                        <circle cx="68" cy="214" r="4.5" fill="#f05a2a" />
                        <text x="68" y="252" textAnchor="middle" className="map-label">YOU</text>
                        <text x="68" y="267" textAnchor="middle" className="map-sublabel">-16°C · 0% cell</text>
                      </g>

                      {/* Hop 1: passing trekker */}
                      <g>
                        <circle cx="226" cy="132" r="11" fill="#ffffff" stroke="#1d5fd6" strokeWidth="2.6" />
                        <circle cx="226" cy="132" r="3.8" fill="#1d5fd6" />
                        <text x="226" y="163" textAnchor="middle" className="map-label">TREKKER</text>
                        <text x="226" y="178" textAnchor="middle" className="map-sublabel">hop 1 · stores packet</text>
                      </g>

                      {/* Hop 2: BRO convoy */}
                      <g>
                        <circle cx="404" cy="96" r="11" fill="#ffffff" stroke="#1d5fd6" strokeWidth="2.6" />
                        <circle cx="404" cy="96" r="3.8" fill="#1d5fd6" />
                        <text x="404" y="127" textAnchor="middle" className="map-label">BRO CONVOY</text>
                        <text x="404" y="142" textAnchor="middle" className="map-sublabel">hop 2 · carries out</text>
                      </g>

                      {/* Hop 3: connected gateway */}
                      <g>
                        <circle cx="498" cy="52" r="12" fill="#1d5fd6" stroke="#ffffff" strokeWidth="2.5" />
                        <path d="M493 52.5l3.4 3.4 6.2-7" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        <text x="477" y="42" textAnchor="end" className="map-label">GATEWAY</text>
                        <text x="477" y="57" textAnchor="end" className="map-sublabel">AWS · hop 3</text>
                      </g>
                    </svg>
                  </div>

                  <dl className="field-readouts">
                    <div>
                      <dt>Ambient</dt>
                      <dd>-16°C</dd>
                    </div>
                    <div>
                      <dt>Elevation</dt>
                      <dd>4,551 m</dd>
                    </div>
                    <div>
                      <dt>Relay path</dt>
                      <dd>3 BLE hops</dd>
                    </div>
                    <div>
                      <dt>Rescue ETA</dt>
                      <dd>22 min</dd>
                    </div>
                  </dl>

                  <div className="dispatch-strip">
                    <div className="dispatch-row">
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>RescueabilityEngine routed ITBP Alpine Alpha</span>
                    </div>
                    <code>AEGIS2|ICE-8F29|32.39,77.63|4551m</code>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <MobileAppPreview />
          <MeshSimulator />
          <RealScreenshotsGallery />
          <ArchitectureDocs />
        </main>

        <footer className="footer">
          <div className="container">
            <div className="footer-top">
              <div className="footer-brand">
                <Brand compact />
                <p>
                  Offline-first emergency response for the Indian Himalayas. Built for AWS
                  WinterHacks 2026 on the open-source AEGIS Core.
                </p>
                <div className="footer-links">
                  <a
                    href="https://github.com/Sumit-ai-dev/ICEGUARD"
                    target="_blank"
                    rel="noreferrer"
                  >
                    ICEGUARD on GitHub <ExternalLink size={14} />
                  </a>
                  <a
                    href="https://github.com/Jayant-kernel/AEGIS-Autonomous-Emergency-Geospatial-Identity-Safeguard-"
                    target="_blank"
                    rel="noreferrer"
                  >
                    AEGIS Core on GitHub <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div className="footer-team">
                <p className="footer-label">Team FrostByte</p>
                <ul>
                  {TEAM_FROSTBYTE.map((member) => (
                    <li key={member.handle}>
                      <span>
                        <strong>{member.name}</strong>
                        <span className="team-role">{member.role}</span>
                      </span>
                      <span className="mono team-handle">{member.handle}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="footer-bottom">
              <span className="footer-deploy">
                <Cloud size={15} aria-hidden="true" /> Ready for AWS Amplify · S3 + CloudFront
              </span>
              <span>© 2026 ICEGUARD</span>
              <a href="#top" className="back-to-top">
                Back to top <ArrowUp size={14} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
