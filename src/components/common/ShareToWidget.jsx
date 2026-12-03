import React from 'react';

/**
 * Reusable FindMeWidget / Social Links Component
 * Menampilkan seksi 'Find me' dengan tautan Instagram dan TikTok resmi Pertamina RU Dumai.
 */
export default function ShareToWidget({ title = 'Find me' }) {
  const socialLinks = [
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/pertaminaru2',
      title: 'Instagram @pertaminaru2',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@pertaminaru2_',
      title: 'TikTok @pertaminaru2_',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.97v7.69c-.01 1.91-.6 3.84-1.78 5.34-2.04 2.64-5.49 3.9-8.79 3.2-3.17-.67-5.83-3.1-6.66-6.23-.97-3.66.45-7.66 3.51-9.76 1.74-1.19 3.86-1.67 5.92-1.39v4.14c-1.07-.3-2.24-.22-3.23.28-1.45.72-2.39 2.22-2.37 3.85.02 1.68 1.05 3.2 2.58 3.83 1.51.62 3.32.39 4.58-.62.88-.71 1.39-1.8 1.38-2.93V.02z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full pb-6 border-b border-slate-200">
      <h3 className="text-base font-bold text-slate-900 tracking-tight mb-3">
        {title}
      </h3>
      <div className="flex items-center gap-3">
        {socialLinks.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            title={item.title}
            aria-label={item.title}
            className="w-9 h-9 rounded-full border border-slate-300 text-slate-700 hover:text-white hover:bg-slate-900 hover:border-slate-900 flex items-center justify-center transition-all duration-200"
          >
            {item.icon}
          </a>
        ))}
      </div>
    </div>
  );
}
