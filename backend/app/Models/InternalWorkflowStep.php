<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class InternalWorkflowStep extends Model
{
    protected $fillable = [
        'kode',
        'nama',
        'urutan',
        'aktif',
    ];

    protected $casts = [
        'urutan' => 'integer',
        'aktif' => 'boolean',
    ];

    public function programSteps(): HasMany
    {
        return $this->hasMany(InternalProgramStep::class, 'workflow_step_id');
    }
}
