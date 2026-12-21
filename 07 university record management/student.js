var students = [
    { id: 1, name: "Aarav", marks: 78, attendance: 92 },
    { id: 2, name: "Meera", marks: 54, attendance: 80 },
    { id: 3, name: "Kabir", marks: 85, attendance: 95 },
    { id: 4, name: "Sneha", marks: 62, attendance: 88 },
    { id: 5, name: "Rohan", marks: 47, attendance: 74 }
];


var studentById3 = students.find(function (student) {
    return student.id === 3;
});
console.log("Student with ID 3:", studentById3);


var studentNames = students.map(function (student) {
    return student.name;
});
console.log("Student names:", studentNames);


var passedStudents = students.filter(function (student) {
    return student.marks >= 60;
});
console.log("Students with 60 or more marks:", passedStudents);


console.log("Name and marks of each student:");
students.forEach(function (student) {
    console.log(student.name + " - " + student.marks);
});


var totalMarks = students.reduce(function (sum, student) {
    return sum + student.marks;
}, 0);
console.log("Total marks:", totalMarks);


var averageMarks = students.reduce(function (sum, student, index, arr) {
    sum += student.marks;
    if (index === arr.length - 1) {
        return sum / arr.length;
    }
    return sum;
}, 0);
console.log("Average marks:", averageMarks);