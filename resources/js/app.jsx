import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';

import AdminLayout from './layouts/AdminLayout';

// Every page under resources/js/pages. Laravel names a page like 'students/StudentList'
// (Inertia::render('students/StudentList')) and this finds pages/students/StudentList.jsx.
const pages = import.meta.glob('./pages/**/*.jsx', { eager: true });

createInertiaApp({
    resolve: (name) => {
        const page = pages[`./pages/${name}.jsx`];

        if (!page) {
            throw new Error(`Page not found: ./pages/${name}.jsx`);
        }

        // Pages without their own layout get the admin layout. It stays mounted while
        // you move between pages, so the sidebar keeps its collapsed/expanded state.
        page.default.layout ??= AdminLayout;

        return page;
    },

    setup({ el, App, props }) {
        createRoot(el).render(
            <StrictMode>
                <App {...props} />
            </StrictMode>,
        );
    },

    // The thin loading bar at the top while a page loads
    progress: { color: '#4f46e5' },
});
