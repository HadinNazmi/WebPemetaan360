<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class InternalProgram extends Model
{
    protected $fillable = [
        'jenis',
        'kelompok',
        'tahun',
        'nama_program',
        'pic',
        'nilai_anggaran',
        'vendor',
        'kegiatan',
        'tanggal_pencairan',
        'link_dokumen',
        'urutan',
    ];

    protected $casts = [
        'tahun' => 'integer',
        'nilai_anggaran' => 'decimal:2',
        'tanggal_pencairan' => 'date:Y-m-d',
        'urutan' => 'integer',
    ];

    public function steps(): HasMany
    {
        return $this->hasMany(InternalProgramStep::class, 'internal_program_id');
    }
}
