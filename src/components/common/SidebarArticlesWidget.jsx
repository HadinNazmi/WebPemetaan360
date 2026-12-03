import React from 'react';
import { Link } from 'react-router-dom';
import { getFullImageUrl } from '../../utils/imageUrl';

/**
 * Reusable Sidebar Articles / Updates Widget
 * Tampilan clean putih borderless tanpa kotak card dan tanpa garis abu-abu pemisah.
 *
 * @param {string} [title] - Judul widget
 * @param {string} [headerTitle] - Alternatif judul widget
 * @param {Array<{id, judul, kategori_tag, gambar_cover, tanggal, url, slug}>} [items] - Daftar artikel
 * @param {Array} [articles] - Alternatif daftar artikel
 * @param {number} [limit] - Batas jumlah artikel yang ditampilkan
 * @param {string} [activeSlug] - Slug artikel yang sedang aktif
 */
export default function SidebarArticlesWidget({
  title,
  headerTitle,
  items,
  articles,
  limit,
  activeSlug = '',
}) {
  const displayTitle = title || headerTitle || 'Related Articles';
  const list = Array.isArray(items) ? items : Array.isArray(articles) ? articles : [];
  const displayedItems = limit ? list.slice(0, limit) : list;

  const DEFAULT_COVER =
    'https://www.pertamina.com/file/files/2025/05/publikasi-laporan-tahunan-hero-alt.webp';

  return (
    <div className="w-full flex flex-col">
      {/* Header - Teks bold bersih tanpa card atau garis pembatas */}
      <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight mb-4">
        {displayTitle}
      </h3>

      {/* Daftar Artikel - Clean vertikal gap tanpa border / abu-abu pemisah */}
      {displayedItems.length === 0 ? (
        <div className="py-4 text-xs text-slate-400">
          Belum ada artikel atau publikasi terkait.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {displayedItems.map((item, idx) => {
            const isActive = activeSlug && item.slug === activeSlug;
            const linkTarget = item.url ? item.url : `/program/${item.slug || ''}`;
            const isExternal = item.url && item.url.startsWith('http');
            const coverImg =
              getFullImageUrl(item.gambar_cover || item.gambar || item.image) || DEFAULT_COVER;

            const content = (
              <div
                className={`flex items-start gap-3.5 group cursor-pointer transition-opacity ${
                  isActive ? 'opacity-100 font-semibold' : 'hover:opacity-85'
                }`}
              >
                {/* Thumbnail Gambar */}
                <div className="w-20 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={coverImg}
                    alt={item.judul || item.judul_artikel || item.title || 'Cover artikel'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = DEFAULT_COVER;
                    }}
                  />
                </div>

                {/* Info Artikel */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs sm:text-[13px] font-semibold text-slate-900 group-hover:text-[#00529C] line-clamp-2 leading-snug transition-colors">
                    {item.judul || item.judul_artikel || item.title}
                  </h4>

                  <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-400">
                    <span className="font-normal capitalize">
                      {item.kategori_tag || item.kategori || 'CSR'}
                    </span>
                    {item.tanggal && (
                      <>
                        <span>&bull;</span>
                        <span className="shrink-0">{item.tanggal}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );

            return isExternal ? (
              <a
                key={item.id || idx}
                href={linkTarget}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {content}
              </a>
            ) : (
              <Link
                key={item.id || idx}
                to={linkTarget}
                className="block"
              >
                {content}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
