import React from 'react';

/**
 * Reusable 2-Column Detail Layout
 * Kolom Kiri: Konten Utama / Artikel Detail (lg:col-span-8)
 * Kolom Kanan: Sidebar Widget dengan garis pemisah vertikal tipis (lg:col-span-4)
 * Meniru persis layout clean berita & artikel pada gambar referensi.
 *
 * @param {React.ReactNode} children - Konten utama (kolom kiri)
 * @param {React.ReactNode} sidebar - Widget sidebar (kolom kanan)
 * @param {string} [className] - Kelas tambahan
 */
export default function DetailLayout({ sidebar, children, content, className = '' }) {
  return (
    <main className={`w-full bg-white py-8 md:py-12 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start">
          
          {/* Kolom Kiri: Konten Utama / Artikel Detail */}
          <div className="lg:col-span-8 xl:col-span-8 w-full min-w-0">
            {children || content}
          </div>

          {/* Kolom Kanan: Sidebar Widget dengan garis pemisah vertikal clean */}
          <div className="lg:col-span-4 xl:col-span-4 w-full lg:border-l lg:border-slate-200 lg:pl-8 xl:pl-10 space-y-6 lg:sticky lg:top-24">
            {sidebar}
          </div>

        </div>
      </div>
    </main>
  );
}
