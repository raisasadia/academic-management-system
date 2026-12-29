<?php

namespace App\Http\Controllers;

use App\Models\Semester;
use App\Models\Department;
use App\Models\Student;
use App\Models\Teacher;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $studentCount = Student::where('is_archive', false)->count();
        $teacherCount = Teacher::where('is_archive', false)->count();
        $departmentCount = Department::where('is_archive', false)->count();
        $activeSemesterCount = Semester::where('status', 'Active')->where('is_archive', false)->count();

        return Inertia::render('Dashboard', compact('studentCount', 'teacherCount', 'departmentCount', 'activeSemesterCount'));
    }
}
