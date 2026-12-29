import { useState } from 'react';
import { Link } from '@inertiajs/react';

import PageHeader from '../../components/PageHeader';
import Icon from '../../components/Icon';
import SearchInput from '../../components/SearchInput';

// `students` comes from StudentController@index (app/Http/Controllers/StudentController.php)
export default function StudentList({ students, departments }) {
    const [selectedDepartment, setSelectedDepartment] = useState("All");
    const [search, setSearch] = useState("");

    // Search and department filtering
    const filteredStudents = students.filter((student) => {
        const searchableText = [
            student.student_id,
            student.full_name,
            student.personal_email,
            student.department_code,
            student.department_color_code,
            student.status
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(
            search.trim().toLowerCase()
        );

        const matchesDepartment =
            selectedDepartment === "All" ||
            student.department_code === selectedDepartment;

        return matchesSearch && matchesDepartment;
    });

    return (
        <>

            <PageHeader
                title="Student Management"
                subtitle="View, search and manage student records."
                breadcrumb={[
                    { label: 'Home', path: '/admin' },
                    { label: 'Students' }
                ]}
            >
                <Link href="/admin/students/create" className="btn-primary">
                    <Icon name="plus" className="h-4 w-4" />
                    Add Student
                </Link>
            </PageHeader>

            <div className="card overflow-hidden">

                {/* Toolbar */}
                <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center">

                    <SearchInput
                        className="flex-1"
                        placeholder="Search by ID, name, email or department..."
                        value={search}
                        onChange={setSearch}
                    />

                    <select
                        className="field sm:w-48"
                        value={selectedDepartment}
                        onChange={(event) => setSelectedDepartment(event.target.value)}
                    >
                        <option value="All">All Departments</option>
                        {departments.map((department) => (
                            <option key={department.id} value={department.department_code}>
                                {department.department_code}
                            </option>
                        ))}
                    </select>

                </div>

                {/* Student Table */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-[640px] text-left">

                        <thead className="table-head">
                            <tr>
                                <th className="table-th">Student ID</th>
                                <th className="table-th">Name</th>
                                <th className="table-th">Department</th>
                                <th className="table-th">Email</th>
                                <th className="table-th">Status</th>
                                <th className="table-th">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-line">

                            {filteredStudents.map((student) => (
                                <tr
                                    key={student.id}
                                    className="transition hover:bg-brand-50/50"
                                >
                                    <td className="table-td font-mono text-muted">
                                        {student.student_id}
                                    </td>

                                    <td className="table-td">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                                                {student.full_name.charAt(0)}
                                            </div>

                                            <span className="font-semibold">
                                                {student.full_name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="table-td">
                                        <span
                                            className={
                                                `${student.department_color_code} ??
                                                "badge-default"`
                                            }
                                        >
                                            {student.department_code}
                                        </span>
                                    </td>

                                    <td className="table-td text-muted">
                                        {student.personal_email}
                                    </td>

                                    <td className="table-td text-muted">
                                        {student.status}
                                    </td>

                                    <td className="table-td">
                                        <Link
                                            href={`/admin/students/${student.id}`}
                                            className="btn-primary"
                                        >
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))}

                            {filteredStudents.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-5 py-14 text-center">
                                        <p className="font-semibold">No students found</p>

                                        <p className="mt-1 text-sm text-muted">
                                            Try a different keyword or department.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Footer */}
                <div className="border-t border-line px-5 py-3 text-sm text-muted">
                    Showing{" "}
                    <span className="font-semibold text-ink">{filteredStudents.length}</span>{" "}
                    of{" "}
                    <span className="font-semibold text-ink">{students.length}</span>{" "}
                    students
                </div>

            </div>

        </>
    );
}