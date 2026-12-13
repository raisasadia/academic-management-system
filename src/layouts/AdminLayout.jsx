import { NavLink } from 'react-router-dom';
export default function AdminLayout({ children }) {
    return (
        <div className="min-h-screen bg-gray-100">

            {/* Header */}
            <header className="bg-white p-4 shadow">
                <h1 className="text-xl font-bold">
                    Academic Management System
                </h1>
            </header>

            {/* Sidebar + Main Content */}
            <div className="flex min-h-[calc(100vh-64px)]">

                {/* Sidebar */}
                <aside className="w-56 shrink-0 bg-slate-900 p-5 text-white">
                    <h2 className="mb-6 text-lg font-semibold">
                        Admin Panel
                    </h2>

                    <nav>
                        <ul className="space-y-3">
                            <li>
                                <NavLink to="/" className="block rounded p-2">
                                    Dashboard
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/students" className="block rounded p-2">
                                    Students
                                </NavLink>
                            </li>
                            <li className="p-2">Teachers</li>
                            <li className="p-2">Courses</li>
                        </ul>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-6">
                    {children}
                </main>

            </div>
        </div>
    );
}
