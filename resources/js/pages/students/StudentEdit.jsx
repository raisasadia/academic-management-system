import { router } from '@inertiajs/react';

import PageHeader from '../../components/PageHeader';
import StudentForm from './StudentForm';
import { emptyStudent } from '../../data/studentOptions';

// `student` comes from StudentController@edit. A wrong id never reaches this page:
// Laravel answers it with the "Page Not Found" page.
export default function StudentEdit({ student }) {
    const handleSubmit = (updatedStudent) => {
        // TODO: send to the backend. For now just log it.
        console.log('Updated student information:', updatedStudent);

        router.visit('/admin/students');
    };

    return (
        <>
            <PageHeader
                title="Edit Student"
                subtitle="Update the information of an existing student in the academic management system."
                breadcrumb={[
                    { label: 'Home', path: '/admin' },
                    { label: 'Students', path: '/admin/students' },
                    { label: 'Edit Student' }
                ]}
            />

            {/* key makes React rebuild the form when you switch to another student.
                emptyStudent fills the form fields the database does not have yet. */}
            <StudentForm
                key={student.id}
                mode="edit"
                initialValues={{ ...emptyStudent, ...student }}
                onSubmit={handleSubmit}
            />
        </>
    );
}
