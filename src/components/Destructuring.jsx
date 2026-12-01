export default function Destructuring() {
    const employee = {
        name: 'Raisa',
        designation: 'Backend Developer',
        salary: "bolar ojoggo"
    };

    const updatedEmployee ={
        ...employee,
        salary: "ekhono bolar ojoggo"
    };
    const {name: employeeName, designation: employeeDesignation, salary: employeePrevSal} = employee;
    const {salary: employeeUpSal} = updatedEmployee;
    return(
        <div>
            <p>Employee Name: {employeeName}</p>
            <p>Employee designation: {employeeDesignation}</p>
            <p>Employee Previous Salary: {employeePrevSal}</p>
            <p>Employee New Salary: {employeeUpSal}</p>
        </div>
    );

}
