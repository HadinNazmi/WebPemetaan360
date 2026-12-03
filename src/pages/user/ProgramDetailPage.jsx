import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';
import PageHero from '../../components/common/PageHero.jsx';
import BackToHomeBar from '../../components/common/BackToHomeBar.jsx';
import DetailLayout from '../../components/common/DetailLayout.jsx';
import ShareToWidget from '../../components/common/ShareToWidget.jsx';
import SidebarArticlesWidget from '../../components/common/SidebarArticlesWidget.jsx';
import InfoTableWidget from '../../components/common/InfoTableWidget.jsx';
import { programService } from '../../services/programService.js';
import { ArrowLeft } from 'lucide-react';

export default function ProgramDetailPage() {
  const { slug } = useParams();
  const [program, setProgram] = useState(null);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const progRes = await programService.getProgramBySlug(slug || 'ppid');

      if (progRes?.success && progRes.data) {
        setProgram(progRes.data);
        // Prioritaskan artikel yang dipilih secara eksplisit oleh admin
        if (Array.isArray(progRes.data.related_articles) && progRes.data.related_articles.length > 0) {
          const mapped = progRes.data.related_articles.map((a) => {
            let formattedDate = a.tanggal_publikasi || '';
            if (formattedDate) {
              try {
                formattedDate = new Date(formattedDate).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                });
              } catch (_) {}
            }
            return {
              id: a.id,
              judul: a.judul_artikel,
              kategori_tag: a.kategori_tag,
              gambar_cover: a.gambar_cover,
              tanggal: formattedDate,
              url: a.url_media,
              slug: a.slug,
            };
          });
          setArticles(mapped);
        } else {
          setArticles([]);
        }
      } else {
        setProgram(null);
        setArticles([]);
      }
      setLoading(false);
    }

    loadData();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-slate-500">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">Memuat informasi program dari database...</span>
        </div>
      </div>
    );
  }

  if (!program) {
    return (
      <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans">
        <Navbar />
        <BackToHomeBar to="/" label="Back to Homepage" />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md bg-white p-8 rounded-2xl shadow-xs border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-2">Program Tidak Ditemukan</h2>
            <p className="text-sm text-slate-500 mb-6">
              Data program dengan slug <code className="bg-slate-100 px-2 py-0.5 rounded text-red-600 font-mono">"{slug}"</code> belum terdaftar di database.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00529C] text-white rounded-lg text-sm font-semibold hover:bg-[#003B73] transition"
            >
              <ArrowLeft size={16} /> Kembali ke Beranda
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: program.kategori || 'Program CSR', href: '/#galeri' },
    { label: program.page_title || program.judul_program },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans">
      {/* 1. Header / Navbar Utama */}
      <Navbar />

      {/* 2. Hero Header Sub-Halaman */}
      <PageHero
        breadcrumbs={breadcrumbs}
        title={program.page_title || program.judul_program}
        category={program.sub_title || program.kategori}
        badge="PROGRAM CSR UNGGULAN"
        backgroundImage={program.banner}
        fallbackImage={program.fallbackImg}
      />

      {/* 3. Top Bar Navigasi Reusable (Back to Homepage + Garis Pemisah Horizontal) */}
      <BackToHomeBar to="/" label="Back to Homepage" />

      {/* 4. Main Two-Column Layout (Konten Kiri + Sidebar Kanan dengan Garis Pemisah Vertikal) */}
      <main className="flex-1">
        <DetailLayout
          sidebar={
            <>
              {/* Seksi Find me dengan Ikon Sosial Media (Instagram & TikTok) */}
              <ShareToWidget title="Find me" />

              {/* Seksi Related Articles */}
              <SidebarArticlesWidget
                headerTitle="Related Articles"
                items={articles}
              />
            </>
          }
        >
          <article className="space-y-6">
            {/* Judul Utama Artikel */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {program.page_title || program.judul_program}
            </h1>

            {/* Baris Meta (Penyelenggara, Kategori Pilar, Lokasi) */}
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-500 flex-wrap pb-1">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#00529C]/10 text-[#00529C] flex items-center justify-center font-bold text-[10px] uppercase shrink-0">
                  CSR
                </div>
                <span className="font-semibold text-slate-800">Pertamina RU Dumai</span>
              </div>
              <span>&bull;</span>
              <span className="font-medium text-[#00529C]">
                {program.sub_title || program.kategori || 'Program Unggulan CSR'}
              </span>
              <span>&bull;</span>
              <span>{program.lokasi || 'Dumai, Riau'}</span>
            </div>

            {/* Foto Banner / Cover Utama Artikel (Sudut Membulat sesuai referensi) */}
            {program.banner && (
              <div className="w-full rounded-2xl overflow-hidden aspect-video max-h-[460px] bg-slate-100 shadow-2xs border border-slate-100">
                <img
                  src={program.banner}
                  alt={program.page_title || program.judul_program}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Rincian Konten / Deskripsi Lengkap Artikel */}
            {program.konten_lengkap ? (
              <div
                className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed break-words [&>p]:mb-4 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-slate-900 [&>h2]:mt-8 [&>h2]:mb-3 [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-slate-900 [&>h3]:mt-6 [&>h3]:mb-2 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-4 [&>li]:mb-1.5"
                dangerouslySetInnerHTML={{ __html: program.konten_lengkap }}
              />
            ) : (
              <p className="text-slate-500 italic">Belum ada rincian deskripsi untuk program ini.</p>
            )}

            {/* Informasi Metadata Program di Bagian Bawah Artikel */}
            {program.metadata && program.metadata.length > 0 && (
              <div className="pt-8 mt-10 border-t border-slate-200">
                <InfoTableWidget
                  title={`Informasi Ringkas ${program.page_title || program.judul_program}`}
                  items={program.metadata}
                />
              </div>
            )}
          </article>
        </DetailLayout>
      </main>

      {/* 4. Footer Portal */}
      <Footer />
    </div>
  );
}
