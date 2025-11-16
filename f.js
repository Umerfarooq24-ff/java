// Number Check
const number1 = parseFloat(prompt("Ek number dalo:"));
if (isNaN(number1)) alert("Invalid input!");
else if (number1 > 0) alert("Positive number");
else if (number1 < 0) alert("Negative number");
else alert("Zero");


// Age Category
const age1 = parseInt(prompt("Age dalo:"), 10);
if (isNaN(age1) || age1 < 0) alert("Valid age dalo!");
else if (age1 <= 12) alert("Child");
else if (age1 <= 19) alert("Teenager");
else if (age1 <= 59) alert("Adult");
else alert("Senior Citizen");


// Temperature Message
const temp = parseFloat(prompt("Temperature dalo:"));
if (isNaN(temp)) alert("Valid temperature dalo!");
else if (temp < 0) alert("Freezing cold!");
else if (temp <= 15) alert("Cold weather");
else if (temp <= 30) alert("Pleasant day");
else alert("Hot day");


// Marks Grade System
const marks1 = parseFloat(prompt("Marks dalo:"));
if (isNaN(marks1) || marks1 < 0 || marks1 > 100) alert("0-100 ke beech dalo!");
else if (marks1 >= 90) alert("A");
else if (marks1 >= 80) alert("B");
else if (marks1 >= 70) alert("C");
else if (marks1 >= 60) alert("D");
else alert("Fail");


// Traffic Light System
const light = prompt("Color (red/yellow/green):");
if (!light) alert("Color dalo!");
else {
  const c = light.trim().toLowerCase();
  if (c === "red") alert("Stop");
  else if (c === "yellow") alert("Get Ready");
  else if (c === "green") alert("Go");
  else alert("Invalid");
}


// Password Strength Check
const pass1 = prompt("Password dalo:");
if (!pass1) alert("Password empty nahi!");
else if (pass1.length < 6) alert("Weak");
else if (pass1.length <= 10) alert("Moderate");
else alert("Strong");


// Electricity Bill
const units1 = parseInt(prompt("Units dalo:"), 10);
if (isNaN(units1) || units1 < 0) alert("Valid units!");
else if (units1 <= 100) alert("₹5/unit");
else if (units1 <= 200) alert("₹7/unit");
else if (units1 <= 500) alert("₹10/unit");
else alert("₹12/unit");


// BMI Category
const bmi1 = parseFloat(prompt("BMI dalo:"));
if (isNaN(bmi1) || bmi1 <= 0) alert("Valid BMI!");
else if (bmi1 < 18.5) alert("Underweight");
else if (bmi1 < 25) alert("Normal");
else if (bmi1 < 30) alert("Overweight");
else alert("Obese");


// Exam Eligibility
const att1 = parseFloat(prompt("Attendance % dalo:"));
if (isNaN(att1) || att1 < 0 || att1 > 100) alert("0-100 ke beech!");
else if (att1 >= 75) alert("Eligible ✅");
else if (att1 >= 60) alert("Warning ⚠️");
else alert("Not Eligible ❌");


// Number Parity
const number2 = parseFloat(prompt("Number dalo:"));
if (isNaN(number2)) alert("Valid number!");
else if (number2 === 0) alert("Zero");
else if (number2 % 2 === 0) alert("Even");
else alert("Odd");


// Leap Year Check
const year1 = parseInt(prompt("Year dalo:"), 10);
if (isNaN(year1) || year1 <= 0) alert("Valid year!");
else if (year1 % 400 === 0) alert("Leap year");
else if (year1 % 4 === 0 && year1 % 100 !== 0) alert("Leap year");
else alert("Not a leap year");


// Login Authentication
const user = prompt("Username:");
const pass2 = prompt("Password:");
if (!user || !pass2) alert("Enter both!");
else if (user === "admin" && pass2 === "1234") alert("Login successful");
else alert("Invalid");


// Grades Based on Marks
const marks2 = parseFloat(prompt("Marks:"));
if (isNaN(marks2) || marks2 < 0 || marks2 > 100) alert("0-100!");
else if (marks2 >= 90) alert("A");
else if (marks2 >= 75) alert("B");
else if (marks2 >= 50) alert("C");
else alert("Fail");


// Time Greeting
const hour1 = parseInt(prompt("Hour (0-23):"), 10);
if (isNaN(hour1) || hour1 < 0 || hour1 > 23) alert("Valid hour!");
else if (hour1 < 12) alert("Good Morning");
else if (hour1 < 18) alert("Good Afternoon");
else alert("Good Evening");


// Discount Eligibility
const amt1 = parseFloat(prompt("Purchase amount:"));
if (isNaN(amt1) || amt1 < 0) alert("Valid amount!");
else if (amt1 >= 5000) alert("20% discount");
else if (amt1 >= 2000) alert("10% discount");
else alert("No discount");

// Driving Age and License Check
let age = parseInt(prompt("Enter your age:"));
let license = prompt("Do you have a license? (Yes/No)");

if (isNaN(age) || age < 0) {
    alert("Valid age dalo!");
} else if (license === null) {
    alert("License status dalo!");
} else {
    const lic = license.trim().toLowerCase();
    if (age >= 18 && lic === "yes") alert("Eligible to drive");
    else if (age < 18 && lic === "yes") alert("Not eligible to drive by age");
    else alert("You need a license to drive");
}


// Loan Eligibility
let salary = parseInt(prompt("Enter your salary:"));
let credit = parseInt(prompt("Enter your credit score:"));

if (isNaN(salary) || isNaN(credit)) alert("Valid salary/score!");
else if (salary >= 50000 && credit >= 700) alert("Loan Approved");
else if (salary >= 50000 || credit >= 700) alert("Loan Pending");
else alert("Loan Denied");


// Working Hours & Overtime Pay
let hours = parseInt(prompt("Enter working hours:"));
let rate = parseInt(prompt("Enter hourly rate:"));

if (isNaN(hours) || isNaN(rate)) alert("Valid input!");
else if (hours > 40 && rate > 200) alert("Overtime pay applicable");
else if (hours > 40 && rate <= 200) alert("No overtime pay");
else alert("No overtime");


// School Grade Check
let marks = parseInt(prompt("Enter marks:"));
let attendance = parseInt(prompt("Enter attendance percentage:"));

if (isNaN(marks) || isNaN(attendance)) {
    alert("Valid marks/attendance!");
} else if (marks >= 75 && attendance >= 80) {
    alert("Good student");
} else if (marks >= 75 && attendance < 80) {
    alert("Needs to improve attendance");
} else if (marks < 75 && attendance >= 80) {
    alert("Needs to improve marks");
} else {
    alert("Needs improvement in both");
}

