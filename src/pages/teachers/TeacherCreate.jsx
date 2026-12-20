import { useNavigate } from 'react-router-dom';

import AdminLayout from '../../layouts/AdminLayout';
import PageHeader from '../../components/PageHeader';
import TeacherForm from './TeacherForm';

export default function TeacherCreate() {
    const navigate = useNavigate();

    const handleSubmit = (newTeacher) => {
        // TODO: send to the backend. For now just log it.
        console.log('New teacher information:', newTeacher);

        navigate('/teachers');
    };

    return (
        <AdminLayout>
            <PageHeader
                title="Add New Teacher"
                subtitle="Register a new teacher in the academic management system."
                breadcrumb={[
                    { label: 'Home', path: '/' },
                    { label: 'Teachers', path: '/teachers' },
                    { label: 'Add Teacher' }
                ]}
            />

            <TeacherForm mode="create" onSubmit={handleSubmit} />
        </AdminLayout>
    );
}