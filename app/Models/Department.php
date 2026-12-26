<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

// The `departments` table: department_code (CSE, EEE ...) and department_name
class Department extends Model
{
    protected function casts(): array
    {
        return [
            'is_archive' => 'boolean',
        ];
    }
}
