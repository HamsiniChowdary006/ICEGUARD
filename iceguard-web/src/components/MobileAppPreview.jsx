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
  Smartphone,
} from 'lucide-react';
import { SNOW_ZONES, SCREEN_EXPLAINERS } from '../data/iceguardData';

const statusBadgeClass = (status) => {
  if (status === 'SAFE') return 'badge badge-safe';
  if (status === 'CAUTION') return 'badge badge-caution';
  return 'badge badge-high';
};

const SCREENS = [
  { id: 'home', label: 'Home', icon: ShieldCheck },
  { id: 'zones', label: 'Zones', icon: Map },
  { id: 'detail', label: 'Detail', icon: Compass },
  { id: 'sos', label: 'SOS', icon: AlertOctagon },
  { id: 'id', label: 'ID', icon: QrCode },
];

export default function MobileAppPreview() {
  const [activeScreen, setActiveScreen] = useState('home');
  const [selectedZoneId, setSelectedZoneId] = useState('kunzum_spiti');
  const [checkInState, setCheckInState] = useState('NORMAL'); // NORMAL | PROMPTED | SAFE
  const [sosActive, setSosActive] = useState(false);
  const [survivalMode, setSurvivalMode] = useState(true);

  const selectedZone = SNOW_ZONES.find((zone) => zone.id === selectedZoneId) || SNOW_ZONES[0];
  const explainer = SCREEN_EXPLAINERS[activeScreen];

  const openSos = () => {
    setSosActive(true);
    setActiveScreen('sos');
  };

  return (
    <section id="app-preview" className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <Smartphone size={15} /> Interactive app preview
            </p>
            <h2 className="section-title">Five screens that work with no bars.</h2>
          </div>
          <p className="section-lead">
            This is the ICEGUARD Android flow, running right here. Tap through the phone to check
            snow zones, test the hypothermia check-in, trigger a mesh SOS, or inspect the zero-PII
            tourist ID.
          </p>
        </div>

        <div className="preview-layout">
          <div className="preview-device">
            <div className="phone-frame">
              <div className="phone-notch" aria-hidden="true" />
              <div className="phone-screen">
                <div className="phone-statusbar">
                  <span>-16°C · 4,551 m</span>
                  <span className="phone-status-mid">
                    <Bluetooth size={11} /> BLE MESH
                  </span>
                  <span className="phone-status-right">NO CELL · 24%</span>
                </div>

                <div className="phone-content">
                  {activeScreen === 'home' && (
                    <>
                      <div className="app-row app-row--top">
                        <div>
                          <p className="app-overline">ICEGUARD · OFFLINE SAFETY</p>
                          <h3 className="app-greeting">Aryan · Ladakh trek</h3>
                        </div>
                        <span className="badge badge-high">HIGH RISK</span>
                      </div>

                      <div className="app-card app-card--geofence">
                        <div className="app-row app-row--top">
                          <span className="app-card-label app-card-label--blue">
                            Active offline geofence
                          </span>
                          <span className="mono app-coords">32.398°N, 77.636°E</span>
                        </div>
                        <strong className="app-zone-name">{selectedZone.name}</strong>
                        <p className="app-muted">
                          {selectedZone.peers} BLE relay peers nearby · breadcrumb log active
                        </p>
                      </div>

                      <div className="app-card">
                        <div className="app-row app-row--top">
                          <strong className="app-card-title">Hypothermia check-in</strong>
                          <span
                            className={
                              checkInState === 'PROMPTED' ? 'badge badge-caution' : 'badge badge-safe'
                            }
                          >
                            {checkInState === 'NORMAL' ? 'MONITORING' : checkInState}
                          </span>
                        </div>
                        <p className="app-copy">
                          {checkInState === 'PROMPTED'
                            ? '15 min immobility detected at -16°C. Confirm you are safe before BLE SOS auto-triggers.'
                            : checkInState === 'SAFE'
                              ? 'Confirmed safe. Sensor timer reset for the next 15-minute interval.'
                              : 'Monitoring accelerometer, barometer and inactivity for cold-zone risk.'}
                        </p>
                        <div className="app-btn-row">
                          <button
                            type="button"
                            className="btn btn-app-secondary"
                            onClick={() => setCheckInState('PROMPTED')}
                          >
                            Simulate alert
                          </button>
                          <button
                            type="button"
                            className="btn btn-app-primary"
                            onClick={() => setCheckInState('SAFE')}
                          >
                            Confirm safe
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="btn btn-app-danger btn-block app-home-sos"
                        onClick={openSos}
                      >
                        <AlertOctagon size={16} /> Trigger offline mesh SOS
                      </button>
                    </>
                  )}

                  {activeScreen === 'zones' && (
                    <>
                      <div className="app-row app-row--top">
                        <h3 className="app-greeting">Himalayan snow zones</h3>
                        <span className="badge badge-cyan">5 CACHED</span>
                      </div>
                      {SNOW_ZONES.map((zone) => (
                        <button
                          type="button"
                          key={zone.id}
                          onClick={() => {
                            setSelectedZoneId(zone.id);
                            setActiveScreen('detail');
                          }}
                          className={`app-card app-zone-row ${
                            selectedZoneId === zone.id ? 'is-selected' : ''
                          }`}
                        >
                          <span className="app-zone-row-head">
                            <strong>{zone.name}</strong>
                            <span className={statusBadgeClass(zone.status)}>
                              {zone.status.replace('_', ' ')}
                            </span>
                          </span>
                          <span className="app-zone-meta">
                            <span>{zone.altitude}</span>
                            <span>{zone.temp}</span>
                            <span>{zone.peers} BLE peers</span>
                          </span>
                        </button>
                      ))}
                    </>
                  )}

                  {activeScreen === 'detail' && (
                    <>
                      <div className="app-row app-row--top">
                        <span className="badge badge-cyan">{selectedZone.region}</span>
                        <span className={statusBadgeClass(selectedZone.status)}>
                          RISK {selectedZone.riskScore}/100
                        </span>
                      </div>
                      <h3 className="app-greeting app-greeting--detail">{selectedZone.name}</h3>
                      <p className="app-copy">{selectedZone.description}</p>

                      <div className="app-card">
                        <p className="app-card-label app-card-label--muted">
                          Sybil-resistant hazard confidence
                        </p>
                        <div className="app-confidence-row">
                          <span>Verified score</span>
                          <strong>{selectedZone.confidence}%</strong>
                        </div>
                        <div className="app-meter" aria-hidden="true">
                          <span style={{ width: `${selectedZone.confidence}%` }} />
                        </div>
                        <p className="app-muted">
                          Authority ({selectedZone.reporters.authority}) · Guide (
                          {selectedZone.reporters.guide}) · Tourist ({selectedZone.reporters.tourist})
                        </p>
                      </div>

                      <div className="app-card">
                        <p className="app-card-label app-card-label--green">Nearest rescue unit</p>
                        <strong className="app-rescue-name">{selectedZone.rescuePost}</strong>
                        <p className="app-muted">ETA {selectedZone.rescueEta}</p>
                      </div>

                      <div className="app-card">
                        <p className="app-card-label app-card-label--amber">Cold-zone advisories</p>
                        <ul className="app-advisories">
                          {selectedZone.advisories.map((advisory) => (
                            <li key={advisory}>{advisory}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}

                  {activeScreen === 'sos' && (
                    <>
                      <div className={`app-card app-sos-card ${sosActive ? 'is-active' : ''}`}>
                        <AlertOctagon
                          size={30}
                          className="app-sos-icon"
                          aria-hidden="true"
                        />
                        <strong className="app-sos-title">
                          {sosActive ? 'SOS broadcasting over BLE mesh' : 'SOS standby · dual channel'}
                        </strong>
                        <p className="app-copy">
                          {sosActive
                            ? 'Relaying the encrypted packet to 3 nearby nodes. SMS fallback is queued.'
                            : 'Tap below to simulate an offline snow-zone emergency broadcast.'}
                        </p>
                        <button
                          type="button"
                          className={`btn btn-block ${
                            sosActive ? 'btn-app-secondary' : 'btn-app-danger'
                          }`}
                          onClick={() => setSosActive((value) => !value)}
                        >
                          {sosActive ? 'Cancel test SOS' : 'Broadcast emergency SOS'}
                        </button>
                      </div>

                      <div className="app-card">
                        <div className="app-row app-row--top">
                          <strong className="app-card-title app-card-title--icon">
                            <BatteryCharging size={15} aria-hidden="true" /> Sub-zero survival mode
                          </strong>
                          <button
                            type="button"
                            className="badge badge-cyan app-toggle"
                            aria-pressed={survivalMode}
                            onClick={() => setSurvivalMode((value) => !value)}
                          >
                            {survivalMode ? 'ON · LOW DUTY' : 'OFF'}
                          </button>
                        </div>
                        <p className="app-muted app-muted--spaced">
                          {survivalMode
                            ? 'BLE beacon interval throttled to preserve Li-ion battery at -16°C (+6.5 h runtime).'
                            : 'Standard high-frequency BLE scanning active.'}
                        </p>
                      </div>

                      <div className="app-card">
                        <p className="app-card-label app-card-label--blue">
                          Ultra-compact SMS / BLE payload
                        </p>
                        <code className="app-payload">
                          ICEGUARD2|ICE-8F29|32.3982,77.6361|4551m|-16C|B24|H0
                        </code>
                      </div>
                    </>
                  )}

                  {activeScreen === 'id' && (
                    <>
                      <div className="app-row app-row--top">
                        <h3 className="app-greeting">Digital tourist ID</h3>
                        <span className="badge badge-safe">
                          <Lock size={11} /> ZERO-PII
                        </span>
                      </div>

                      <div className="app-card app-id-card">
                        <svg
                          className="app-qr"
                          width="116"
                          height="116"
                          viewBox="0 0 100 100"
                          role="img"
                          aria-label="Demo voucher QR code"
                        >
                          <rect x="6" y="6" width="24" height="24" fill="#0b1b33" />
                          <rect x="11" y="11" width="14" height="14" fill="#f4f9ff" />
                          <rect x="15" y="15" width="6" height="6" fill="#0b1b33" />
                          <rect x="70" y="6" width="24" height="24" fill="#0b1b33" />
                          <rect x="75" y="11" width="14" height="14" fill="#f4f9ff" />
                          <rect x="79" y="15" width="6" height="6" fill="#0b1b33" />
                          <rect x="6" y="70" width="24" height="24" fill="#0b1b33" />
                          <rect x="11" y="75" width="14" height="14" fill="#f4f9ff" />
                          <rect x="15" y="79" width="6" height="6" fill="#0b1b33" />
                          <rect x="38" y="10" width="8" height="8" fill="#0b1b33" />
                          <rect x="52" y="14" width="8" height="14" fill="#0b1b33" />
                          <rect x="38" y="38" width="24" height="24" fill="#1d5fd6" />
                          <rect x="10" y="42" width="18" height="8" fill="#0b1b33" />
                          <rect x="70" y="42" width="20" height="10" fill="#0b1b33" />
                          <rect x="42" y="70" width="14" height="18" fill="#0b1b33" />
                          <rect x="68" y="68" width="22" height="22" fill="#0b1b33" />
                        </svg>
                        <strong className="mono app-id-code">ICE-LADAKH-8F29</strong>
                        <p className="app-muted">Valid 18 Dec 2026 – 26 Dec 2026</p>
                      </div>

                      <div className="app-card">
                        <p className="app-card-label app-card-label--blue">
                          Keccak-256 commitment · Sepolia
                        </p>
                        <code className="app-hash">
                          0x9b4e71a2c48f03d19a6e44bc21f0e882a7c1d409
                        </code>
                      </div>

                      <div className="app-card app-id-stats">
                        <span>
                          Blood <strong>O+</strong>
                        </span>
                        <span>
                          Acclimatized <strong className="app-green">Yes · 4,200 m</strong>
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <div className="phone-bottom-nav" role="tablist" aria-label="Phone screens">
                  {SCREENS.map((screen) => {
                    const Icon = screen.icon;
                    const active = activeScreen === screen.id;
                    return (
                      <button
                        type="button"
                        key={screen.id}
                        role="tab"
                        aria-selected={active}
                        className={`phone-nav-btn ${active ? 'is-active' : ''}`}
                        onClick={() => setActiveScreen(screen.id)}
                      >
                        <Icon size={16} />
                        <span>{screen.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="preview-panel">
            <div className="screen-tabs" role="tablist" aria-label="Choose a screen to inspect">
              {SCREENS.map((screen) => {
                const Icon = screen.icon;
                const active = activeScreen === screen.id;
                return (
                  <button
                    type="button"
                    key={screen.id}
                    role="tab"
                    aria-selected={active}
                    className={`screen-tab ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveScreen(screen.id)}
                  >
                    <Icon size={17} aria-hidden="true" />
                    <span>{screen.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="screen-brief">
              <div className="screen-brief-top">
                <span className="source-chip">
                  <Radio size={13} aria-hidden="true" /> {explainer.source}
                </span>
                <span className="badge badge-safe badge-on-light">
                  <ThermometerSnowflake size={12} aria-hidden="true" /> Cold-zone adapted
                </span>
              </div>

              <h3>{explainer.title}</h3>
              <p className="screen-summary">{explainer.summary}</p>

              <ul className="screen-highlights">
                {explainer.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="screen-foot">
                <Mountain size={15} aria-hidden="true" />
                <span>Active demo corridor</span>
                <strong>{selectedZone.name}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
