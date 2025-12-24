import React, { useState } from 'react';
import { Section } from './Section';
import { FileCode, Terminal, Layers } from 'lucide-react';
import { CODE_FILES } from '../constants';

export const CodeWalkthrough: React.FC = () => {
  const [activeFile, setActiveFile] = useState(CODE_FILES[0]);

  return (
    <Section id="implementation" title="Implementation Details" subtitle="Explore the core Python modules driving the Graph Neural Network pipeline.">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-slate-700 rounded-xl overflow-hidden bg-[#0d1117] shadow-2xl">
        
        {/* Sidebar */}
        <div className="lg:col-span-3 bg-surface border-r border-slate-700 flex flex-col">
          <div className="p-4 text-xs font-bold text-muted uppercase tracking-wider border-b border-slate-700">
            Explorer
          </div>
          <div className="flex-1 overflow-y-auto py-2">
            {CODE_FILES.map(file => (
              <button
                key={file.name}
                onClick={() => setActiveFile(file)}
                className={`w-full text-left px-4 py-3 flex items-center gap-3 text-sm transition-colors ${activeFile.name === file.name ? 'bg-primary/10 text-primary border-l-2 border-primary' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border-l-2 border-transparent'}`}
              >
                <FileCode size={16} />
                <span className="font-mono">{file.name}</span>
              </button>
            ))}
          </div>
          <div className="p-4 border-t border-slate-700 bg-background/50">
            <h4 className="text-xs font-semibold text-text mb-2 flex items-center gap-2">
               <Terminal size={12} /> Run Context
            </h4>
            <div className="text-xs text-muted font-mono bg-black/30 p-2 rounded">
              $ python3 {activeFile.name}
            </div>
          </div>
        </div>

        {/* Code Editor Area */}
        <div className="lg:col-span-9 flex flex-col min-h-[500px]">
          {/* Tabs */}
          <div className="flex items-center bg-[#0d1117] border-b border-slate-700 overflow-x-auto">
            <div className="px-4 py-3 text-sm text-text bg-surface border-t-2 border-primary font-medium flex items-center gap-2">
              <span className="text-blue-400">TS</span> {activeFile.name}
            </div>
          </div>

          {/* Code Content */}
          <div className="flex-1 p-6 overflow-auto font-mono text-sm relative group">
             {/* Simple Syntax Highlighting Simulation via color classes could go here, 
                 but for raw text content we'll stick to a clean look */}
             <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="px-2 py-1 text-xs bg-slate-800 text-slate-300 rounded border border-slate-700">
                  {activeFile.language}
                </span>
             </div>
             <p className="text-muted mb-6 italic border-b border-slate-800 pb-4">
               # {activeFile.description}
             </p>
             <pre className="text-slate-300 leading-relaxed whitespace-pre-wrap">
               {activeFile.content}
             </pre>
          </div>
        </div>
      </div>
      
      {/* Architecture Diagram (Simplified) */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <ArchitectureCard 
          title="Data Ingestion" 
          desc="Elliptic Dataset (Nodes/Edges)" 
          icon={<DatabaseIcon />}
        />
        <div className="hidden md:flex items-center justify-center text-slate-600">
          <ArrowIcon />
        </div>
        <ArchitectureCard 
          title="Graph Autoencoder" 
          desc="GraphSAGE + Edge Decoder" 
          icon={<Layers size={32} className="text-primary" />}
          highlight
        />
        <div className="hidden md:flex items-center justify-center text-slate-600">
          <ArrowIcon />
        </div>
        <ArchitectureCard 
          title="Anomaly Detection" 
          desc="Reconstruction Error Analysis" 
          icon={<AlertIcon />}
        />
      </div>
    </Section>
  );
};

const ArchitectureCard = ({ title, desc, icon, highlight = false }: any) => (
  <div className={`p-6 rounded-xl border ${highlight ? 'bg-primary/5 border-primary/30' : 'bg-surface border-slate-700'} flex flex-col items-center justify-center gap-4`}>
    <div className={`p-3 rounded-full ${highlight ? 'bg-primary/20' : 'bg-slate-800'}`}>
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-text">{title}</h4>
      <p className="text-sm text-muted">{desc}</p>
    </div>
  </div>
);

const DatabaseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-secondary">
    <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
  </svg>
);

const AlertIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
    <line x1="12" y1="9" x2="12" y2="13"></line>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const ArrowIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);
