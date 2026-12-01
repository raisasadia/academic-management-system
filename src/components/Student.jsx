export default function Student({name, university ="AIUB", department, cgpa, skills = []}){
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
        </div>
    );
}