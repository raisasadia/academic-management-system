import { Link } from 'react-router-dom';

import AdminLayout from '../../layouts/AdminLayout';
import PageHeader from '../../components/PageHeader';

// Shown by the view and edit pages when the student id in the URL does not exist
export default function StudentNotFound() {
    return (
        <AdminLayout>
            <PageHeader
                title="Student Not Found"
                subtitle="The requested student record could not be found."
                breadcrumb={[
                    { label: 'Home', path: '/' },
                    { label: 'Students', path: '/students' },
                    { label: 'Student Not Found' },
                ]}
            />

            <div className="card p-6">
                <p className="text-sm text-muted">
                    No student was found with this ID.
                </p>

                <Link to="/students" className="btn-secondary mt-4">
                    Back to Students
                </Link>
            </div>
        </AdminLayout>
    );
}