interface Person {
    name: string;
    age: number;
}
interface Employee {
    employeeId: number;
    department: string;
}
let StaffMenber: Person & Employee = {
    name: "John Doe",
    age: 30,
    employeeId: 12345,
    department: "ke Toan"
};
console.log(`Nhan vien ${StaffMenber.name}, tuoi ${StaffMenber.age}, ma nhan vien ${StaffMenber.employeeId}, phong ${StaffMenber.department}.`);
