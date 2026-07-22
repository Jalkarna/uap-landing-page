import React, { useState } from 'react';
import { Layers, Cpu, Box, HardDrive, Smartphone, Monitor, Code, Check } from 'lucide-react';

export default function ArchitectureMatrix() {
  const [activeItem, setActiveItem] = useState('uap-core');

  const components = [
    {
      id: 'uap-core',
      name: 'crates/uap-core',
      type: 'Rust Core Module',
      icon: Cpu,
      color: '#10b981',
      tagline: 'Policy, identity, task lifecycle, audit, approval, and safety contracts.',
      details: [
        'Pure Rust implementation with zero external ambient dependencies',
        'Strict policy engine enforcing capability token validations',
        'Ed25519 payload hashing and signature verification pipelines',
        'Deterministic lifecycle state machine (Draft -> Pending -> Executed -> Audited)'
      ],
      codeSnippet: `pub struct CapabilityToken {
    pub scope: CapabilityScope,
    pub expires_at: u64,
    pub signature: Ed25519Signature,
}

impl PolicyEngine {
    pub fn verify_action(&self, action: &TaskAction) -> Result<Decision, PolicyError>;
}`
    },
    {
      id: 'uap-plugin-host',
      name: 'crates/uap-plugin-host',
      type: 'Wasmtime Sandbox',
      icon: Box,
      color: '#06b6d4',
      tagline: 'Deny-by-default Wasmtime host with fuel, memory, and quarantine controls.',
      details: [
        'Isolated WebAssembly sandbox environment for third-party extensions',
        'Explicit memory limits (default 64MB) preventing memory exhaustion attacks',
        'Fuel metering enforcing computational timeouts and loop limits',
        'Quarantine mode isolating unverified external modules'
      ],
      codeSnippet: `pub struct PluginHostConfig {
    pub max_fuel: u64,
    pub max_memory_bytes: usize,
    pub allow_network: bool,
}

let mut store = Store::new(&engine, PluginState::new());
store.set_fuel(50_000_000)?;`
    },
    {
      id: 'uap-store',
      name: 'crates/uap-store',
      type: 'SQLCipher Ledger',
      icon: HardDrive,
      color: '#f59e0b',
      tagline: 'Restart-safe SQLCipher state store and encrypted backup boundary.',
      details: [
        '256-bit AES encrypted local state database',
        'Cryptographic hash-chaining of task provenance entries',
        'Zero cleartext persistence of sensitive keys or auth tokens',
        'Atomic local checkpointing and crash recovery guarantees'
      ],
      codeSnippet: `CREATE TABLE audit_log (
    id TEXT PRIMARY KEY,
    timestamp INTEGER NOT NULL,
    action_type TEXT NOT NULL,
    payload_hash TEXT NOT NULL,
    signature_proof BLOB NOT NULL
);`
    },
    {
      id: 'apps-desktop',
      name: 'apps/desktop',
      type: 'Tauri & React GUI',
      icon: Monitor,
      color: '#6366f1',
      tagline: 'Responsive React control surface and Tauri-ready desktop client.',
      details: [
        'Modern, calm, and protective desktop interface',
        'IPC communication with Rust core via typed IPC commands',
        'WCAG 2.2 AA compliant typography, contrast, and screen-reader support',
        'Local resource consumption meters and emergency stop trigger'
      ],
      codeSnippet: `import { invoke } from '@tauri-apps/api/tauri';

export async function submitTaskIntent(intent: TaskIntent) {
  return await invoke<TaskResponse>('submit_task_intent', { intent });
}`
    },
    {
      id: 'apps-mobile',
      name: 'apps/mobile',
      type: 'PWA Companion',
      icon: Smartphone,
      color: '#ec4899',
      tagline: 'Installable companion PWA with Ed25519 signing and encrypted reference state.',
      details: [
        'Secure local device pairing via QR code exchange',
        'Hardware-backed Ed25519 keypair generation and storage',
        'Instant push-notification confirmation prompts for high-risk actions',
        'Offline sign-and-queue capabilities'
      ],
      codeSnippet: `export async function signApprovalRequest(payloadHash: Uint8Array): Promise<Ed25519Signature> {
  const keyPair = await getDeviceKeyPair();
  return ed25519.sign(payloadHash, keyPair.privateKey);
}`
    }
  ];

  const current = components.find(c => c.id === activeItem) || components[0];
  const IconComponent = current.icon;

  return (
    <section id="architecture" style={{ padding: '6rem 0', background: 'rgba(15, 23, 42, 0.4)', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem' }}>
          <div className="badge badge-emerald" style={{ marginBottom: '1rem' }}>
            <Layers size={14} />
            <span>Workspace Architecture</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 800, marginBottom: '1rem' }}>
            Modular Monorepo for Delegated Work
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            Explore how Rust crates, Tauri desktop layers, mobile companion clients, and SDKs fit together seamlessly.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '2rem' }}>
          
          {/* Item Selector List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {components.map(item => {
              const ItemIcon = item.icon;
              const isSelected = activeItem === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveItem(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '1rem 1.25rem',
                    borderRadius: 'var(--radius-md)',
                    background: isSelected ? 'var(--bg-elevated)' : 'var(--bg-card)',
                    border: '1px solid',
                    borderColor: isSelected ? item.color : 'var(--border-color)',
                    color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  <ItemIcon size={20} color={isSelected ? item.color : 'var(--text-muted)'} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.type}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed View Card */}
          <div className="glass-panel glass-panel-glow" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-md)',
                background: `${current.color}15`,
                border: `1px solid ${current.color}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <IconComponent size={24} color={current.color} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 700 }}>{current.name}</h3>
                <span className="badge" style={{ background: `${current.color}15`, color: current.color, borderColor: `${current.color}30`, fontSize: '0.75rem' }}>
                  {current.type}
                </span>
              </div>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '1.5rem' }}>
              {current.tagline}
            </p>

            <div style={{ marginBottom: '1.75rem' }}>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                Key Capabilities
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {current.details.map((detail, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.925rem', color: 'var(--text-primary)' }}>
                    <Check size={16} color={current.color} style={{ marginTop: '3px', flexShrink: 0 }} />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                Core Contract Code
              </h4>
              <pre className="code-block" style={{ fontSize: '0.825rem', color: '#e2e8f0', background: '#050811' }}>
                <code>{current.codeSnippet}</code>
              </pre>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
