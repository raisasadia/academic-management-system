<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

// The `degree_programs` table: program_code (BSc, MSc ...) and program_name
class DegreeProgram extends Model
{
    protected function casts(): array
    {
        return [
            'is_archive' => 'boolean',
        ];
    }
}
