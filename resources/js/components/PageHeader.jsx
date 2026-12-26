import { Link } from '@inertiajs/react';
import Icon from './Icon';

export default function PageHeader({
    title,
    subtitle,
    breadcrumb = [],
    children
}) {
    return (
        <div className="mb-6">
            {/* Breadcrumb */}
            <div className="mb-3 flex items-center gap-2 text-sm">
                {breadcrumb.map((item, index) => {
                    const isLast = index === breadcrumb.length - 1;

                    return (
                        <div key={index} className="flex items-center gap-2">

                            {index > 0 && (
                                <Icon
                                    name="chevron-right"
                                    className="h-4 w-4 text-muted"
                                />
                            )}

                            {isLast ? (
                                <span className="font-medium text-ink">
                                    {item.label}
                                </span>
                            ) : (
                                <Link
                                    href={item.path}
                                    className="text-muted transition hover:text-brand-600"
                                >
                                    {item.label}
                                </Link>
                            )}

                        </div>
                    );
                })}
            </div>

            {/* Page Title and Actions */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-ink">
                        {title}
                    </h1>

                    {subtitle && (
                        <p className="mt-1 text-sm text-muted">
                            {subtitle}
                        </p>
                    )}
                </div>

                {children && (
                    <div>
                        {children}
                    </div>
                )}
            </div>
        </div>
    );
}