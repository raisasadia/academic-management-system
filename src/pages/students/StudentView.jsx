import { useNavigate, useParams } from 'react-router-dom';

import AdminLayout from '../../layouts/AdminLayout';
import PageHeader from '../../components/PageHeader';
import Icon from '../../components/Icon';
import students from '../../data/students';

const departmentNames = {
    CSE: 'Computer Science & Engineering',
    EEE: 'Electrical & Electronic Engineering',
    ICE: 'Information & Communication Engineering',
    PHR: 'Pharmacy',
    Pharmacy: 'Pharmacy',
};

const sections = [
    {
        title: 'Academic Information',
        description: 'Department, program and admission details.',
        icon: 'book',
        fields: [
            ['studentId', 'Student ID'],
            ['department', 'Department'],
            ['program', 'Program'],
            ['admissionDate', 'Admission Date'],
            ['academicSession', 'Academic Session'],
            ['semester', 'Semester'],
            ['status', 'Student Status'],
        ],
    },
    {
        title: 'Personal Information',
        description: 'Student personal details.',
        icon: 'user',
        fields: [
            ['fullName', 'Full Name'],
            ['dateOfBirth', 'Date of Birth'],
            ['gender', 'Gender'],
            ['bloodGroup', 'Blood Group'],
            ['nationality', 'Nationality'],
        ],
    },
    {
        title: 'Contact Information',
        description: 'Phone number and email addresses.',
        icon: 'phone',
        fields: [
            ['phone', 'Phone Number'],
            ['personalEmail', 'Personal Email'],
            ['edu_email_status', 'University Email Status'],
            ['eduEmail', 'University Email'],
        ],
    },
    {
        title: 'Parent & Guardian Information',
        description: 'Parent and emergency guardian details.',
        icon: 'users',
        fields: [
            ['fatherName', "Father's Name"],
            ['motherName', "Mother's Name"],
            ['guardianName', "Guardian's Name"],
            ['guardianRelation', 'Guardian Relation'],
            ['guardianPhone', 'Guardian Phone'],
            ['guardianEmail', 'Guardian Email'],
        ],
    },
    {
        title: 'Present Address',
        description: 'Student current residential address.',
        icon: 'map-pin',
        fields: [
            ['presentCountry', 'Country'],
            ['presentDivision', 'Division'],
            ['presentDistrict', 'District'],
            ['presentThana', 'Thana / Upazila'],
            ['presentPostcode', 'Postcode'],
            ['presentStateProvince', 'State / Province'],
            ['presentAddress', 'Full Address'],
        ],
    },
    {
        title: 'Permanent Address',
        description: 'Student permanent residential address.',
        icon: 'map-pin',
        fields: [
            ['permanentCountry', 'Country'],
            ['permanentDivision', 'Division'],
            ['permanentDistrict', 'District'],
            ['permanentThana', 'Thana / Upazila'],
            ['permanentPostcode', 'Postcode'],
            ['permanentStateProvince', 'State / Province'],
            ['permanentAddress', 'Full Address'],
        ],
    },
];

function getStudentDetails(selectedStudent) {
    return {
        studentId: selectedStudent.studentId || '',
        department: selectedStudent.department || '',
        program: '',
        admissionDate: '',
        academicSession: '',
        semester: '',
        status: '',
        fullName: selectedStudent.name || '',
        dateOfBirth: '',
        gender: '',
        bloodGroup: '',
        nationality: '',
        phone: '',
        personalEmail: selectedStudent.email || '',
        edu_email_status: '',
        eduEmail: '',
        fatherName: '',
        motherName: '',
        guardianName: '',
        guardianRelation: '',
        guardianPhone: '',
        guardianEmail: '',
        presentCountry: '',
        presentDivision: '',
        presentDistrict: '',
        presentThana: '',
        presentPostcode: '',
        presentStateProvince: '',
        presentAddress: '',
        permanentCountry: '',
        permanentDivision: '',
        permanentDistrict: '',
        permanentThana: '',
        permanentPostcode: '',
        permanentStateProvince: '',
        permanentAddress: '',
    };
}

export default function StudentView() {
    const { id } = useParams();
    const navigate = useNavigate();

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
                        onClick={() => navigate('/students')}
                        className="btn-secondary mt-4"
                    >
                        Close
                    </button>
                </div>
            </AdminLayout>
        );
    }

    const student = getStudentDetails(selectedStudent);

    return (
        <AdminLayout>
            <PageHeader
                title="Student Details"
                subtitle="View the complete information of the selected student."
                breadcrumb={[
                    { label: 'Home', path: '/' },
                    { label: 'Students', path: '/students' },
                    { label: 'View Student' },
                ]}
            />

            <div className="space-y-6">
                {sections.map((section) => (
                    <section className="card p-6" key={section.title}>
                        <div className="mb-5 flex items-center gap-3">
                            <Icon
                                name={section.icon}
                                className="h-5 w-5 text-brand-600"
                            />
                            <div>
                                <h2 className="text-lg font-semibold">
                                    {section.title}
                                </h2>
                                <p className="text-sm text-muted">
                                    {section.description}
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {section.fields.map(([key, label]) => {
                                let value = student[key];

                                if (key === 'department') {
                                    value = departmentNames[value] || value;
                                }

                                return (
                                    <div key={key}>
                                        <p className="mb-1 text-sm font-medium text-muted">
                                            {label}
                                        </p>
                                        <div className="min-h-11 rounded-lg border border-line bg-gray-50 px-3 py-2.5 text-sm text-gray-800">
                                            {value || '—'}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                ))}

                <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={() => navigate('/students')}
                        className="btn-secondary"
                    >
                        Close
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate(`/students/${selectedStudent.id}/edit`)}
                        className="btn-primary"
                    >
                        <Icon name="edit" className="h-4 w-4" />
                        Edit Information
                    </button>
                </div>
            </div>
        </AdminLayout>
    );
}
