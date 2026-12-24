import { useNavigate, useParams } from 'react-router-dom';

import PageHeader from '../../components/PageHeader';
import TeacherForm from './TeacherForm';
import TeacherNotFound from './TeacherNotFound';
import teachers from '../../data/teachers';

export default function TeacherEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const selectedTeacher = teachers.find((item) => item.id === Number(id));

    if (!selectedTeacher) {
        return <TeacherNotFound />;
    }

    const handleSubmit = (updatedTeacher) => {
        // TODO: send to the backend. For now just log it.
        console.log('Updated teacher information:', updatedTeacher);

        navigate('/admin/teachers');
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

            {/* key makes React rebuild the form when you switch to another teacher */}
            <TeacherForm
                key={selectedTeacher.id}
                mode="edit"
                initialValues={selectedTeacher}
                onSubmit={handleSubmit}
            />
        </>
    );
}
