<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

// The `guardians` table: a student can have several guardians, one marked is_primary
class Guardian extends Model
{
    protected function casts(): array
    {
        return [
            'is_primary' => 'boolean',
            'is_archive' => 'boolean',
        ];
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class);
    }
}
