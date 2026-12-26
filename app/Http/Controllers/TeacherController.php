<?php

namespace App\Http\Controllers;

use App\Models\Teacher;
use Inertia\Inertia;
use Inertia\Response;

class TeacherController extends Controller
{
    public function index(): Response
    {
        $teachers = Teacher::with('department')
            ->where('is_archive', false)
            ->orderBy('full_name')
            ->get()
            ->map(fn (Teacher $teacher) => [
                'id' => $teacher->id,
                'fullName' => $teacher->full_name,
                'department' => $teacher->department->department_code,
                'designation' => $teacher->designation ?? '',
                'email' => $teacher->email ?? '',
            ]);

        return Inertia::render('teachers/TeacherList', [
            'teachers' => $teachers,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('teachers/TeacherCreate');
    }

    public function show(Teacher $teacher): Response
    {
        $teacher->load('department');

        return Inertia::render('teachers/TeacherView', [
            'teacher' => [
                ...$this->toFormValues($teacher),
                'departmentName' => $teacher->department->department_name,
            ],
        ]);
    }

    public function edit(Teacher $teacher): Response
    {
        $teacher->load('department');

        return Inertia::render('teachers/TeacherEdit', [
            'teacher' => $this->toFormValues($teacher),
        ]);
    }

    /**
     * Database row -> the field names the React teacher form uses (emptyTeacher in teacherOptions.js).
     * The teachers table only has these columns; the form's other fields stay empty for now.
     */
    private function toFormValues(Teacher $teacher): array
    {
        return [
            'id' => $teacher->id,
            'department' => $teacher->department->department_code,
            'designation' => $teacher->designation ?? '',
            'joiningDate' => $teacher->joining_date?->format('Y-m-d') ?? '',
            'status' => $teacher->status,
            'fullName' => $teacher->full_name,
            'phone' => $teacher->phone ?? '',
            'personalEmail' => $teacher->email ?? '',
        ];
    }
}
