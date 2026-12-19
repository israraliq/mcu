console.log("JS CLASS 05")
// Control flow statements
// 1) 1. Conditional Statements (Decision Making) 
// Example: if else if and else

// 2. Loops and Iteration (Repetition)
// console.log("Hello world")
// console.log("Hello world")
// console.log("Hello world")
// console.log("Hello world")
// console.log("Hello world")
// console.log("Hello world")
// console.log("Hello world")
// console.log("Hello world")
// console.log("Hello world")
// console.log("Hello world")

// Don't repeat yourself !
// Pre increment 
let x = 10
// console.log(++x) // x = x + 1 ----> x = 10 + 1 ---> x = 11
// console.log(++x) // 12
// console.log(++x) //13
// console.log(++x) //14
// console.log(++x) //15
// console.log(++x) //16
// console.log(x) // 16

// Post increment 
// console.log(x++) //10++ ---> 11
// console.log(x++) //11++ ---> 12
// console.log(x++)
// console.log(x++)
// console.log(x++)
// console.log(x++)
// console.log(x)

// LOOPS IN JS
// 1) initialization    let start = 1;
// 2) Condition         start <= 10
// 3) Post increment    start++

// FOR LOOP (Basic syntax)
// for(let start = 1; start<=10; start++){
//     // block (Loop body)
//     console.log("Hello world")
// }


// Example 01:
// start ---> Iterator (Loop chalanay wala)
// Iteration ----> No of times loop runs = 10
// for(let start = 1; start<=10; start++){
//     console.log("No of iterations", start)
// }


// // Example 02:
// for(let start = 10; start>=1; start--){
//     console.log("No of iterations", start)
// }



// Example 03:
// for(let start = 1; start<=10; start++){
// console.log("2 x ", start, "=", 2*start)
// }


// // Example 04 (Print table of 2 in reverse order)
// // ----- CLASS ACTIVITY -------
// for(let start = 1; start<=10;start++){
//     console.log("2 x ", start, "=", 2*start)
// }
// // in reverse order table of 2
// for(let start = 10; start>=1; start--){
// console.log("2 x ", start, "=", 2*start)
// }
// print table of 7
// for(let start = 1; start <= 10; start++){
//     console.log("7 x", start, "=", 7*start)
// }
for(let start = 10; start>=1; start--){
    console.log("7 x", start, "=", 7*start)
}





// Example 05 (Take user input to create the table)
// let userInput = Number(prompt("Batao konsa table banain ?"))
// let startPoint = Number(prompt("Kahaan sy start karein ?"))
// let endPoint = Number(prompt("Kahaan par stop karein ?"))
// if(startPoint < endPoint){
//     for(let start = startPoint; start<= endPoint; start++){
//         console.log(userInput, " x ", start, "=",  start * userInput)
//     }
// }
// else{
//     alert("End value large honi chaihyee start value sy iss issue ko resolve karo!")
// }


//-------------------LOGICAL AND OPERAOR----------------------
// LOGICAL AND && (EXAMPLE 01) 
// let age = Number(prompt("Apni age btao"))
// let isCitizen = prompt("Are you pakistani citizen (yes/no)").toUpperCase()
// console.log(isCitizen)
// if(age > 18 && isCitizen === "YES"){
//     console.log("Ap vote cast kar skty han")
// }
// else{
//     console.log("Ap vote cast nahe kar skty han")
// }

// LOGICAL OR || (EXAMPLE 02) 
let day = prompt("Enter day").toLowerCase()
if(day === "saturday" ||  day === "sunday"){
    console.log("It is  weekend")
}
else{
    console.log("Working day !")

}

// LOGICAL NOT ! (EXAMPLE 03) 
// let present = prompt("Is the student present? (yes/no)");
// if (!(present === "yes")) {
//     console.log("Student is absent.");
// } else {
//     console.log("Student is present.");
// }

console.log(!false) //true
console.log(!true) // false