// Student Score Management System
// Run with Node.js: node student-score-management-system.js

let students = [
  { name: "Princess", score: 85, department: "Computer Science" },
  { name: "Mike", score: 45, department: "Software Engineering" },
  { name: "Roseline", score: 72, department: "Cybersecurity" },
  { name: "David", score: 38, department: "Information Technology" },
  { name: "Grace", score: 90, department: "Computer Science" }
];

// Function 1: Calculate and return the class average.
function calculateAverage(studentList) {
  if (studentList.length === 0) {
    return 0;
  }

  let total = 0;
  for (let i = 0; i < studentList.length; i++) {
    total += studentList[i].score;
  }

  return total / studentList.length;
}

function displayStudentDetails(studentName) {
  let student = students.find(
    (item) => item.name.toLowerCase() === studentName.toLowerCase()
  );

  if (student) {
    console.log("\\nStudent Details");
    console.log("----------------");
    console.log(`Name: ${student.name}`);
    console.log(`Score: ${student.score}`);
    console.log(`Department: ${student.department}`);
    console.log(`Result: ${student.score >= 50 ? "Passed" : "Failed"}`);
  } else {
    console.log(`\\nNo student named "${studentName}" was found.`);
  }
}


students.push({
  name: "Peter",
  score: 64,
  department: "Data Science"
});

console.log("STUDENT SCORE MANAGEMENT SYSTEM");
console.log("================================");
console.log("\\nAll Students");
console.log("------------");

for (let i = 0; i < students.length; i++) {
  let student = students[i];
  let result;

  if (student.score >= 50) {
    result = "Passed";
  } else {
    result = "Failed";
  }

  console.log(
    `${i + 1}. ${student.name} | Score: ${student.score} | ` +
    `Department: ${student.department} | Result: ${result}`
  );
}


let passedStudents = students.filter((student) => student.score >= 50);

let failedStudents = students.filter((student) => student.score < 50);

let studentNames = students.map((student) => student.name);

console.log("\\nStudents Who Passed");
console.log("-------------------");
if (passedStudents.length > 0) {
  passedStudents.forEach((student) => {
    console.log(`${student.name} - ${student.score}`);
  });
} else {
  console.log("No students passed.");
}

console.log("\\nStudents Who Failed");
console.log("-------------------");
if (failedStudents.length > 0) {
  failedStudents.forEach((student) => {
    console.log(`${student.name} - ${student.score}`);
  });
} else {
  console.log("No students failed.");
}

console.log("\\nClass Average");
console.log("-------------");
console.log(`${calculateAverage(students).toFixed(2)}%`);

console.log("\\nStudent Names");
console.log("-------------");
console.log(studentNames);

// Demonstrate the second function with a sample student.
displayStudentDetails("Princess");
