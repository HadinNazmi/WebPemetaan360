<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\InternalPic;
use App\Models\InternalProgram;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InternalPicController extends Controller
{
    private function ensureInitialPics(): void
    {
        if (InternalPic::count() > 0) {
            return;
        }

        $names = InternalProgram::whereNotNull('pic')
            ->pluck('pic')
            ->flatMap(fn ($p) => array_map('trim', explode(',', $p)))
            ->filter()
            ->unique()
            ->sort()
            ->values();

        foreach ($names as $name) {
            InternalPic::firstOrCreate(
                ['nama' => $name],
                ['aktif' => true]
            );
        }
    }

    public function index(Request $request): JsonResponse
    {
        $this->ensureInitialPics();

        $query = InternalPic::orderBy('nama');
        if ($request->boolean('aktif')) {
            $query->where('aktif', true);
        }

        return response()->json([
            'success' => true,
            'data' => $query->get(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:100|unique:internal_pics,nama',
            'jabatan' => 'nullable|string|max:150',
            'aktif' => 'nullable|boolean',
        ]);

        $pic = InternalPic::create([
            'nama' => trim($validated['nama']),
            'jabatan' => $validated['jabatan'] ?? null,
            'aktif' => $validated['aktif'] ?? true,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Data PIC berhasil ditambahkan.',
            'data' => $pic,
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $pic = InternalPic::findOrFail($id);

        $validated = $request->validate([
            'nama' => 'required|string|max:100|unique:internal_pics,nama,' . $pic->id,
            'jabatan' => 'nullable|string|max:150',
            'aktif' => 'nullable|boolean',
        ]);

        $pic->update([
            'nama' => trim($validated['nama']),
            'jabatan' => $validated['jabatan'] ?? null,
            'aktif' => $validated['aktif'] ?? $pic->aktif,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Data PIC berhasil diperbarui.',
            'data' => $pic,
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $pic = InternalPic::findOrFail($id);
        $pic->delete();

        return response()->json([
            'success' => true,
            'message' => 'Data PIC berhasil dihapus.',
        ]);
    }
}
