<?php

namespace Database\Seeders;

use App\Models\InternalProgram;
use App\Models\InternalProgramStep;
use App\Models\InternalWorkflowStep;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Schema;

class InternalProgramSeeder extends Seeder
{
    public function run(): void
    {
        Schema::disableForeignKeyConstraints();
        InternalProgramStep::truncate();
        InternalProgram::truncate();
        InternalWorkflowStep::truncate();
        Schema::enableForeignKeyConstraints();

        $stepsDef = [
            ['kode' => 'proposal', 'nama' => 'Proposal', 'urutan' => 1],
            ['kode' => 'sow', 'nama' => 'SOW', 'urutan' => 2],
            ['kode' => 'rab', 'nama' => 'RAB', 'urutan' => 3],
            ['kode' => 'req_pr', 'nama' => 'Req PR', 'urutan' => 4],
            ['kode' => 'mou_spk', 'nama' => 'MoU / SPK', 'urutan' => 5],
            ['kode' => 'po', 'nama' => 'PO', 'urutan' => 6],
            ['kode' => 'sa', 'nama' => 'SA', 'urutan' => 7],
            ['kode' => 'sp3', 'nama' => 'SP3', 'urutan' => 8],
        ];

        $stepModels = [];
        foreach ($stepsDef as $s) {
            $stepModels[$s['kode']] = InternalWorkflowStep::create($s + ['aktif' => true]);
        }

        $allCodes = array_keys($stepModels);
        $untilSa = ['proposal', 'sow', 'rab', 'req_pr', 'mou_spk', 'po', 'sa'];

        $programs = [
            // 1. TJSL Terprogram
            [
                'kelompok' => 'TJSL Terprogram',
                'nama_program' => 'Program Pesisir',
                'pic' => 'Iwed',
                'nilai_anggaran' => 132350000,
                'tanggal_pencairan' => '2026-09-16',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Terprogram',
                'nama_program' => 'Program Pertanian Lahan Gambut',
                'pic' => 'Iwed',
                'nilai_anggaran' => 179000000,
                'tanggal_pencairan' => '2026-10-03',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Terprogram',
                'nama_program' => 'Program Edu-Agrowisata Buah Mekar Sejati',
                'pic' => 'Seto',
                'nilai_anggaran' => 100000000,
                'tanggal_pencairan' => '2026-09-24',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Terprogram',
                'nama_program' => 'Program LENTERA (Layanan Nutrisi Terpadu untuk Ibu dan Anak Sejahtera)',
                'pic' => 'Dinda',
                'nilai_anggaran' => 70500000,
                'tanggal_pencairan' => '2026-09-26',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Terprogram',
                'nama_program' => 'Program SERAMBI (Sejahtera Ekonomi Rakyat melalui Makanan Bergizi Inovatif)',
                'pic' => 'Dinda',
                'nilai_anggaran' => 98300000,
                'tanggal_pencairan' => '2026-09-07',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Terprogram',
                'nama_program' => 'Program Pertanian Tuah Jaya',
                'pic' => 'Dzaky',
                'nilai_anggaran' => 165000000,
                'tanggal_pencairan' => '2026-09-21',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Terprogram',
                'nama_program' => 'Program SATRIA (Sains Talenta Riset Anak Bangsa)',
                'pic' => 'Dzaky',
                'nilai_anggaran' => 104100000,
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Terprogram',
                'nama_program' => 'Gerak Lestari Pesisir dan Rimba',
                'pic' => 'Imran',
                'nilai_anggaran' => 95000000,
                'tanggal_pencairan' => '2026-09-17',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Terprogram',
                'nama_program' => 'Green Laundry',
                'pic' => 'Julian',
                'nilai_anggaran' => 97200000,
                'tanggal_pencairan' => '2026-09-09',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Terprogram',
                'nama_program' => 'Program SEPAKAT (Sistem Ekonomi Persampahan Kreatif dan Terintegrasi)',
                'pic' => 'Farid',
                'nilai_anggaran' => 121500000,
                'done' => $untilSa,
            ],

            // 2. TJSL Tidak Terprogram
            [
                'kelompok' => 'TJSL Tidak Terprogram',
                'nama_program' => 'Revitalisasi Sarana dan Prasarana Umum',
                'pic' => 'Gatra, Imran',
                'nilai_anggaran' => 300000000,
                'vendor' => 'Koperasi',
                'kegiatan' => 'Bantuan Prasarana',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Tidak Terprogram',
                'nama_program' => 'Penghidupan Berkelanjutan Buffer Zone',
                'pic' => 'Audina, Julian',
                'nilai_anggaran' => 200000000,
                'vendor' => 'LAMR Dumai',
                'link_dokumen' => '2026_SOW & RAB Penghidupan Berkelanjutan Buffer Zone.docx',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Tidak Terprogram',
                'nama_program' => 'Persada (Pertamina Sehat untuk Dumai)',
                'pic' => 'Naufal, Julian, Imran',
                'nilai_anggaran' => 100000000,
                'vendor' => 'Koperasi',
                'kegiatan' => 'Senam, Cek Kesehatan (3kali/bulan)',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Tidak Terprogram',
                'nama_program' => 'Community Talent Program',
                'pic' => 'Seto, Zaki, Farid, Imran',
                'nilai_anggaran' => 300000000,
                'vendor' => 'LPMK Tj. Palas',
                'kegiatan' => 'Pengadaan Bantuan Paket Belajar',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Tidak Terprogram',
                'nama_program' => 'Brandan Berdaya',
                'pic' => 'Zaki, Farid, Seto',
                'nilai_anggaran' => 150000000,
                'vendor' => 'Koperasi',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Tidak Terprogram',
                'nama_program' => 'Social Mapping',
                'pic' => 'Iwed, Naufal',
                'nilai_anggaran' => 200000000,
                'vendor' => 'YOSAE',
                'link_dokumen' => 'https://docs.google.com/document/d/1_VH_KoXWVnjcg75F6WjEgwvNLc2mr47y/edit',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Tidak Terprogram',
                'nama_program' => 'Tanggap Kebencanaan',
                'pic' => 'Julian, Audina',
                'nilai_anggaran' => 100000000,
                'vendor' => 'Koperasi',
                'link_dokumen' => 'https://docs.google.com/document/d/1dfx4Glqbcg0CfwZ--3W2B8U3PL3acAGP/edit?rtpof=true',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Tidak Terprogram',
                'nama_program' => 'Community Development Officer',
                'pic' => 'Gatra',
                'nilai_anggaran' => 1450000000,
                'vendor' => 'PTC',
                'done' => ['sow', 'rab', 'req_pr', 'mou_spk', 'po', 'sa'],
            ],
            [
                'kelompok' => 'TJSL Tidak Terprogram',
                'nama_program' => 'Publikasi Nasional & Internasional',
                'pic' => 'Gatra, Iwed',
                'nilai_anggaran' => 44000000,
                'vendor' => 'YOSAE',
                'link_dokumen' => 'https://drive.google.com/drive/u/0/folders/1WTwL4WG3akmSLeJwGoOIAxlyLXobwHis',
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'TJSL Tidak Terprogram',
                'nama_program' => 'Kajian Dampak Lingkungan',
                'pic' => 'Gatra, Iwed, Khairi',
                'nilai_anggaran' => 100000000,
                'vendor' => 'Lembaga Riset Ekologi/Koperasi',
                'done' => ['proposal', 'sow', 'rab', 'req_pr', 'mou_spk'],
            ],

            // 3. Support
            [
                'kelompok' => 'Support',
                'nama_program' => 'Pengecatan Kanstin dan Perbaikan Taman',
                'pic' => 'Gatra',
                'nilai_anggaran' => 299800000,
                'done' => $allCodes,
            ],
            [
                'kelompok' => 'Support',
                'nama_program' => 'Dumai HARMONI',
                'pic' => 'Julian',
                'nilai_anggaran' => 598725000,
                'vendor' => 'Koperasi',
                'done' => ['proposal', 'sow', 'rab', 'po'],
            ],
            [
                'kelompok' => 'Support',
                'nama_program' => 'Kebutuhan Dokumen Social Mapping 2026',
                'done' => [],
            ],
            [
                'kelompok' => 'Support',
                'nama_program' => 'Tanggap Kebencanaan 2026',
                'done' => [],
            ],
            [
                'kelompok' => 'Support',
                'nama_program' => 'Community Development Officer (5 Orang)',
                'done' => [],
            ],
            [
                'kelompok' => 'Support',
                'nama_program' => 'Publikasi Nasional dan Internasional',
                'done' => [],
            ],
            [
                'kelompok' => 'Support',
                'nama_program' => 'Kajian Dampak Lingkungan TJSL',
                'done' => [],
            ],
        ];

        $urutanMap = [];
        foreach ($programs as $item) {
            $kel = $item['kelompok'];
            $urutanMap[$kel] = ($urutanMap[$kel] ?? 0) + 1;

            $program = InternalProgram::create([
                'jenis' => 'TJSL',
                'kelompok' => $kel,
                'tahun' => 2026,
                'nama_program' => $item['nama_program'],
                'pic' => $item['pic'] ?? null,
                'nilai_anggaran' => $item['nilai_anggaran'] ?? 0,
                'vendor' => $item['vendor'] ?? null,
                'kegiatan' => $item['kegiatan'] ?? null,
                'tanggal_pencairan' => $item['tanggal_pencairan'] ?? null,
                'link_dokumen' => $item['link_dokumen'] ?? null,
                'urutan' => $urutanMap[$kel],
            ]);

            $doneSet = array_flip($item['done'] ?? []);
            foreach ($stepModels as $kode => $wf) {
                $isDone = isset($doneSet[$kode]);
                InternalProgramStep::create([
                    'internal_program_id' => $program->id,
                    'workflow_step_id' => $wf->id,
                    'status' => $isDone ? 'selesai' : 'belum',
                    'completed_at' => $isDone ? now() : null,
                ]);
            }
        }
    }
}
