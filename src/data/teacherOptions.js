// Shared dropdown options + the empty teacher shape.
// Used by the teacher form, the list filter and the view page, so a change here updates everywhere.

export const departments = [
    { value: 'CSE', label: 'Computer Science & Engineering' },
    { value: 'EEE', label: 'Electrical & Electronic Engineering' },
    { value: 'ICE', label: 'Information & Communication Engineering' },
    { value: 'PHR', label: 'Pharmacy' },
];

export const teacherStatuses = ['Active', 'Inactive', 'Retired', 'On Study Leave', 'On Leave'];
export const teacherEmploymentStatuses = ['Temporary', 'Permanent', 'Contractual'];

export const genders = ['Male', 'Female', 'Other'];
export const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// Same wording as the database default ('Not Requested')
export const eduEmailStatuses = ['Not Requested', 'Pending', 'Assigned', 'Inactive'];

export const countries = [
    'Bangladesh',
    'India',
    'United States',
    'United Kingdom',
    'Canada',
    'Australia',
    'Other',
];

// Every field of a Teacher record. Mock data and the create form both start from this.
export const emptyTeacher = {
    
    // Personal information
    fullName: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    nationality: 'Bangladeshi',
    designation: '',

    // Contact information
    phone: '',
    personalEmail: '',
    eduEmailStatus: 'Not Requested',
    eduEmail: '',

    // Emergency Contact information
    emergencyContact: '',
    emergencyContactPhone: '',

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