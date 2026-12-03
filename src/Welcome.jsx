import Destructuring from './components/Destructuring';
import Student from './components/Student';
export default function Welcome(){
    return(
        <div className="page-container">
            <header className="page-header">
                <p className="eyebrow">Welcome to the React Practice Project</p>
                <h1>Student Dashboard</h1>
                <p className="subtitle">
                    An overview of student information and skills.
                </p>
            </header>
            <section className="students-section">
                <div className="section-heading">
                    <h2>Student Information</h2>
                    <p>Meet our students and explore their profiles.</p>
                </div>
                <div className="student-grid">
                <Student
                    name ="Ava"   
                    department ="CSE"    
                    cgpa ={3.75}
                    skills = {["BACKEND","Frontend"]}
                    address ={{
                        city: "Dhaka",
                        postalCode: 1209
                    }}
                />
                <Student
                    name ="Barbara"   
                    department ="EEE"    
                    cgpa ={3.55}
                    skills = {["DATABASE","CIRCUIT"]}
                    address ={{
                        city: "Rajshahi",
                        postalCode: 6204
                    }}
                />
                </div>
            </section>
        </div>
    );
}