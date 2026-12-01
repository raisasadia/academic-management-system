import Destructuring from './components/Destructuring';
import Student from './components/Student';
export default function Welcome(){
    return(
        <div>
            <h1>Welcome to the React Practice</h1>
            <Destructuring/>
            <h2>Student Information</h2>
            <Student
                name ="A"    
                department ="CSE"    
                CGPA ={3.75}   
            />
            <hr />
            <Student
                name ="A"    
                department ="EEE"    
                CGPA ={3.55}     
            />
        </div>
    );
}