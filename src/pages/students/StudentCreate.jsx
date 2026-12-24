import { useNavigate } from 'react-router-dom';

import PageHeader from '../../components/PageHeader';
import StudentForm from './StudentForm';

export default function StudentCreate() {
    const navigate = useNavigate();

    const handleSubmit = (newStudent) => {
        // TODO: send to the backend. For now just log it.
        console.log('New student information:', newStudent);

        navigate('/admin/students');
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

            <StudentForm mode="create" onSubmit={handleSubmit} />
        </>
    );
}