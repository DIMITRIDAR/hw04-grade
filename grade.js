//This is the program that takes a score from 0 to 100 and prints the grade,
//whether the student passed or failed, and a short message
const score = 87;
let grade;
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

console.log("Grade:", grade);

let barrier = score >= 51 ? "passed" : "not passed";

console.log("Barrier:", barrier);

switch (grade) {
  case "A":
    console.log("Excellent!");
    break;
  case "B":
    console.log("Good!");
    break;
  case "C":
    console.log("Average!");
    break;
  case "D":
    console.log("Satisfactory!");
    break;
  case "E":
    console.log("Just passed!");
    break;
  case "F":
    console.log("Failed!");
    break;
  default:
    console.log("Invalid grade!");
}
