import React, { useState } from 'react';
import {
  ShieldCheck,
  Map,
  Compass,
  AlertOctagon,
  QrCode,
  Bluetooth,
  BatteryCharging,
  ThermometerSnowflake,
  Mountain,
  CheckCircle2,
  Radio,
  Lock,
} from 'lucide-react';
import { SNOW_ZONES, SCREEN_EXPLAINERS } from '../data/iceguardData';

const statusBadgeClass = (status) => {
  if (status === 'SAFE') return 'badge badge-safe';
  if (status === 'CAUTION') return 'badge badge-caution';
  return 'badge badge-high';
};

export default function MobileAppPreview() {
  const [activeScreen, setActiveScreen] = useState('home');
  const [selectedZoneId, setSelectedZoneId] = useState('kunzum_spiti');
  const [checkInState, setCheckInState] = useState('NORMAL'); // NORMAL | PROMPTED | SAFE
  const [sosActive, setSosActive] = useState(false);
  const [survivalMode, setSurvivalMode] = useState(true);

  const selectedZone = SNOW_ZONES.find((z) => z.id === selectedZoneId) || SNOW_ZONES[0];
  const explainer = SCREEN_EXPLAINERS[activeScreen];

  const screens = [
    { id: 'home', label: 'Home', icon: ShieldCheck },
    { id: 'zones', label: 'Zones', icon: Map },
    { id: 'detail', label: 'Detail', icon: Compass },
    { id: 'sos', label: 'SOS', icon: AlertOctagon },
    { id: 'id', label: 'ID', icon: QrCode },
  ];

  return (
    <section id="app-preview" className="section">
      <div className="container">
        <span className="section-kicker">
          <Bluetooth size={14} /> Interactive Mobile App Preview
        </span>
        <h2 className="section-title">
          Experience the ICEGUARD Android App — Adapted from AEGIS
        </h2>
        <p className="section-subtitle">
          Click through all 5 Jetpack Compose screens below. Trigger the hypothermia check-in,
          inspect Himalayan snow-zone geofences, toggle Sub-Zero Survival Mode, or verify the
          zero-PII blockchain voucher.
        </p>

        <div className="preview-layout">
          {/* Smartphone Bezel */}
          <div className="phone-frame">
            <div className="phone-screen">
              {/* Status bar */}
              <div className="phone-statusbar">
                <span>-14°C • 4,551m</span>
                <span style={{ color: '#38bdf8', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Bluetooth size={11} /> BLE MESH
                </span>
                <span style={{ color: '#f59e0b' }}>NO CELL • 24%</span>
              </div>

              {/* Screen Body */}
              <div className="phone-content">
                {activeScreen === 'home' && (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>ICEGUARD • AEGIS CORE</div>
                        <div style={{ fontSize: '1.05rem', fontWeight: 700 }}>Aryan • Ladakh Trek</div>
                      </div>
                      <span className="badge badge-high">HIGH RISK ZONE</span>
                    </div>

                    <div
                      className="app-card"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(56,189,248,0.16), rgba(15,29,51,0.9))',
                        borderColor: 'rgba(56,189,248,0.3)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                        <span style={{ fontSize: '0.72rem', color: '#38bdf8', fontWeight: 700 }}>
                          ACTIVE OFFLINE GEOFENCE
                        </span>
                        <span className="mono" style={{ fontSize: '0.7rem', color: '#cbd5e1' }}>
                          32.398°N, 77.636°E
                        </span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{selectedZone.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: 4 }}>
                        {selectedZone.peers} BLE relay peers nearby • Room DB Black-Box logging
                      </div>
                    </div>

                    {/* Interactive Check-In Card */}
                    <div className="app-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                          Hypothermia Check-In
                        </span>
                        <span
                          className={
                            checkInState === 'PROMPTED' ? 'badge badge-caution' : 'badge badge-safe'
                          }
                        >
                          {checkInState}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.74rem', color: '#cbd5e1', marginBottom: 8 }}>
                        {checkInState === 'PROMPTED'
                          ? '15m immobility detected at -14°C. Confirm you are safe before BLE SOS auto-triggers.'
                          : checkInState === 'SAFE'
                          ? 'Confirmed safe! Sensor fusion timer reset for next 15-min interval.'
                          : 'Sensor fusion monitoring accelerometer, barometer & skin-chill inactivity.'}
                      </p>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          className="btn btn-secondary"
                          style={{ flex: 1, padding: '0.45rem 0.6rem', fontSize: '0.72rem' }}
                          onClick={() => setCheckInState('PROMPTED')}
                        >
                          Simulate Alert
                        </button>
                        <button
                          className="btn btn-primary"
                          style={{ flex: 1, padding: '0.45rem 0.6rem', fontSize: '0.72rem' }}
                          onClick={() => setCheckInState('SAFE')}
                        >
                          Confirm Safe
                        </button>
                      </div>
                    </div>

                    <button
                      className="btn btn-danger"
                      style={{ width: '100%', padding: '0.75rem', fontSize: '0.84rem' }}
                      onClick={() => {
                        setSosActive(true);
                        setActiveScreen('sos');
                      }}
                    >
                      <AlertOctagon size={16} /> Trigger Offline BLE Mesh SOS
                    </button>
                  </>
                )}

                {activeScreen === 'zones' && (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontWeight: 700, fontSize: '1rem' }}>Himalayan Snow Zones</div>
                      <span className="badge badge-cyan">5 Cached Offline</span>
                    </div>
                    {SNOW_ZONES.map((zone) => (
                      <button
                        key={zone.id}
                        onClick={() => {
                          setSelectedZoneId(zone.id);
                          setActiveScreen('detail');
                        }}
                        className="app-card"
                        style={{
                          textAlign: 'left',
                          color: '#f0f9ff',
                          borderColor:
                            selectedZoneId === zone.id
                              ? 'rgba(56,189,248,0.55)'
                              : 'rgba(125,211,252,0.14)',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}>
                          <strong style={{ fontSize: '0.82rem' }}>{zone.name}</strong>
                          <span className={statusBadgeClass(zone.status)}>
                            {zone.status.replace('_', ' ')}
                          </span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            gap: 10,
                            fontSize: '0.7rem',
                            color: '#94a3b8',
                            marginTop: 5,
                          }}
                        >
                          <span>{zone.altitude}</span>
                          <span>{zone.temp}</span>
                          <span>{zone.peers} BLE peers</span>
                        </div>
                      </button>
                    ))}
                  </>
                )}

                {activeScreen === 'detail' && (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="badge badge-cyan">{selectedZone.region}</span>
                      <span className={statusBadgeClass(selectedZone.status)}>
                        Risk {selectedZone.riskScore}/100
                      </span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '1rem' }}>{selectedZone.name}</div>
                    <p style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>{selectedZone.description}</p>

                    <div className="app-card">
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: 4 }}>
                        SYBIL-RESISTANT HAZARD CONFIDENCE
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700 }}>
                        <span>Verified Score</span>
                        <span style={{ color: '#38bdf8' }}>{selectedZone.confidence}%</span>
                      </div>
                      <div
                        style={{
                          height: 6,
                          borderRadius: 999,
                          background: 'rgba(255,255,255,0.08)',
                          margin: '6px 0',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${selectedZone.confidence}%`,
                            height: '100%',
                            background: 'linear-gradient(90deg, #38bdf8, #10b981)',
                          }}
                        />
                      </div>
                      <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>
                        Authority ({selectedZone.reporters.authority}) • Guide ({selectedZone.reporters.guide}) • Tourist ({selectedZone.reporters.tourist})
                      </div>
                    </div>

                    <div className="app-card">
                      <div style={{ fontSize: '0.7rem', color: '#34d399', fontWeight: 700 }}>
                        NEAREST RESCUE UNIT
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.84rem', marginTop: 2 }}>
                        {selectedZone.rescuePost}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                        ETA: {selectedZone.rescueEta}
                      </div>
                    </div>

                    <div className="app-card">
                      <div style={{ fontSize: '0.7rem', color: '#fbbf24', fontWeight: 700, marginBottom: 4 }}>
                        COLD-ZONE ADVISORIES
                      </div>
                      {selectedZone.advisories.map((adv, idx) => (
                        <div key={idx} style={{ fontSize: '0.72rem', color: '#cbd5e1', marginBottom: 3 }}>
                          • {adv}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {activeScreen === 'sos' && (
                  <>
                    <div
                      className="app-card"
                      style={{
                        borderColor: sosActive ? 'rgba(255,77,79,0.6)' : 'rgba(125,211,252,0.2)',
                        background: sosActive
                          ? 'rgba(255,77,79,0.14)'
                          : 'rgba(15,29,51,0.78)',
                        textAlign: 'center',
                      }}
                    >
                      <AlertOctagon
                        size={30}
                        color={sosActive ? '#ff4d4f' : '#38bdf8'}
                        style={{ margin: '0 auto 6px' }}
                      />
                      <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                        {sosActive ? 'SOS BROADCASTING OVER BLE MESH' : 'SOS Standby — Dual Channel'}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#cbd5e1', margin: '4px 0 10px' }}>
                        {sosActive
                          ? 'Relaying encrypted packet to 3 nearby nodes + SMS Base64 queued.'
                          : 'Tap below to simulate an offline snow-zone emergency broadcast.'}
                      </div>
                      <button
                        className={sosActive ? 'btn btn-secondary' : 'btn btn-danger'}
                        style={{ width: '100%', padding: '0.55rem', fontSize: '0.78rem' }}
                        onClick={() => setSosActive((v) => !v)}
                      >
                        {sosActive ? 'Cancel Test SOS' : 'Broadcast Emergency SOS'}
                      </button>
                    </div>

                    <div className="app-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5 }}>
                          <BatteryCharging size={14} color="#34d399" /> Sub-Zero Survival Mode
                        </span>
                        <button
                          className="badge badge-cyan"
                          style={{ border: 'none' }}
                          onClick={() => setSurvivalMode((v) => !v)}
                        >
                          {survivalMode ? 'ON (Low Duty)' : 'OFF'}
                        </button>
                      </div>
                      <p style={{ fontSize: '0.71rem', color: '#94a3b8', marginTop: 5 }}>
                        {survivalMode
                          ? 'BLE beacon interval throttled to preserve Li-ion battery at -14°C (+6.5h runtime).'
                          : 'Standard high-frequency BLE scanning active.'}
                      </p>
                    </div>

                    <div className="app-card">
                      <div style={{ fontSize: '0.7rem', color: '#38bdf8', fontWeight: 700, marginBottom: 4 }}>
                        ULTRA-COMPACT BASE64 SMS / BLE PAYLOAD
                      </div>
                      <div
                        className="mono"
                        style={{
                          fontSize: '0.67rem',
                          background: '#040913',
                          padding: '0.55rem',
                          borderRadius: 8,
                          wordBreak: 'break-all',
                          color: '#bae6fd',
                        }}
                      >
                        AEGIS2|ICE-8F29|32.3982,77.6361|4551m|-14C|B24|H0
                      </div>
                    </div>
                  </>
                )}

                {activeScreen === 'id' && (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>Digital Tourist ID</div>
                      <span className="badge badge-safe">
                        <Lock size={11} /> ZERO-PII
                      </span>
                    </div>

                    <div className="app-card" style={{ textAlign: 'center' }}>
                      {/* Clean deterministic SVG QR motif */}
                      <svg
                        width="116"
                        height="116"
                        viewBox="0 0 100 100"
                        style={{
                          margin: '0 auto 8px',
                          background: '#f0f9ff',
                          padding: 8,
                          borderRadius: 12,
                        }}
                      >
                        <rect x="6" y="6" width="24" height="24" fill="#050c17" />
                        <rect x="11" y="11" width="14" height="14" fill="#f0f9ff" />
                        <rect x="15" y="15" width="6" height="6" fill="#050c17" />
                        <rect x="70" y="6" width="24" height="24" fill="#050c17" />
                        <rect x="75" y="11" width="14" height="14" fill="#f0f9ff" />
                        <rect x="79" y="15" width="6" height="6" fill="#050c17" />
                        <rect x="6" y="70" width="24" height="24" fill="#050c17" />
                        <rect x="11" y="75" width="14" height="14" fill="#f0f9ff" />
                        <rect x="15" y="79" width="6" height="6" fill="#050c17" />
                        <rect x="38" y="10" width="8" height="8" fill="#050c17" />
                        <rect x="52" y="14" width="8" height="14" fill="#050c17" />
                        <rect x="38" y="38" width="24" height="24" fill="#0ea5e9" />
                        <rect x="10" y="42" width="18" height="8" fill="#050c17" />
                        <rect x="70" y="42" width="20" height="10" fill="#050c17" />
                        <rect x="42" y="70" width="14" height="18" fill="#050c17" />
                        <rect x="68" y="68" width="22" height="22" fill="#050c17" />
                      </svg>
                      <div className="mono" style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                        ICE-LADAKH-8F29
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                        Valid: 18 Dec 2026 – 26 Dec 2026
                      </div>
                    </div>

                    <div className="app-card">
                      <div style={{ fontSize: '0.7rem', color: '#38bdf8', fontWeight: 700 }}>
                        KECCAK-256 COMMITMENT (SEPOLIA)
                      </div>
                      <div className="mono" style={{ fontSize: '0.68rem', color: '#cbd5e1', marginTop: 4, wordBreak: 'break-all' }}>
                        0x9b4e71a2c48f03d19a6e44bc21f0e882a7c1d409
                      </div>
                    </div>

                    <div className="app-card" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem' }}>
                      <span>Blood: <strong>O+</strong></span>
                      <span>Acclimatized: <strong style={{ color: '#34d399' }}>Yes (4,200m)</strong></span>
                    </div>
                  </>
                )}
              </div>

              {/* Bottom Navigation */}
              <div className="phone-bottom-nav">
                {screens.map((s) => {
                  const Icon = s.icon;
                  const active = activeScreen === s.id;
                  return (
                    <button
                      key={s.id}
                      className={`phone-nav-btn ${active ? 'active' : ''}`}
                      onClick={() => setActiveScreen(s.id)}
                    >
                      <Icon size={16} />
                      <span>{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Screen Selector + Technical Sync Card */}
          <div>
            <div className="screen-selector-grid">
              {screens.map((s) => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.id}
                    className={`screen-tab-card ${activeScreen === s.id ? 'active' : ''}`}
                    onClick={() => setActiveScreen(s.id)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <Icon size={17} color="#38bdf8" />
                      <strong style={{ fontSize: '0.9rem' }}>{s.label}</strong>
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                      {SCREEN_EXPLAINERS[s.id].aegisSource}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="glass-card" style={{ padding: '1.6rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <span className="badge badge-cyan">
                  <Radio size={12} /> {explainer.aegisSource}
                </span>
                <span className="badge badge-safe">
                  <ThermometerSnowflake size={12} /> Cold-Zone Adapted
                </span>
              </div>

              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.65rem' }}>{explainer.title}</h3>
              <p style={{ color: '#cbd5e1', marginBottom: '1.15rem', fontSize: '0.96rem' }}>
                {explainer.summary}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {explainer.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.6rem',
                      fontSize: '0.9rem',
                      color: '#e2e8f0',
                    }}
                  >
                    <CheckCircle2 size={17} color="#10b981" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: '1.35rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid rgba(125,211,252,0.14)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  fontSize: '0.82rem',
                  color: '#94a3b8',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Mountain size={14} color="#38bdf8" /> Active Demo Corridor: <strong style={{ color: '#f0f9ff' }}>{selectedZone.name}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
