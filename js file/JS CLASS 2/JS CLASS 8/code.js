console.log("JS CLASS 08")
let number1 = 10
let number2 = 20
let add = number1 + number2
console.log("Addition = ", add)

let num1 = 100
let num2 = 200
let sum = num1 + num2
console.log("Sum = ",sum)

let value1 = 1000
let value2 = 2000
let sums = value1 + value2
console.log("Sums = ",sums)

let subtract = sums - sum - add
console.log("Subtract answer = ", subtract)

// WHY WE NEED FUNCTIONS
// What are Functions?
// Functions are reusable code blocks designed for particular tasks
// Functions are executed when they are called or invoked
// Functions are fundamental in all programming languages

// ------------------------------- FUNCTION SYNTAX----------------------------------
function functionName(){
    // Function body
    // ... code ...
}
// How to call a function ?
functionName()
// ----------------------------------------------------------------------------------
// Example 01
function greet(){
    console.log("Hello !")
}
// Call/Invoke 
// greet()
// greet()
// greet()
// greet()
// greet()


// Example 02 (If we create 2 functions with same function name the last function will
// overwrite all the functions that are created before check example 01 and example 02)
function greet(){
    console.log("Hello world !")
}
// greet() // The function that has been created in last will excute 

// ------------------------- Example 03 (Arguments and paramter) --------------------
function greeting(a){                   //greeting(PARAMETER)--->Paramters recieves values from arguments
    console.log("Good morning ! ", a)
}
greeting("Ali")                         //greeting(ARGUMENTS)-->Arguments are passed as values
greeting("Zain")                        //greeting(ARGUMENTS)
greeting("Adil") 

// ---------------------- Example 04 (Function scope) ------------------------
function addition(a,b){
console.log(a, b)
let result = a + b
console.log("Answer of result inside a function", result)
}
addition(10,20)
// Uncaught ReferenceError: result is not defined
// console.log("Answer of result outside a function", result)

// NOT DEFINED VS UNDEFINED
let age
console.log(age) //undefined (Jab variable banaty han lekin value assign nahe karty)
//console.log(a) //Uncaught ReferenceError: a is Not defined (Jab variable banaty nahe hy or access karny ki koshish karty han Then we got an error (a: is not defined)

// -------------------- Example 05 (RETURN KEYWARD)------------------------
function subtraction(value1,value2){
console.log(value1,value2)
let sub = value1 - value2
console.log("Subtract answer inside a function = ", sub)
return sub
}
let answerOfSubtraction = subtraction(50,20)
console.log("Subtraction answer outside the function", answerOfSubtraction) 

// ------------------ Example 06 (Default Paramter)------------------------
function multiplication(value1,value2,value3 = 1){ //value3 = 1 (Is a defualt parameter)
console.log(value1,value2,value3)
let multiply = value1 * value2 * value3
console.log("Answer of multiplication inside the function", multiply)
return multiply
}
let answerOfMultiplication1 = multiplication(10,5)
let answerOfMultiplication2 = multiplication(10,5,2)
console.log("Answer of multiplication outside the function", answerOfMultiplication1)
console.log("Answer of multiplication outside the function", answerOfMultiplication2)


// ------------------------------- CALCULATOR ------------------------------------
let userInput1 = Number(prompt("Please enter value 01"))
let userInput2 = Number(prompt("Please enter value 02"))
let operator = prompt("Enter the operation (+ - * / %)")


function calculator(userInput1,userInput2,operator){
// console.log(userInput1, userInput2,operator)

// Check the user input numbers should not be string
if (!(Number.isInteger(userInput1) && Number.isInteger(userInput2))){
    alert("Please enter only valid numbers ! Strings are not allowed")
    return false
}

if(operator === "+"){
    let add = userInput1 + userInput2
    console.log("Addition = ", add)
    return add
}
else if(operator === "-"){
    let subtract = userInput1 - userInput2
    console.log("Subtraction = ", subtract)
    return subtract
}

else if(operator === "*"){
    let multiply = userInput1 * userInput2
    console.log("Multiply = ", multiply)
}

else if(operator === "/"){
    let division = userInput1 / userInput2
    console.log("Division = ", division)
}
// If user enter a invalid operator 
else{
alert("Invalid operation Only + - * / and % are allowed !")
}
}
calculator(userInput1, userInput2,operator )

// 📝 Homework Task: JavaScript Calculator
// Practice the calculator program discussed in class.

// Complete the following tasks:
// Add the remainder (%) operation to your calculator.
// Use the return keyword to return the result of every mathematical operation (+, -, *, /, %).
// Store the returned result in a variable and display it using console.log().
// Instructions: Practice on your own, understand the logic, and make sure all five operations work correctly.