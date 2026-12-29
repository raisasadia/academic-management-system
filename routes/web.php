<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\TeacherController;
use Illuminate\Support\Facades\Route;

// No login yet, so the site opens on the admin portal
Route::redirect('/', '/admin');

// Admin portal: every admin page lives under /admin
Route::prefix('admin')->group(function () {
    Route::get('/', DashboardController::class);

    // /admin/students, /admin/students/create, /admin/students/{id}, /admin/students/{id}/edit
    Route::resource('students', StudentController::class)->only(['index', 'create', 'view', 'edit']);
    Route::resource('teachers', TeacherController::class)->only(['index', 'create', 'show', 'edit']);
});

// Later: /teacher (teacher portal) and /student (student portal)
