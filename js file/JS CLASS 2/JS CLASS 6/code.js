console.log("JS CLASS 06")
// For loop
// for(let start = 1; start<=10; start++){
// console.log("No of iterations", start)
// }
// ---------- While Loop (Basic syntax) ----------
// let start = 0               //1) initilization
// while(condition){           //2) Condition
//     //Block (loop body)       // 3) Loop body
//     //statement console.log(start)
//     start++                 //Post increment
// }

// Question: 1 (Print number from 1 - 10)
// let start = 1
// while(start <= 10){
//     console.log(start)
//     start++
// }

// // Question: 2 (Print number from 100 - 50)
// let start = 100
// while(start >= 50){
//     console.log(start)
//     start--
// }

// // Question: 3 (Print the table of 5)
let start = 5
for(start>=1){
    console.log("5 x", start, "=", start * 5)
    start--
}


for( let a=1 ;  a<=3  ;a++   ){
console.log(a);
}

while()

// Question: 4 (Create a table by taking user input)
// let userTable = Number(prompt("Konsa table banain ?"))
// let startPoint = Number(prompt("Table kahaan sy start karein"))
// let endPoint = Number(prompt("Table kahaan par end karein"))

// let start = startPoint
// if(startPoint < endPoint){
//     while(start<=endPoint){
//         console.log(userTable, "x", start, "=", start * userTable)
//         start++
//     }
// }
// else{
//     alert("Start point ki value small honi cahihyee end point sy usy fix karo !")
// console.log("Start point ki value small honi cahihyee end point sy usy fix karo !")
// }


// The Break Statement
// The break statement "jumps out" of loops and switches.
// The break statement terminates the execution of a loop or a switch statement.
// let start = 1
// while(start <= 10){
//     console.log(start)
//     if(start === 5){
//         break
//     }
//     start++
// }

// The Continue Statement
// The continue statement skips the current iteration in a loop.
// Question: Skip 15 and 18 from the iteration

// let start = 10
// while(start <= 20){
//     if(start === 15 || start === 18){
//         start++ 
//         continue
//     }
//     console.log(start) //19
//     start++
// }



// =====================================
// 1. Equal to (==)
// Compares values after type conversion
// =====================================

// console.log(5 == 5);            // true  - Same values
// console.log(5 == "5");           // true  - String converts to number
// console.log(10 == "10");         // true  - Same value after conversion
// console.log(true == 1);          // true  - true converts to 1
// console.log(true == 112);        // false - 1 is not equal to 112
// console.log(false == 0);         // true  - false converts to 0
// console.log(true == "true");     // false - 1 is not equal to NaN
// console.log(false == "false");   // false - 0 is not equal to NaN
// console.log("JS" == "JS");       // true  - Same strings


// =====================================
// 2. Strict equal to (===)
// Compares both value and data type
// =====================================

// console.log(5 === 5);            // true  - Same value and type
// console.log(5 === "5");          // false - Number vs string
// console.log("10" === "11");      // false - Different strings
// console.log("10" === "10");      // true  - Same strings
// console.log(true === 1);         // false - Boolean vs number
// console.log(false === 0);        // false - Boolean vs number
// console.log(true === "true");    // false - Boolean vs string
// console.log(false === "false");  // false - Boolean vs string
// console.log("JS" === "JS");      // true  - Same value and type


// =====================================
// 3. Not equal to (!=)
// Returns true if values are different
// Converts types before comparing
// =====================================

// console.log(5 != 10);            // true  - Different values
// console.log(5 != "5");           // false - Equal after conversion
// console.log(5 != "10");          // true  - Different values
// console.log(true != 1);           // false - true converts to 1
// console.log(false != 1);          // true  - 0 is not equal to 1


// =====================================
// 4. Strict not equal to (!==)
// Returns true if value OR type differs
// Does not convert types
// =====================================

// console.log(5 !== 5);            // false - Same value and type
// console.log(5 !== "5");          // true  - Number vs string
// console.log(5 !== "10");         // true  - Different values and types
// console.log(true !== 1);         // true  - Boolean vs number
// console.log(false !== 0);        // true  - Boolean vs number
// console.log("JS" !== "JS");      // false - Same value and type


// =====================================
// 5. Greater than (>)
// Checks if the left value is greater
// than the right value
// =====================================

// console.log(10 > 5);             // true  - 10 is greater than 5
// console.log(5 > 10);             // false - 5 is not greater than 10
// console.log(5 > 5);              // false - Values are equal
// console.log(20 > 15);            // true  - 20 is greater than 15


// =====================================
// 6. Less than (<)
// Checks if the left value is smaller
// than the right value
// =====================================

// console.log(5 < 10);             // true  - 5 is less than 10
// console.log(10 < 5);             // false - 10 is not less than 5
// console.log(5 < 5);              // false - Values are equal
// console.log(3 < 8);              // true  - 3 is less than 8


// =====================================
// 7. Greater than or equal to (>=)
// Checks if the left value is greater
// than OR equal to the right value
// =====================================

// console.log(10 >= 5);            // true  - 10 is greater than 5
// console.log(5 >= 5);             // true  - Values are equal
// console.log(3 >= 5);             // false - 3 is less than 5
// console.log(20 >= 20);           // true  - Values are equal


// =====================================
// 8. Less than or equal to (<=)
// Checks if the left value is smaller
// than OR equal to the right value
// =====================================

// console.log(5 <= 10);            // true  - 5 is less than 10
// console.log(5 <= 5);             // true  - Values are equal
// console.log(10 <= 5);            // false - 10 is greater than 5
// console.log(15 <= 20);           // true  - 15 is less than 20