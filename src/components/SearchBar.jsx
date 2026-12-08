import "./SearchBar.css";
export default function SearchBar({ studentData }) {
    return ( studentData.length > 0 ?(
            <div className="search-result">
                <p className="result-count">Matched: {studentData.length}</p>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Department</th>
                            <th>CGPA</th>
                            <th>Skills</th>
                            <th>Address</th>
                        </tr>
                    </thead>
                    <tbody>
                        {studentData.map((student, index) => (
                            <tr key={index}>
                                <td>{student.name}</td>
                                <td>{student.department}</td>
                                <td>{student.cgpa}</td>
                                <td>{student.skills.join(", ")}</td>
                                <td>
                                    {student.address
                                        ? `${student.address?.city}, ${student.address?.postalCode}`
                                        : "Unknown location"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            ) : (
            <p className="no-result ">No students found</p>
        )
    );
}