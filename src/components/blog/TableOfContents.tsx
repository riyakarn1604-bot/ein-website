import React, { useState, useEffect } from 'react';


interface TableOfContentsProps {
  headings: { id: string; title: string; level: number }[];
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ headings }) => {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '0px 0px -80% 0px' }
    );

    headings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [headings]);

  if (!headings || headings.length === 0) return null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-border dark:border-gray-700 shadow-soft sticky top-28">
      <h3 className="font-bold text-brand-navy dark:text-white text-lg mb-4">Table of Contents</h3>
      <nav className="space-y-1">
        {headings.map((heading) => (
          <a
            key={heading.id}
            href={`#${heading.id}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth' });
              setActiveId(heading.id);
            }}
            className={`block py-1.5 text-sm transition-colors duration-200 ${
              heading.level === 3 ? 'ml-4' : ''
            } ${
              activeId === heading.id
                ? 'text-brand-primary font-bold'
                : 'text-brand-body dark:text-gray-400 hover:text-brand-primary'
            }`}
          >
            {heading.title}
          </a>
        ))}
      </nav>
    </div>
  );
};
