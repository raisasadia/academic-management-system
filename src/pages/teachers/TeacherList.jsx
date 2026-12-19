import { useState } from 'react';
import { Link } from 'react-router-dom';

import AdminLayout from '../../layouts/AdminLayout';
import PageHeader from '../../components/PageHeader';
import Icon from '../../components/Icon';
import SearchInput from '../../components/SearchInput';
import teachers from '../../data/teachers';
import { departments } from '../../data/teacherOptions';

const departmentBadge = {
    CSE: "badge-cse",
    EEE: "badge-eee",
    ICE: "badge-ice",
    PHR: "badge-phr",
};

export default function TeacherList() {
    const [selectedDepartment, setSelectedDepartment] = useState("All");
    const [search, setSearch] = useState("");

    // Search and department filtering
    const filteredTeachers = teachers.filter((teacher) => {
        const searchableText = [
            teacher.teacherId,
            teacher.fullName,
            teacher.designation,
            teacher.personalEmail,
            teacher.department
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(
            search.trim().toLowerCase()
        );

        const matchesDepartment =
            selectedDepartment === "All" ||
            teacher.department === selectedDepartment;

        return matchesSearch && matchesDepartment;
    });

    return (
        <AdminLayout>

            <PageHeader
                title="Teacher Management"
                subtitle="View, search and manage teacher records."
                breadcrumb={[
                    { label: 'Home', path: '/' },
                    { label: 'Teachers' }
                ]}
            >
                <Link to="/teachers/create" className="btn-primary">
                    <Icon name="plus" className="h-4 w-4" />
                    Add Teacher
                </Link>
            </PageHeader>

            <div className="card overflow-hidden">

                {/* Toolbar */}
                <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center">

                    <SearchInput
                        className="flex-1"
                        placeholder="Search by name, designation, email or department..."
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
                            <option key={department.value} value={department.value}>
                                {department.value}
                            </option>
                        ))}
                    </select>

                </div>

                {/* Teacher Table */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-[640px] text-left">

                        <thead className="table-head">
                            <tr>
                                <th className="table-th">Name</th>
                                <th className="table-th">Department</th>
                                <th className="table-th">Designation</th>
                                <th className="table-th">Email</th>
                                <th className="table-th">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-line">

                            {filteredTeachers.map((teacher) => (
                                <tr
                                    key={teacher.id}
                                    className="transition hover:bg-brand-50/50"
                                >
                                    <td className="table-td">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                                                {teacher.fullName.charAt(0)}
                                            </div>

                                            <span className="font-semibold">
                                                {teacher.fullName}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="table-td">
                                        <span
                                            className={
                                                departmentBadge[teacher.department] ??
                                                "badge-default"
                                            }
                                        >
                                            {teacher.department}
                                        </span>
                                    </td>

                                    <td className="table-td text-muted">
                                        {teacher.designation}
                                    </td>

                                    <td className="table-td text-muted">
                                        {teacher.personalEmail}
                                    </td>

                                    <td className="table-td">
                                        <Link
                                            to={`/teachers/${teacher.id}`}
                                            className="btn-primary"
                                        >
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))}

                            {filteredTeachers.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-5 py-14 text-center">
                                        <p className="font-semibold">No teachers found</p>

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
                    <span className="font-semibold text-ink">{filteredTeachers.length}</span>{" "}
                    of{" "}
                    <span className="font-semibold text-ink">{teachers.length}</span>{" "}
                    teachers
                </div>

            </div>

        </AdminLayout>
    );
}