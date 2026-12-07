import Counter from './components/Counter';
import SearchBar from './components/SearchBar';
import Student from './components/Student';
import { useState } from 'react';
export default function Welcome(){
    const [search, setSearch] = useState("");
    const students = [
        {
            name: "Ava",
            department: "CSE",
            cgpa: 3.75,
            skills: ["Backend", "Frontend"],
            address: {
                city: "Dhaka",
                postalCode: 1209
            }
        },
        {
            name: "Ava",
            department: "CSE",
            cgpa: 3.34,
            skills: ["Backend", "Frontend"],
            address: {
                city: "Dhaka",
                postalCode: 1209
            }
        },
        {
            name: "Barbara",
            department: "EEE",
            cgpa: 3.55,
            skills: ["Database", "Circuit"]
        }
    ];
    const filteredStudents = students.filter((student) => {
        return student.name === search || student.department === search;
    });
    return(
        <div className="page-container">
            <div>
                <input
                    type="text"
                    placeholder="Search student..."
                    onChange={(event) =>setSearch(event.target.value)}
                />
                <p>You are searching for: {search}</p>
                <SearchBar studentData = {filteredStudents} />
            </div>
            <header className="page-header">
                <p className="eyebrow">Welcome to the React Practice Project</p>
                <h1>Student Dashboard</h1>
                <p className="subtitle">
                    An overview of student information and skills.
                </p>
            </header>
            <Counter/>
            <section className="students-section">
                <div className="section-heading">
                    <h2>Student Information</h2>
                    <p>Meet our students and explore their profiles.</p>
                </div>
                <div className="student-grid">
                {students.map((student) => (
                    <Student
                        key={student.name}
                        name={student.name}
                        department={student.department}
                        cgpa={student.cgpa}
                        skills={student.skills}
                        address={student.address}
                    />
                ))}
                </div>
            </section>
        </div>
    );
}