<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Proposal;
use App\Models\ProposalInitialRequirement;
use App\Models\ProposalPreSurveyDecision;
use App\Models\ProposalSurvey;
use App\Models\ProposalApproval;
use App\Models\ProposalSpbRequirement;
use App\Models\TransferOrder;
use App\Models\TransferRecord;
use App\Models\ProposalStatusHistory;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class TjslAdminController extends Controller
{
    /**
     * Hitung kelengkapan checklist Non Program sesuai FR-11 dan Section 2.4 PRD:
     * Kategori: 1. Survei, 2. Surat Persetujuan, 3. SPB, 4. Transfer, (5. GDrive Koperasi jika diaktifkan).
     */
    private function calculateCompleteness(Proposal $proposal, bool $requireGdrive = true): array
    {
        $categories = [];

        // 1. Survei (selesai jika ada survei dengan hasil & rekomendasi)
        $hasSurvey = $proposal->surveys()->whereNotNull('hasil')->exists();
        $categories['survei'] = [
            'label' => 'Survei Lokasi',
            'completed' => $hasSurvey,
        ];

        // 2. Surat Persetujuan (selesai jika ada approval dengan nomor surat & nominal final)
        $hasApproval = $proposal->approval()->whereNotNull('nomor_surat')->where('nominal_final', '>', 0)->exists();
        $categories['surat_persetujuan'] = [
            'label' => 'Surat Persetujuan',
            'completed' => $hasApproval,
        ];

        // 3. SPB (selesai jika semua syarat wajib SPB lengkap & order SPB tercatat)
        $spbCount = $proposal->spbRequirements()->count();
        $spbCompleteCount = $proposal->spbRequirements()->where('status', 'lengkap')->count();
        $hasSpbOrder = $proposal->transferOrder()->exists();
        $isSpbComplete = ($spbCount > 0 && $spbCompleteCount === $spbCount && $hasSpbOrder);
        $categories['spb'] = [
            'label' => 'SPB (Surat Perintah Bayar)',
            'completed' => $isSpbComplete,
            'detail' => [
                'total_syarat' => $spbCount,
                'syarat_lengkap' => $spbCompleteCount,
                'persen_syarat' => $spbCount > 0 ? round(($spbCompleteCount / $spbCount) * 100) : 0,
            ],
        ];

        // 4. GDrive Koperasi (jika diwajibkan)
        if ($requireGdrive) {
            $hasGdrive = $proposal->transferOrder()->where('gdrive_archived', true)->exists();
            $categories['gdrive_koperasi'] = [
                'label' => 'GDrive Koperasi',
                'completed' => $hasGdrive,
            ];
        }

        // 5. Transfer (selesai jika ada transfer_record terkonfirmasi)
        $hasTransfer = false;
        if ($proposal->transferOrder) {
            $hasTransfer = $proposal->transferOrder->transferRecords()->where('status', 'terkonfirmasi')->exists();
        }
        $categories['transfer'] = [
            'label' => 'Realisasi Transfer',
            'completed' => $hasTransfer,
        ];

        $totalCategories = count($categories);
        $completedCategories = collect($categories)->where('completed', true)->count();
        $percentage = $totalCategories > 0 ? round(($completedCategories / $totalCategories) * 100) : 0;

        return [
            'percentage' => $percentage,
            'completed_count' => $completedCategories,
            'total_count' => $totalCategories,
            'categories' => $categories,
        ];
    }

    /**
     * Dashboard Overview Non Program untuk Role Admin TJSL.
     */
    public function getDashboardStats(): JsonResponse
    {
        $proposals = Proposal::where('jalur', 'Non Program')->get();

        $totalProposal = $proposals->count();
        $diterima = $proposals->where('status', 'Diterima')->count();
        $perluPerbaikan = $proposals->where('status', 'Perlu Perbaikan')->count();
        $dalamPemeriksaan = $proposals->whereIn('status', ['Dalam Pemeriksaan', 'Menunggu Persetujuan Officer', 'Menunggu Pemeriksaan Manager'])->count();
        $siapSurvei = $proposals->whereIn('status', ['Disetujui Manager', 'Survei Dijadwalkan', 'Survei Berlangsung'])->count();
        $tahapSpb = $proposals->whereIn('status', ['Surat Persetujuan', 'Pemeriksaan Berkas SPB', 'SPB Terbit', 'GDrive Koperasi'])->count();
        $menungguTransfer = $proposals->where('status', 'Menunggu Transfer')->count();
        $selesaiTransfer = $proposals->where('status', 'Transfer Terkonfirmasi')->count();
        $ditolak = $proposals->where('status', 'Ditolak')->count();

        // Finansial
        $totalNominalUsulan = $proposals->sum('nominal_usulan');
        $totalNominalDisetujui = $proposals->sum('nominal_disetujui');
        
        $totalRealisasiTransfer = TransferRecord::where('status', 'terkonfirmasi')->sum('nominal_aktual');

        // Antrean proposal tertahan (butuh tindakan Admin)
        $tertahan = Proposal::where('jalur', 'Non Program')
            ->whereIn('status', ['Perlu Perbaikan', 'Disetujui Manager', 'Pemeriksaan Berkas SPB', 'Menunggu Transfer'])
            ->orderBy('updated_at', 'asc')
            ->limit(5)
            ->get()
            ->map(function ($p) {
                return [
                    'id' => $p->id,
                    'nomor_agenda' => $p->nomor_agenda,
                    'judul' => $p->judul,
                    'nama_pengaju' => $p->nama_pengaju,
                    'status' => $p->status,
                    'kontak_pengaju' => $p->kontak_pengaju,
                    'updated_at' => $p->updated_at->format('Y-m-d H:i'),
                ];
            });

        return response()->json([
            'success' => true,
            'data' => [
                'total_proposal' => $totalProposal,
                'diterima' => $diterima,
                'perlu_perbaikan' => $perluPerbaikan,
                'dalam_pemeriksaan' => $dalamPemeriksaan,
                'siap_survei' => $siapSurvei,
                'tahap_spb' => $tahapSpb,
                'menunggu_transfer' => $menungguTransfer,
                'selesai_transfer' => $selesaiTransfer,
                'ditolak' => $ditolak,
                'nominal_usulan' => $totalNominalUsulan,
                'nominal_disetujui' => $totalNominalDisetujui,
                'realisasi_transfer' => $totalRealisasiTransfer,
                'antrean_tertahan' => $tertahan,
            ],
        ]);
    }

    /**
     * Daftar Proposal Non Program (dengan filter tahap & pencarian).
     */
    public function getProposals(Request $request): JsonResponse
    {
        $query = Proposal::where('jalur', 'Non Program')
            ->with(['initialRequirements', 'preSurveyDecisions', 'surveys', 'approval', 'spbRequirements', 'transferOrder.transferRecords', 'statusHistories']);

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('nomor_agenda', 'like', "%{$s}%")
                  ->orWhere('judul', 'like', "%{$s}%")
                  ->orWhere('nama_pengaju', 'like', "%{$s}%")
                  ->orWhere('kode_pelacakan', 'like', "%{$s}%");
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $proposals = $query->orderBy('id', 'desc')->paginate($request->get('per_page', 15));

        // Format items with completeness percentage
        $items = collect($proposals->items())->map(function ($p) {
            $completeness = $this->calculateCompleteness($p, true);
            return [
                'id' => $p->id,
                'nomor_agenda' => $p->nomor_agenda,
                'judul' => $p->judul,
                'perihal' => $p->perihal,
                'nama_pengaju' => $p->nama_pengaju,
                'kontak_pengaju' => $p->kontak_pengaju,
                'tanggal_terima' => $p->tanggal_terima ? $p->tanggal_terima->format('Y-m-d') : null,
                'referensi_arsip' => $p->referensi_arsip,
                'nominal_usulan' => $p->nominal_usulan,
                'nominal_disetujui' => $p->nominal_disetujui,
                'status' => $p->status,
                'kode_pelacakan' => $p->kode_pelacakan,
                'completeness' => $completeness,
                'created_at' => $p->created_at->format('Y-m-d H:i'),
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $items,
            'pagination' => [
                'current_page' => $proposals->currentPage(),
                'last_page' => $proposals->lastPage(),
                'total' => $proposals->total(),
            ],
        ]);
    }

    /**
     * Detail proposal lengkap beserta semua relasi & draf WhatsApp.
     */
    public function showProposalDetail(int $id): JsonResponse
    {
        $proposal = Proposal::with([
            'initialRequirements',
            'preSurveyDecisions',
            'surveys',
            'approval',
            'spbRequirements',
            'transferOrder.transferRecords',
            'statusHistories',
        ])->findOrFail($id);

        $completeness = $this->calculateCompleteness($proposal, true);

        // Generate WA Draft sesuai FR-12 & Section 2.6 PRD
        $waDraft = null;
        if ($proposal->status === 'Perlu Perbaikan' || $proposal->spbRequirements()->where('status', '!=', 'lengkap')->exists()) {
            $cleanPhone = preg_replace('/[^0-9]/', '', $proposal->kontak_pengaju);
            if (str_starts_with($cleanPhone, '0')) {
                $cleanPhone = '62' . substr($cleanPhone, 1);
            }

            $kekurangan = [];
            if ($proposal->status === 'Perlu Perbaikan') {
                $kekurangan = $proposal->initialRequirements
                    ->where('status', '!=', 'lengkap')
                    ->pluck('nama_syarat')
                    ->toArray();
                $msg = "Halo Bapak/Ibu {$proposal->nama_pengaju},\n\nKami dari Tim TJSL PT Pertamina Patra Niaga RU Dumai menginformasikan perihal proposal:\nNo. Agenda: *{$proposal->nomor_agenda}*\nJudul: *{$proposal->judul}*\n\nBerdasarkan verifikasi berkas awal, mohon melengkapi syarat fisik berikut:\n- " . implode("\n- ", $kekurangan) . "\n\nSilakan menyerahkan berkas perbaikan tersebut ke loket Sekretariat CSR Pertamina RU Dumai dengan membawa nomor agenda Anda. Terima kasih.";
            } else {
                $kekurangan = $proposal->spbRequirements
                    ->where('status', '!=', 'lengkap')
                    ->pluck('nama_syarat')
                    ->toArray();
                $msg = "Halo Bapak/Ibu {$proposal->nama_pengaju},\n\nKami dari Tim TJSL PT Pertamina Patra Niaga RU Dumai menginformasikan kelengkapan administrasi Surat Perintah Bayar (SPB) untuk No. Agenda *{$proposal->nomor_agenda}*.\n\nMohon menyerahkan berkas berikut:\n- " . implode("\n- ", $kekurangan) . "\n\nTerima kasih atas kerja samanya.";
            }

            $waDraft = [
                'phone' => $cleanPhone,
                'encoded_url' => 'https://wa.me/' . $cleanPhone . '?text=' . rawurlencode($msg),
                'kekurangan' => $kekurangan,
                'raw_message' => $msg,
            ];
        }

        return response()->json([
            'success' => true,
            'data' => [
                'proposal' => $proposal,
                'completeness' => $completeness,
                'wa_draft' => $waDraft,
            ],
        ]);
    }

    /**
     * FR-01: Admin menerima hardfile dan mencatat proposal baru.
     */
    public function storeProposal(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nomor_agenda' => 'required|string|max:100|unique:proposals,nomor_agenda',
            'judul' => 'required|string|max:255',
            'perihal' => 'nullable|string|max:255',
            'nama_pengaju' => 'required|string|max:200',
            'kontak_pengaju' => 'required|string|max:50',
            'alamat' => 'nullable|string|max:500',
            'tanggal_terima' => 'required|date',
            'referensi_arsip' => 'nullable|string|max:150',
            'nominal_usulan' => 'nullable|numeric|min:0',
        ]);

        return DB::transaction(function () use ($validated, $request) {
            $proposal = Proposal::create([
                'jalur' => 'Non Program',
                'nomor_agenda' => $validated['nomor_agenda'],
                'judul' => $validated['judul'],
                'perihal' => $validated['perihal'] ?? null,
                'nama_pengaju' => $validated['nama_pengaju'],
                'kontak_pengaju' => $validated['kontak_pengaju'],
                'alamat' => $validated['alamat'] ?? null,
                'tanggal_terima' => $validated['tanggal_terima'],
                'referensi_arsip' => $validated['referensi_arsip'] ?? null,
                'nominal_usulan' => $validated['nominal_usulan'] ?? 0,
                'status' => 'Diterima',
            ]);

            // Syarat Awal Default
            $defaultSyarat = [
                'Surat Permohonan Resmi',
                'Rincian Anggaran Biaya (RAB)',
                'Identitas Pengurus / KTP',
                'Foto Lokasi / Dokumentasi Awal',
                'Surat Keterangan Domisili / Legalitas',
            ];
            foreach ($defaultSyarat as $syarat) {
                ProposalInitialRequirement::create([
                    'proposal_id' => $proposal->id,
                    'nama_syarat' => $syarat,
                    'status' => 'belum_lengkap',
                    'catatan' => 'Menunggu verifikasi fisik berkas',
                ]);
            }

            // Inisialisasi 3 tahap pre-survey decision (Officer 1, Officer 2, Manager)
            foreach (['Officer 1', 'Officer 2', 'Manager'] as $tahap) {
                ProposalPreSurveyDecision::create([
                    'proposal_id' => $proposal->id,
                    'tahap' => $tahap,
                    'keputusan' => 'menunggu',
                ]);
            }

            // Inisialisasi syarat SPB
            $defaultSpb = ['KTP Pengurus', 'Invoice / Tagihan', 'Kuitansi Bermaterai', 'Dokumen Legalitas / Rekening Bank'];
            foreach ($defaultSpb as $spbSyarat) {
                ProposalSpbRequirement::create([
                    'proposal_id' => $proposal->id,
                    'nama_syarat' => $spbSyarat,
                    'status' => 'belum_lengkap',
                ]);
            }

            // Riwayat
            ProposalStatusHistory::create([
                'proposal_id' => $proposal->id,
                'status_sebelum' => null,
                'status_sesudah' => 'Diterima',
                'catatan_internal' => 'Proposal hardfile diterima Admin di loket.',
                'catatan_publik' => 'Proposal hardfile telah diterima oleh Sekretariat CSR Pertamina RU Dumai.',
                'tampil_publik' => true,
                'changed_by_name' => $request->user()?->name ?? 'Admin TJSL',
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Proposal hardfile berhasil dicatat dengan No. Agenda ' . $proposal->nomor_agenda,
                'data' => $proposal,
            ], 201);
        });
    }

    /**
     * FR-02 & FR-12: Pemeriksaan Berkas Awal.
     */
    public function updateInitialRequirements(Request $request, int $id): JsonResponse
    {
        $proposal = Proposal::findOrFail($id);
        $requirements = $request->validate([
            'items' => 'required|array',
            'items.*.id' => 'required|exists:proposal_initial_requirements,id',
            'items.*.status' => 'required|in:lengkap,belum_lengkap,perlu_perbaikan',
            'items.*.catatan' => 'nullable|string',
        ]);

        return DB::transaction(function () use ($proposal, $requirements, $request) {
            $hasIncomplete = false;
            foreach ($requirements['items'] as $item) {
                ProposalInitialRequirement::where('id', $item['id'])
                    ->where('proposal_id', $proposal->id)
                    ->update([
                        'status' => $item['status'],
                        'catatan' => $item['catatan'] ?? null,
                        'checked_at' => now(),
                    ]);
                if ($item['status'] !== 'lengkap') {
                    $hasIncomplete = true;
                }
            }

            $newStatus = $hasIncomplete ? 'Perlu Perbaikan' : 'Menunggu Persetujuan Officer';
            $oldStatus = $proposal->status;
            $proposal->update(['status' => $newStatus]);

            ProposalStatusHistory::create([
                'proposal_id' => $proposal->id,
                'status_sebelum' => $oldStatus,
                'status_sesudah' => $newStatus,
                'catatan_internal' => $hasIncomplete ? 'Pemeriksaan berkas: Ada syarat yang kurang/perlu perbaikan.' : 'Pemeriksaan berkas: Semua syarat awal lengkap, diteruskan ke Officer.',
                'catatan_publik' => $hasIncomplete ? 'Berkas memerlukan perbaikan / kelengkapan tambahan.' : 'Berkas administrasi lengkap, menunggu persetujuan Officer.',
                'tampil_publik' => true,
                'changed_by_name' => $request->user()?->name ?? 'Admin TJSL',
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Hasil pemeriksaan berkas awal berhasil diperbarui. Status proposal: ' . $newStatus,
            ]);
        });
    }

    /**
     * FR-02: Catat Keputusan Pejabat (Officer, lalu Manager).
     */
    public function recordDecision(Request $request, int $id): JsonResponse
    {
        $proposal = Proposal::findOrFail($id);

        $validated = $request->validate([
            'tahap' => 'required|in:Officer,Manager,Officer 1,Officer 2',
            'nama_pejabat' => 'nullable|string|max:150',
            'keputusan' => 'required|in:setuju,perlu_perbaikan,tolak',
            'catatan' => 'nullable|string',
        ]);

        return DB::transaction(function () use ($proposal, $validated, $request) {
            $tahap = $validated['tahap'];
            $keputusan = $validated['keputusan'];

            // Cek aturan hirarki: Manager baru boleh jika Officer sudah setuju
            if ($tahap === 'Manager') {
                $officer = ProposalPreSurveyDecision::where('proposal_id', $proposal->id)->where('tahap', 'Officer')->first();
                $officer1 = ProposalPreSurveyDecision::where('proposal_id', $proposal->id)->where('tahap', 'Officer 1')->first();
                $officer2 = ProposalPreSurveyDecision::where('proposal_id', $proposal->id)->where('tahap', 'Officer 2')->first();

                $officerApproved = ($officer && $officer->keputusan === 'setuju')
                    || ($officer1 && $officer1->keputusan === 'setuju' && $officer2 && $officer2->keputusan === 'setuju');

                if (!$officerApproved) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Pemeriksaan Manager hanya dapat dilakukan setelah Officer menyetujui proposal.',
                    ], 422);
                }
            }

            // Simpan keputusan
            ProposalPreSurveyDecision::updateOrCreate(
                ['proposal_id' => $proposal->id, 'tahap' => $tahap],
                [
                    'nama_pejabat' => $validated['nama_pejabat'] ?? $tahap,
                    'keputusan' => $keputusan,
                    'catatan' => $validated['catatan'] ?? null,
                    'decided_at' => now(),
                ]
            );

            // Perbarui status proposal
            $oldStatus = $proposal->status;
            $newStatus = $oldStatus;
            $publicNote = '';

            if ($keputusan === 'tolak') {
                $newStatus = 'Ditolak';
                $publicNote = "Proposal tidak disetujui pada tahap {$tahap}. Catatan: " . ($validated['catatan'] ?? '-');
            } elseif ($keputusan === 'perlu_perbaikan') {
                $newStatus = 'Perlu Perbaikan';
                $publicNote = "Terdapat catatan perbaikan dari {$tahap}.";
            } else {
                // Setuju
                if ($tahap === 'Officer') {
                    $newStatus = 'Menunggu Pemeriksaan Manager';
                    $publicNote = 'Persetujuan Officer telah selesai, menunggu persetujuan Manager.';
                } elseif ($tahap === 'Officer 1' || $tahap === 'Officer 2') {
                    // Cek apakah kedua officer sudah setuju (kompatibilitas data lama)
                    $o1 = ProposalPreSurveyDecision::where('proposal_id', $proposal->id)->where('tahap', 'Officer 1')->first();
                    $o2 = ProposalPreSurveyDecision::where('proposal_id', $proposal->id)->where('tahap', 'Officer 2')->first();
                    if ($o1?->keputusan === 'setuju' && $o2?->keputusan === 'setuju') {
                        $newStatus = 'Menunggu Pemeriksaan Manager';
                        $publicNote = 'Persetujuan Officer telah selesai, menunggu persetujuan Manager.';
                    } else {
                        $newStatus = 'Menunggu Persetujuan Officer';
                        $publicNote = "Persetujuan {$tahap} selesai.";
                    }
                } elseif ($tahap === 'Manager') {
                    $newStatus = 'Disetujui Manager';
                    $publicNote = 'Proposal disetujui Manager CSR dan siap untuk penugasan survei lokasi.';

                    // Terbitkan kode pelacakan publik secara berurutan jika belum ada (misal: TJSL-001, TJSL-002, ...)
                    if (!$proposal->kode_pelacakan) {
                        $lastProposal = Proposal::whereNotNull('kode_pelacakan')
                            ->orderBy('id', 'desc')
                            ->first();

                        $nextNumber = 1;
                        if ($lastProposal && preg_match('/TJSL-(\d+)/', $lastProposal->kode_pelacakan, $matches)) {
                            $nextNumber = (int)$matches[1] + 1;
                        }

                        $proposal->kode_pelacakan = 'TJSL-' . str_pad($nextNumber, 4, '0', STR_PAD_LEFT);
                        $proposal->kode_issued_at = now();
                    }
                }
            }

            $proposal->update(['status' => $newStatus]);

            ProposalStatusHistory::create([
                'proposal_id' => $proposal->id,
                'status_sebelum' => $oldStatus,
                'status_sesudah' => $newStatus,
                'catatan_internal' => "Keputusan dicatat untuk {$tahap}: " . strtoupper($keputusan) . ". " . ($validated['catatan'] ?? ''),
                'catatan_publik' => $publicNote,
                'tampil_publik' => true,
                'changed_by_name' => $request->user()?->name ?? 'Admin TJSL',
            ]);

            return response()->json([
                'success' => true,
                'message' => "Keputusan {$tahap} berhasil dicatat. Status: {$newStatus}",
                'kode_pelacakan' => $proposal->kode_pelacakan,
            ]);
        });
    }

    /**
     * FR-04: Penugasan dan input hasil survei lokasi.
     */
    public function recordSurvey(Request $request, int $id): JsonResponse
    {
        $proposal = Proposal::findOrFail($id);

        $validated = $request->validate([
            'nama_petugas' => 'required|string|max:150',
            'jadwal' => 'required|date',
            'tanggal_pelaksanaan' => 'nullable|date',
            'hasil' => 'nullable|string',
            'rekomendasi' => 'nullable|string',
            'nominal_rekomendasi' => 'nullable|numeric|min:0',
            'putaran_baru' => 'nullable|boolean',
        ]);

        return DB::transaction(function () use ($proposal, $validated, $request) {
            $latestSurvey = $proposal->surveys()->orderBy('putaran', 'desc')->first();
            $putaran = 1;
            if ($latestSurvey) {
                $putaran = !empty($validated['putaran_baru']) ? $latestSurvey->putaran + 1 : $latestSurvey->putaran;
            }

            $survey = ProposalSurvey::updateOrCreate(
                ['proposal_id' => $proposal->id, 'putaran' => $putaran],
                [
                    'nama_petugas' => $validated['nama_petugas'],
                    'jadwal' => $validated['jadwal'],
                    'tanggal_pelaksanaan' => $validated['tanggal_pelaksanaan'] ?? null,
                    'hasil' => $validated['hasil'] ?? null,
                    'rekomendasi' => $validated['rekomendasi'] ?? null,
                    'nominal_rekomendasi' => $validated['nominal_rekomendasi'] ?? 0,
                ]
            );

            $oldStatus = $proposal->status;
            $newStatus = !empty($validated['hasil']) ? 'Hasil Survei Diterima' : 'Survei Dijadwalkan';
            $proposal->update(['status' => $newStatus]);

            ProposalStatusHistory::create([
                'proposal_id' => $proposal->id,
                'status_sebelum' => $oldStatus,
                'status_sesudah' => $newStatus,
                'catatan_internal' => "Survei putaran {$putaran} diperbarui oleh " . ($request->user()?->name ?? 'Admin TJSL'),
                'catatan_publik' => !empty($validated['hasil']) ? 'Survei lokasi telah selesai dilaksanakan.' : 'Survei lokasi telah dijadwalkan pada ' . $validated['jadwal'],
                'tampil_publik' => true,
                'changed_by_name' => $request->user()?->name ?? 'Admin TJSL',
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Data survei lokasi berhasil disimpan.',
                'data' => $survey,
            ]);
        });
    }

    /**
     * FR-05 & FR-06: Penetapan Nominal Final & Surat Persetujuan.
     */
    public function recordApproval(Request $request, int $id): JsonResponse
    {
        $proposal = Proposal::findOrFail($id);

        $validated = $request->validate([
            'nominal_final' => 'required|numeric|min:1',
            'nomor_surat' => 'required|string|max:150',
            'tanggal_surat' => 'required|date',
            'pejabat_penetap' => 'nullable|string|max:150',
        ]);

        return DB::transaction(function () use ($proposal, $validated, $request) {
            $approval = ProposalApproval::updateOrCreate(
                ['proposal_id' => $proposal->id],
                [
                    'nominal_final' => $validated['nominal_final'],
                    'nomor_surat' => $validated['nomor_surat'],
                    'tanggal_surat' => $validated['tanggal_surat'],
                    'pejabat_penetap' => $validated['pejabat_penetap'] ?? 'Area Manager Comm, Rel & CSR',
                    'approved_at' => now(),
                ]
            );

            $proposal->update([
                'nominal_disetujui' => $validated['nominal_final'],
                'status' => 'Surat Persetujuan',
            ]);

            ProposalStatusHistory::create([
                'proposal_id' => $proposal->id,
                'status_sebelum' => 'Hasil Survei Diterima',
                'status_sesudah' => 'Surat Persetujuan',
                'catatan_internal' => "Surat Persetujuan terbit No. {$validated['nomor_surat']} dengan nominal final Rp " . number_format($validated['nominal_final'], 0, ',', '.'),
                'catatan_publik' => 'Surat Persetujuan Bantuan telah diterbitkan secara resmi.',
                'tampil_publik' => true,
                'changed_by_name' => $request->user()?->name ?? 'Admin TJSL',
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Surat persetujuan dan penetapan nominal final berhasil dicatat.',
                'data' => $approval,
            ]);
        });
    }

    /**
     * FR-06: Verifikasi Berkas SPB.
     */
    public function updateSpbRequirements(Request $request, int $id): JsonResponse
    {
        $proposal = Proposal::findOrFail($id);
        $requirements = $request->validate([
            'items' => 'required|array',
            'items.*.id' => 'nullable|integer',
            'items.*.nama_syarat' => 'nullable|string|max:255',
            'items.*.status' => 'required|in:lengkap,belum_lengkap,perlu_perbaikan',
            'items.*.catatan' => 'nullable|string',
            'nama_bank' => 'nullable|string|max:100',
            'nomor_rekening' => 'nullable|string|max:100',
            'nama_rekening' => 'nullable|string|max:200',
        ]);

        return DB::transaction(function () use ($proposal, $requirements, $request) {
            foreach ($requirements['items'] as $item) {
                if (!empty($item['id'])) {
                    ProposalSpbRequirement::where('id', $item['id'])
                        ->where('proposal_id', $proposal->id)
                        ->update([
                            'status' => $item['status'],
                            'catatan' => $item['catatan'] ?? null,
                            'verified_at' => now(),
                        ]);
                } elseif (!empty($item['nama_syarat'])) {
                    ProposalSpbRequirement::updateOrCreate(
                        [
                            'proposal_id' => $proposal->id,
                            'nama_syarat' => $item['nama_syarat'],
                        ],
                        [
                            'status' => $item['status'],
                            'catatan' => $item['catatan'] ?? null,
                            'verified_at' => now(),
                        ]
                    );
                }
            }

            $updateData = ['status' => 'Pemeriksaan Berkas SPB'];
            if (array_key_exists('nama_bank', $requirements)) {
                $updateData['nama_bank'] = $requirements['nama_bank'];
            }
            if (array_key_exists('nomor_rekening', $requirements)) {
                $updateData['nomor_rekening'] = $requirements['nomor_rekening'];
            }
            if (array_key_exists('nama_rekening', $requirements)) {
                $updateData['nama_rekening'] = $requirements['nama_rekening'];
            }
            $proposal->update($updateData);

            return response()->json([
                'success' => true,
                'message' => 'Checklist berkas SPB berhasil diperbarui.',
            ]);
        });
    }

    /**
     * FR-06: Catat SPB (Surat Perintah Bayar) & Konfirmasi GDrive Koperasi.
     */
    public function storeSpb(Request $request, int $id): JsonResponse
    {
        $proposal = Proposal::findOrFail($id);

        // Validasi: pastikan surat persetujuan ada & seluruh syarat SPB lengkap
        if (!$proposal->approval || $proposal->approval->nominal_final <= 0) {
            return response()->json([
                'success' => false,
                'message' => 'SPB belum dapat diterbitkan: Surat Persetujuan dan nominal final belum tercatat.',
            ], 422);
        }

        $incomplete = $proposal->spbRequirements()->where('status', '!=', 'lengkap')->count();
        if ($incomplete > 0) {
            return response()->json([
                'success' => false,
                'message' => "SPB belum dapat diterbitkan: Masih ada {$incomplete} berkas SPB yang belum lengkap/terverifikasi.",
            ], 422);
        }

        $validated = $request->validate([
            'nomor_spb' => 'required|string|max:150|unique:transfer_orders,nomor_spb',
            'tanggal_spb' => 'required|date',
            'gdrive_archived' => 'nullable|boolean',
            'gdrive_reference' => 'nullable|string|max:255',
        ]);

        return DB::transaction(function () use ($proposal, $validated, $request) {
            $transferOrder = TransferOrder::create([
                'proposal_id' => $proposal->id,
                'nomor_spb' => $validated['nomor_spb'],
                'tanggal_spb' => $validated['tanggal_spb'],
                'nominal' => $proposal->approval->nominal_final,
                'gdrive_archived' => $validated['gdrive_archived'] ?? false,
                'gdrive_reference' => $validated['gdrive_reference'] ?? null,
                'archived_at' => !empty($validated['gdrive_archived']) ? now() : null,
            ]);

            $newStatus = !empty($validated['gdrive_archived']) ? 'Menunggu Transfer' : 'SPB Terbit';
            $proposal->update(['status' => $newStatus]);

            ProposalStatusHistory::create([
                'proposal_id' => $proposal->id,
                'status_sebelum' => 'Pemeriksaan Berkas SPB',
                'status_sesudah' => $newStatus,
                'catatan_internal' => "Surat Perintah Bayar (SPB) terbit No. {$validated['nomor_spb']} senilai Rp " . number_format($proposal->approval->nominal_final, 0, ',', '.'),
                'catatan_publik' => 'Surat Perintah Bayar (SPB) telah diterbitkan dan diproses menuju antrean pembayaran.',
                'tampil_publik' => true,
                'changed_by_name' => $request->user()?->name ?? 'Admin TJSL',
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Surat Perintah Bayar (SPB) berhasil diterbitkan.',
                'data' => $transferOrder,
            ]);
        });
    }

    /**
     * FR-06: Konfirmasi Pengarsipan GDrive Koperasi.
     */
    public function recordKoperasiArchive(Request $request, int $id): JsonResponse
    {
        $proposal = Proposal::findOrFail($id);
        $transferOrder = $proposal->transferOrder;
        if (!$transferOrder) {
            return response()->json([
                'success' => false,
                'message' => 'SPB belum diterbitkan untuk proposal ini.',
            ], 422);
        }

        $validated = $request->validate([
            'gdrive_reference' => 'nullable|string|max:255',
        ]);

        return DB::transaction(function () use ($proposal, $transferOrder, $validated, $request) {
            $transferOrder->update([
                'gdrive_archived' => true,
                'gdrive_reference' => $validated['gdrive_reference'] ?? $transferOrder->gdrive_reference,
                'archived_at' => now(),
            ]);

            $proposal->update(['status' => 'Menunggu Transfer']);

            ProposalStatusHistory::create([
                'proposal_id' => $proposal->id,
                'status_sebelum' => 'SPB Terbit',
                'status_sesudah' => 'Menunggu Transfer',
                'catatan_internal' => 'Konfirmasi arsip GDrive Koperasi tercatat. Siap diproses transfer.',
                'catatan_publik' => 'Berkas pengarsipan telah lengkap, menunggu jadwal transfer perbankan.',
                'tampil_publik' => true,
                'changed_by_name' => $request->user()?->name ?? 'Admin TJSL',
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Konfirmasi pengarsipan GDrive Koperasi berhasil dicatat.',
            ]);
        });
    }

    /**
     * FR-07: Realisasi Transfer & Konfirmasi Bukti.
     */
    public function recordTransfer(Request $request, int $id): JsonResponse
    {
        $proposal = Proposal::findOrFail($id);
        $transferOrder = $proposal->transferOrder;
        if (!$transferOrder) {
            return response()->json([
                'success' => false,
                'message' => 'Belum ada SPB untuk proposal ini.',
            ], 422);
        }

        $validated = $request->validate([
            'status' => 'required|in:tertunda,gagal,terkonfirmasi',
            'tanggal' => 'required|date',
            'nominal_aktual' => 'required|numeric|min:0',
            'referensi' => 'nullable|string|max:150',
            'catatan_kendala' => 'nullable|string',
        ]);

        return DB::transaction(function () use ($proposal, $transferOrder, $validated, $request) {
            $record = TransferRecord::create([
                'transfer_order_id' => $transferOrder->id,
                'status' => $validated['status'],
                'tanggal' => $validated['tanggal'],
                'nominal_aktual' => $validated['nominal_aktual'],
                'referensi' => $validated['referensi'] ?? null,
                'catatan_kendala' => $validated['catatan_kendala'] ?? null,
            ]);

            $newStatus = $validated['status'] === 'terkonfirmasi' ? 'Transfer Terkonfirmasi' : 'Menunggu Transfer';
            $proposal->update(['status' => $newStatus]);

            ProposalStatusHistory::create([
                'proposal_id' => $proposal->id,
                'status_sebelum' => 'Menunggu Transfer',
                'status_sesudah' => $newStatus,
                'catatan_internal' => "Realisasi transfer: " . strtoupper($validated['status']) . " senilai Rp " . number_format($validated['nominal_aktual'], 0, ',', '.') . " (Ref: " . ($validated['referensi'] ?? '-') . ")",
                'catatan_publik' => $validated['status'] === 'terkonfirmasi' ? 'Penyaluran dana bantuan telah selesai dan terkonfirmasi berhasil ditransfer.' : 'Proses transfer dana sedang ditindaklanjuti.',
                'tampil_publik' => true,
                'changed_by_name' => $request->user()?->name ?? 'Admin TJSL',
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Catatan realisasi transfer berhasil disimpan.',
                'data' => $record,
            ]);
        });
    }

    /**
     * Pelacakan Publik (Untuk TjslPage - Pengunjung Publik).
     */
    public function publicTrackProposal(Request $request): JsonResponse
    {
        $query = $request->input('nomor') ?? $request->input('kode');
        if (!$query) {
            return response()->json([
                'success' => false,
                'message' => 'Harap masukkan kode pelacakan proposal.',
            ], 422);
        }

        // Cari berdasarkan kode pelacakan ATAU nomor agenda
        $proposal = Proposal::where('jalur', 'Non Program')
            ->where(function ($q) use ($query) {
                $q->where('kode_pelacakan', $query)
                  ->orWhere('nomor_agenda', $query);
            })
            ->first();

        if (!$proposal) {
            return response()->json([
                'success' => false,
                'message' => 'Kode pelacakan tidak ditemukan. Pastikan kode yang dimasukkan sesuai dengan yang tertera pada tanda terima proposal.',
            ], 404);
        }

        // Hanya sertakan riwayat yang ditandai tampil publik
        $publicHistories = $proposal->statusHistories()
            ->where('tampil_publik', true)
            ->get()
            ->map(function ($h) {
                return [
                    'status' => $h->status_sesudah,
                    'catatan' => $h->catatan_publik,
                    'tanggal' => $h->created_at->format('d M Y - H:i'),
                ];
            });

        return response()->json([
            'success' => true,
            'data' => [
                'nomor_agenda' => $proposal->nomor_agenda,
                'judul' => $proposal->judul,
                'nama_pengaju' => $proposal->nama_pengaju,
                'status' => $proposal->status,
                'tanggal_terima' => $proposal->tanggal_terima ? $proposal->tanggal_terima->format('d M Y') : null,
                'nominal_disetujui' => $proposal->nominal_disetujui,
                'kode_pelacakan' => $proposal->kode_pelacakan,
                'terakhir_diperbarui' => $proposal->updated_at->format('d M Y - H:i'),
                'riwayat' => $publicHistories,
            ],
        ]);
    }
}
