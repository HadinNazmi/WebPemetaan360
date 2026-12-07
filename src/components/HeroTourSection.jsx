import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../services/api';
import { getFullImageUrl } from '../utils/imageUrl';
import 'pannellum/build/pannellum.css';
import 'pannellum/build/pannellum.js';

export default function HeroTourSection() {
  const navigate = useNavigate();
  const [heroData, setHeroData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isPannellumLoaded, setIsPannellumLoaded] = useState(false);

  const viewerContainerRef = useRef(null);
  const viewerInstanceRef = useRef(null);

  // 1. Ambil data konfigurasi Panorama Hero 360 dari backend
  useEffect(() => {
    async function loadHeroConfig() {
      try {
        const res = await apiClient.get('/tour-360-hero');
        if (res.data?.success && res.data.data) {
          setHeroData(res.data.data);
        }
      } catch (err) {
        console.error('Gagal memuat konfigurasi hero 360:', err);
      } finally {
        setLoading(false);
      }
    }

    loadHeroConfig();
  }, []);

  // 2. Inisialisasi Pannellum Viewer di Hero Beranda
  useEffect(() => {
    if (!heroData || !viewerContainerRef.current || !window.pannellum) return;

    if (viewerInstanceRef.current) {
      try {
        viewerInstanceRef.current.destroy();
      } catch (e) {
        console.warn('Destroy error:', e);
      }
      viewerInstanceRef.current = null;
    }

    setIsPannellumLoaded(false);

    const panoramaUrl =
      getFullImageUrl(heroData.foto_panorama) || 'https://pannellum.org/images/alma.jpg';

    // Format Pin-Pin Kawasan Binaan di Foto Udara Kilang
    const formattedHotSpots = (heroData.pins || []).map((pin) => {
      return {
        id: `hero-pin-${pin.id || pin.wilayah_id}`,
        pitch: pin.pitch,
        yaw: pin.yaw,
        cssClass: 'custom-hero-region-pin',
        createTooltipFunc: (hotSpotDiv) => {
          hotSpotDiv.classList.add('cursor-pointer');
          const title = pin.label || pin.wilayah?.nama_wilayah || 'Kawasan Binaan CSR';

          const card = document.createElement('div');
          card.className = 'hotspot-hover-card';

          if (pin.wilayah?.gambar_cover) {
            const img = document.createElement('img');
            img.src = getFullImageUrl(pin.wilayah.gambar_cover);
            img.alt = title;
            img.className = 'w-full h-24 object-cover bg-slate-100';
            card.appendChild(img);
          }

          const body = document.createElement('div');
          body.className = 'p-3';

          const badge = document.createElement('div');
          badge.className = 'text-[10px] font-bold uppercase tracking-wider text-[#00529C] mb-0.5';
          badge.textContent = 'KAWASAN BINAAN CSR';
          body.appendChild(badge);

          const heading = document.createElement('div');
          heading.className = 'text-xs font-bold text-slate-900 leading-snug';
          heading.textContent = title;
          body.appendChild(heading);

          if (pin.wilayah?.deskripsi) {
            const desc = document.createElement('p');
            desc.className = 'text-[11px] text-slate-600 leading-snug mt-1 line-clamp-3';
            desc.textContent = pin.wilayah.deskripsi;
            body.appendChild(desc);
          }

          card.appendChild(body);
          hotSpotDiv.appendChild(card);
        },
        clickHandlerFunc: () => {
          if (pin.wilayah?.slug) {
            navigate(`/tour-360/${pin.wilayah.slug}`);
          }
        },
      };
    });

    let fallbackTimer;

    try {
      const viewer = window.pannellum.viewer(viewerContainerRef.current, {
        type: 'equirectangular',
        panorama: panoramaUrl,
        pitch: heroData.default_pitch || -8.0,
        yaw: heroData.default_yaw || 0.0,
        hfov: heroData.default_hfov || 100.0,
        autoRotate: heroData.auto_rotate_speed ?? -1.2,
        autoRotateInactivityDelay: 2000, // Otomatis terus berputar, dan lanjut berputar 2 detik setelah digeser mouse
        autoLoad: true,
        showZoomCtrl: false,
        showFullscreenCtrl: false,
        mouseZoom: false, // Jangan hijack scroll wheel halaman beranda
        draggable: true,
        hotSpots: formattedHotSpots,
      });

      viewer.on('load', () => {
        setIsPannellumLoaded(true);
      });

      if (viewer.isLoaded && viewer.isLoaded()) {
        setIsPannellumLoaded(true);
      }

      // Fallback timer maksimal 12 detik agar loading tidak menggantung
      fallbackTimer = setTimeout(() => {
        setIsPannellumLoaded(true);
      }, 12000);

      viewerInstanceRef.current = viewer;
    } catch (err) {
      console.error('Error inisialisasi Hero Pannellum:', err);
      setIsPannellumLoaded(true);
    }

    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (viewerInstanceRef.current) {
        try {
          viewerInstanceRef.current.destroy();
        } catch (e) {
          // ignore
        }
      }
    };
  }, [heroData]);

  // Toggle Fullscreen Layar Penuh
  const toggleFullscreen = () => {
    if (!viewerContainerRef.current) return;
    if (!document.fullscreenElement) {
      viewerContainerRef.current.requestFullscreen().catch((err) => {
        console.warn('Fullscreen request failed:', err);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <div className="relative w-full h-[88vh] min-h-[580px] md:h-screen bg-slate-950 overflow-hidden font-['Montserrat',sans-serif]">
      {/* Wadah Kanvas 360 Derajat Kilang (Plong 100% Full) */}
      <div
        ref={viewerContainerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Loading Overlay Minimalis: Hanya Lingkaran Merah Berputar dengan Backdrop Blur Transparan */}
      <div
        className={`absolute inset-0 z-30 flex items-center justify-center bg-black/30 backdrop-blur-md transition-opacity duration-500 select-none ${
          isPannellumLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {/* Lingkaran Merah Pertamina Berputar */}
        <div className="w-12 h-12 rounded-full border-[3.5px] border-white/20 border-t-[#ED1C24] border-r-[#ED1C24] animate-spin shadow-xl"></div>
      </div>

      {/* Informasi Bawah Kiri (Badge Pertamina Patra Niaga + Petunjuk Interaksi) */}
      <div className="absolute bottom-6 left-6 z-20 flex flex-col gap-2 pointer-events-none select-none">
        <div className="inline-flex items-center px-4 py-2.5 rounded-2xl bg-slate-950/75 backdrop-blur-md border border-slate-700/60 shadow-xl text-white w-fit pointer-events-auto font-['Montserrat',sans-serif]">
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-medium tracking-wider text-amber-400 uppercase">
              Pertamina Patra Niaga
            </span>
            <span className="text-xs font-medium text-white">
              {heroData?.judul || 'Aerial 360° Kilang Dumai'}
            </span>
          </div>
        </div>

        <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-950/60 backdrop-blur-md border border-slate-700/50 text-slate-300 text-[11px] font-normal shadow-md w-fit font-['Montserrat',sans-serif]">
          <span className="material-symbols-outlined text-[15px] text-amber-400">touch_app</span>
          <span>Geser mouse untuk melihat sekeliling | Klik pin lokasi untuk jelajahi kawasan binaan</span>
        </div>
      </div>

      {/* Kontrol Tools Bawah Kanan (Hanya Tombol Layar Penuh) */}
      <div className="absolute bottom-6 right-6 z-20">
        <button
          onClick={toggleFullscreen}
          className="p-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-slate-300 hover:text-white backdrop-blur-md border border-slate-700 shadow-lg transition flex items-center justify-center cursor-pointer"
          title="Layar Penuh"
        >
          <span className="material-symbols-outlined text-[20px]">fullscreen</span>
        </button>
      </div>
    </div>
  );
}
