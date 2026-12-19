// Shared dropdown options + the empty student shape.
// Used by the student form, the list filter and the view page, so a change here updates everywhere.

export const departments = [
    { value: 'CSE', label: 'Computer Science & Engineering' },
    { value: 'EEE', label: 'Electrical & Electronic Engineering' },
    { value: 'ICE', label: 'Information & Communication Engineering' },
    { value: 'PHR', label: 'Pharmacy' },
];

export const academicSessions = ['2023-2024', '2024-2025', '2025-2026', '2026-2027'];
export const programs = ['BSc', 'MSc', 'PhD'];
export const semesters = [1, 2, 3, 4, 5, 6, 7, 8].map((number) => ({
    value: String(number),
    label: `Semester ${number}`,
}));
export const studentStatuses = ['Active', 'Inactive', 'Graduated', 'Suspended'];

export const genders = ['Male', 'Female', 'Other'];
export const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// Same wording as the database default ('Not Requested')
export const eduEmailStatuses = ['Not Requested', 'Pending', 'Assigned', 'Inactive'];

export const guardianRelations = ['Father', 'Mother', 'Brother', 'Sister', 'Other'];
export const countries = [
    'Bangladesh',
    'India',
    'United States',
    'United Kingdom',
    'Canada',
    'Australia',
    'Other',
];

// Every field of a student record. Mock data and the create form both start from this.
export const emptyStudent = {
    studentId: '',

    // Academic information
    department: '',
    program: 'BSc',
    admissionDate: '',
    academicSession: '',
    semester: '',
    status: 'Active',

    // Personal information
    fullName: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    nationality: 'Bangladeshi',

    // Contact information
    phone: '',
    personalEmail: '',
    eduEmailStatus: 'Not Requested',
    eduEmail: '',

    // Parent and guardian information
    fatherName: '',
    motherName: '',
    guardianName: '',
    guardianRelation: '',
    guardianPhone: '',
    guardianEmail: '',

    // Present address
    presentCountry: 'Bangladesh',
    presentDivision: '',
    presentDistrict: '',
    presentThana: '',
    presentPostcode: '',
    presentStateProvince: '',
    presentAddress: '',

    // Permanent address
    permanentCountry: 'Bangladesh',
    permanentDivision: '',
    permanentDistrict: '',
    permanentThana: '',
    permanentPostcode: '',
    permanentStateProvince: '',
    permanentAddress: '',
};