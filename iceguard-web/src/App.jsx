import React from 'react';
import {
  Snowflake,
  Shield,
  Bluetooth,
  Lock,
  BatteryCharging,
  ArrowDownRight,
  ExternalLink,
  Mountain,
  Cloud,
} from 'lucide-react';
import MobileAppPreview from './components/MobileAppPreview';
import MeshSimulator from './components/MeshSimulator';
import RealScreenshotsGallery from './components/RealScreenshotsGallery';
import ArchitectureDocs from './components/ArchitectureDocs';
import { TEAM_FROSTBYTE } from './data/iceguardData';

export default function App() {
  return (
    <div>
      {/* Sticky Navbar */}
      <nav className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand">
            <div className="brand-icon">
              <Snowflake size={22} />
            </div>
            <div>
              <div className="brand-title">ICEGUARD</div>
              <div className="brand-pill">AEGIS Core • AWS WinterHacks</div>
            </div>
          </a>

          <div className="nav-links">
            <a href="#app-preview">App Preview</a>
            <a href="#mesh-simulator">Mesh Simulator</a>
            <a href="#real-screenshots">Real Screenshots</a>
            <a href="#architecture">Architecture</a>
            <a href="#aws-deploy">AWS Deploy</a>
          </div>

          <a href="#app-preview" className="btn btn-primary" style={{ padding: '0.55rem 1rem', fontSize: '0.85rem' }}>
            Try Live Demo
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="top" className="hero">
        <div className="container hero-grid">
          <div>
            <span className="section-kicker">
              <Mountain size={14} /> Team FrostByte • Indian Himalayas
            </span>
            <h1 className="hero-title">
              Offline-First <span className="hero-gradient">Cold-Zone Rescue</span> &amp; BLE Mesh
              Dispatch
            </h1>
            <p className="hero-desc">
              ICEGUARD adapts the <strong>AEGIS</strong> autonomous safety architecture for
              zero-connectivity snow belts — Ladakh, Spiti Valley, Rohtang / Atal Tunnel, Kedarnath,
              and Sikkim — connecting stranded trekkers to ITBP, BRO, and SDRF rescue teams.
            </p>

            <div className="metric-pills">
              <span className="metric-pill">
                <Shield size={14} color="#38bdf8" /> 0% Cell Required
              </span>
              <span className="metric-pill">
                <Bluetooth size={14} color="#38bdf8" /> BLE Mesh Store-and-Forward
              </span>
              <span className="metric-pill">
                <Lock size={14} color="#10b981" /> Zero-PII Keccak-256 ID
              </span>
              <span className="metric-pill">
                <BatteryCharging size={14} color="#f59e0b" /> Sub-Zero Survival Mode
              </span>
            </div>

            <div className="hero-actions">
              <a href="#app-preview" className="btn btn-primary">
                Launch Mobile App Preview <ArrowDownRight size={17} />
              </a>
              <a href="#mesh-simulator" className="btn btn-secondary">
                Simulate BLE Mesh Relay
              </a>
            </div>
          </div>

          {/* Live Telemetry Hero Card */}
          <div className="glass-card telemetry-card">
            <div className="telemetry-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="pulse-dot" />
                <strong style={{ fontSize: '0.9rem' }}>KUNZUM PASS SECTOR • LIVE DEMO</strong>
              </div>
              <span className="badge badge-cyan">AWS ap-south-1</span>
            </div>

            <div className="telemetry-grid">
              <div className="telemetry-stat">
                <label>Elevation</label>
                <strong>4,551 m</strong>
              </div>
              <div className="telemetry-stat">
                <label>Ambient Temp</label>
                <strong style={{ color: '#38bdf8' }}>-16°C</strong>
              </div>
              <div className="telemetry-stat">
                <label>Search Area Reduction</label>
                <strong style={{ color: '#10b981' }}>87.1%</strong>
              </div>
              <div className="telemetry-stat">
                <label>Mesh Hops to Gateway</label>
                <strong>3 Hops (BLE)</strong>
              </div>
            </div>

            <div className="mesh-packet-box" style={{ fontSize: '0.75rem' }}>
              <div style={{ color: '#34d399', marginBottom: 4 }}>
                ✓ RescueabilityEngine: ITBP Alpine Alpha (22m ETA)
              </div>
              <div>
                Fallback SMS: <span style={{ color: '#f8fafc' }}>AEGIS2|ICE-8F29|32.39,77.63|4551m</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Interactive Sections */}
      <main>
        <MobileAppPreview />
        <MeshSimulator />
        <RealScreenshotsGallery />
        <ArchitectureDocs />
      </main>

      {/* Footer & Team FrostByte */}
      <footer className="footer">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: 4 }}>Team FrostByte — AWS WinterHacks</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
                Built on the AEGIS open-source emergency, geospatial, and zero-PII identity core.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a
                href="https://github.com/Sumit-ai-dev/ICEGUARD"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                ICEGUARD Repo <ExternalLink size={14} />
              </a>
              <a
                href="https://github.com/Jayant-kernel/AEGIS-Autonomous-Emergency-Geospatial-Identity-Safeguard-"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                AEGIS Core Repo <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="team-grid">
            {TEAM_FROSTBYTE.map((member) => (
              <div key={member.handle} className="glass-card" style={{ padding: '1rem 1.15rem' }}>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{member.name}</div>
                <div style={{ fontSize: '0.8rem', color: '#38bdf8', marginTop: 2 }}>{member.role}</div>
                <div className="mono" style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: 4 }}>
                  {member.handle}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid rgba(125,211,252,0.12)',
              fontSize: '0.82rem',
              color: '#94a3b8',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Cloud size={14} color="#38bdf8" /> Ready for AWS Amplify &amp; Amazon S3 + CloudFront
            </span>
            <span>ICEGUARD • AEGIS Core • 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
