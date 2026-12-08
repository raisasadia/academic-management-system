import { useState } from 'react';
import Counter from './components/Counter';
import SearchBar from './components/SearchBar';
import Student from './components/Student';

const students = [
    {
        id: 1,
        name: "Ava",
        department: "CSE",
        cgpa: 3.75,
        skills: ["Backend", "Frontend"],
        address: { city: "Dhaka", postalCode: 1209 }
    },
    {
        id: 2,
        name: "Ana",
        department: "Pharmacy",
        cgpa: 3.34,
        skills: ["Medicine", "Chemicals"],
        address: { city: "Khulna" }
    },
    {
        id: 3,
        name: "Barbara",
        department: "EEE",
        cgpa: 3.55,
        skills: ["Database", "Circuit"]
    }
];

export default function Welcome(){
    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("All");
    const keyword = search.trim().toLowerCase();

    const filteredStudents = students.filter((student) => {
        // put all of a student's values into one text, then look for the keyword
        const text = [
            student.name,
            student.department,
            ...student.skills
        ].join(" ").toLowerCase();

        return text.includes(keyword);
    });
    const departmentMatch = students.filter((student) => {
        return department === "All" || student.department === department;
    });
    return(
        <div className="page-container">
            <input
                type="text"
                className="search-input"
                placeholder="Search student..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />
            <select 
                value={department}
                className="dropdown-input"
                onChange={(event) =>setDepartment(event.target.value)}>
                    <option value="All">All departments</option>
                    <option value="CSE">CSE</option>
                    <option value="EEE">EEE</option>
                    <option value="Pharmacy">Pharmacy</option>
            </select>
            {/* the table shows only when something is typed */}
            {keyword && <SearchBar studentData={filteredStudents} />}
            {<SearchBar studentData={departmentMatch} />}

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
                            key={student.id}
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