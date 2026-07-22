import React from 'react';
import { ShieldCheck } from 'lucide-react';

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border-color)',
      padding: '4rem 0 2rem',
      background: 'var(--bg-primary)',
      color: 'var(--text-secondary)'
    }}>
      <div className="container">
        
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '3.5rem' }}>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <ShieldCheck size={20} color="#ffffff" />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.2rem', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
                Universal Agent Platform
              </span>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, maxWidth: '340px' }}>
              A desktop-first, local-first operating layer for delegated digital work under zero ambient authority.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
              Platform
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
              <li><a href="#pillars" style={{ color: 'inherit', textDecoration: 'none' }}>Architecture</a></li>
              <li><a href="#simulator" style={{ color: 'inherit', textDecoration: 'none' }}>Policy Simulator</a></li>
              <li><a href="#architecture" style={{ color: 'inherit', textDecoration: 'none' }}>Workspace Modules</a></li>
              <li><a href="#security" style={{ color: 'inherit', textDecoration: 'none' }}>Governance & Gates</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
              Crates & Core
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>
              <li><span style={{ color: 'var(--text-muted)' }}>crates/uap-core</span></li>
              <li><span style={{ color: 'var(--text-muted)' }}>crates/uap-plugin-host</span></li>
              <li><span style={{ color: 'var(--text-muted)' }}>crates/uap-store</span></li>
              <li><span style={{ color: 'var(--text-muted)' }}>crates/uap-ollama</span></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
              Community
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
              <li>
                <a href="https://github.com/Jalkarna/UAP" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <GithubIcon size={16} /> GitHub Repository
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.85rem',
          color: 'var(--text-muted)'
        }}>
          <div>© {new Date().getFullYear()} Universal Agent Platform (UAP). Open-source & local-first.</div>
          <div>WCAG 2.2 AA Compliant • Governed Security Baseline</div>
        </div>

      </div>
    </footer>
  );
}
