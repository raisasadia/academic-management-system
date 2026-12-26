import { router } from '@inertiajs/react';

import PageHeader from '../../components/PageHeader';
import StudentForm from './StudentForm';

// `existingStudentIds` comes from StudentController@create, e.g. ['CSE26001', 'EEE26001']
export default function StudentCreate({ existingStudentIds }) {
    const handleSubmit = (newStudent) => {
        // TODO: send to the backend. For now just log it.
        console.log('New student information:', newStudent);

        router.visit('/admin/students');
    };

    return (
        <>
            <PageHeader
                title="Add New Student"
                subtitle="Register a new student in the academic management system."
                breadcrumb={[
                    { label: 'Home', path: '/admin' },
                    { label: 'Students', path: '/admin/students' },
                    { label: 'Add Student' }
                ]}
            />

            <StudentForm
                mode="create"
                existingStudentIds={existingStudentIds}
                onSubmit={handleSubmit}
            />
        </>
    );
}
