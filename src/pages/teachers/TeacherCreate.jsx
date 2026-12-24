import { useNavigate } from 'react-router-dom';

import PageHeader from '../../components/PageHeader';
import TeacherForm from './TeacherForm';

export default function TeacherCreate() {
    const navigate = useNavigate();

    const handleSubmit = (newTeacher) => {
        // TODO: send to the backend. For now just log it.
        console.log('New teacher information:', newTeacher);

        navigate('/admin/teachers');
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