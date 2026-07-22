import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Cpu, 
  Database, 
  Smartphone, 
  Activity, 
  Sliders, 
  EyeOff,
  Server
} from 'lucide-react';

export default function PillarsSection() {
  const pillars = [
    {
      icon: Lock,
      color: '#10b981',
      title: 'Zero Ambient Authority',
      description: 'No background capability inheritance. Every file access, network call, or system command must be explicitly declared and capability-bound by the policy engine.',
      badge: 'crates/uap-core'
    },
    {
      icon: Cpu,
      color: '#06b6d4',
      title: 'Deny-by-Default Wasm Isolation',
      description: 'Plugins execute inside sandboxed Wasmtime hosts with hard limits on fuel, memory, execution duration, and isolated local storage.',
      badge: 'crates/uap-plugin-host'
    },
    {
      icon: Smartphone,
      color: '#6366f1',
      title: 'Ed25519 Mobile Companion Signing',
      description: 'High-risk side effects trigger cryptographic approval requests sent to your paired mobile companion app with touch confirmation.',
      badge: 'apps/mobile'
    },
    {
      icon: Database,
      color: '#f59e0b',
      title: 'Encrypted SQLCipher Persistence',
      description: 'Restart-safe local state, active agent memory, and task execution history are encrypted on disk with 256-bit AES SQLCipher.',
      badge: 'crates/uap-store'
    },
    {
      icon: Server,
      color: '#ec4899',
      title: 'Loopback-Only Ollama Integration',
      description: 'Local model inference runs via strict loopback 127.0.0.1 discovery and generation adapters, eliminating ambient cloud telemetry.',
      badge: 'crates/uap-ollama'
    },
    {
      icon: Activity,
      color: '#f43f5e',
      title: 'Instant Local Emergency Stop',
      description: 'One-click emergency stop instantly kills active Wasm runtimes, blocks egress sockets, and revokes transient tokens without data loss.',
      badge: 'uap-runtime'
    }
  ];

  return (
    <section id="pillars" style={{ padding: '6rem 0', position: 'relative', background: 'rgba(15, 23, 42, 0.4)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 4rem' }}>
          <div className="badge badge-indigo" style={{ marginBottom: '1rem' }}>
            <Sliders size={14} />
            <span>Architectural Foundations</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 800, marginBottom: '1rem' }}>
            Built for Total Autonomy and Total User Control
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            UAP replaces uncontrolled cloud AI scripts with a local-first, policy-governed operating system where trust is visible and state is never ambiguous.
          </p>
        </div>

        {/* Pillars Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '1.75rem'
        }}>
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={idx} 
                className="glass-panel card-interactive" 
                style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: 'var(--radius-md)',
                      background: `${pillar.color}15`,
                      border: `1px solid ${pillar.color}30`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Icon size={24} color={pillar.color} />
                    </div>
                    <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                    {pillar.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    {pillar.description}
                  </p>
                </div>

                <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: pillar.color, fontWeight: 600 }}>
                  <ShieldCheck size={14} />
                  <span>Governed Policy Rule Active</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
