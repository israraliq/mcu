console.log("JS class 04")
// let studentName = prompt("Enter your name")
// let studentCourseName = prompt("Enter your course name")
// let studentPercentage = Number(prompt("Please enter your percentage"))

// console.log(" -------------------- STUDENT REPORT CARD ------------------------")
// console.log("Student name", studentName)
// console.log("Student course name", studentCourseName)
// console.log("Student percentage =", studentPercentage,"%" ,typeof(studentPercentage))
// if(studentPercentage > 100){
//     console.log("Invalid percentage")
// }
// else if(studentPercentage <0){
//     console.log("Percentage value cannot be passed as a negative number (Invalid percentage)")
// }
// else if(studentPercentage >=90){
//     console.log("You got A+ grade")
// }
// else if(studentPercentage >= 80){
//     console.log("You got A grade")
// }
// else if(studentPercentage >= 70){
//     console.log("You got B grade")
// }
// else if(studentPercentage >= 60){
//     console.log("You got C grade")
// }
// else if(studentPercentage >= 50){
//     console.log("You got D grade")
// }
// else{
//     console.log("Fail hogy ho dobara parho !")
// }

// What are logical operators in JavaScript?
// AND (&&) 
// let age = Number(prompt("Enter your age"))
// let hasTicket = prompt("Do you have ticket (yes/no)")
// if(age > 18 && hasTicket.toLowerCase() == "yes"){
//     console.log("Now you can Enjoy the cinema ")
// }
// else{
//     console.log("Phely bary hojao or ticket khareed kar ao !")
// }

// OR (||) 
// let age = Number(prompt("Enter your age"))
// let isStudent = prompt("Are you a student (Yes/No)")
// if(age > 60 || isStudent == "yes"){
//     console.log("Congratulations! You get a discount.")
// }
// else{
//     console.log("Sorry, no discount this time.")
// }


// ----------------- Class Task: JavaScript Logical Operators --------------------
// **************************** Task 1: Logical AND (&&) *************************
// Question: Can a student enter the class?
// Write a JavaScript program using prompt() and if...else.
// Follow these instructions:

// Ask the student to enter their age.
// Ask the student if they have an ID card. The answer should be yes or no.
// Convert the ID card answer into lowercase or uppercase using a JavaScript string method.
// Use the logical AND (&&) operator to check both conditions:
// The student's age must be greater than 18.
// The student must have an ID card.
// If both conditions are true, print You can enter the class. in the console.
// Otherwise, print You cannot enter the class. in the console.
let studentage = prompt("Enter your age");
let idcard = prompt("Are you a student (YES/NO)");
if(studentage > 60 && idcard == "yes"){
    console.log("congratulations! YOU GET A DISCOUNT.")
}
else{
    console.log("sorry, no discount this time")
}


// Hint: Use Number(), prompt(), toLowerCase() or toUpperCase(), &&, and if...else.


// **************************** Task 2: Logical OR (||) ***************************
// Question: Who can get a discount?
// Write a JavaScript program that:

// Asks the user if they are a student (yes/no).
// Asks the user to enter their age.
// Uses the logical OR (||) operator to check if the user is a student or is 60 years old or older.
// Prints You get a discount. if either condition is true.
// Otherwise, prints No discount for you.

// Hint: Use prompt(), Number(), ||, if...else, and console.log().


