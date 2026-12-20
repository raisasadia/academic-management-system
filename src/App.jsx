import { Routes, Route } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import StudentList from './pages/students/StudentList';
import StudentCreate from './pages/students/StudentCreate';
import StudentEdit from './pages/students/StudentEdit';
import StudentView from './pages/students/StudentView';
import TeacherList from './pages/teachers/TeacherList';
import TeacherCreate from './pages/teachers/TeacherCreate';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Dashboard />} />

            <Route path="/students" element={<StudentList />} />
            <Route path="/students/create" element={<StudentCreate />} />
            <Route path="/students/:id/edit" element={<StudentEdit />} />
            <Route path="/students/:id" element={<StudentView />} />

            <Route path="/teachers" element={<TeacherList />} />
            <Route path="/teachers/create" element={<TeacherCreate />} />

            {/* Any other URL */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default App;