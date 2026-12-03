import './Student.css'
export default function Student({
    name, 
    university ="AIUB", 
    department, 
    cgpa, 
    skills = [], 
    address = {}
}){
    const {
        city: studentCity, 
        postalCode: studentPostalCode
    } = address;
    return (
        <div className="student-card">
            <div className="card-header">
                <div className="student-avatar">
                    {name.charAt(0)}
                </div>
                <span className="status-badge">Student</span>
            </div>
            <div className="student-info">
                <h3>Student {name}</h3>
                <p>{department} Department, {university}</p>
            </div>
            <div className="student-stats">
                <div className="stat-box">
                    <span>CGPA </span>
                    <strong>{cgpa}</strong>
                </div>
                <div className="stat-box">
                    <span>Total Skills</span>
                    <strong>{skills.length}</strong>
                </div>
            </div>
            <div className="skill-section">
                <h4>Skills</h4>
                {skills.length > 0 ? (
                    <div className="skills-list">
                        {skills.map((skill, index) => {
                            return(
                                <span className="skill-tag" key={index}>
                                    {skill}<br/>
                                </span>
                            );
                        })}
                    </div>
                ) : (
                    <p className="empty-message">"No skills added yet.</p>
                )}
            </div>
            <div className="location-section">
                <h4>Location</h4>
                <p>
                    { studentCity || "Unknown City"}
                    { studentPostalCode ? `, ${studentPostalCode}` : ""}
                </p>
            </div>
        </div>
    );
}