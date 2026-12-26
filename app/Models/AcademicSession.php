<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

// The `academic_sessions` table: session_name like "2026-2027"
class AcademicSession extends Model
{
    protected function casts(): array
    {
        return [
            'start_date' => 'date:Y-m-d',
            'end_date' => 'date:Y-m-d',
            'is_archive' => 'boolean',
        ];
    }
}
