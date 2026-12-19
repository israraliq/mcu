console.log("JS CLASS 13")

// ************************* Error Handling and Debugging **************************
// Introduction: What is Error Handling and Debugging?
// When we write JavaScript programs, sometimes our code does not work as expected. 
// It may stop running, produce incorrect results, or display an error.

// There are two important concepts:
// 1. Error Handling: Managing errors so our program does not crash unexpectedly.
// 2. Debugging: Finding and fixing mistakes in our code.

// -------------------------------------------------------------------------------
// A) Syntax Errors
// A Syntax Error occurs when we write JavaScript code using incorrect language rules.
// In simple words, JavaScript cannot understand what we have written.

let studentName = "Ali"
// Incorrect code
// console.log(studentName //SyntaxError: missing ) after argument list

// Correct code
console.log(studentName)

// -------------------------------------------------------------------------------
// B) Reference Errors (Example 01)
// A Reference Error occurs when we try to access a variable that does not exist or 
// is not accessible in the current scope.

let studentAge = 20
// Incorrect code
// console.log(age) // ReferenceError: age is not defined

// Correct code
// console.log(studentAge)

// Reference Errors (Example 02)
function addition(a, b) {
    let sum = a + b
    console.log("Sum inside function = ", sum)
}
addition(100, 200)
// console.log("Sum outside function = ", sum) // ReferenceError: sum is not defined

// -------------------------------------------------------------------------------
// C) Type Errors (Example 01)
let userName = "Daniyal ahmed"
// Incorrect code
// userName() //TypeError: userName is not a function

// Correct code
console.log(userName)

//  Type Errors (Example 02)
const user = ["Faisal", "Taha", "Basit", "Zain", 1234, true, false]
// user.toUppercase()  // TypeError: user.toUppercase is not a function
for (let a of user) {
    console.log(a.toUpperCase())
}

// -------------------------------------------------------------------------------
// D) Logical error
// What is a Logical Error?
// There is another important type of programming mistake called a Logical Error.
// A Logical Error occurs when the code runs successfully but produces an incorrect 
// result.

// let obtainedMarks = 400;
// let totalMarks = 500;
// Wrong code
// let percentage = obtainedMarks + totalMarks; //Logical error

// Correct Code
// let percentage = obtainedMarks / totalMarks * 100
// console.log("Percentage = ",percentage, "%");

// -------------------------------------------------------------------------------
// How to Read JavaScript Error Messages
let studentCity = "Karachi";
// Wrong code
// console.log(studentcity);// script.js:50 Uncaught ReferenceError: studentcity is not defined

// Correct Code
// console.log(studentCity);

// -------------------------------------------------------------------------------
//******************/ try/catch Blocks and Handling Exceptions ********************
// -------------------------------------------------------------------------------

// What happens when a program encounters an error?
// Normally, an uncaught runtime error stops the execution of the remaining 
// statements in that execution flow.

// What is try/catch?
// JavaScript provides two important keywords:
// - try: Contains code that might produce an error.
// - catch: Executes when an exception is thrown inside the corresponding try block.
// JavaScript also provides a third keyword called finally.
// The finally block executes after the try and catch blocks, whether an exception 
// occurred or not.

// CODE WITHOUT USING ERROR HANDELING
// console.log("Program Started");
// // COPY BY VALUE
// let employeeAge = studentage
// console.log("Employee age",employeeAge)
// console.log("Student age", studentAge)

// console.log("Program Completed");


// ------------------------------ try/catch Syntax----------------------------------
try {
    // Risky code
} catch (error) {
    // Handle error
} finally {
    // Always executes
}
// --------------------------------------------------------------------------
// Example 1 (Error handeling using TRY & CATCH)
let a = document.querySelector("body")
// CODE EXECUTION USING ERROR HANDELING
try {
    console.log("Program Started");
    // COPY BY VALUE
    let employeeAge = studentAge
    console.log("Employee age", employeeAge)
    console.log("Student age", studentAge)
}
catch (error) {
    console.log("Something went wrong")
    console.log("Error:", error)
    
    //1)  error.name: Returns the error type.
    console.log("Error Name:", error.name)
    
    // 2) error.message: Returns the error description.
    console.log("Error message:", error.message)
    a.innerHTML = error.message
}

finally {
    console.log("Finally block executed ...")
}
console.log("Program Completed");


// ----------------------- What is throw in JavaScript? ---------------------------
// What is throw in JavaScript?
// This is another important concept in error handling.
// Sometimes JavaScript does not automatically generate an error, but we want to create
// one ourselves when a condition is not satisfied.
// -----------------------------------------------------------------------------------
// Example 02 
// (Throw custom error and displaying custom error because JS cannot display logical 
// errors)
// let marks = 190;
// try{
//     console.log("Marks code started ...")
// if (marks > 100 || marks < 0) {
 // Throw a custom error because JS could not handle Logical issue
//     throw new Error("Marks should not be greater than 100")
// }
// else{
//     console.log(marks, "are fine")
// }
// }
// catch(error){
// console.log("Error catch block", error)
// }
// console.log("Marks:", marks);


// -----------------------------------------------------------------------------------
// Handling Multiple Conditions
// -----------------------------------------------------------------------------------

// Example 03 
// (Throw custom error and displaying custom error because JS cannot display logical errors)
try {
    let obtainedMarks = Number(prompt("Enter obtained marks"))
    let totalMarks = Number(prompt("Enter total marks"))

    if (obtainedMarks < 0) {
        // Throw a custom error because JS could not handle Logical issue
        throw new Error("Obtained marks cannot be passed as a nagetive number")
    }

    if (totalMarks < 0) {
         // Throw a custom error because JS could not handle Logical issue
        throw new Error("total marks cannot be passed as a nagetive number")
    }

    if (obtainedMarks > totalMarks) {
         // Throw a custom error because JS could not handle Logical issue
        throw new Error("obtained marks cannot be greater than total marks")

    }

    let percentage = (obtainedMarks / totalMarks) * 100;
    console.log("Percentage:", percentage + "%");
}

catch (error) {
    console.log("Catch block", error)
}
console.log("Calculator Closed");