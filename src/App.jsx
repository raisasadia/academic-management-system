import { Routes, Route } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import StudentList from './pages/StudentList';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<StudentList />} />
        </Routes>
    );
}

export default App;