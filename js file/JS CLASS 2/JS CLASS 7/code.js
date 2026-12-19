// ------------ Function declaration goes top of the file (Hoisting)----------------
// function subtraction(value1,value2){
// let subtract = value1 - value2
// console.log("Subtraction answer = ", subtract)
// }
// -----------------------------------------------------------------------------------
console.log("JS CLASS 07")
// multiplication(5,10) //HOISTING 
// JavaScript Functions
let value1 = 10
let value2 = 20
let add = value1 + value2
console.log("Addition = ", add)

let number1 = 100
let number2 = 200
let sum = number1 + number2
console.log("Addition = ", sum)

let num1 = 1000
let num2 = 2000
let sums = num1 + num2
console.log("Addition = ", sums)

// WHY WE NEED FUNCTIONS IN JS
// Functions are reusable code blocks designed for particular tasks
// Functions are executed when they are called or invoked
// Functions are fundamental in all programming languages

// -------------------- Funtion Basic syntax ----------------
// function functionName(paramters){ //We recieve values as parameter
//     // function body
//     // code 
// }
// // Call/Invoke
// functionName(arguments) //We always pass values as arguments
// ------------------------------------------------------------------

// Example 01
function greet(){
    console.log("Hello adil")
}
// greet()
// greet()
// greet()

// ------- Example 02 (What are paramters and arguments in a function) -----------
// function greeting(userName){
//     console.log("Hello ! ", userName)
// }
// greeting("zain")
// greeting("Ali")
// greeting("Daniyal")


// Example 03
// function addition(value1,value2){
// console.log(value1,value2)
// let add = value1 + value2
// console.log("Answer of addtion = ", add)
// }
// addition(10,20)
// addition(100,200)
// addition(1000,2000)


// Example 04 (Value3 is default paramter)
// function multiplication(value2, value1, value3=1){ //value3 is a default paramter
//     console.log(value1,value2,value3)
// let multiply =  value1 * value2 * value3
// console.log("Multiplication = ",multiply)
// }
// multiplication(5,10) 
// multiplication(50,100)  


// --------------------- Hoisting in Function ----------------------
subtraction(50,20) //Hoisting

// In Hositing JS takes the function declaration to the top of the file 
// that is why we call a function before it declaration

// function declaration
function subtraction(value1,value2){
let subtract = value1 - value2
console.log("Subtraction answer = ", subtract)
}

// ---------------------------GUESS GAME -----------------------------
let secretNumber = Math.ceil(Math.random() * 10)
console.log("Secret Number", secretNumber)

while(true){
let guessNumber = prompt("Guess any number from 1 - 10")
console.log("Guess Number", guessNumber)

// Problem : 1 (If user cancels the game)
if(guessNumber === null){
    alert(`User cancelled the game !`)
    break
}
// Problem 2: If user does not enter any value
if(guessNumber === ""){
    alert("You haven't passed any value ! Please enter value from 1 - 10")
continue
}

guessNumber = Number(guessNumber)

// Problem 3: User should not able to pass value < 1 or > 10
if(guessNumber < 1 || guessNumber > 10){
alert(`Invalid numbers! You are allowed to pass number from  1 - 10`)
continue
}

// Problem 4: Restrict the user from entring string values
if(!Number.isInteger(guessNumber)){
    alert(`You have entered String ! String values are not allowed `)
continue
}


if(secretNumber > guessNumber){
    console.log(`You are entering small number please increase your number`)
}

else if(secretNumber < guessNumber){
    console.log(`You are entering large number please decrease your number`)
}
else{
    alert(`Congrats ! 🎉 Your guess number is matched You Won `)
    break
}

}
