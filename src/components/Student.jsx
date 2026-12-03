export default function Student({name, university ="AIUB", department, cgpa, skills = [], address = {}}){
    const {city: studentCity, postalCode: studentPostalCode} = address;
    return (
        <div>
            <p>Student name: {name}</p>
            <p>Student University: {university}</p>
            <p>Student department: {department}</p>
            <p>Student cgpa: {cgpa}</p>
            <p>Student skills:</p>
            <ul>
                {skills.map((skill, index) => {
                    return (<li key= {index}>{skill}</li>);
                })}
            </ul>
            <p>Student city: {studentCity}</p>
            <p>Student post code: {studentPostalCode}</p>
        </div>
    );
}