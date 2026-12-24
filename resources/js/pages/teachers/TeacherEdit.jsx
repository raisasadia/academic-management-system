import { router } from '@inertiajs/react';

import PageHeader from '../../components/PageHeader';
import TeacherForm from './TeacherForm';
import { emptyTeacher } from '../../data/teacherOptions';

// `teacher` comes from TeacherController@edit. A wrong id never reaches this page:
// Laravel answers it with the "Page Not Found" page.
export default function TeacherEdit({ teacher }) {
    const handleSubmit = (updatedTeacher) => {
        // TODO: send to the backend. For now just log it.
        console.log('Updated teacher information:', updatedTeacher);

        router.visit('/admin/teachers');
    };

    return (
        <>
            <PageHeader
                title="Edit Teacher"
                subtitle="Update the information of an existing teacher in the academic management system."
                breadcrumb={[
                    { label: 'Home', path: '/admin' },
                    { label: 'Teachers', path: '/admin/teachers' },
                    { label: 'Edit Teacher' }
                ]}
            />

            {/* key makes React rebuild the form when you switch to another teacher.
                emptyTeacher fills the form fields the database does not have yet. */}
            <TeacherForm
                key={teacher.id}
                mode="edit"
                initialValues={{ ...emptyTeacher, ...teacher }}
                onSubmit={handleSubmit}
            />
        </>
    );
}
