import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  StepForward,
  RotateCcw,
  Radio,
  Smartphone,
  Footprints,
  Truck,
  RadioTower,
  ArrowRight,
} from 'lucide-react';
import { MESH_SIM_STEPS } from '../data/iceguardData';

const NODE_ICONS = [Smartphone, Footprints, Truck, RadioTower];

export default function MeshSimulator() {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setStepIndex((previous) => {
        if (previous >= MESH_SIM_STEPS.length - 1) {
          setPlaying(false);
          return previous;
        }
        return previous + 1;
      });
    }, 1900);
    return () => window.clearInterval(timer);
  }, [playing]);

  const current = MESH_SIM_STEPS[stepIndex];
  const atEnd = stepIndex >= MESH_SIM_STEPS.length - 1;

  const handlePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (atEnd) setStepIndex(0);
    setPlaying(true);
  };

  const handleNext = () => {
    setPlaying(false);
    setStepIndex((previous) => (previous + 1) % MESH_SIM_STEPS.length);
  };

  const handleReset = () => {
    setPlaying(false);
    setStepIndex(0);
  };

  const selectStep = (index) => {
    setPlaying(false);
    setStepIndex(index);
  };

  return (
    <section id="mesh-simulator" className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <Radio size={15} /> BLE mesh simulator
            </p>
            <h2 className="section-title">One SOS. Four hops. Zero cell towers.</h2>
          </div>
          <p className="section-lead">
            Follow a single encrypted packet from a stranded trekker at Kunzum Pass to an
            AWS-connected rescue dispatch. Play it through, or step one hop at a time.
          </p>
        </div>

        <div className="sim-toolbar">
          <div className="sim-progress">
            <span className="sim-progress-count">
              Hop {stepIndex} of {MESH_SIM_STEPS.length - 1}
            </span>
            <span className="sim-progress-status">{current.status}</span>
          </div>

          <div className="sim-controls">
            <button type="button" className="btn btn-primary" onClick={handlePlay}>
              {playing ? <Pause size={15} /> : <Play size={15} />}
              {playing ? 'Pause' : atEnd ? 'Replay relay' : 'Auto simulate'}
            </button>
            <button type="button" className="btn btn-outline" onClick={handleNext}>
              <StepForward size={15} /> Next hop
            </button>
            <button type="button" className="btn btn-text" onClick={handleReset}>
              <RotateCcw size={15} /> Reset
            </button>
          </div>
        </div>

        <div
          className="relay-track"
          style={{ '--relay-progress': `${(stepIndex / (MESH_SIM_STEPS.length - 1)) * 100}%` }}
        >
          <div className="relay-line" aria-hidden="true">
            <span className="relay-line-fill" />
          </div>

          {MESH_SIM_STEPS.map((node, index) => {
            const Icon = NODE_ICONS[index];
            const isActive = index === stepIndex;
            const isComplete = index < stepIndex;
            return (
              <button
                type="button"
                key={node.id}
                className={`relay-node ${isActive ? 'is-active' : ''} ${
                  isComplete ? 'is-complete' : ''
                }`}
                aria-pressed={isActive}
                aria-label={`Show hop ${node.hopCount}: ${node.title}`}
                onClick={() => selectStep(index)}
              >
                <span className="relay-marker">
                  <Icon size={21} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span className="relay-hop">Hop {node.hopCount}</span>
                <strong className="relay-node-title">{node.title}</strong>
                <span className="relay-role">{node.role}</span>
                <span className="relay-location">{node.location}</span>
              </button>
            );
          })}
        </div>

        <div className="sim-detail">
          <div className="sim-copy" aria-live="polite">
            <div className="sim-chips">
              <span className="sim-status-chip">{current.status}</span>
              <span className="source-chip">{current.transport}</span>
            </div>
            <h3>{current.title}</h3>
            <p>{current.detail}</p>
            <div className="sim-aws">
              <span>AWS ingestion state</span>
              <ArrowRight size={15} aria-hidden="true" />
              <strong>{current.awsState}</strong>
            </div>
          </div>

          <div className="packet-panel">
            <div className="packet-head">
              <span className="packet-title">
                <span className="packet-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                live-relay-packet.json
              </span>
              <span className="packet-live">
                <span className="status-dot status-dot--bright" aria-hidden="true" /> live
              </span>
            </div>
            <pre>
              <code>
                {`{
  "packetId": "BLE-SOS-9941A",
  "voucherHash": "0x9b4e71a2...d409",
  "coords": [32.3982, 77.6361],
  "altitudeM": 4551,
  "ambientTempC": -16,
  "batteryPct": 18,
  "hopCount": ${current.hopCount},
  "relayChain": ${JSON.stringify(
    MESH_SIM_STEPS.slice(0, stepIndex + 1).map((step) => `NODE-${step.hopCount}`),
  )},
  "awsStatus": "${current.awsState}"
}`}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
