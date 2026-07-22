import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PillarsSection from './components/PillarsSection';
import PolicySimulator from './components/PolicySimulator';
import ArchitectureMatrix from './components/ArchitectureMatrix';
import SecurityGovernance from './components/SecurityGovernance';
import InstallationSection from './components/InstallationSection';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main style={{ flex: 1 }}>
        <HeroSection />
        <PillarsSection />
        <PolicySimulator />
        <ArchitectureMatrix />
        <SecurityGovernance />
        <InstallationSection />
      </main>
      <Footer />
    </div>
  );
}
