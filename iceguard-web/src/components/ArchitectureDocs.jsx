import React, { useState } from 'react';
import { Layers, Cloud, Terminal } from 'lucide-react';
import { ARCH_LAYERS, DOC_TABS } from '../data/iceguardData';

export default function ArchitectureDocs() {
  const [activeTabId, setActiveTabId] = useState('features');
  const activeTab = DOC_TABS.find((t) => t.id === activeTabId) || DOC_TABS[0];

  return (
    <section id="architecture" className="section">
      <div className="container">
        <span className="section-kicker">
          <Layers size={14} /> System &amp; AWS Cloud Architecture
        </span>
        <h2 className="section-title">
          Complete End-to-End Architecture &amp; Technical Documentation
        </h2>
        <p className="section-subtitle">
          How ICEGUARD unifies offline-first Android geofencing, BLE mesh store-and-forward,
          Ethereum Sepolia zero-PII identity, and AWS cloud dispatch.
        </p>

        {/* 5-Layer Architecture Pipeline */}
        <div className="arch-layers">
          {ARCH_LAYERS.map((layer) => (
            <div key={layer.step} className="arch-layer-card">
              <div className="mono" style={{ fontSize: '0.74rem', color: '#38bdf8', fontWeight: 700 }}>
                LAYER {layer.step}
              </div>
              <h3 style={{ fontSize: '1.05rem' }}>{layer.title}</h3>
              <div style={{ fontSize: '0.74rem', color: '#a78bfa', fontWeight: 600 }}>
                {layer.tech}
              </div>
              <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.5 }}>{layer.desc}</p>
            </div>
          ))}
        </div>

        {/* Tabbed Technical Reference */}
        <div id="aws-deploy" className="glass-card" style={{ padding: '1.6rem' }}>
          <div className="doc-tabs">
            {DOC_TABS.map((tab) => (
              <button
                key={tab.id}
                className={`doc-tab ${activeTabId === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: '1.5rem', alignItems: 'start' }}>
            <div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Cloud size={20} color="#38bdf8" /> {activeTab.heading}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {activeTab.body.map((para, idx) => (
                  <p key={idx} style={{ color: '#cbd5e1', fontSize: '0.93rem' }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.76rem', color: '#38bdf8', fontWeight: 700, marginBottom: 8 }}>
                <Terminal size={14} /> TECHNICAL SPECIFICATION
              </div>
              <pre className="code-block">
                <code>{activeTab.code}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
