type score =  number|string;
type numArr = score[];
type student = {
    name: string;
    age: number;
    scores: score;
    };
let numbers: numArr = [1, 2, 3, 4, 5];
let students: student[] = [
    {name: "John", age: 20, scores: 85},
]
type user = {
    name: string;
};
type studentUser = user & student;
let user:studentUser = {
    name: "Jane",
    age: 22,
    scores: 90
};