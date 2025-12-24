import React from 'react';
import { ShieldCheck, Network, Cpu, ArrowRight } from 'lucide-react';
import { PROJECT_TITLE, PROJECT_SUBTITLE, PROJECT_DESC } from '../constants';

export const Hero: React.FC = () => {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-surface">
      {/* Abstract Background Grid */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none"></div>
      
      {/* Animated Gradient Orb */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px]"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-slate-700 text-sm text-primary font-medium mb-6">
          <ShieldCheck size={16} />
          <span>Blockchain Security Research</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-text via-slate-200 to-slate-400 mb-6 tracking-tight">
          {PROJECT_TITLE}
        </h1>
        
        <h2 className="text-xl md:text-2xl text-muted mb-8 max-w-3xl mx-auto font-light">
          {PROJECT_SUBTITLE}
        </h2>
        
        <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          {PROJECT_DESC}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#demo" className="px-8 py-4 bg-primary hover:bg-indigo-500 text-white rounded-lg font-semibold transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2">
            View Live Simulation
            <Network size={20} />
          </a>
          <a href="#implementation" className="px-8 py-4 bg-surface hover:bg-slate-700 border border-slate-700 text-text rounded-lg font-medium transition-all flex items-center gap-2">
            Explore Code
            <Cpu size={20} />
          </a>
        </div>
      </div>
    </div>
  );
};