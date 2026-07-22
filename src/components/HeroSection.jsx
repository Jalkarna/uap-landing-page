import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Cpu, 
  Smartphone, 
  Database, 
  Play, 
  AlertTriangle, 
  CheckCircle2, 
  Terminal, 
  ArrowRight,
  RefreshCw,
  Power
} from 'lucide-react';

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState('execution');
  const [isEmergencyStopped, setIsEmergencyStopped] = useState(false);
  const [taskState, setTaskState] = useState('AWAITING_APPROVAL');

  const handleApprove = () => {
    setTaskState('EXECUTING');
    setTimeout(() => {
      setTaskState('COMPLETED');
    }, 1800);
  };

  const handleReset = () => {
    setIsEmergencyStopped(false);
    setTaskState('AWAITING_APPROVAL');
  };

  const handleEmergencyStop = () => {
    setIsEmergencyStopped(true);
    setTaskState('REVOKED');
  };

  return (
    <section style={{ position: 'relative', paddingTop: '4rem', paddingBottom: '6rem', overflow: 'hidden' }}>
      {/* Background Glows */}
      <div className="bg-orb" style={{ top: '-10%', left: '20%', width: '500px', height: '500px', background: 'rgba(16, 185, 129, 0.12)' }} />
      <div className="bg-orb" style={{ top: '20%', right: '15%', width: '450px', height: '450px', background: 'rgba(99, 102, 241, 0.1)' }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Release Pill */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div className="badge badge-emerald animate-float" style={{ boxShadow: '0 4px 15px rgba(16, 185, 129, 0.2)' }}>
            <ShieldCheck size={16} />
            <span>Local-First Operating Layer • Ed25519 Protected</span>
          </div>
        </div>

        {/* Main Headline */}
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 5vw, 4.25rem)', 
            fontWeight: 800, 
            letterSpacing: '-0.03em', 
            marginBottom: '1.25rem',
            lineHeight: 1.15
          }}>
            Delegated Digital Work with <br />
            <span className="gradient-text-emerald">Zero Ambient Authority</span>
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            color: 'var(--text-secondary)', 
            maxWidth: '720px', 
            margin: '0 auto 2rem',
            lineHeight: 1.6
          }}>
            Universal Agent Platform (UAP) is a desktop-first, local-first operating layer. 
            State intent, enforce strict Wasmtime capability sandboxes, sign high-risk actions via companion device, 
            and inspect cryptographic audit trails.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#install" className="btn btn-primary" style={{ padding: '0.85rem 1.75rem', fontSize: '1rem' }}>
              <span>Install UAP Workspace</span>
              <ArrowRight size={18} />
            </a>
            <a href="#simulator" className="btn btn-secondary" style={{ padding: '0.85rem 1.75rem', fontSize: '1rem' }}>
              <Terminal size={18} />
              <span>Test Policy Simulator</span>
            </a>
          </div>
        </div>

        {/* Interactive Desktop Control Surface Preview */}
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          <div className="glass-panel glass-panel-glow" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            
            {/* Window Titlebar */}
            <div style={{
              background: 'rgba(10, 15, 26, 0.9)',
              padding: '0.75rem 1.25rem',
              borderBottom: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444', display: 'inline-block' }}></span>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }}></span>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '0.5rem', fontFamily: 'var(--font-mono)' }}>
                  uap-desktop v0.1.0 • [local-sqlite-encrypted]
                </span>
              </div>

              {/* Status Indicator */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {isEmergencyStopped ? (
                  <span className="badge" style={{ background: 'rgba(244,63,94,0.15)', color: '#f43f5e', borderColor: 'rgba(244,63,94,0.3)' }}>
                    <AlertTriangle size={14} /> EMERGENCY STOP ACTIVE
                  </span>
                ) : (
                  <span className="badge badge-emerald">
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
                    Rust Core: Active (0 Egress Leaks)
                  </span>
                )}
                
                <button 
                  onClick={isEmergencyStopped ? handleReset : handleEmergencyStop}
                  className="btn"
                  style={{
                    padding: '0.35rem 0.75rem',
                    fontSize: '0.75rem',
                    background: isEmergencyStopped ? 'rgba(16, 185, 129, 0.15)' : 'rgba(244, 63, 94, 0.15)',
                    color: isEmergencyStopped ? '#10b981' : '#f43f5e',
                    border: `1px solid ${isEmergencyStopped ? 'rgba(16, 185, 129, 0.3)' : 'rgba(244, 63, 94, 0.3)'}`
                  }}
                >
                  <Power size={14} />
                  {isEmergencyStopped ? 'Reset Core' : 'Emergency Stop'}
                </button>
              </div>
            </div>

            {/* Sub-header Controls / Tabs */}
            <div style={{
              background: 'rgba(15, 23, 42, 0.6)',
              padding: '0.5rem 1.25rem',
              borderBottom: '1px solid var(--border-color)',
              display: 'flex',
              gap: '1rem'
            }}>
              <button 
                onClick={() => setActiveTab('execution')}
                style={{
                  background: activeTab === 'execution' ? 'var(--bg-elevated)' : 'transparent',
                  color: activeTab === 'execution' ? '#ffffff' : 'var(--text-secondary)',
                  border: '1px solid',
                  borderColor: activeTab === 'execution' ? 'var(--border-highlight)' : 'transparent',
                  padding: '0.4rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontWeight: 500
                }}
              >
                <Play size={15} /> Task Execution & Approval
              </button>

              <button 
                onClick={() => setActiveTab('sandbox')}
                style={{
                  background: activeTab === 'sandbox' ? 'var(--bg-elevated)' : 'transparent',
                  color: activeTab === 'sandbox' ? '#ffffff' : 'var(--text-secondary)',
                  border: '1px solid',
                  borderColor: activeTab === 'sandbox' ? 'var(--border-highlight)' : 'transparent',
                  padding: '0.4rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontWeight: 500
                }}
              >
                <Cpu size={15} /> Wasmtime Capability Sandbox
              </button>

              <button 
                onClick={() => setActiveTab('store')}
                style={{
                  background: activeTab === 'store' ? 'var(--bg-elevated)' : 'transparent',
                  color: activeTab === 'store' ? '#ffffff' : 'var(--text-secondary)',
                  border: '1px solid',
                  borderColor: activeTab === 'store' ? 'var(--border-highlight)' : 'transparent',
                  padding: '0.4rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontWeight: 500
                }}
              >
                <Database size={15} /> SQLCipher Provenance Audit
              </button>
            </div>

            {/* Window Content Body */}
            <div style={{ padding: '1.75rem', minHeight: '340px' }}>
              {isEmergencyStopped ? (
                <div style={{
                  textAlign: 'center',
                  padding: '3rem 1rem',
                  background: 'rgba(244, 63, 94, 0.05)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid rgba(244, 63, 94, 0.2)'
                }}>
                  <AlertTriangle size={48} color="#f43f5e" style={{ marginBottom: '1rem' }} />
                  <h3 style={{ color: '#f43f5e', marginBottom: '0.5rem' }}>Local Emergency Stop Invoked</h3>
                  <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 1.5rem', fontSize: '0.9rem' }}>
                    All active Wasmtime instances killed. Pending network egress blocked. SQLCipher write locks engaged. 
                    Zero un-audited state was committed.
                  </p>
                  <button onClick={handleReset} className="btn btn-secondary" style={{ fontSize: '0.85rem' }}>
                    <RefreshCw size={14} /> Resume Safe Local Operation
                  </button>
                </div>
              ) : (
                <>
                  {activeTab === 'execution' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem' }}>
                      {/* Left side: Task progress */}
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                            TASK-7821 • Financial Report Consolidation
                          </span>
                          <span className="badge badge-amber" style={{ fontSize: '0.75rem' }}>
                            {taskState === 'AWAITING_APPROVAL' && 'Awaiting Ed25519 Mobile Sign'}
                            {taskState === 'EXECUTING' && 'Executing under Sandbox'}
                            {taskState === 'COMPLETED' && 'Verified & Committed'}
                          </span>
                        </div>

                        {/* Workflow Steps */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          <div className="glass-panel" style={{ padding: '0.85rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderColor: 'rgba(16,185,129,0.3)' }}>
                            <CheckCircle2 size={18} color="#10b981" />
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>1. Read local financial CSV</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Scoped read via `crates/uap-local` • Path: ./data/Q2_2026.csv</div>
                            </div>
                            <span style={{ fontSize: '0.75rem', color: '#10b981', fontFamily: 'var(--font-mono)' }}>0ms • ALLOWED</span>
                          </div>

                          <div className="glass-panel" style={{ padding: '0.85rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderColor: 'rgba(16,185,129,0.3)' }}>
                            <CheckCircle2 size={18} color="#10b981" />
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>2. Query local Ollama adapter</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Loopback-only `http://127.0.0.1:11434` • Zero cloud telemetry</div>
                            </div>
                            <span style={{ fontSize: '0.75rem', color: '#10b981', fontFamily: 'var(--font-mono)' }}>210ms • ALLOWED</span>
                          </div>

                          <div className="glass-panel" style={{ 
                            padding: '0.85rem 1rem', 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '0.75rem', 
                            borderColor: taskState === 'COMPLETED' ? 'rgba(16,185,129,0.3)' : 'rgba(245,158,11,0.4)',
                            background: taskState === 'COMPLETED' ? 'var(--bg-card)' : 'rgba(245,158,11,0.05)'
                          }}>
                            <Lock size={18} color={taskState === 'COMPLETED' ? '#10b981' : '#f59e0b'} />
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>3. Commit high-risk external sync</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Destination: https://vault.company.internal • Requires Ed25519 signature</div>
                            </div>
                            <span style={{ fontSize: '0.75rem', color: taskState === 'COMPLETED' ? '#10b981' : '#f59e0b', fontFamily: 'var(--font-mono)' }}>
                              {taskState === 'COMPLETED' ? 'SIGNED & EXECUTED' : 'GATE HELD'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right side: Mobile companion approval mock */}
                      <div className="glass-panel" style={{
                        padding: '1.25rem',
                        background: 'rgba(10, 15, 26, 0.8)',
                        borderRadius: 'var(--radius-md)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        border: '1px solid rgba(245,158,11,0.3)'
                      }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                            <Smartphone size={18} color="#f59e0b" />
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>Companion Approval</span>
                          </div>
                          
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                            Action requires cryptographic verification from trusted paired device:
                          </p>

                          <div className="code-block" style={{ fontSize: '0.725rem', padding: '0.6rem', marginBottom: '1rem', background: '#090d16' }}>
                            <div style={{ color: '#94a3b8' }}>Payload Hash: 0x9f78e8...</div>
                            <div style={{ color: '#10b981' }}>Egress Boundary: MATCHED</div>
                            <div style={{ color: '#f59e0b' }}>Revocable: YES</div>
                          </div>
                        </div>

                        {taskState === 'AWAITING_APPROVAL' ? (
                          <button 
                            onClick={handleApprove}
                            className="btn btn-primary"
                            style={{ width: '100%', fontSize: '0.85rem', padding: '0.6rem' }}
                          >
                            <ShieldCheck size={16} /> Sign Ed25519 Approval
                          </button>
                        ) : taskState === 'EXECUTING' ? (
                          <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#10b981', padding: '0.5rem' }}>
                            <RefreshCw size={16} className="animate-spin" style={{ display: 'inline', marginRight: '0.4rem' }} />
                            Verifying signature & executing...
                          </div>
                        ) : (
                          <div style={{ textAlign: 'center', color: '#10b981', fontWeight: 600, fontSize: '0.85rem', padding: '0.5rem' }}>
                            ✓ Action Authorized & Executed
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === 'sandbox' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
                      <div className="glass-panel" style={{ padding: '1.25rem' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Wasmtime Fuel Constraint</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#10b981', fontFamily: 'var(--font-mono)' }}>50,000,000 / 100M</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Deny-by-default execution fuel metering active</div>
                      </div>

                      <div className="glass-panel" style={{ padding: '1.25rem' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Allocated Sandbox Memory</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#06b6d4', fontFamily: 'var(--font-mono)' }}>64 MB Max</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Strict linear memory isolation bound</div>
                      </div>

                      <div className="glass-panel" style={{ padding: '1.25rem' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Quarantine Mode</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#6366f1', fontFamily: 'var(--font-mono)' }}>ENABLED</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Zero persistent side-effects outside store</div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'store' && (
                    <div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem', fontFamily: 'var(--font-mono)' }}>
                        SQLCipher Encrypted Audit Trail Log (SHA-256 Chain)
                      </div>
                      <div className="code-block" style={{ fontSize: '0.8rem', lineHeight: 1.7 }}>
                        <div><span style={{ color: '#64748b' }}>[16:52:10]</span> <span style={{ color: '#10b981' }}>INIT</span> uap-core runtime bootstrap complete (SQLCipher 256-bit AES)</div>
                        <div><span style={{ color: '#64748b' }}>[16:52:12]</span> <span style={{ color: '#06b6d4' }}>CAPABILITY</span> Scoped local read granted for: ./data/Q2_2026.csv</div>
                        <div><span style={{ color: '#64748b' }}>[16:52:14]</span> <span style={{ color: '#6366f1' }}>OLLAMA</span> Local generation request dispatched to 127.0.0.1:11434</div>
                        <div><span style={{ color: '#64748b' }}>[16:52:18]</span> <span style={{ color: '#f59e0b' }}>POLICY_GATE</span> High-risk network egress held pending companion signature</div>
                        <div><span style={{ color: '#64748b' }}>[16:52:22]</span> <span style={{ color: '#10b981' }}>VERIFIED</span> Ed25519 signature valid (PubKey: 0xa4b7...e92)</div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
