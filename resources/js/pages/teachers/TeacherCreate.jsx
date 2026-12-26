import { router } from '@inertiajs/react';

import PageHeader from '../../components/PageHeader';
import TeacherForm from './TeacherForm';

export default function TeacherCreate() {
    const handleSubmit = (newTeacher) => {
        // TODO: send to the backend. For now just log it.
        console.log('New teacher information:', newTeacher);

        router.visit('/admin/teachers');
    };

    return (
        <>
            <PageHeader
                title="Add New Teacher"
                subtitle="Register a new teacher in the academic management system."
                breadcrumb={[
                    { label: 'Home', path: '/admin' },
                    { label: 'Teachers', path: '/admin/teachers' },
                    { label: 'Add Teacher' }
                ]}
            />

            <TeacherForm mode="create" onSubmit={handleSubmit} />
        </>
    );
}
