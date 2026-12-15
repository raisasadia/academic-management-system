import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import AdminLayout from '../../layouts/AdminLayout';
import PageHeader from '../../components/PageHeader';
import Icon from '../../components/Icon';
import students from '../../data/students';

export default function StudentEdit() {
    const { id } = useParams();

    const selectedStudent = students.find(
        (item) => item.id === Number(id)
    );

    if (!selectedStudent) {
        return (
            <AdminLayout>
                <PageHeader
                    title="Student Not Found"
                    subtitle="The requested student record could not be found."
                    breadcrumb={[
                        { label: 'Home', path: '/' },
                        { label: 'Students', path: '/students' },
                        { label: 'Student Not Found' },
                    ]}
                />
                <div className="card p-6">
                    <p className="text-sm text-muted">
                        No student was found with this ID.
                    </p>
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="btn-secondary mt-4"
                    >
                        Go Back
                    </button>
                </div>
            </AdminLayout>
        );
    }

    return (
        <StudentEditForm
            key={selectedStudent.id}
            selectedStudent={selectedStudent}
        />
    );
}

function StudentEditForm({ selectedStudent }) {
    const navigate = useNavigate();

    const [student, setStudent] = useState({
        studentId: selectedStudent.studentId || '',


        // Academic Information
        department: selectedStudent.department === 'Pharmacy'
            ? 'PHR'
            : selectedStudent.department || '',
        program: 'BSc',
        admissionDate: '',
        academicSession: '',
        semester: '',
        status: 'Active',

        // Personal Information
        fullName: selectedStudent.name || '',
        dateOfBirth: '',
        gender: '',
        bloodGroup: '',
        nationality: 'Bangladeshi',

        // Contact Information
        phone: '',
        personalEmail: selectedStudent.email || '',
        edu_email_status: 'not_requested',
        eduEmail: '',

        // Parent and Guardian Information
        fatherName: '',
        motherName: '',
        guardianName: '',
        guardianRelation: '',
        guardianPhone: '',
        guardianEmail: '',

        // Address Information
        presentCountry: 'Bangladesh',
        presentDivision: '',
        presentDistrict: '',
        presentThana: '',
        presentPostcode: '',
        presentStateProvince: '',
        presentAddress: '',

        permanentCountry: 'Bangladesh',
        permanentDivision: '',
        permanentDistrict: '',
        permanentThana: '',
        permanentPostcode: '',
        permanentStateProvince: '',
        permanentAddress: '',
    });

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

        const updatedStudent = {
            ...student,
            name: student.fullName,
            email: student.personalEmail,
        };

        console.log('Updated student information:', updatedStudent);

        navigate('/students');
    };

    const handleCountryChange = (event) => {
        const { name, value } = event.target;

        const prefix = name.replace('Country', '');

        setStudent((prev) => ({
            ...prev,
            [name]: value,

            [`${prefix}Division`]: '',
            [`${prefix}District`]: '',
            [`${prefix}Thana`]: '',
            [`${prefix}Postcode`]: '',
            [`${prefix}StateProvince`]: '',
        }));
    };

    const handleSameAsPresent = () => {
        setStudent((prev) => ({
            ...prev,

            permanentCountry: prev.presentCountry,
            permanentDivision: prev.presentDivision,
            permanentDistrict: prev.presentDistrict,
            permanentThana: prev.presentThana,
            permanentPostcode: prev.presentPostcode,
            permanentStateProvince: prev.presentStateProvince,
            permanentAddress: prev.presentAddress,
        }));
    };

    return (
        <AdminLayout>
            <PageHeader
                title="Edit Student"
                subtitle="Update the information of an existing student in the academic management system."
                breadcrumb={[
                    { label: 'Home', path: '/' },
                    { label: 'Students', path: '/students' },
                    { label: 'Edit Student' }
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

                            <select
                                name="academicSession"
                                value={student.academicSession}
                                onChange={handleChange}
                                className="field"
                                required
                            >
                                <option value="">Select Academic Session</option>
                                <option value="2023-2024">
                                    2023-2024
                                </option>
                                <option value="2024-2025">
                                    2024-2025
                                </option>
                                <option value="2025-2026">
                                    2025-2026
                                </option>
                                <option value="2026-2027">
                                    2026-2027
                                </option>
                            </select>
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
                                Personal Email *
                            </label>

                            <input
                                type="email"
                                name="personalEmail"
                                value={student.personalEmail}
                                onChange={handleChange}
                                className="field"
                                required
                            />
                        </div>

                        {/* Educational Email Status */}
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Educational Email Status
                            </label>

                            <select
                                name="edu_email_status"
                                value={student.edu_email_status}
                                onChange={handleChange}
                                className="field"
                            >
                                <option value="not_requested">Not Requested</option>
                                <option value="Pending">Pending</option>
                                <option value="assigned">Assigned</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                University Email
                            </label>

                            <input
                                type="email"
                                name="eduEmail"
                                value={student.eduEmail}
                                readOnly={student.edu_email_status !== 'assigned'}
                                onChange={handleChange}
                                placeholder={
                                    student.edu_email_status === 'assigned'
                                        ? 'Enter university email'
                                        : 'Email is not assigned yet'
                                }
                                className={`field ${
                                    student.edu_email_status !== 'assigned'
                                        ? 'cursor-not-allowed bg-gray-100'
                                        : ''
                                }`}
                            />
                            

                            <p className="mt-1 text-xs text-muted">
                                Educational email will be provided after admission and administrative approval.
                            </p>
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

                    <div className="grid gap-6 lg:grid-cols-2">

                        {/* Present Address */}
                        <div className="space-y-4">
                            <h3 className="font-semibold text-ink">
                                Present Address
                            </h3>

                            {/* Country */}
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Country *
                                </label>

                                <select
                                    name="presentCountry"
                                    value={student.presentCountry}
                                    onChange={handleCountryChange}
                                    className="field"
                                    required
                                >
                                    <option value="Bangladesh">Bangladesh</option>
                                    <option value="India">India</option>
                                    <option value="United States">United States</option>
                                    <option value="United Kingdom">United Kingdom</option>
                                    <option value="Canada">Canada</option>
                                    <option value="Australia">Australia</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            {student.presentCountry === 'Bangladesh' ? (
                                <>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Division *
                                        </label>
                                        <input
                                            type="text"
                                            name="presentDivision"
                                            value={student.presentDivision}
                                            onChange={handleChange}
                                            className="field"
                                            placeholder="Enter division"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            District *
                                        </label>
                                        <input
                                            type="text"
                                            name="presentDistrict"
                                            value={student.presentDistrict}
                                            onChange={handleChange}
                                            className="field"
                                            placeholder="Enter district"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Thana / Upazila *
                                        </label>
                                        <input
                                            type="text"
                                            name="presentThana"
                                            value={student.presentThana}
                                            onChange={handleChange}
                                            className="field"
                                            placeholder="Enter thana or upazila"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Postcode *
                                        </label>
                                        <input
                                            type="text"
                                            name="presentPostcode"
                                            value={student.presentPostcode}
                                            onChange={handleChange}
                                            className="field"
                                            placeholder="Enter postcode"
                                            required
                                        />
                                    </div>
                                </>
                            ) : (
                                <div>
                                    <label className="mb-1 block text-sm font-medium">
                                        State / Province *
                                    </label>
                                    <input
                                        type="text"
                                        name="presentStateProvince"
                                        value={student.presentStateProvince}
                                        onChange={handleChange}
                                        className="field"
                                        placeholder="Enter state or province"
                                        required
                                    />
                                </div>
                            )}

                            {/* Full Address */}
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Full Address *
                                </label>
                                <textarea
                                    name="presentAddress"
                                    value={student.presentAddress}
                                    onChange={handleChange}
                                    className="field min-h-24"
                                    placeholder="House, road, area, village etc."
                                    required
                                />
                            </div>
                        </div>

                        {/* Permanent Address */}
                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h3 className="font-semibold text-ink">
                                    Permanent Address
                                </h3>

                                <label className="flex items-center gap-2 text-sm font-medium text-brand-600 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        onChange={(e) => {
                                            if (e.target.checked) {
                                                handleSameAsPresent();
                                            }
                                        }}
                                        className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                                    />

                                    Same as Present Address
                                </label>
                            </div>

                            {/* Country */}
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Country *
                                </label>

                                <select
                                    name="permanentCountry"
                                    value={student.permanentCountry}
                                    onChange={handleCountryChange}
                                    className="field"
                                    required
                                >
                                    <option value="Bangladesh">Bangladesh</option>
                                    <option value="India">India</option>
                                    <option value="United States">United States</option>
                                    <option value="United Kingdom">United Kingdom</option>
                                    <option value="Canada">Canada</option>
                                    <option value="Australia">Australia</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            {student.permanentCountry === 'Bangladesh' ? (
                                <>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Division *
                                        </label>
                                        <input
                                            type="text"
                                            name="permanentDivision"
                                            value={student.permanentDivision}
                                            onChange={handleChange}
                                            className="field"
                                            placeholder="Enter division"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            District *
                                        </label>
                                        <input
                                            type="text"
                                            name="permanentDistrict"
                                            value={student.permanentDistrict}
                                            onChange={handleChange}
                                            className="field"
                                            placeholder="Enter district"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Thana / Upazila *
                                        </label>
                                        <input
                                            type="text"
                                            name="permanentThana"
                                            value={student.permanentThana}
                                            onChange={handleChange}
                                            className="field"
                                            placeholder="Enter thana or upazila"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium">
                                            Postcode *
                                        </label>
                                        <input
                                            type="text"
                                            name="permanentPostcode"
                                            value={student.permanentPostcode}
                                            onChange={handleChange}
                                            className="field"
                                            placeholder="Enter postcode"
                                            required
                                        />
                                    </div>
                                </>
                            ) : (
                                <div>
                                    <label className="mb-1 block text-sm font-medium">
                                        State / Province *
                                    </label>
                                    <input
                                        type="text"
                                        name="permanentStateProvince"
                                        value={student.permanentStateProvince}
                                        onChange={handleChange}
                                        className="field"
                                        placeholder="Enter state or province"
                                        required
                                    />
                                </div>
                            )}

                            {/* Full Address */}
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Full Address *
                                </label>
                                <textarea
                                    name="permanentAddress"
                                    value={student.permanentAddress}
                                    onChange={handleChange}
                                    className="field min-h-24"
                                    placeholder="House, road, area, village etc."
                                    required
                                />
                            </div>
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
                        Update Student
                    </button>

                </div>

            </form>
        </AdminLayout>
    );
}