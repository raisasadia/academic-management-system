import { Link, router } from '@inertiajs/react';

import PageHeader from '../../components/PageHeader';
import FormSection from '../../components/FormSection';
import Icon from '../../components/Icon';
import formatDate from '../../utils/formatDate';

// Fields stored as "yyyy-mm-dd" that should be shown as "dd Mon yyyy"
const dateFields = ['joiningDate'];

// Each section: [fieldName, label]. The field names are the ones TeacherController@show sends.
// The teachers table only has these columns so far.
const sections = [
    {
        title: 'Employment Information',
        description: 'Department, designation and joining details.',
        icon: 'book',
        fields: [
            ['departmentName', 'Department'],
            ['designation', 'Designation'],
            ['joiningDate', 'Joining Date'],
            ['status', 'Teacher Status'],
        ],
    },
    {
        title: 'Contact Information',
        description: 'Name, phone number and email address.',
        icon: 'phone',
        fields: [
            ['fullName', 'Full Name'],
            ['phone', 'Phone Number'],
            ['personalEmail', 'Email'],
        ],
    },
];

// `teacher` comes from TeacherController@show. A wrong id never reaches this page:
// Laravel answers it with the "Page Not Found" page.
export default function TeacherView({ teacher }) {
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
                <Link href={`/admin/teachers/${teacher.id}/edit`} className="btn-primary">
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
                                const value = dateFields.includes(key) ? formatDate(teacher[key]) : teacher[key];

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
                        onClick={() => router.visit('/admin/teachers')}
                        className="btn-secondary"
                    >
                        Close
                    </button>
                </div>
            </div>
        </>
    );
}
