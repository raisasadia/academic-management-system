<?php

namespace App\Http\Controllers;

use App\Models\Guardian;
use App\Models\Department;
use App\Models\Program;
use App\Models\Semester;
use App\Models\AcademicSession;
use App\Models\Student;
use Inertia\Inertia;
use Inertia\Response;

class StudentController extends Controller
{
    // The relations every student page needs, loaded in one go
    private const RELATIONS = ['department', 'program', 'semester', 'academicSession'];

    public function index(): Response
    {   
        $students = Student::leftJoin('departments', 'students.department_id', '=', 'departments.id')
            ->leftJoin('semesters', 'students.semester_id', '=', 'semesters.id')
            ->leftJoin('academic_sessions', 'students.academic_session_id', '=', 'academic_sessions.id')
            ->select(
                'students.id',
                'students.student_id',
                'students.full_name',
                'students.personal_email',
                'departments.department_code',
                'departments.department_color_code',
                'students.status'
            )
            ->get();
        $departments = Department::select('id','department_code')
            ->where('is_archive', 0)->get();
// dd($students);
        return Inertia::render('students/StudentList', compact('students', 'departments'));
    }

    public function create(): Response
    {
        return Inertia::render('students/StudentCreate', [
            // Needed to work out the next student ID (CSE26001 -> CSE26002)
            'existingStudentIds' => Student::pluck('student_id'),
        ]);
    }

    public function view(Student $student): Response
    {
        $student->load([...self::RELATIONS, 'guardians' => fn ($query) => $query->where('is_archive', false)]);

        return Inertia::render('students/StudentView', [
            'student' => [
                ...$this->toFormValues($student),
                // Full names for reading (the form only needs the codes)
                'departmentName' => $student->department->department_name,
                'programName' => $student->program?->program_name ?? '',
                'semesterName' => $student->semester?->semester_name ?? '',
            ],
            'guardians' => $student->guardians->map(fn (Guardian $guardian) => [
                'id' => $guardian->id,
                'fullName' => $guardian->full_name,
                'relationship' => $guardian->relationship ?? '',
                'phone' => $guardian->phone ?? '',
                'email' => $guardian->email ?? '',
                'occupation' => $guardian->occupation ?? '',
                'isPrimary' => $guardian->is_primary,
            ]),
        ]);
    }

    public function edit(Student $student): Response
    {
        $student->load(self::RELATIONS);

        return Inertia::render('students/StudentEdit', [
            'student' => $this->toFormValues($student),
        ]);
    }

    /**
     * Database row -> the field names the React student form uses (emptyStudent in studentOptions.js).
     * `?? ''` because React inputs must not get null.
     */
    private function toFormValues(Student $student): array
    {
        return [
            'id' => $student->id,
            'studentId' => $student->student_id,

            // Academic information
            'department' => $student->department->department_code,
            'program' => $student->program?->program_code ?? '',
            'admissionDate' => $student->admission_date?->format('Y-m-d') ?? '',
            'academicSession' => $student->academicSession?->session_name ?? '',
            'semester' => (string) ($student->semester?->semester_number ?? ''),
            'status' => $student->status,

            // Personal information
            'fullName' => $student->full_name,
            'dateOfBirth' => $student->date_of_birth?->format('Y-m-d') ?? '',
            'gender' => $student->gender ?? '',
            'bloodGroup' => $student->blood_group ?? '',

            // Contact information
            'phone' => $student->phone ?? '',
            'personalEmail' => $student->personal_email ?? '',
            'eduEmailStatus' => $student->edu_email_status,
            'eduEmail' => $student->university_email ?? '',

            // Address (one text column each in the database)
            'presentAddress' => $student->present_address ?? '',
            'permanentAddress' => $student->permanent_address ?? '',
        ];
    }
}
