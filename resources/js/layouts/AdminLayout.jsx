import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import Icon from '../components/Icon';
import SearchInput from '../components/SearchInput';

// `to` = page exists. No `to` = planned screen from the SRS (shown as "Soon").
const navItems = [
    { label: "Dashboard", icon: "home", to: "/admin" },
    { label: "Students", icon: "student", to: "/admin/students" },
    { label: "Teachers", icon: "users", to: "/admin/teachers" },
    { label: "Courses", icon: "book" },
    { label: "Departments", icon: "building" },
    { label: "Attendance", icon: "attendance" },
    { label: "Results", icon: "chart" },
    { label: "Notices", icon: "notice" },
];

// Dashboard is active only on /admin itself; Students is active on /admin/students and everything under it
function isActive(itemPath, currentPath) {
    if (itemPath === "/admin") {
        return currentPath === "/admin";
    }

    return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
}

export default function AdminLayout({ children }) {
    // The current URL without "?search=..." (usePage().url is e.g. "/admin/students/1")
    const currentPath = usePage().url.split("?")[0];

    const [sidebarOpen, setSidebarOpen] = useState(false);   // mobile drawer
    const [collapsed, setCollapsed] = useState(false);       // desktop icon-only mode
    const [topSearch, setTopSearch] = useState("");

    // On mobile the drawer is always full width; collapsing only applies from lg up.
    const sidebarWidth = collapsed ? "lg:w-20" : "lg:w-64";
    const contentPadding = collapsed ? "lg:pl-20" : "lg:pl-64";
    const labelClass = collapsed ? "lg:hidden" : "";
    const linkAlign = collapsed ? "lg:justify-center lg:px-0" : "";

    return (
        <div className="min-h-screen">

            {/* Mobile backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-800 bg-sidebar px-4 py-5 transition-all duration-200 lg:translate-x-0 ${sidebarWidth} ${
                    collapsed ? "lg:px-3" : ""
                } ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                <div className={`mb-8 flex items-center justify-between px-2 ${collapsed ? "lg:justify-center lg:px-0" : ""}`}>
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
                            AMS
                        </div>
                        <div className={`leading-tight ${labelClass}`}>
                            <p className="text-sm font-semibold text-white">Academic System</p>
                            <p className="text-xs text-slate-400">Admin Panel</p>
                        </div>
                    </div>
                    <button
                        className="text-slate-400 hover:text-white lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Close menu"
                    >
                        <Icon name="close" />
                    </button>
                </div>

                <nav className="flex-1 space-y-1 overflow-y-auto">
                    {navItems.map((item) =>
                        item.to ? (
                            <Link
                                key={item.label}
                                href={item.to}
                                title={collapsed ? item.label : undefined}
                                onClick={() => setSidebarOpen(false)}
                                className={`${isActive(item.to, currentPath) ? "nav-link-active" : "nav-link"} ${linkAlign}`}
                            >
                                <Icon name={item.icon} className="h-5 w-5 shrink-0" />
                                <span className={labelClass}>{item.label}</span>
                            </Link>
                        ) : (
                            <div
                                key={item.label}
                                title={collapsed ? `${item.label} (coming soon)` : undefined}
                                className={`nav-link-disabled ${linkAlign}`}
                            >
                                <Icon name={item.icon} className="h-5 w-5 shrink-0" />
                                <span className={`flex-1 ${labelClass}`}>{item.label}</span>
                                <span className={`rounded bg-slate-800 px-1.5 py-0.5 text-[10px] uppercase tracking-wide ${labelClass}`}>
                                    Soon
                                </span>
                            </div>
                        )
                    )}
                </nav>

                {/* Collapse / expand button (desktop only) */}
                <button
                    onClick={() => setCollapsed((current) => !current)}
                    title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    className={`nav-link mt-4 hidden border-t border-slate-800 pt-4 lg:flex ${linkAlign}`}
                >
                    <Icon
                        name="collapse"
                        className={`h-5 w-5 shrink-0 transition-transform ${collapsed ? "rotate-180" : ""}`}
                    />
                    <span className={labelClass}>Collapse</span>
                </button>
            </aside>

            {/* Right side */}
            <div className={`transition-all duration-200 ${contentPadding}`}>

                {/* Top bar */}
                <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-line bg-white/90 px-4 backdrop-blur sm:px-6">
                    <button
                        className="rounded-lg p-2 text-muted hover:bg-canvas lg:hidden"
                        onClick={() => setSidebarOpen(true)}
                        aria-label="Open menu"
                    >
                        <Icon name="menu" />
                    </button>

                    <div className="ml-auto flex items-center gap-3">
                        <SearchInput
                            className="hidden w-64 sm:block lg:w-72"
                            placeholder="Search anything..."
                            value={topSearch}
                            onChange={setTopSearch}
                        />
                        <button
                            className="relative rounded-lg p-2 text-muted hover:bg-canvas"
                            aria-label="Notifications"
                        >
                            <Icon name="bell" />
                            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
                        </button>

                        <div className="flex items-center gap-3 border-l border-line pl-4">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                                A
                            </div>
                            <div className="hidden leading-tight sm:block">
                                <p className="text-sm font-semibold">Admin</p>
                                <p className="text-xs text-muted">Super Admin</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main content */}
                <main className="p-4 sm:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}