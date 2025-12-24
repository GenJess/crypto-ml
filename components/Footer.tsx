import React from 'react';
import { Github, Linkedin, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-slate-800 bg-[#0b1120]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold text-text mb-1">CryptoGraphGuard</h3>
          <p className="text-sm text-slate-500">Blockchain Fraud Detection Research Project &copy; 2025</p>
        </div>
        
        <div className="flex gap-6">
          <SocialLink href="#" icon={<Github size={20} />} label="GitHub" />
          <SocialLink href="#" icon={<Linkedin size={20} />} label="LinkedIn" />
          <SocialLink href="#" icon={<ExternalLink size={20} />} label="Portfolio" />
        </div>
      </div>
    </footer>
  );
};

const SocialLink = ({ href, icon, label }: any) => (
  <a 
    href={href}
    className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2 text-sm"
  >
    {icon}
    <span className="hidden md:inline">{label}</span>
  </a>
);