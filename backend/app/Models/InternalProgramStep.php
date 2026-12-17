<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class InternalProgramStep extends Model
{
    protected $fillable = [
        'internal_program_id',
        'workflow_step_id',
        'status',
        'nomor_referensi',
        'link_dokumen',
        'catatan',
        'completed_at',
    ];

    protected $casts = [
        'completed_at' => 'datetime',
    ];

    public function program(): BelongsTo
    {
        return $this->belongsTo(InternalProgram::class, 'internal_program_id');
    }

    public function workflowStep(): BelongsTo
    {
        return $this->belongsTo(InternalWorkflowStep::class, 'workflow_step_id');
    }
}
