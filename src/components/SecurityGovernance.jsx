import React from 'react';
import { ShieldCheck, Check, X, AlertTriangle, FileText, Lock, FileCode } from 'lucide-react';

export default function SecurityGovernance() {
  const comparison = [
    {
      feature: 'Ambient Authority',
      uap: 'DENIED (Explicit Capability Required)',
      otherAgents: 'ALLOWED (Full process privileges)',
      cloudChatbots: 'N/A (Host isolated)'
    },
    {
      feature: 'Data Persistence',
      uap: 'Local 256-bit AES SQLCipher',
      otherAgents: 'Cleartext JSON / Temp files',
      cloudChatbots: 'Remote Cloud Servers'
    },
    {
      feature: 'High-Risk Side Effects',
      uap: 'Cryptographic Ed25519 Mobile Gate',
      otherAgents: 'Auto-exec / Prompt in Terminal',
      cloudChatbots: 'Disabled or Webhooks'
    },
    {
      feature: 'Plugin Host Isolation',
      uap: 'Wasmtime Sandbox (Fuel + Memory)',
      otherAgents: 'Node/Python Process',
      cloudChatbots: 'Cloud Functions'
    },
    {
      feature: 'Audit & Provenance',
      uap: 'Signed SHA-256 Hash Chain',
      otherAgents: 'Ephemeral Console Logs',
      cloudChatbots: 'Opaque Vendor Logs'
    },
    {
      feature: 'Emergency Stop',
      uap: 'Local Process & Egress Kill Switch',
      otherAgents: 'CTRL+C (Unsafe state)',
      cloudChatbots: 'Close Browser'
    }
  ];

  const verificationGates = [
    { name: 'test:contracts', desc: 'Validates JSON schemas, token accessibility, threat models, and scorecards.' },
    { name: 'test:security-baseline', desc: 'Verifies baseline isolation rules across Linux and Windows targets.' },
    { name: 'test:emergency-stop', desc: 'Ensures local emergency stop instantly halts all subroutines cleanly.' },
    { name: 'test:packaged-network', desc: 'Guarantees zero unauthorized outbound network packets during idle.' },
    { name: 'sbom:validate', desc: 'Ensures CycloneDX SBOM compliance and dependency signature verification.' }
  ];

  return (
    <section id="security" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 4rem' }}>
          <div className="badge badge-emerald" style={{ marginBottom: '1rem' }}>
            <Lock size={14} />
            <span>Security & Governance</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 800, marginBottom: '1rem' }}>
            Accountable by Design. Governed by Policy.
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            UAP provides measurable safety evidence, verified release gates, and strict WCAG 2.2 AA accessibility.
          </p>
        </div>

        {/* Governance Comparison Table */}
        <div className="glass-panel glass-panel-glow" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', marginBottom: '4rem', overflowX: 'auto' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={20} color="#10b981" />
            <span>Security Architecture Comparison</span>
          </h3>

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '700px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '0.85rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>SECURITY BOUNDARY</th>
                <th style={{ padding: '0.85rem', color: '#10b981', fontSize: '0.9rem', fontWeight: 700 }}>UNIVERSAL AGENT PLATFORM</th>
                <th style={{ padding: '0.85rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600 }}>Unscoped CLI Agents</th>
                <th style={{ padding: '0.85rem', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600 }}>Cloud Chatbots</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem 0.85rem', fontWeight: 600, fontSize: '0.9rem' }}>{row.feature}</td>
                  <td style={{ padding: '1rem 0.85rem', color: '#10b981', fontWeight: 600, fontSize: '0.9rem', background: 'rgba(16,185,129,0.04)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Check size={16} color="#10b981" />
                      <span>{row.uap}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem 0.85rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <X size={16} color="#f43f5e" />
                      <span>{row.otherAgents}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem 0.85rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    {row.cloudChatbots}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Verification Release Gates */}
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', textAlign: 'center' }}>
            Automated Release & Verification Gates (`npm run verify`)
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            {verificationGates.map((gate, idx) => (
              <div key={idx} className="glass-panel" style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#06b6d4', fontFamily: 'var(--font-mono)', marginBottom: '0.5rem' }}>
                  {gate.name}
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {gate.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
