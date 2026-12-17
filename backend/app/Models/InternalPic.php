<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InternalPic extends Model
{
    protected $fillable = [
        'nama',
        'jabatan',
        'aktif',
    ];

    protected $casts = [
        'aktif' => 'boolean',
    ];
}
