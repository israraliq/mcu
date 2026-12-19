console.log("JS CLASS 09")
// PRIMITIVE DATA TYPES
let studentName = "Ali ahmed" //string
let age = 20 // Number
let isMale = true // boolean
let studentId //undefined


// ARRAY (JS)  ---> PYTHON(Lists)
const studentNames = ["Ali ahmed", "Baber", "Adil", "Nadeem"]
console.log(studentNames)

// Indexing (Always starts from 0)
// Syntax: How to find elements using index(position) of a element varaibleName[indexNumber]
console.log("Student 2 name: ", studentNames[1])
console.log("Student 3 name: ", studentNames[2])

// Length (Property)
console.log("No of Registered students: ", studentNames.length)

// REASSIGNMENT IN AN ARRAY
console.log("Before reassignment", studentNames)
studentNames[1] = "Baber sadat"
studentNames[2] = "Adil Nadeem"
console.log("After reassignment", studentNames)

// ------------------------ Array methods in JS -----------------------------------
const fruits = ["Apples", "Mango", "Kiwi", "Pineapple", "Apricot"]

// pop() Removes the last element from an array
fruits.pop()
console.log("Pop method", fruits)

// push() Appends new elements to the end of an array
fruits.push("Banana")
console.log("Push method", fruits)

// shift() Removes the first element from an array
fruits.shift()
console.log("shift method", fruits)

// unshift() Inserts new elements at the start of an array
fruits.unshift("Grapes")
console.log("shift method", fruits)

// SPLICE METHOD
// Using splice() to Remove Elements
fruits.splice(2,2)
console.log("splice method", fruits)
// The splice() method can be used to add new items to an array:
// fruits.splice(2,1,"Avocado","Pomegranate")
// fruits.splice(2,0,"Avocado","Pomegranate")
console.log("splice method ", fruits)

// SLICE METHOD 
// The slice() method slices out a piece of an array into a new array:
// const newArray = studentNames.slice(1,3)
const newArray = studentNames.slice(1)
console.log("Orignal array", studentNames)
console.log("New array", newArray)

// JavaScript Array concat()
const myGirls = ["Cecilie", "Lone"];
const myBoys = ["Emil", "Tobias", "Linus"];

const mergedArray = myGirls.concat(myBoys, studentNames)
console.log("Combined array", mergedArray)


//--------------------------- Iteration methods ---------------------------------
const cars = ['BMW', 'Volvo', 'Mini',"Cultus"];

// The for...of Loop (Recommended)
// The for...of statements hands you the array values.
console.log(cars[0], typeof(cars[0]))
for(let carName of cars){
    console.log(carName.toLowerCase())
}

// The for...in Loop (Not Recommended)
// The for...in statements hands you the array indexes.
for(let index in cars){
    // Loop body
    console.log("Index no", index)
}




// ------------------------------  LET VS CONST -----------------------------------
// --------------- Example of let keyward (Redeclaration example)-------------------
//Redeclaration is not allowed using let and const keyward

// Example of let keyward
// let x = 10
// let x = 20 //redeclaration is not allowed using let keyward
// console.log(x)

// Example of const keyward
// const y = 10
// const y = 20 //redeclaration is not allowed using const keyward
// console.log(y)


// --------------- Example of let keyward (Reassignment example)--------------------
// console.log("Before initialization", i) // TDZ(Temporal dead zone)  Cannot access 'i' before initialization
let i = 100
console.log("Before reassignment", i)
i = 200 //reassignment is allowed in let keyward
console.log("After reassignment", i)


// console.log("Before initialization", pieValue) //Cannot access 'pieValue' before initialization
const pieValue = 3.142
console.log("Before reassignment", pieValue)
// pieValue = 4 // Uncaught TypeError: Assignment to constant variable
console.log("After reassignment", pieValue)
