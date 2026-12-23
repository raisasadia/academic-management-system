import { Link, useNavigate, useParams } from 'react-router-dom';

import PageHeader from '../../components/PageHeader';
import FormSection from '../../components/FormSection';
import Icon from '../../components/Icon';
import TeacherNotFound from './TeacherNotFound';
import teachers from '../../data/teachers';
import { departments } from '../../data/teacherOptions';
import formatDate from '../../utils/formatDate';

// Fields stored as "yyyy-mm-dd" that should be shown as "dd Mon yyyy"
const dateFields = ['joiningDate', 'dateOfBirth'];

// Each section: [fieldName, label]
const sections = [
    {
        title: 'Employment Information',
        description: 'Department, designation and joining details.',
        icon: 'book',
        fields: [
            ['department', 'Department'],
            ['designation', 'Designation'],
            ['joiningDate', 'Joining Date'],
            ['employmentStatus', 'Employment Status'],
            ['status', 'Teacher Status'],
        ],
    },
    {
        title: 'Personal Information',
        description: 'Teacher personal details.',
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
        title: 'Emergency Contact',
        description: 'Person to contact in an emergency.',
        icon: 'users',
        fields: [
            ['emergencyContact', "Contact Person's Name"],
            ['emergencyContactPhone', "Contact Person's Phone"],
        ],
    },
    {
        title: 'Present Address',
        description: 'Teacher current residential address.',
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
        description: 'Teacher permanent residential address.',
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

export default function TeacherView() {
    const { id } = useParams();
    const navigate = useNavigate();

    const teacher = teachers.find((item) => item.id === Number(id));

    if (!teacher) {
        return <TeacherNotFound />;
    }

    return (
        <>
            <PageHeader
                title="Teacher Details"
                subtitle="View the complete information of the selected teacher."
                breadcrumb={[
                    { label: 'Home', path: '/admin' },
                    { label: 'Teachers', path: '/admin/teachers' },
                    { label: 'View Teacher' },
                ]}
            >
                <Link to={`/admin/teachers/${teacher.id}/edit`} className="btn-primary">
                    <Icon name="edit" className="h-4 w-4" />
                    Edit Information
                </Link>
            </PageHeader>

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
                                let value = teacher[key];

                                if (key === 'department') {
                                    value = departments.find((item) => item.value === value)?.label ?? value;
                                }

                                if (dateFields.includes(key)) {
                                    value = formatDate(value);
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

                <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={() => navigate('/admin/teachers')}
                        className="btn-secondary"
                    >
                        Close
                    </button>
                </div>
            </div>
        </>
    );
}
