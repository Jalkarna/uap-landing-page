# Universal Agent Platform (UAP) — Landing Page

Official production landing page for **Universal Agent Platform (UAP)**, a desktop-first, local-first operating layer for delegated digital work.

![UAP Landing Page](https://raw.githubusercontent.com/Jalkarna/uap-landing-page/main/public/favicon.svg)

## Overview

Universal Agent Platform (UAP) resolves user intent into the safest capable mix of models, connectors, execution environments, and approval gates; persists and resumes work; and returns inspectable results with provenance, cost, identity, data-routing, and reversibility evidence.

This web application showcases:
- **Zero Ambient Authority**: Deny-by-default execution policy engine.
- **Interactive Policy Simulator**: Real-time evaluation of `fs_read`, `net_egress`, `exec_shell`, and `wasm_memory` boundaries.
- **Live Task Execution Engine**: Interactive step-by-step state transition display with companion Ed25519 approval prompts.
- **Workspace Architecture Matrix**: Detailed breakdown of `crates/uap-core`, `crates/uap-plugin-host`, `crates/uap-store`, `apps/desktop`, and `apps/mobile`.
- **Security & Governance Gate Matrix**: Comparison with cloud chatbots & unscoped CLI agents, plus verified release gates.
- **WCAG 2.2 AA Accessibility & Inclusion**: Responsive, keyboard-navigable, high-contrast UI with dark/light mode toggle.

## Tech Stack

- **Framework**: React 19 + Vite 8
- **Icons**: Lucide React
- **Typography**: Plus Jakarta Sans, Inter, JetBrains Mono
- **Styling**: Modern CSS Design System with CSS Custom Properties, Glassmorphism, and HSL tokens.

## Development

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build production bundle
npm run build
```

## Related Repository

- [Jalkarna/UAP](https://github.com/Jalkarna/UAP) — Universal Agent Platform Monorepo
