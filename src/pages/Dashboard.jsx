
import AdminLayout from '../layouts/AdminLayout';

export default function Dashboard() {

    const stats = [
        {
            title: "Total Students",
            value: 125
        },
        {
            title: "Total Teachers",
            value: 25
        },
        {
            title: "Total Courses",
            value: 12
        },
        {
            title: "Active Semesters",
            value: 2
        }
    ];

    return (
        <AdminLayout>

            <h2 className="mb-6 text-2xl font-bold">
                Admin Dashboard
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="rounded-lg bg-white p-5 shadow"
                    >
                        <h3 className="text-sm text-gray-500">
                            {stat.title}
                        </h3>

                        <p className="mt-2 text-2xl font-bold">
                            {stat.value}
                        </p>
                    </div>
                ))}

            </div>

        </AdminLayout>
    );
}
