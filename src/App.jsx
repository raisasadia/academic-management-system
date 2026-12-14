import { Routes, Route } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import StudentList from './pages/students/StudentList';
import StudentCreate from './pages/students/StudentCreate';
import StudentEdit from './pages/students/StudentEdit';
import StudentView from './pages/students/StudentView';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Dashboard />} />

            <Route path="/students" element={<StudentList />} />
            <Route path="/students/create" element={<StudentCreate />} />
            <Route path="/students/:id/edit" element={<StudentEdit />} />
            <Route path="/students/:id" element={<StudentView />} />
        </Routes>
    );
}

export default App;