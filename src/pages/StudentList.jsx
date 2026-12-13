import { useState } from 'react';
import AdminLayout from '../layouts/AdminLayout';
import students from '../data/students';
export default function StudentList() {
    const [selectedDepartment, setSelectedDepartment] = useState("All");
    const [studentData, setStudentData] = useState(students);
    const [search, setSearch] = useState("");
    const filteredStudents = studentData.filter((student) => {
        const searchableText = [
            student.name,
            student.email,
            student.department
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(search.toLowerCase());
        const matchesDepartment =
            selectedDepartment === "All" ||
            student.department === selectedDepartment;

        return matchesSearch && matchesDepartment;
    });
    return (
        <AdminLayout>

            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold">
                    Student Management
                </h1>

                <button className="rounded-lg bg-blue-600 px-4 py-2 text-white">
                    Add Student
                </button>
            </div>
            <div className="overflow-x-auto rounded-lg bg-white shadow">
                <input
                    type="text"
                    placeholder="Search students..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
                <select
                    value={selectedDepartment}
                    onChange={(event) => setSelectedDepartment(event.target.value)}
                >
                    <option value="All">All Departments</option>
                    <option value="CSE">CSE</option>
                    <option value="EEE">EEE</option>
                    <option value="ICE">ICE</option>
                </select>
                <table className="w-full text-left">

                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-4">Student ID</th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Department</th>
                            <th className="p-4">Email</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredStudents.map((student) => (
                            <tr key={student.id} className="border-t">
                                <td className="p-4">{student.studentId}</td>
                                <td className="p-4">{student.name}</td>
                                <td className="p-4">{student.department}</td>
                                <td className="p-4">{student.email}</td>
                            </tr>
                        ))}
                    </tbody>

                </table>

            </div>

        </AdminLayout>
    );
}
