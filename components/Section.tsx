import React from 'react';

interface SectionProps {
  id?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = "" }) => {
  return (
    <section id={id} className={`py-20 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-24 ${className}`}>
      <div className="mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-text mb-4 tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-muted text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
        <div className="h-1 w-20 bg-primary mx-auto mt-6 rounded-full" />
      </div>
      {children}
    </section>
  );
};