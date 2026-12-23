import { Routes, Route, Navigate } from 'react-router-dom';

import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import StudentList from './pages/students/StudentList';
import StudentCreate from './pages/students/StudentCreate';
import StudentEdit from './pages/students/StudentEdit';
import StudentView from './pages/students/StudentView';
import TeacherList from './pages/teachers/TeacherList';
import TeacherCreate from './pages/teachers/TeacherCreate';
import TeacherEdit from './pages/teachers/TeacherEdit';
import TeacherView from './pages/teachers/TeacherView';

function App() {
    return (
        <Routes>
            {/* No login yet, so the site opens on the admin portal */}
            <Route path="/" element={<Navigate to="/admin" replace />} />

            {/* Shared layout: stays mounted while the page inside it changes */}
            <Route element={<AdminLayout />}>
                {/* Admin portal: every admin page lives under /admin */}
                <Route path="/admin">
                    <Route index element={<Dashboard />} />

                    <Route path="students" element={<StudentList />} />
                    <Route path="students/create" element={<StudentCreate />} />
                    <Route path="students/:id/edit" element={<StudentEdit />} />
                    <Route path="students/:id" element={<StudentView />} />

                    <Route path="teachers" element={<TeacherList />} />
                    <Route path="teachers/create" element={<TeacherCreate />} />
                    <Route path="teachers/:id/edit" element={<TeacherEdit />} />
                    <Route path="teachers/:id" element={<TeacherView />} />
                </Route>

                {/* Any other URL */}
                <Route path="*" element={<NotFound />} />
            </Route>

            {/* Later: /teacher (TeacherLayout) and /student (StudentLayout) go here */}
        </Routes>
    );
}

export default App;
