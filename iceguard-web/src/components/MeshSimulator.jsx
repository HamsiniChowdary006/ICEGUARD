import React, { useState, useEffect } from 'react';
import { Play, StepForward, RotateCcw, Radio, CheckCircle2, ArrowRight } from 'lucide-react';
import { MESH_SIM_STEPS } from '../data/iceguardData';

export default function MeshSimulator() {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= MESH_SIM_STEPS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => clearInterval(timer);
  }, [playing]);

  const current = MESH_SIM_STEPS[stepIndex];

  const handlePlay = () => {
    if (stepIndex >= MESH_SIM_STEPS.length - 1) {
      setStepIndex(0);
    }
    setPlaying((p) => !p);
  };

  const handleNext = () => {
    setPlaying(false);
    setStepIndex((prev) => (prev + 1) % MESH_SIM_STEPS.length);
  };

  const handleReset = () => {
    setPlaying(false);
    setStepIndex(0);
  };

  return (
    <section id="mesh-simulator" className="section">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="section-kicker">
              <Radio size={14} /> Store-and-Forward BLE Mesh Simulator
            </span>
            <h2 className="section-title">
              From Zero-Signal Snow Pass to AWS &amp; ITBP Dispatch
            </h2>
            <p className="section-subtitle">
              Step through how an offline SOS packet hops across passing trekkers and BRO convoys
              over Bluetooth Low Energy until it reaches a connected gateway.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button className="btn btn-primary" onClick={handlePlay}>
              <Play size={15} /> {playing ? 'Pause' : 'Auto Simulate'}
            </button>
            <button className="btn btn-secondary" onClick={handleNext}>
              <StepForward size={15} /> Next Hop
            </button>
            <button className="btn btn-secondary" onClick={handleReset}>
              <RotateCcw size={15} /> Reset
            </button>
          </div>
        </div>

        <div className="mesh-nodes">
          {MESH_SIM_STEPS.map((node, idx) => {
            const isActive = idx === stepIndex;
            const isCompleted = idx < stepIndex;
            return (
              <div
                key={node.id}
                onClick={() => {
                  setPlaying(false);
                  setStepIndex(idx);
                }}
                className={`mesh-node ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span className="badge badge-cyan">HOP {node.hopCount}</span>
                  {isCompleted && <CheckCircle2 size={16} color="#10b981" />}
                  {isActive && !isCompleted && <span className="pulse-dot" />}
                </div>
                <h3 style={{ fontSize: '1rem', marginBottom: 4 }}>{node.title}</h3>
                <div style={{ fontSize: '0.76rem', color: '#38bdf8', fontWeight: 600, marginBottom: 6 }}>
                  {node.role}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{node.location}</div>
              </div>
            );
          })}
        </div>

        <div className="glass-card" style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <span className="badge badge-safe">{current.status}</span>
              <span className="badge badge-cyan">{current.transport}</span>
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{current.title}</h3>
            <p style={{ color: '#cbd5e1', fontSize: '0.94rem', marginBottom: '1rem' }}>
              {current.detail}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem', color: '#94a3b8' }}>
              <span>AWS Ingestion State:</span>
              <ArrowRight size={14} color="#38bdf8" />
              <strong style={{ color: '#f0f9ff' }}>{current.awsState}</strong>
            </div>
          </div>

          <div className="mesh-packet-box">
            <div style={{ color: '#38bdf8', fontWeight: 700, marginBottom: 6 }}>
              // LIVE RELAY PACKET INSPECTOR
            </div>
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
{`{
  "packetId": "BLE-SOS-9941A",
  "voucherHash": "0x9b4e71a2...d409",
  "coords": [32.3982, 77.6361],
  "altitudeM": 4551,
  "ambientTempC": -16,
  "batteryPct": 18,
  "hopCount": ${current.hopCount},
  "relayChain": ${JSON.stringify(
    MESH_SIM_STEPS.slice(0, stepIndex + 1).map((s) => `NODE-${s.hopCount}`)
  )},
  "awsStatus": "${current.awsState}"
}`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
