import { Link } from '@inertiajs/react';

import PageHeader from '../components/PageHeader';

// Shown for any URL that does not match a route, and for a student/teacher id that does not exist
// (Laravel sends it for every 404: see app/Providers/AppServiceProvider.php)
export default function NotFound() {
    return (
        <>
            <PageHeader
                title="Page Not Found"
                subtitle="The page you are looking for does not exist."
                breadcrumb={[
                    { label: 'Home', path: '/admin' },
                    { label: 'Page Not Found' },
                ]}
            />

            <div className="card p-6">
                <p className="text-sm text-muted">
                    Check the address, or go back to the dashboard.
                </p>

                <Link href="/admin" className="btn-primary mt-4">
                    Back to Dashboard
                </Link>
            </div>
        </>
    );
}