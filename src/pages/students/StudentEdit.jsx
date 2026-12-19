import { useNavigate, useParams } from 'react-router-dom';

import AdminLayout from '../../layouts/AdminLayout';
import PageHeader from '../../components/PageHeader';
import StudentForm from './StudentForm';
import StudentNotFound from './StudentNotFound';
import students from '../../data/students';

export default function StudentEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const selectedStudent = students.find((item) => item.id === Number(id));

    if (!selectedStudent) {
        return <StudentNotFound />;
    }

    const handleSubmit = (updatedStudent) => {
        // TODO: send to the backend. For now just log it.
        console.log('Updated student information:', updatedStudent);

        navigate('/students');
    };

    return (
        <AdminLayout>
            <PageHeader
                title="Edit Student"
                subtitle="Update the information of an existing student in the academic management system."
                breadcrumb={[
                    { label: 'Home', path: '/' },
                    { label: 'Students', path: '/students' },
                    { label: 'Edit Student' }
                ]}
            />

            {/* key makes React rebuild the form when you switch to another student */}
            <StudentForm
                key={selectedStudent.id}
                mode="edit"
                initialValues={selectedStudent}
                onSubmit={handleSubmit}
            />
        </AdminLayout>
    );
}