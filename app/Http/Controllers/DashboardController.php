<?php

namespace App\Http\Controllers;

use App\Models\Semester;
use App\Models\Student;
use App\Models\Teacher;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Dashboard', [
            'counts' => [
                'students' => Student::where('is_archive', false)->count(),
                'teachers' => Teacher::where('is_archive', false)->count(),
                'courses' => DB::table('courses')->where('is_archive', false)->count(),
                'activeSemesters' => Semester::where('status', 'Active')->where('is_archive', false)->count(),
            ],
        ]);
    }
}
