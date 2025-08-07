"use strict";
const student = {
    name: "Duc Anh",
    age: 20,
    email: "ducanhcualo@gmail.com"
};
function introduceStudent(sv) {
    console.log(`Tên tôi là ${sv.name}, tôi ${sv.age} tuổi và email của tôi là ${sv.email}.`);
}
introduceStudent(student);
