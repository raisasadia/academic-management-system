export default function PageHeader({ title, subtitle, breadcrumb = [], children }) {
    return (
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
                {breadcrumb.length > 0 && (
                    <p className="mb-1 text-xs font-medium text-muted">
                        {breadcrumb.join("  /  ")}
                    </p>
                )}
                <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
                {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
            </div>
            {children && <div className="flex items-center gap-3">{children}</div>}
        </div>
    );
}