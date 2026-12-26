<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

// The `students` table (see database/schema/academic-management-system.sql)
class Student extends Model
{
    protected function casts(): array
    {
        return [
            'date_of_birth' => 'date:Y-m-d',
            'admission_date' => 'date:Y-m-d',
            'is_archive' => 'boolean',
        ];
    }

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class);
    }

    // The column is program_id, but the table is degree_programs
    public function program(): BelongsTo
    {
        return $this->belongsTo(DegreeProgram::class, 'program_id');
    }

    public function semester(): BelongsTo
    {
        return $this->belongsTo(Semester::class);
    }

    public function academicSession(): BelongsTo
    {
        return $this->belongsTo(AcademicSession::class);
    }

    // guardians.student_id points to students.id (not to the "CSE26001" student_id column)
    public function guardians(): HasMany
    {
        return $this->hasMany(Guardian::class);
    }
}
