export default function Student({name, department, cgpa}){
    return (
        <div>
            <p>Student name: {name}</p>
            <p>Student department: {department}</p>
            <p>Student cgpa: {cgpa}</p>
        </div>
    );
}