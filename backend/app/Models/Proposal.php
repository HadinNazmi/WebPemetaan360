<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Proposal extends Model
{
    protected $table = 'proposals';
    protected $guarded = ['id'];

    protected $casts = [
        'tanggal_terima' => 'date',
        'nominal_usulan' => 'float',
        'nominal_disetujui' => 'float',
        'kode_issued_at' => 'datetime',
    ];

    public function initialRequirements(): HasMany
    {
        return $this->hasMany(ProposalInitialRequirement::class, 'proposal_id');
    }

    public function preSurveyDecisions(): HasMany
    {
        return $this->hasMany(ProposalPreSurveyDecision::class, 'proposal_id');
    }

    public function surveys(): HasMany
    {
        return $this->hasMany(ProposalSurvey::class, 'proposal_id');
    }

    public function approval(): HasOne
    {
        return $this->hasOne(ProposalApproval::class, 'proposal_id');
    }

    public function spbRequirements(): HasMany
    {
        return $this->hasMany(ProposalSpbRequirement::class, 'proposal_id');
    }

    public function transferOrder(): HasOne
    {
        return $this->hasOne(TransferOrder::class, 'proposal_id');
    }

    public function statusHistories(): HasMany
    {
        return $this->hasMany(ProposalStatusHistory::class, 'proposal_id')->orderBy('id', 'desc');
    }
}
