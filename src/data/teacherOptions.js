export { departments, genders, bloodGroups, eduEmailStatuses, countries } from './studentOptions';

export const designations = [
    'Professor',
    'Associate Professor',
    'Assistant Professor',
    'Senior Lecturer',
    'Lecturer',
];

// Account status (teachers.status in the database)
export const teacherStatuses = ['Active', 'Inactive', 'Retired', 'On Study Leave', 'On Leave'];
export const teacherEmploymentStatuses = ['Temporary', 'Permanent', 'Contractual'];

// Every field of a teacher record. Mock data and the create form both start from this.
export const emptyTeacher = {
    
    // Employment information
    department: '',
    designation: '',
    joiningDate: '',
    employmentStatus: '',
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

    // Emergency contact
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