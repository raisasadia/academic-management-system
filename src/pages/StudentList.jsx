import { useState } from 'react';
import AdminLayout from '../layouts/AdminLayout';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import SearchInput from '../components/SearchInput';
import students from '../data/students';

const departmentBadge = {
    CSE: "badge-cse",
    EEE: "badge-eee",
    ICE: "badge-ice",
};

export default function StudentList() {
    const [selectedDepartment, setSelectedDepartment] = useState("All");
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [studentData, setStudentData] = useState(students);
    
    const [newStudent, setNewStudent] = useState({
        studentId: "",
        name: "",
        email: "",
        department: "CSE"
    });
    const filteredStudents = studentData.filter((student) => {
        const searchableText = [
            student.studentId,
            student.name,
            student.email,
            student.department
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(search.trim().toLowerCase());
        const matchesDepartment =
            selectedDepartment === "All" ||
            student.department === selectedDepartment;

        return matchesSearch && matchesDepartment;
    });

    const handleAddStudent = (event) => {
        event.preventDefault();

        const student = {
            id: Date.now(),
            ...newStudent
        };

        setStudentData([...studentData, student]);

        setNewStudent({
            studentId: "",
            name: "",
            email: "",
            department: "CSE"
        });

        setShowForm(false);
    };

    return (
        <AdminLayout>

            <PageHeader
                title="Student Management"
                subtitle="View, search and manage student records."
                breadcrumb={["Home", "Students"]}
            >
                <button
                    className="btn-primary"
                    onClick={() => setShowForm(true)}
                >
                    <Icon name="plus" className="h-4 w-4" />
                    Add Student
                </button>
            </PageHeader>
            {showForm && (
                <form onSubmit={handleAddStudent}>
                    <div className="card mb-6 p-5">
                        <h2 className="mb-4 font-semibold">Add New Student</h2>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                            <div>
                                <label>Student ID</label>
                                <input
                                    type="text"
                                    className="field"
                                    placeholder="e.g. 2024006"
                                    value={newStudent.studentId}
                                    onChange={(event) =>
                                        setNewStudent({
                                            ...newStudent,
                                            studentId: event.target.value
                                        })
                                    }
                                />
                            </div>

                            <div>
                                <label>Student Name</label>
                                <input
                                    type="text"
                                    className="field"
                                    placeholder="Enter student name"
                                    value={newStudent.name}
                                    onChange={(event) =>
                                        setNewStudent({
                                            ...newStudent,
                                            name: event.target.value
                                        })
                                    }
                                />
                            </div>

                            <div>
                                <label>Email</label>
                                <input
                                    type="email"
                                    className="field"
                                    placeholder="Enter email"
                                    value={newStudent.email}
                                    onChange={(event) =>
                                        setNewStudent({
                                            ...newStudent,
                                            email: event.target.value
                                        })
                                    }
                                />
                            </div>

                            <div>
                                <label>Department</label>
                                <select className="field">
                                    <option value="CSE">CSE</option>
                                    <option value="EEE">EEE</option>
                                    <option value="ICE">ICE</option>
                                </select>
                            </div>

                        </div>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="btn btn-secondary ml-2"
                            >
                                Cancel
                            </button>

                            <button type="submit" className="btn-primary">
                                Add Student
                            </button>
                        </div>
                    </div>
                </form>
            )}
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
                        value={newStudent.department}
                        onChange={(event) =>
                            setNewStudent({
                                ...newStudent,
                                department: event.target.value
                            })
                        }
                    >
                        <option value="All">All Departments</option>
                        <option value="CSE">CSE</option>
                        <option value="EEE">EEE</option>
                        <option value="ICE">ICE</option>
                    </select>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left">
                        <thead className="table-head">
                            <tr>
                                <th className="table-th">Student ID</th>
                                <th className="table-th">Name</th>
                                <th className="table-th">Department</th>
                                <th className="table-th">Email</th>
                                <th className="table-th">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-line">
                            {filteredStudents.map((student) => (
                                <tr key={student.id} className="transition hover:bg-brand-50/50">
                                    <td className="table-td font-mono text-muted">{student.studentId}</td>
                                    <td className="table-td">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                                                {student.name.charAt(0)}
                                            </div>
                                            <span className="font-semibold">{student.name}</span>
                                        </div>
                                    </td>
                                    <td className="table-td">
                                        <span className={departmentBadge[student.department] ?? "badge-default"}>
                                            {student.department}
                                        </span>
                                    </td>
                                    <td className="table-td text-muted">{student.email}</td>
                                    <td className="table-td">
                                        <button className="btn btn-primary">View</button>
                                        <button className="btn btn-secondary ml-2">Edit</button>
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
                    Showing <span className="font-semibold text-ink">{filteredStudents.length}</span> of{" "}
                    <span className="font-semibold text-ink">{students.length}</span> students
                </div>

            </div>

        </AdminLayout>
    );
}