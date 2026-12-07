export default function SearchBar({ studentData }) {
    return (
        <div>
            <p>Matching students: {studentData.length}</p>
            <table>
                <thead>
                    <tr>
                        <td>Name</td>
                        <td>Department</td>
                        <td>CGPA</td>
                        <td>Skills</td>
                        <td>Address</td>
                    </tr>
                </thead>
                <tbody>
                    {studentData.map((data) => (
                        <tr key={data.name}>
                            <td>{data.name}</td>
                            <td>{data.department}</td>
                            <td>{data.cgpa}</td>
                            <td>
                                {data.skills.join(", ")}
                            </td>
                            <td>
                                {data.address ? `${data.address?.city}, ${data.address?.postalCode}` : "Unknown location"}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}