import { Link, router } from '@inertiajs/react';

import PageHeader from '../../components/PageHeader';
import FormSection from '../../components/FormSection';
import Icon from '../../components/Icon';
import formatDate from '../../utils/formatDate';

// Fields stored as "yyyy-mm-dd" that should be shown as "dd Mon yyyy"
const dateFields = ['admissionDate', 'dateOfBirth'];

// Each section: [fieldName, label]. The field names are the ones StudentController@show sends.
const sections = [
    {
        title: 'Academic Information',
        description: 'Department, program and admission details.',
        icon: 'book',
        fields: [
            ['studentId', 'Student ID'],
            ['departmentName', 'Department'],
            ['programName', 'Program'],
            ['admissionDate', 'Admission Date'],
            ['academicSession', 'Academic Session'],
            ['semesterName', 'Semester'],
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
        title: 'Address Information',
        description: 'Present and permanent address.',
        icon: 'map-pin',
        fields: [
            ['presentAddress', 'Present Address'],
            ['permanentAddress', 'Permanent Address'],
        ],
    },
];

// One label + value box
function Field({ label, value }) {
    return (
        <div>
            <p className="mb-1 text-sm font-medium text-muted">
                {label}
            </p>
            <div className="min-h-11 rounded-lg border border-line bg-canvas px-3 py-2.5 text-sm text-ink">
                {value || '—'}
            </div>
        </div>
    );
}

// `student` and `guardians` come from StudentController@show. A wrong id never reaches
// this page: Laravel answers it with the "Page Not Found" page.
export default function StudentView({ student, guardians }) {
    return (
        <>
            <PageHeader
                title="Student Details"
                subtitle="View the complete information of the selected student."
                breadcrumb={[
                    { label: 'Home', path: '/admin' },
                    { label: 'Students', path: '/admin/students' },
                    { label: 'View Student' },
                ]}
            >
                <Link href={`/admin/students/${student.id}/edit`} className="btn-primary">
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
                            {section.fields.map(([key, label]) => (
                                <Field
                                    key={key}
                                    label={label}
                                    value={dateFields.includes(key) ? formatDate(student[key]) : student[key]}
                                />
                            ))}
                        </div>
                    </FormSection>
                ))}

                {/* Guardians: a student can have several (the guardians table) */}
                <FormSection
                    icon="users"
                    title="Parent & Guardian Information"
                    description="Parents and emergency contacts."
                >
                    {guardians.length === 0 && (
                        <p className="text-sm text-muted">No guardian added yet.</p>
                    )}

                    <div className="space-y-5">
                        {guardians.map((guardian) => (
                            <div key={guardian.id} className="rounded-lg border border-line p-4">
                                <div className="mb-4 flex items-center gap-2">
                                    <h3 className="font-semibold text-ink">{guardian.fullName}</h3>
                                    {guardian.isPrimary && (
                                        <span className="badge bg-brand-50 text-brand-700">Primary</span>
                                    )}
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                                    <Field label="Relationship" value={guardian.relationship} />
                                    <Field label="Phone" value={guardian.phone} />
                                    <Field label="Email" value={guardian.email} />
                                    <Field label="Occupation" value={guardian.occupation} />
                                </div>
                            </div>
                        ))}
                    </div>
                </FormSection>

                <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={() => router.visit('/admin/students')}
                        className="btn-secondary"
                    >
                        Close
                    </button>
                </div>
            </div>
        </>
    );
}
