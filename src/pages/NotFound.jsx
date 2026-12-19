import { Link } from 'react-router-dom';

import AdminLayout from '../layouts/AdminLayout';
import PageHeader from '../components/PageHeader';

// Shown for any URL that does not match a route
export default function NotFound() {
    return (
        <AdminLayout>
            <PageHeader
                title="Page Not Found"
                subtitle="The page you are looking for does not exist."
                breadcrumb={[
                    { label: 'Home', path: '/' },
                    { label: 'Page Not Found' },
                ]}
            />

            <div className="card p-6">
                <p className="text-sm text-muted">
                    Check the address, or go back to the dashboard.
                </p>

                <Link to="/" className="btn-primary mt-4">
                    Back to Dashboard
                </Link>
            </div>
        </AdminLayout>
    );
}