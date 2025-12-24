import React from 'react';
import { Section } from './Section';
import { Building2, BrainCircuit, Search, Database } from 'lucide-react';

export const Inspiration: React.FC = () => {
  const cases = [
    {
      company: "Grab (2023)",
      title: "GraphBEAN: Unsupervised Fraud Detection",
      icon: <NetworkIcon />,
      desc: "Models user-merchant transactions as a bipartite graph. Uses a graph autoencoder to detect anomalies without labels by measuring reconstruction error.",
      tags: ["GNN", "Autoencoder", "Unsupervised"]
    },
    {
      company: "Grab (2024)",
      title: "LLM-Powered Data Classification",
      icon: <BrainCircuit className="text-secondary" size={32} />,
      desc: "Leverages Large Language Models to classify data entities and internalize policy rules, replacing tedious manual metadata tagging pipelines.",
      tags: ["LLM", "NLP", "Automation"]
    },
    {
      company: "Capital One (2023)",
      title: "ML for Anti-Money Laundering",
      icon: <Building2 className="text-accent" size={32} />,
      desc: "Uses Random Forests over hundreds of engineered features. Highlights the importance of domain expertise and explainability in financial compliance.",
      tags: ["Random Forest", "Feature Engineering", "AML"]
    }
  ];

  return (
    <Section id="inspiration" title="Industry Inspiration" subtitle="Our approach synthesizes proven techniques from major fintech and tech leaders.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cases.map((item, idx) => (
          <div key={idx} className="bg-surface border border-slate-700/50 p-8 rounded-xl hover:border-primary/50 transition-colors group">
            <div className="mb-6 p-4 bg-background rounded-lg w-fit group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <div className="text-sm font-bold text-muted uppercase tracking-wider mb-2">{item.company}</div>
            <h3 className="text-xl font-bold text-text mb-3">{item.title}</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              {item.desc}
            </p>
            <div className="flex flex-wrap gap-2">
              {item.tags.map(tag => (
                <span key={tag} className="px-3 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

const NetworkIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
    <circle cx="12" cy="12" r="3" />
    <path d="M6 6l3.5 3.5" />
    <path d="M18 6l-3.5 3.5" />
    <path d="M6 18l3.5-3.5" />
    <path d="M18 18l-3.5-3.5" />
  </svg>
);