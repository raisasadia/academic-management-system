import { Link } from 'react-router-dom';

import PageHeader from '../../components/PageHeader';

// Shown by the view and edit pages when the teacher id in the URL does not exist
export default function TeacherNotFound() {
    return (
        <>
            <PageHeader
                title="Teacher Not Found"
                subtitle="The requested teacher record could not be found."
                breadcrumb={[
                    { label: 'Home', path: '/admin' },
                    { label: 'Teachers', path: '/admin/teachers' },
                    { label: 'Teacher Not Found' },
                ]}
            />

            <div className="card p-6">
                <p className="text-sm text-muted">
                    No teacher was found with this ID.
                </p>

                <Link to="/admin/teachers" className="btn-secondary mt-4">
                    Back to Teachers
                </Link>
            </div>
        </>
    );
}
