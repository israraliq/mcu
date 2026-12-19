// UNDEFINED - DATA TYPE
let studentId
console.log("Student id is:- ", studentId)
console.log("Data type of student Id", typeof(studentId))

let number1 = 10 //Hard coded value
let number2 = 20 //Hard coded value
let add = number1 + number2
console.log("ADDITION = ", add)

// CONCATENATION
let str1 = "10" //Hard coded value
let str2 = "20" //Hard coded value
let concat = str1 + str2
console.log(typeof(str1), typeof(str2))
console.log("Concatenation = ", concat)

// ------ HOW TO TAKE USER INPUT IN JS ----------
//⚠️NOTE:- FOR USER INPUT MUST USE (PROGRAMIZ INTERPRETER) OR (VS CODE)
// let userInput1 = Number(prompt("Please enter value 01"))  
// let userInput2 = Number(prompt("Please enter value 02")) 
// let addition = userInput1 + userInput2
// console.log(userInput1, typeof(userInput1))
// console.log(userInput2, typeof(userInput2))
// console.log("Answer of addition", addition)

// ------ TYPE CONVERSION IN JS (EXPLICIT TYPE CONVERSION)---------
// 1) STRING -> NUMBER
let num1 = Number("100")
let num2 = parseInt("150.45")
let num3 = parseFloat("150.45")
let userName = Number("Ali ahmed")

console.log(num1, typeof(num1))
console.log(num2, typeof(num2))
console.log(num3, typeof(num3))
console.log(userName)

// 2) NUMBER -> STRING
let val1 = String(50)
let val2 = String(20.154)
let result = val1 + val2
console.log(val1, typeof(val1))
console.log(val2, typeof(val2))
console.log("Result", result)

// STRING -> BOOLEAN 
let fullName1 = Boolean("Ali ahmed")
let fullName2 = Boolean("")
let fullName3 = Boolean(" ")
let fullName4 = Boolean("false")
let fullName5 = Boolean("0")
console.log(fullName1)
console.log(fullName2)
console.log(fullName3)
console.log(fullName4)
console.log(fullName5)

// NUMBER -> BOOLEAN 
let bool1 = Boolean(0)
let bool2 = Boolean(1)
let bool3 = Boolean(1054)
console.log(bool1)
console.log(bool2)
console.log(bool3)
// BOOLEAN --> NUMBER
let booleanValue1 = Number(true)
let booleanValue2 = Number(false)

console.log(booleanValue1, typeof(booleanValue1))
console.log(booleanValue2, typeof(booleanValue2))


// JS PRACTISE EXAMPLES 
// --------- (IMPLICIT TYPE CONVERSION) --------
// EXAMPLE 01
let a = "Ali"
let b = "nadeem"
let c = 100
let d = 50
// let e = a + b + c + d 
let e = c+ d + a + b 
console.log(e)

// EXAMPLE 02
let z1 = "50"
let z2 = "40"
let z3 = z1 + z2
let z4 = z1 - z2
let z5 = z1 * z2
console.log("Concat", z3)
console.log("Concat", z4)
console.log("Concat", z5)

// EXAMPLE 03
let y1 = "Ali"
let y2 = "zain"
let y3 = y1 + y2
let y4 = y1 - y2
console.log("Concat", y3)
console.log("Concat", y4)


// ------ RULES FOR CREATING VARIABLES IN JAVASCRIPT --------

// 1. Special characters are not allowed except $ and _
let student_name = "Ali"; // ✅ Correct
let student$Email = "ali@gmail.com"; // ✅ Correct
let student1 = "Ahmed"; // ✅ Correct

// let student@name = "Ali"; // ❌ Error
// let student-name = "Ali"; // ❌ Error
// let student#name = "Ali"; // ❌ Error

console.log(student_name);
console.log(student$Email);
console.log(student1);

// 2. Variable names cannot start with a number
// let 1student = "Ali"; // ❌ Error
let student1Name = "Ali"; // ✅ Correct

// 3. Variable names are case-sensitive
let age = 20;
let Age = 25;
let AGE = 30;

console.log(age); // 20
console.log(Age); // 25
console.log(AGE); // 30

// 4. Do not use spaces in variable names
// let student name = "Ali"; // ❌ Error
let studentName2 = "Ali"; // ✅ Correct

// 5. Do not use reserved keywords as variable names
// let let = 10; // ❌ Error
let studentAge = 20; // ✅ Correct

// 6. Use meaningful variable names
let city = "Karachi";
let studentMarks = 90;

console.log(city);
console.log(studentMarks);


// ------------- NAMING CONVENTION -------------
// camelCase
let STUDENTEMAILADDRES = "zainahmedkhan@gmail.com"
// PascalCase
let StudentEmailAddress = "zainahmedkhan@gmail.com"
// snake_case
let student_email_address = "zainahmedkhan@gmail.com"








