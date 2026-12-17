<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TransferOrder extends Model
{
    protected $table = 'transfer_orders';
    protected $guarded = ['id'];

    public function transferRecords(): HasMany
    {
        return $this->hasMany(TransferRecord::class, 'transfer_order_id')->orderBy('id', 'desc');
    }
}
