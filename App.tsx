import React from 'react';
import { Hero } from './components/Hero';
import { Inspiration } from './components/Inspiration';
import { CodeWalkthrough } from './components/CodeWalkthrough';
import { Simulation } from './components/Simulation';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-text selection:bg-primary/30">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-lg tracking-tight flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            CryptoGraphGuard
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#inspiration" className="hover:text-text transition-colors">Inspiration</a>
            <a href="#demo" className="hover:text-text transition-colors">Simulation</a>
            <a href="#implementation" className="hover:text-text transition-colors">Implementation</a>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        <Hero />
        <Inspiration />
        <div className="bg-gradient-to-b from-background to-surface">
           <Simulation />
        </div>
        <CodeWalkthrough />
      </main>

      <Footer />
    </div>
  );
};

export default App;