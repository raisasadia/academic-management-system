import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';

// TODO: attendance and notices are still sample data; they come from the database later
const weeklyAttendance = [
    { day: "Sun", percent: 88 },
    { day: "Mon", percent: 92 },
    { day: "Tue", percent: 85 },
    { day: "Wed", percent: 94 },
    { day: "Thu", percent: 79 },
];

const recentNotices = [
    { title: "Mid-term examination schedule published", date: "10 Dec 2026" },
    { title: "Winter vacation notice", date: "08 Dec 2026" },
    { title: "Course registration deadline extended", date: "05 Dec 2026" },
];

// `counts` comes from app/Http/Controllers/DashboardController.php
export default function Dashboard({ studentCount, teacherCount, departmentCount, activeSemesterCount }) {
    const stats = [
        { title: "Total Students", value: studentCount, icon: "student", tone: "bg-indigo-50 text-indigo-600" },
        { title: "Total Teachers", value: teacherCount, icon: "users", tone: "bg-emerald-50 text-emerald-600" },
        { title: "Total Departments", value: departmentCount, icon: "book", tone: "bg-amber-50 text-amber-600" },
        { title: "Active Semesters", value: activeSemesterCount, icon: "building", tone: "bg-rose-50 text-rose-600" },
    ];

    return (
        <>

            <PageHeader
                title="Admin Dashboard"
                subtitle="A quick overview of the university today."
                breadcrumb={[
                    { label: 'Home', path: '/admin' },
                    { label: 'Dashboard' }
                ]}
            />

            {/* Stat cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <div key={stat.title} className="card flex items-center gap-4 p-5">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.tone}`}>
                            <Icon name={stat.icon} className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm text-muted">{stat.title}</p>
                            <p className="text-2xl font-bold">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">

                {/* Attendance overview */}
                <section className="card p-5 lg:col-span-2">
                    <h2 className="font-semibold">Attendance This Week</h2>
                    <p className="text-sm text-muted">Daily attendance percentage</p>

                    <div className="mt-6 flex h-48 items-end gap-3 sm:gap-6">
                        {weeklyAttendance.map((item) => (
                            <div key={item.day} className="flex h-full flex-1 flex-col items-center gap-2">
                                <span className="text-xs font-semibold text-muted">{item.percent}%</span>
                                <div className="flex w-full flex-1 items-end rounded-lg">
                                    <div
                                        className="w-full rounded-lg bg-brand-600"
                                        style={{ width: '75%', height: `${item.percent}%` }}
                                    />
                                </div>
                                <span className="text-xs font-medium">{item.day}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Recent notices */}
                <section className="card p-5">
                    <h2 className="font-semibold">Recent Notices</h2>
                    <p className="text-sm text-muted">Latest announcements</p>

                    <ul className="mt-4 divide-y divide-line">
                        {recentNotices.map((notice) => (
                            <li key={notice.title} className="py-3">
                                <p className="text-sm font-medium">{notice.title}</p>
                                <p className="mt-0.5 text-xs text-muted">{notice.date}</p>
                            </li>
                        ))}
                    </ul>
                </section>

            </div>

        </>
    );
}