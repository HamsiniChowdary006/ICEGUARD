import React, { useEffect, useState } from 'react';
import { Layers, Cloud, Terminal } from 'lucide-react';
import { ARCH_LAYERS, DOC_TABS } from '../data/iceguardData';

const CODE_FILES = {
  features: 'sos-payload.json',
  sensors: 'check-in.state',
  contract: 'IceGuardTouristID.sol',
  aws: 'deploy.sh',
};

export default function ArchitectureDocs() {
  const [activeTabId, setActiveTabId] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#aws-deploy' ? 'aws' : 'features',
  );
  const activeTab = DOC_TABS.find((tab) => tab.id === activeTabId) || DOC_TABS[0];

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#aws-deploy') setActiveTabId('aws');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <section id="architecture" className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <Layers size={15} /> Architecture & AWS
            </p>
            <h2 className="section-title">From a ridge to a rescue team.</h2>
          </div>
          <p className="section-lead">
            Five layers connect the phone in a trekker’s pocket to ITBP, BRO and SDRF command
            posts — with no cellular network required until the packet reaches a gateway.
          </p>
        </div>

        <div className="arch-pipeline">
          {ARCH_LAYERS.map((layer) => (
            <article key={layer.step} className="arch-step">
              <div className="arch-step-top">
                <span className="arch-step-num">{layer.step}</span>
                <span className="arch-step-rule" aria-hidden="true" />
              </div>
              <h3>{layer.title}</h3>
              <p className="arch-tech">{layer.tech}</p>
              <p className="arch-desc">{layer.desc}</p>
            </article>
          ))}
        </div>

        <div id="aws-deploy" className="docs-panel">
          <div className="docs-tabs" role="tablist" aria-label="Technical documentation">
            {DOC_TABS.map((tab) => (
              <button
                type="button"
                key={tab.id}
                role="tab"
                id={`doc-tab-${tab.id}`}
                aria-selected={activeTabId === tab.id}
                aria-controls={`doc-panel-${tab.id}`}
                className={`doc-tab ${activeTabId === tab.id ? 'is-active' : ''}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            className="docs-content"
            role="tabpanel"
            id={`doc-panel-${activeTab.id}`}
            aria-labelledby={`doc-tab-${activeTab.id}`}
          >
            <div className="docs-copy">
              <h3>
                <Cloud size={22} aria-hidden="true" /> {activeTab.heading}
              </h3>
              {activeTab.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="code-panel">
              <div className="code-head">
                <span>
                  <Terminal size={14} aria-hidden="true" /> {CODE_FILES[activeTab.id]}
                </span>
                <span>read-only</span>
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
