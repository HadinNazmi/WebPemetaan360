<?php

namespace Database\Seeders;

use App\Models\Proposal;
use App\Models\ProposalInitialRequirement;
use App\Models\ProposalPreSurveyDecision;
use App\Models\ProposalSurvey;
use App\Models\ProposalApproval;
use App\Models\ProposalSpbRequirement;
use App\Models\TransferOrder;
use App\Models\TransferRecord;
use App\Models\ProposalStatusHistory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Schema;

class ProposalTjslSeeder extends Seeder
{
    public function run(): void
    {
        Schema::disableForeignKeyConstraints();
        ProposalStatusHistory::truncate();
        TransferRecord::truncate();
        TransferOrder::truncate();
        ProposalSpbRequirement::truncate();
        ProposalApproval::truncate();
        ProposalSurvey::truncate();
        ProposalPreSurveyDecision::truncate();
        ProposalInitialRequirement::truncate();
        Proposal::truncate();
        Schema::enableForeignKeyConstraints();

        $initialReqs = [
            'Surat Permohonan Resmi',
            'Rincian Anggaran Biaya (RAB)',
            'Identitas Pengurus / KTP',
            'Foto Lokasi / Dokumentasi Awal',
            'Surat Keterangan Domisili / Legalitas',
        ];

        $spbReqs = [
            'KTP Pengurus',
            'Invoice / Tagihan',
            'Kuitansi Bermaterai',
            'Dokumen Legalitas / Rekening Bank',
        ];

        // 1. Proposal Baru Diterima
        $p1 = Proposal::create([
            'jalur' => 'Non Program',
            'nomor_agenda' => 'AGD/2026/XI/001',
            'judul' => 'Permohonan Bantuan Fasilitas Sarana Air Bersih Musholla Al-Ikhlas',
            'perihal' => 'Pengadaan Toren Air dan Pipa Sanitasi',
            'nama_pengaju' => 'BKM Musholla Al-Ikhlas (Ust. Ridwan)',
            'kontak_pengaju' => '081234567890',
            'tanggal_terima' => '2026-11-15',
            'referensi_arsip' => 'RAK-B-04',
            'nominal_usulan' => 15000000,
            'nominal_disetujui' => 0,
            'status' => 'Diterima',
            'kode_pelacakan' => null,
        ]);
        foreach ($initialReqs as $idx => $req) {
            ProposalInitialRequirement::create([
                'proposal_id' => $p1->id,
                'nama_syarat' => $req,
                'status' => $idx === 0 ? 'lengkap' : 'belum_lengkap',
                'catatan' => $idx === 0 ? 'Surat bertanda tangan basah' : 'Belum diverifikasi',
            ]);
        }
        foreach (['Officer 1', 'Officer 2', 'Manager'] as $tahap) {
            ProposalPreSurveyDecision::create([
                'proposal_id' => $p1->id,
                'tahap' => $tahap,
                'keputusan' => 'menunggu',
            ]);
        }
        foreach ($spbReqs as $sr) {
            ProposalSpbRequirement::create([
                'proposal_id' => $p1->id,
                'nama_syarat' => $sr,
                'status' => 'belum_lengkap',
            ]);
        }
        ProposalStatusHistory::create([
            'proposal_id' => $p1->id,
            'status_sebelum' => null,
            'status_sesudah' => 'Diterima',
            'catatan_internal' => 'Proposal hardfile diterima Admin loket.',
            'catatan_publik' => 'Berkas fisik proposal telah diterima oleh Sekretariat CSR.',
            'tampil_publik' => true,
            'changed_by_name' => 'Admin TJSL',
        ]);

        // 2. Proposal Dalam Status Perlu Perbaikan (Ada WhatsApp Draft)
        $p2 = Proposal::create([
            'jalur' => 'Non Program',
            'nomor_agenda' => 'AGD/2026/XI/002',
            'judul' => 'Bantuan Sarana Olahraga Pemuda Karang Taruna Kelurahan Mundam',
            'perihal' => 'Peralatan Voli dan Lapangan',
            'nama_pengaju' => 'Karang Taruna Tunas Harapan (Hendra)',
            'kontak_pengaju' => '085298765432',
            'tanggal_terima' => '2026-11-16',
            'referensi_arsip' => 'RAK-A-12',
            'nominal_usulan' => 8500000,
            'nominal_disetujui' => 0,
            'status' => 'Perlu Perbaikan',
            'kode_pelacakan' => null,
        ]);
        foreach ($initialReqs as $idx => $req) {
            ProposalInitialRequirement::create([
                'proposal_id' => $p2->id,
                'nama_syarat' => $req,
                'status' => in_array($idx, [0, 2]) ? 'lengkap' : 'perlu_perbaikan',
                'catatan' => in_array($idx, [1, 3]) ? 'RAB belum ditandatangani & foto lapangan belum jelas' : 'Lengkap',
            ]);
        }
        foreach (['Officer 1', 'Officer 2', 'Manager'] as $tahap) {
            ProposalPreSurveyDecision::create([
                'proposal_id' => $p2->id,
                'tahap' => $tahap,
                'keputusan' => 'menunggu',
            ]);
        }
        foreach ($spbReqs as $sr) {
            ProposalSpbRequirement::create([
                'proposal_id' => $p2->id,
                'nama_syarat' => $sr,
                'status' => 'belum_lengkap',
            ]);
        }
        ProposalStatusHistory::create([
            'proposal_id' => $p2->id,
            'status_sebelum' => 'Dalam Pemeriksaan',
            'status_sesudah' => 'Perlu Perbaikan',
            'catatan_internal' => 'RAB & foto fisik belum lengkap, dihubungi via WA.',
            'catatan_publik' => 'Berkas memerlukan perbaikan / kelengkapan tambahan dari pengaju.',
            'tampil_publik' => true,
            'changed_by_name' => 'Admin TJSL',
        ]);

        // 3. Proposal Disetujui Manager -> Memiliki Kode Pelacakan & Siap Survei
        $p3 = Proposal::create([
            'jalur' => 'Non Program',
            'nomor_agenda' => 'AGD/2026/XI/003',
            'judul' => 'Pengadaan Mesin Pengolah Sampah Organik Kelompok Tani Lestari',
            'perihal' => 'Pemberdayaan Lingkungan Pupuk Kompos',
            'nama_pengaju' => 'Kelompok Tani Lestari (Pak Joko)',
            'kontak_pengaju' => '081377889900',
            'tanggal_terima' => '2026-11-10',
            'referensi_arsip' => 'RAK-C-02',
            'nominal_usulan' => 25000000,
            'nominal_disetujui' => 0,
            'status' => 'Disetujui Manager',
            'kode_pelacakan' => 'TJSL-0001',
            'kode_issued_at' => '2026-11-14 10:00:00',
        ]);
        foreach ($initialReqs as $req) {
            ProposalInitialRequirement::create([
                'proposal_id' => $p3->id,
                'nama_syarat' => $req,
                'status' => 'lengkap',
                'catatan' => 'Berkas lengkap dan sesuai',
            ]);
        }
        ProposalPreSurveyDecision::create([
            'proposal_id' => $p3->id,
            'tahap' => 'Officer 1',
            'nama_pejabat' => 'Officer TJSL Community',
            'keputusan' => 'setuju',
            'catatan' => 'Sesuai dengan target pemberdayaan lingkungan Ring 1.',
            'decided_at' => '2026-11-12 14:00:00',
        ]);
        ProposalPreSurveyDecision::create([
            'proposal_id' => $p3->id,
            'tahap' => 'Officer 2',
            'nama_pejabat' => 'Officer Keuangan & Kepatuhan',
            'keputusan' => 'setuju',
            'catatan' => 'Secara administratif dan pos anggaran mencukupi.',
            'decided_at' => '2026-11-13 11:00:00',
        ]);
        ProposalPreSurveyDecision::create([
            'proposal_id' => $p3->id,
            'tahap' => 'Manager',
            'nama_pejabat' => 'Area Manager Comm, Rel & CSR',
            'keputusan' => 'setuju',
            'catatan' => 'Disetujui untuk penjadwalan survei lapangan.',
            'decided_at' => '2026-11-14 10:00:00',
        ]);
        foreach ($spbReqs as $sr) {
            ProposalSpbRequirement::create([
                'proposal_id' => $p3->id,
                'nama_syarat' => $sr,
                'status' => 'belum_lengkap',
            ]);
        }
        ProposalStatusHistory::create([
            'proposal_id' => $p3->id,
            'status_sebelum' => 'Menunggu Pemeriksaan Manager',
            'status_sesudah' => 'Disetujui Manager',
            'catatan_internal' => 'Persetujuan berjenjang selesai. Kode pelacakan diterbitkan: TJSL-98214',
            'catatan_publik' => 'Proposal telah disetujui untuk tahap survei lokasi lapangan.',
            'tampil_publik' => true,
            'changed_by_name' => 'Admin TJSL',
        ]);

        // 4. Proposal Dalam Tahap SPB & Arsip Koperasi (Survei sudah selesai, nominal final ditetapkan)
        $p4 = Proposal::create([
            'jalur' => 'Non Program',
            'nomor_agenda' => 'AGD/2026/XI/004',
            'judul' => 'Renovasi Tanggul Penahan Abrasi Pesisir Pantai Marina Dumai',
            'perihal' => 'Bantuan Mitigasi Bencana Lingkungan',
            'nama_pengaju' => 'Forum Masyarakat Pesisir Marina (H. Ahmad)',
            'kontak_pengaju' => '082166778899',
            'tanggal_terima' => '2026-11-05',
            'referensi_arsip' => 'RAK-C-09',
            'nominal_usulan' => 35000000,
            'nominal_disetujui' => 30000000,
            'status' => 'Pemeriksaan Berkas SPB',
            'kode_pelacakan' => 'TJSL-0002',
            'kode_issued_at' => '2026-11-08 09:30:00',
        ]);
        foreach ($initialReqs as $req) {
            ProposalInitialRequirement::create([
                'proposal_id' => $p4->id,
                'nama_syarat' => $req,
                'status' => 'lengkap',
            ]);
        }
        foreach (['Officer 1', 'Officer 2', 'Manager'] as $tahap) {
            ProposalPreSurveyDecision::create([
                'proposal_id' => $p4->id,
                'tahap' => $tahap,
                'keputusan' => 'setuju',
                'decided_at' => now(),
            ]);
        }
        ProposalSurvey::create([
            'proposal_id' => $p4->id,
            'putaran' => 1,
            'nama_petugas' => 'Budi Santoso & Tim Lapangan',
            'jadwal' => '2026-11-09',
            'tanggal_pelaksanaan' => '2026-11-09',
            'hasil' => 'Kondisi tanggul memang terancam abrasi parah sepanjang 20 meter.',
            'rekomendasi' => 'Bantuan sangat mendesak untuk bronjong kawat dan batu karang.',
            'nominal_rekomendasi' => 30000000,
            'path_bukti' => '/images/survey_tanggul.jpg',
        ]);
        ProposalApproval::create([
            'proposal_id' => $p4->id,
            'nominal_final' => 30000000,
            'nomor_surat' => 'SP/CSR-DUMAI/XI/2026/041',
            'tanggal_surat' => '2026-11-12',
            'pejabat_penetap' => 'Area Manager Comm, Rel & CSR',
            'approved_at' => '2026-11-12 15:00:00',
        ]);
        foreach ($spbReqs as $idx => $sr) {
            ProposalSpbRequirement::create([
                'proposal_id' => $p4->id,
                'nama_syarat' => $sr,
                'status' => in_array($idx, [0, 1, 2]) ? 'lengkap' : 'belum_lengkap',
                'catatan' => $idx === 3 ? 'Buku rekening masih menunggu konfirmasi nama BKM' : 'Terverifikasi',
            ]);
        }
        ProposalStatusHistory::create([
            'proposal_id' => $p4->id,
            'status_sebelum' => 'Surat Persetujuan',
            'status_sesudah' => 'Pemeriksaan Berkas SPB',
            'catatan_internal' => 'Surat Persetujuan terbit Rp30.000.000. Sedang verifikasi checklist SPB.',
            'catatan_publik' => 'Penerbitan Surat Persetujuan Bantuan telah selesai, sedang verifikasi administrasi SPB.',
            'tampil_publik' => true,
            'changed_by_name' => 'Admin TJSL',
        ]);

        // 5. Proposal Selesai Transfer
        $p5 = Proposal::create([
            'jalur' => 'Non Program',
            'nomor_agenda' => 'AGD/2026/XI/005',
            'judul' => 'Bantuan Sarana Belajar Komputer Madrasah Ibtidaiyah Al-Hidayah',
            'perihal' => 'Pendidikan Vokasi Digital Anak',
            'nama_pengaju' => 'Yayasan Pendidikan Al-Hidayah (Drs. Syarifuddin)',
            'kontak_pengaju' => '081299881122',
            'tanggal_terima' => '2026-10-20',
            'referensi_arsip' => 'RAK-D-01',
            'nominal_usulan' => 20000000,
            'nominal_disetujui' => 20000000,
            'status' => 'Transfer Terkonfirmasi',
            'kode_pelacakan' => 'TJSL-0003',
            'kode_issued_at' => '2026-10-25 11:00:00',
        ]);
        foreach ($initialReqs as $req) {
            ProposalInitialRequirement::create([
                'proposal_id' => $p5->id,
                'nama_syarat' => $req,
                'status' => 'lengkap',
            ]);
        }
        foreach (['Officer 1', 'Officer 2', 'Manager'] as $tahap) {
            ProposalPreSurveyDecision::create([
                'proposal_id' => $p5->id,
                'tahap' => $tahap,
                'keputusan' => 'setuju',
                'decided_at' => now(),
            ]);
        }
        ProposalSurvey::create([
            'proposal_id' => $p5->id,
            'putaran' => 1,
            'nama_petugas' => 'Dedi Iskandar',
            'jadwal' => '2026-10-27',
            'tanggal_pelaksanaan' => '2026-10-27',
            'hasil' => 'Madrasah memiliki 120 murid dengan laboratorium komputer yang belum memadai.',
            'rekomendasi' => 'Rekomendasi bantuan penuh 4 unit PC.',
            'nominal_rekomendasi' => 20000000,
        ]);
        ProposalApproval::create([
            'proposal_id' => $p5->id,
            'nominal_final' => 20000000,
            'nomor_surat' => 'SP/CSR-DUMAI/X/2026/028',
            'tanggal_surat' => '2026-10-30',
            'pejabat_penetap' => 'Area Manager Comm, Rel & CSR',
            'approved_at' => '2026-10-30',
        ]);
        foreach ($spbReqs as $sr) {
            ProposalSpbRequirement::create([
                'proposal_id' => $p5->id,
                'nama_syarat' => $sr,
                'status' => 'lengkap',
                'catatan' => 'Lengkap dan terverifikasi',
            ]);
        }
        $to = TransferOrder::create([
            'proposal_id' => $p5->id,
            'nomor_spb' => 'SPB/CSR-DUMAI/XI/2026/015',
            'tanggal_spb' => '2026-11-02',
            'nominal' => 20000000,
            'gdrive_archived' => true,
            'gdrive_reference' => 'https://drive.google.com/drive/folders/pertamina-tjsl-koperasi-015',
            'archived_at' => '2026-11-03 14:00:00',
        ]);
        TransferRecord::create([
            'transfer_order_id' => $to->id,
            'status' => 'terkonfirmasi',
            'tanggal' => '2026-11-04',
            'nominal_aktual' => 20000000,
            'referensi' => 'TRF-BNI-9921820491',
            'path_bukti' => '/storage/transfers/bukti-trf-015.pdf',
            'catatan_kendala' => null,
        ]);
        ProposalStatusHistory::create([
            'proposal_id' => $p5->id,
            'status_sebelum' => 'Menunggu Transfer',
            'status_sesudah' => 'Transfer Terkonfirmasi',
            'catatan_internal' => 'Dana bantuan Rp20.000.000 sukses ditransfer ke rekening BNI Madrasah.',
            'catatan_publik' => 'Penyaluran dana bantuan telah selesai dan terkonfirmasi berhasil ditransfer.',
            'tampil_publik' => true,
            'changed_by_name' => 'Admin TJSL',
        ]);
    }
}
