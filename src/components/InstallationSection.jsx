import React, { useState } from 'react';
import { Terminal, Copy, Check, Download, ExternalLink, ShieldCheck } from 'lucide-react';

export default function InstallationSection() {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const commands = [
    {
      title: 'Clone & Start Development Server',
      cmd: 'git clone https://github.com/Jalkarna/UAP.git\ncd UAP\nnpm install\nnpm run dev'
    },
    {
      title: 'Run Governance & Security Verification',
      cmd: 'npm run verify'
    },
    {
      title: 'Launch Desktop GUI (Tauri)',
      cmd: 'npm run tauri:dev -w @uap/desktop'
    },
    {
      title: 'Build Unsigned Local Linux/Windows Bundle',
      cmd: 'npm run tauri:build -w @uap/desktop'
    }
  ];

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section id="install" style={{ padding: '6rem 0', background: 'rgba(15, 23, 42, 0.4)', position: 'relative' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 4rem' }}>
          <div className="badge badge-emerald" style={{ marginBottom: '1rem' }}>
            <Download size={14} />
            <span>Developer Quickstart</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 800, marginBottom: '1rem' }}>
            Get Started with UAP Workspace
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            Available for Linux and Windows. Fully open-source monorepo under governed local policies.
          </p>
        </div>

        {/* Command Cards Grid */}
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '1.5rem' }}>
          {commands.map((c, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>{c.title}</span>
                <button
                  onClick={() => copyToClipboard(c.cmd, idx)}
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-secondary)',
                    padding: '0.35rem 0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.75rem'
                  }}
                >
                  {copiedIndex === idx ? (
                    <>
                      <Check size={14} color="#10b981" />
                      <span style={{ color: '#10b981' }}>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="code-block" style={{ fontSize: '0.825rem', margin: 0 }}>
                <code>{c.cmd}</code>
              </pre>
            </div>
          ))}
        </div>

        {/* Repository Link Footer Box */}
        <div className="glass-panel glass-panel-glow" style={{ maxWidth: '900px', margin: '3rem auto 0', padding: '2rem', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
          <ShieldCheck size={40} color="#10b981" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            Explore the Source Code on GitHub
          </h3>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 1.5rem', fontSize: '0.95rem' }}>
            Inspect threat models, architecture decision records (`docs/adr`), and localized rendering verification pipelines.
          </p>
          <a
            href="https://github.com/Jalkarna/UAP"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ padding: '0.75rem 1.75rem', fontSize: '1rem' }}
          >
            <span>View Jalkarna/UAP Repository</span>
            <ExternalLink size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}
