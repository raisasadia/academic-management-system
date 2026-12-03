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
                cgpa ={3.75}
                skills = {["BACKEND","Frontend"]}
                address ={{
                    city: "Dhaka",
                    postalCode: 1209
                }}
            />
            <hr />
            <Student
                name ="B"   
                department ="EEE"    
                cgpa ={3.55}
                skills = {["DATABASE","CIRCUIT"]}
                address ={{
                    city: "Rajshahi",
                    postalCode: 6204
                }}
            />
        </div>
    );
}