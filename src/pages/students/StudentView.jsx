import { useNavigate, useParams } from 'react-router-dom';

import AdminLayout from '../../layouts/AdminLayout';
import PageHeader from '../../components/PageHeader';
import FormSection from '../../components/FormSection';
import Icon from '../../components/Icon';
import StudentNotFound from './StudentNotFound';
import students from '../../data/students';
import { departments } from '../../data/studentOptions';

// Each section: [fieldName, label]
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
            ['eduEmailStatus', 'University Email Status'],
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

export default function StudentView() {
    const { id } = useParams();
    const navigate = useNavigate();

    const student = students.find((item) => item.id === Number(id));

    if (!student) {
        return <StudentNotFound />;
    }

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
                    <FormSection
                        key={section.title}
                        icon={section.icon}
                        title={section.title}
                        description={section.description}
                    >
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {section.fields.map(([key, label]) => {
                                let value = student[key];

                                if (key === 'department') {
                                    value = departments.find((item) => item.value === value)?.label ?? value;
                                }

                                return (
                                    <div key={key}>
                                        <p className="mb-1 text-sm font-medium text-muted">
                                            {label}
                                        </p>
                                        <div className="min-h-11 rounded-lg border border-line bg-canvas px-3 py-2.5 text-sm text-ink">
                                            {value || '—'}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </FormSection>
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
                        onClick={() => navigate(`/students/${student.id}/edit`)}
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