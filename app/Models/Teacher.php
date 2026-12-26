<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

// The `teachers` table (see database/schema/academic-management-system.sql)
class Teacher extends Model
{
    protected function casts(): array
    {
        return [
            'joining_date' => 'date:Y-m-d',
            'is_archive' => 'boolean',
        ];
    }

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class);
    }
}
