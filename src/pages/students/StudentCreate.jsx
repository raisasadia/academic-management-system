import { useNavigate } from 'react-router-dom';

import AdminLayout from '../../layouts/AdminLayout';
import PageHeader from '../../components/PageHeader';
import StudentForm from './StudentForm';

export default function StudentCreate() {
    const navigate = useNavigate();

    const handleSubmit = (newStudent) => {
        // TODO: send to the backend. For now just log it.
        console.log('New student information:', newStudent);

        navigate('/students');
    };

    return (
        <AdminLayout>
            <PageHeader
                title="Add New Student"
                subtitle="Register a new student in the academic management system."
                breadcrumb={[
                    { label: 'Home', path: '/' },
                    { label: 'Students', path: '/students' },
                    { label: 'Add Student' }
                ]}
            />

            <StudentForm mode="create" onSubmit={handleSubmit} />
        </AdminLayout>
    );
}