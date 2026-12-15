
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import AdminLayout from '../../layouts/AdminLayout';
import PageHeader from '../../components/PageHeader';
import Icon from '../../components/Icon';
import students from '../../data/students';

// Generate Student ID automatically
const generateStudentId = (department, academicSession) => {
    if (!department || !academicSession) {
        return '';
    }

    // Get the last two digits of the academic year
    const yearCode = String(academicSession).slice(-2);

    // Example: CSE26
    const prefix = `${department}${yearCode}`;

    // Find existing students from the same department and year
    const sameBatchStudents = students.filter((student) => {
        return student.studentId?.startsWith(prefix);
    });

    // Extract existing roll numbers
    const existingRolls = sameBatchStudents.map((student) => {
        return Number(student.studentId.slice(prefix.length));
    });

    // Get the next available roll number
    const nextRoll = Math.max(0, ...existingRolls) + 1;

    // Example: CSE26001
    return `${prefix}${String(nextRoll).padStart(3, '0')}`;
};

export default function StudentCreate() {
    const navigate = useNavigate();

    const [student, setStudent] = useState({
        studentId: '',

        // Personal Information
        fullName: '',
        dateOfBirth: '',
        gender: '',
        bloodGroup: '',
        nationality: 'Bangladeshi',

        // Contact Information
        phone: '',
        email: '',
        alternativeEmail: '',

        // Academic Information
        department: '',
        program: 'BSc',
        admissionDate: '',
        academicSession: '',
        semester: '',
        status: 'Active',

        // Parent and Guardian Information
        fatherName: '',
        motherName: '',
        guardianName: '',
        guardianRelation: '',
        guardianPhone: '',
        guardianEmail: '',

        // Address Information
        presentAddress: '',
        permanentAddress: '',
    });

    // Generate Student ID whenever department and academic session changes
    useEffect(() => {
        const generatedId = generateStudentId(student.department, student.academicSession);

        setStudent((prev) => ({
            ...prev,
            studentId: generatedId,
        }));
    }, [student.department, student.academicSession]);

    // Handle all form input changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setStudent((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle form submission
    const handleSubmit = (event) => {
        event.preventDefault();

        console.log('New student information:', student);

        navigate('/students');
    };

    return (
        <AdminLayout>
            <PageHeader
                title="Add New Student"
                subtitle="Register a new student in the academic management system."
                breadcrumb={[
                    { label: 'Home', path: '/' },
                    { label: 'Students', path: '/students' },
                    { label: 'Add Student' }
                ]}
            />

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Academic Information */}
                <div className="card p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <Icon
                            name="book"
                            className="h-5 w-5 text-brand-600"
                        />

                        <div>
                            <h2 className="text-lg font-semibold">
                                Academic Information
                            </h2>
                            <p className="text-sm text-muted">
                                Department, program and admission details.
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {/* Department - Select First */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Department *
                            </label>

                            <select
                                name="department"
                                value={student.department}
                                onChange={handleChange}
                                className="field"
                                required
                            >
                                <option value="">Select Department</option>
                                <option value="CSE">
                                    Computer Science & Engineering
                                </option>
                                <option value="EEE">
                                    Electrical & Electronic Engineering
                                </option>
                                <option value="ICE">
                                    Information & Communication Engineering
                                </option>
                                <option value="PHR">
                                    Pharmacy
                                </option>
                            </select>
                        </div>

                        {/* Academic Session */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Academic Session *
                            </label>

                            <input
                                type="text"
                                name="academicSession"
                                value={student.academicSession}
                                onChange={handleChange}
                                className="field"
                                placeholder="2025-2026"
                                required
                            />
                        </div>

                        {/* Automatically Generated Student ID */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Student ID
                            </label>

                            <input
                                type="text"
                                name="studentId"
                                value={student.studentId}
                                readOnly
                                placeholder="Select department and academic session first"
                                className="field cursor-not-allowed bg-gray-100"
                            />

                            <p className="mt-1 text-xs text-muted">
                                Automatically generated by the system.
                            </p>
                        </div>

                        {/* Admission Date */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Admission Date *
                            </label>

                            <input
                                type="date"
                                name="admissionDate"
                                value={student.admissionDate}
                                onChange={handleChange}
                                className="field"
                                required
                            />
                        </div>

                        {/* Program */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Program *
                            </label>

                            <select
                                name="program"
                                value={student.program}
                                onChange={handleChange}
                                className="field"
                                required
                            >
                                <option value="BSc">BSc</option>
                                <option value="MSc">MSc</option>
                                <option value="PhD">PhD</option>
                            </select>
                        </div>

                        {/* Current Semester */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Current Semester
                            </label>

                            <select
                                name="semester"
                                value={student.semester}
                                onChange={handleChange}
                                className="field"
                            >
                                <option value="">Select Semester</option>

                                {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
                                    <option key={semester} value={semester}>
                                        Semester {semester}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Student Status */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Student Status
                            </label>

                            <select
                                name="status"
                                value={student.status}
                                onChange={handleChange}
                                className="field"
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="Graduated">Graduated</option>
                                <option value="Suspended">Suspended</option>
                            </select>
                        </div>

                    </div>
                </div>
                
                {/* Personal Information */}
                <div className="card p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <Icon
                            name="user"
                            className="h-5 w-5 text-brand-600"
                        />

                        <div>
                            <h2 className="text-lg font-semibold">
                                Personal Information
                            </h2>
                            <p className="text-sm text-muted">
                                Basic information about the student.
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {/* Full Name */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Full Name *
                            </label>

                            <input
                                type="text"
                                name="fullName"
                                value={student.fullName}
                                onChange={handleChange}
                                className="field"
                                placeholder="Enter full name"
                                required
                            />
                        </div>

                        {/* Date of Birth */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Date of Birth *
                            </label>

                            <input
                                type="date"
                                name="dateOfBirth"
                                value={student.dateOfBirth}
                                onChange={handleChange}
                                className="field"
                                required
                            />
                        </div>

                        {/* Gender */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Gender *
                            </label>

                            <select
                                name="gender"
                                value={student.gender}
                                onChange={handleChange}
                                className="field"
                                required
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        {/* Blood Group */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Blood Group
                            </label>

                            <select
                                name="bloodGroup"
                                value={student.bloodGroup}
                                onChange={handleChange}
                                className="field"
                            >
                                <option value="">Select Blood Group</option>

                                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((group) => (
                                    <option key={group} value={group}>
                                        {group}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Nationality */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Nationality
                            </label>

                            <input
                                type="text"
                                name="nationality"
                                value={student.nationality}
                                onChange={handleChange}
                                className="field"
                            />
                        </div>

                    </div>
                </div>

                {/* Contact Information */}
                <div className="card p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <Icon
                            name="phone"
                            className="h-5 w-5 text-brand-600"
                        />

                        <div>
                            <h2 className="text-lg font-semibold">
                                Contact Information
                            </h2>
                            <p className="text-sm text-muted">
                                Student's contact details.
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Phone Number *
                            </label>

                            <input
                                type="tel"
                                name="phone"
                                value={student.phone}
                                onChange={handleChange}
                                className="field"
                                placeholder="01XXXXXXXXX"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                University Email *
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={student.email}
                                onChange={handleChange}
                                className="field"
                                placeholder="student@university.edu"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Alternative Email
                            </label>

                            <input
                                type="email"
                                name="alternativeEmail"
                                value={student.alternativeEmail}
                                onChange={handleChange}
                                className="field"
                                placeholder="Personal email"
                            />
                        </div>

                    </div>
                </div>

                {/* Parent and Guardian Information */}
                <div className="card p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <Icon
                            name="users"
                            className="h-5 w-5 text-brand-600"
                        />

                        <div>
                            <h2 className="text-lg font-semibold">
                                Parent & Guardian Information
                            </h2>
                            <p className="text-sm text-muted">
                                Parent and emergency contact details.
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Father's Name
                            </label>

                            <input
                                type="text"
                                name="fatherName"
                                value={student.fatherName}
                                onChange={handleChange}
                                className="field"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Mother's Name
                            </label>

                            <input
                                type="text"
                                name="motherName"
                                value={student.motherName}
                                onChange={handleChange}
                                className="field"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Guardian's Name *
                            </label>

                            <input
                                type="text"
                                name="guardianName"
                                value={student.guardianName}
                                onChange={handleChange}
                                className="field"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Guardian Relation *
                            </label>

                            <select
                                name="guardianRelation"
                                value={student.guardianRelation}
                                onChange={handleChange}
                                className="field"
                                required
                            >
                                <option value="">Select Relation</option>
                                <option value="Father">Father</option>
                                <option value="Mother">Mother</option>
                                <option value="Brother">Brother</option>
                                <option value="Sister">Sister</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Guardian Phone *
                            </label>

                            <input
                                type="tel"
                                name="guardianPhone"
                                value={student.guardianPhone}
                                onChange={handleChange}
                                className="field"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Guardian Email
                            </label>

                            <input
                                type="email"
                                name="guardianEmail"
                                value={student.guardianEmail}
                                onChange={handleChange}
                                className="field"
                            />
                        </div>

                    </div>
                </div>

                {/* Address Information */}
                <div className="card p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <Icon
                            name="map-pin"
                            className="h-5 w-5 text-brand-600"
                        />

                        <div>
                            <h2 className="text-lg font-semibold">
                                Address Information
                            </h2>
                            <p className="text-sm text-muted">
                                Present and permanent address.
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Present Address *
                            </label>

                            <textarea
                                name="presentAddress"
                                value={student.presentAddress}
                                onChange={handleChange}
                                className="field min-h-24"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Permanent Address *
                            </label>

                            <textarea
                                name="permanentAddress"
                                value={student.permanentAddress}
                                onChange={handleChange}
                                className="field min-h-24"
                                required
                            />
                        </div>

                    </div>
                </div>

                {/* Form Actions */}
                <div className="flex flex-wrap justify-end gap-3">

                    <button
                        type="button"
                        onClick={() => navigate('/students')}
                        className="btn-secondary"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={!student.studentId}
                        className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Icon name="plus" className="h-4 w-4" />
                        Create Student
                    </button>

                </div>

            </form>
        </AdminLayout>
    );
}