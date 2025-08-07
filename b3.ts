interface Student {
    name: string;
    age: number;
    email: string;
}

const student: Student = {
    name: "Duc Anh",
    age: 20,
    email: "ducanhcualo@gmail.com"
};

function introduceStudent(sv: Student): void {
    console.log(`Tên tôi là ${sv.name}, tôi ${sv.age} tuổi và email của tôi là ${sv.email}.`);
}

introduceStudent(student);