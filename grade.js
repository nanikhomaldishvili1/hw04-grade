// grade.js - grade calculation
const score = 83;
let grade;

if (score >= 91) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 51) {
    grade = "D";
} else {
    grade = "F";
}

// pass/fail status
const status = score >= 51 ? "passed" : "not passed";
console.log("status:", status);

// grade feedback
switch (grade) {
    case "A":
        console.log("excellent");
        break;
    case "B":
        console.log("good");
        break;
    case "C":
        console.log("acceptable");
        break;
    case "D":
        console.log("needs approvement");
        break;
    case "F":
        console.log("failed");
        break;
    default:
    console.log("unknown");
}
console.table([
{ score: 0, grade: "F", status: "not passed" },
{ score: 50, grade: "F", status: "not passed" },
{ score: 51, grade: "D", status: "passed" },
{ score: 83, grade: "B", status: "passed" },
{ score: 100, grade: "A", status: "passed" }
]);
