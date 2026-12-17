<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\InternalProgram;
use App\Models\InternalProgramStep;
use App\Models\InternalWorkflowStep;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class InternalProgramController extends Controller
{
    public const KELOMPOK_LIST = [
        'TJSL Terprogram',
        'TJSL Tidak Terprogram',
        'Support',
    ];

    private function ensureWorkflowSteps()
    {
        if (InternalWorkflowStep::count() === 0) {
            $defaults = [
                ['kode' => 'proposal', 'nama' => 'Proposal', 'urutan' => 1],
                ['kode' => 'sow', 'nama' => 'SOW', 'urutan' => 2],
                ['kode' => 'rab', 'nama' => 'RAB', 'urutan' => 3],
                ['kode' => 'req_pr', 'nama' => 'Req PR', 'urutan' => 4],
                ['kode' => 'mou_spk', 'nama' => 'MoU / SPK', 'urutan' => 5],
                ['kode' => 'po', 'nama' => 'PO', 'urutan' => 6],
                ['kode' => 'sa', 'nama' => 'SA', 'urutan' => 7],
                ['kode' => 'sp3', 'nama' => 'SP3', 'urutan' => 8],
            ];
            foreach ($defaults as $item) {
                InternalWorkflowStep::create($item + ['aktif' => true]);
            }
        }

        return InternalWorkflowStep::where('aktif', true)->orderBy('urutan')->get();
    }

    private function formatProgram(InternalProgram $program, $workflowSteps): array
    {
        $stepMap = $program->steps->keyBy('workflow_step_id');
        $formattedSteps = [];
        $completed = 0;
        $kendalaCount = 0;

        foreach ($workflowSteps as $wf) {
            $ps = $stepMap->get($wf->id);
            $status = $ps ? $ps->status : 'belum';
            if ($status === 'selesai') {
                $completed++;
            } elseif ($status === 'kendala') {
                $kendalaCount++;
            }

            $formattedSteps[] = [
                'id' => $ps ? $ps->id : null,
                'workflow_step_id' => $wf->id,
                'kode' => $wf->kode,
                'nama' => $wf->nama,
                'urutan' => $wf->urutan,
                'status' => $status,
                'nomor_referensi' => $ps?->nomor_referensi,
                'link_dokumen' => $ps?->link_dokumen,
                'catatan' => $ps?->catatan,
                'completed_at' => $ps?->completed_at?->toIso8601String(),
                'completed_at_label' => $ps?->completed_at?->format('d/m/Y H:i'),
            ];
        }

        $total = $workflowSteps->count();
        $percentage = $total > 0 ? (int) round(($completed / $total) * 100) : 0;

        $statusLabel = 'Belum Mulai';
        if ($total > 0 && $completed === $total) {
            $statusLabel = 'Selesai';
        } elseif ($completed > 0 || $kendalaCount > 0) {
            $statusLabel = 'On Progress';
        }

        return [
            'id' => $program->id,
            'jenis' => $program->jenis,
            'kelompok' => $program->kelompok,
            'tahun' => $program->tahun,
            'nama_program' => $program->nama_program,
            'pic' => $program->pic,
            'nilai_anggaran' => (float) $program->nilai_anggaran,
            'vendor' => $program->vendor,
            'kegiatan' => $program->kegiatan,
            'tanggal_pencairan' => $program->tanggal_pencairan?->format('Y-m-d'),
            'tanggal_pencairan_label' => $program->tanggal_pencairan?->format('d/m/Y'),
            'link_dokumen' => $program->link_dokumen,
            'urutan' => $program->urutan,
            'steps' => $formattedSteps,
            'completed_steps' => $completed,
            'total_steps' => $total,
            'progress_percentage' => $percentage,
            'status_label' => $statusLabel,
            'has_kendala' => $kendalaCount > 0,
            'kendala_count' => $kendalaCount,
            'updated_at' => $program->updated_at?->toIso8601String(),
        ];
    }

    public function index(Request $request): JsonResponse
    {
        $workflowSteps = $this->ensureWorkflowSteps();

        $baseQuery = InternalProgram::with('steps')
            ->orderByRaw("FIELD(kelompok, 'TJSL Terprogram', 'TJSL Tidak Terprogram', 'Support')")
            ->orderBy('urutan')
            ->orderBy('id');

        if ($request->filled('tahun')) {
            $baseQuery->where('tahun', (int) $request->tahun);
        }
        if ($request->filled('jenis')) {
            $baseQuery->where('jenis', $request->jenis);
        }
        if ($request->filled('kelompok')) {
            $baseQuery->where('kelompok', $request->kelompok);
        }

        $allPrograms = $baseQuery->get()->map(fn ($p) => $this->formatProgram($p, $workflowSteps));

        // Filter untuk daftar tabel
        $filtered = $allPrograms;

        if ($request->filled('status')) {
            $filtered = $filtered->where('status_label', $request->status);
        }
        if ($request->filled('pic')) {
            $picFilter = strtolower($request->pic);
            $filtered = $filtered->filter(fn ($p) => $p['pic'] && str_contains(strtolower($p['pic']), $picFilter));
        }
        if ($request->filled('kendala') && $request->boolean('kendala')) {
            $filtered = $filtered->where('has_kendala', true);
        }
        if ($request->filled('search')) {
            $s = strtolower(trim($request->search));
            $filtered = $filtered->filter(function ($p) use ($s) {
                return str_contains(strtolower($p['nama_program'] ?? ''), $s)
                    || str_contains(strtolower($p['pic'] ?? ''), $s)
                    || str_contains(strtolower($p['vendor'] ?? ''), $s)
                    || str_contains(strtolower($p['kegiatan'] ?? ''), $s);
            });
        }

        // Hitung summary dari seluruh program pada tahun/jenis terpilih
        $byKelompok = [];
        foreach (self::KELOMPOK_LIST as $kel) {
            $group = $allPrograms->where('kelompok', $kel);
            $byKelompok[] = [
                'kelompok' => $kel,
                'total' => $group->count(),
                'selesai' => $group->where('status_label', 'Selesai')->count(),
                'on_progress' => $group->where('status_label', 'On Progress')->count(),
                'belum_mulai' => $group->where('status_label', 'Belum Mulai')->count(),
                'total_anggaran' => (float) $group->sum('nilai_anggaran'),
            ];
        }

        // Bottlenecks per tahap
        $bottlenecks = [];
        foreach ($workflowSteps as $wf) {
            $selesaiCount = 0;
            $kendalaCount = 0;
            $belumCount = 0;
            foreach ($allPrograms as $prog) {
                $step = collect($prog['steps'])->firstWhere('workflow_step_id', $wf->id);
                if (!$step || $step['status'] === 'belum') {
                    $belumCount++;
                } elseif ($step['status'] === 'kendala') {
                    $kendalaCount++;
                } else {
                    $selesaiCount++;
                }
            }
            $bottlenecks[] = [
                'workflow_step_id' => $wf->id,
                'kode' => $wf->kode,
                'nama' => $wf->nama,
                'selesai_count' => $selesaiCount,
                'kendala_count' => $kendalaCount,
                'belum_count' => $belumCount,
            ];
        }

        // Unique PIC list
        $pics = $allPrograms
            ->pluck('pic')
            ->filter()
            ->flatMap(fn ($p) => array_map('trim', explode(',', $p)))
            ->filter()
            ->unique()
            ->sort()
            ->values();

        return response()->json([
            'success' => true,
            'data' => [
                'items' => $filtered->values(),
                'summary' => [
                    'total_program' => $allPrograms->count(),
                    'selesai' => $allPrograms->where('status_label', 'Selesai')->count(),
                    'on_progress' => $allPrograms->where('status_label', 'On Progress')->count(),
                    'belum_mulai' => $allPrograms->where('status_label', 'Belum Mulai')->count(),
                    'dengan_kendala' => $allPrograms->where('has_kendala', true)->count(),
                    'total_anggaran' => (float) $allPrograms->sum('nilai_anggaran'),
                    'total_anggaran_selesai' => (float) $allPrograms->where('status_label', 'Selesai')->sum('nilai_anggaran'),
                    'by_kelompok' => $byKelompok,
                    'bottlenecks' => $bottlenecks,
                    'pics' => $pics,
                    'workflow_steps' => $workflowSteps->map(fn ($w) => [
                        'id' => $w->id,
                        'kode' => $w->kode,
                        'nama' => $w->nama,
                        'urutan' => $w->urutan,
                    ]),
                ],
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'jenis' => 'nullable|in:TJSL,PROPER',
            'kelompok' => 'required|in:TJSL Terprogram,TJSL Tidak Terprogram,Support',
            'tahun' => 'nullable|integer|min:2020|max:2100',
            'nama_program' => 'required|string|max:255',
            'pic' => 'nullable|string|max:255',
            'nilai_anggaran' => 'nullable|numeric|min:0',
            'vendor' => 'nullable|string|max:255',
            'kegiatan' => 'nullable|string',
            'tanggal_pencairan' => 'nullable|date',
            'link_dokumen' => 'nullable|string',
        ]);

        $workflowSteps = $this->ensureWorkflowSteps();

        $program = DB::transaction(function () use ($validated, $workflowSteps) {
            $maxUrutan = InternalProgram::where('kelompok', $validated['kelompok'])->max('urutan') ?? 0;

            $program = InternalProgram::create([
                'jenis' => $validated['jenis'] ?? 'TJSL',
                'kelompok' => $validated['kelompok'],
                'tahun' => $validated['tahun'] ?? 2026,
                'nama_program' => $validated['nama_program'],
                'pic' => $validated['pic'] ?? null,
                'nilai_anggaran' => $validated['nilai_anggaran'] ?? 0,
                'vendor' => $validated['vendor'] ?? null,
                'kegiatan' => $validated['kegiatan'] ?? null,
                'tanggal_pencairan' => $validated['tanggal_pencairan'] ?? null,
                'link_dokumen' => $validated['link_dokumen'] ?? null,
                'urutan' => $maxUrutan + 1,
            ]);

            foreach ($workflowSteps as $wf) {
                InternalProgramStep::create([
                    'internal_program_id' => $program->id,
                    'workflow_step_id' => $wf->id,
                    'status' => 'belum',
                ]);
            }

            return $program->load('steps');
        });

        return response()->json([
            'success' => true,
            'message' => 'Program internal berhasil ditambahkan.',
            'data' => $this->formatProgram($program, $workflowSteps),
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $program = InternalProgram::with('steps')->findOrFail($id);

        $validated = $request->validate([
            'jenis' => 'nullable|in:TJSL,PROPER',
            'kelompok' => 'required|in:TJSL Terprogram,TJSL Tidak Terprogram,Support',
            'tahun' => 'nullable|integer|min:2020|max:2100',
            'nama_program' => 'required|string|max:255',
            'pic' => 'nullable|string|max:255',
            'nilai_anggaran' => 'nullable|numeric|min:0',
            'vendor' => 'nullable|string|max:255',
            'kegiatan' => 'nullable|string',
            'tanggal_pencairan' => 'nullable|date',
            'link_dokumen' => 'nullable|string',
        ]);

        $program->update([
            'jenis' => $validated['jenis'] ?? $program->jenis,
            'kelompok' => $validated['kelompok'],
            'tahun' => $validated['tahun'] ?? $program->tahun,
            'nama_program' => $validated['nama_program'],
            'pic' => $validated['pic'] ?? null,
            'nilai_anggaran' => $validated['nilai_anggaran'] ?? 0,
            'vendor' => $validated['vendor'] ?? null,
            'kegiatan' => $validated['kegiatan'] ?? null,
            'tanggal_pencairan' => $validated['tanggal_pencairan'] ?? null,
            'link_dokumen' => $validated['link_dokumen'] ?? null,
        ]);

        $workflowSteps = $this->ensureWorkflowSteps();

        return response()->json([
            'success' => true,
            'message' => 'Data program berhasil diperbarui.',
            'data' => $this->formatProgram($program->fresh('steps'), $workflowSteps),
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $program = InternalProgram::findOrFail($id);
        $program->delete();

        return response()->json([
            'success' => true,
            'message' => 'Program berhasil dihapus.',
        ]);
    }

    public function updateStep(Request $request, int $id, int $stepId): JsonResponse
    {
        $program = InternalProgram::findOrFail($id);
        $workflowStep = InternalWorkflowStep::findOrFail($stepId);

        $validated = $request->validate([
            'status' => 'required|in:belum,kendala,selesai',
            'nomor_referensi' => 'nullable|string|max:150',
            'link_dokumen' => 'nullable|string',
            'catatan' => 'nullable|string',
        ]);

        $step = InternalProgramStep::firstOrNew([
            'internal_program_id' => $program->id,
            'workflow_step_id' => $workflowStep->id,
        ]);

        $step->status = $validated['status'];
        if (array_key_exists('nomor_referensi', $validated)) {
            $step->nomor_referensi = $validated['nomor_referensi'];
        }
        if (array_key_exists('link_dokumen', $validated)) {
            $step->link_dokumen = $validated['link_dokumen'];
        }
        if (array_key_exists('catatan', $validated)) {
            $step->catatan = $validated['catatan'];
        }

        if ($validated['status'] === 'selesai') {
            $step->completed_at = $step->completed_at ?? now();
        } else {
            $step->completed_at = null;
        }

        $step->save();

        $workflowSteps = $this->ensureWorkflowSteps();

        return response()->json([
            'success' => true,
            'message' => "Tahap {$workflowStep->nama} berhasil diperbarui.",
            'data' => $this->formatProgram($program->fresh('steps'), $workflowSteps),
        ]);
    }
}
