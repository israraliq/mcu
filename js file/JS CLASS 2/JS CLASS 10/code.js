console.log("JS CLASS 10")

// Concat method (Combines the array)
const skills = ["Ms excel", "Word", "Javascript", "Powerpoint"]
const myGirls = ["Cecilie", "Lone"];
const myBoys = ["Emil", "Tobias", "Linus"];

const combinedArray = myGirls.concat(myBoys, skills)
console.log("Merged or combined array", combinedArray)


// at() method
// Returns the element/item located at the specified index.
console.log(skills[2])
console.log(skills[-1])
// const value = skills.at(1)
const value = skills.at(-1) 
// const value = skills.at(-5)
console.log(value)


// TYPE CONVERSION ----> CONVERT ARRAY ---> STRING
// toString()
const arrToStr = skills.toString()
console.log("ARRAY TO STRING USING toString()", arrToStr)
console.log("Orignal array", skills)

// join() CONVERT ARRAY ---> STRING
const arrayToString = skills.join()
console.log("ARRAY TO STRING USING join()", arrayToString)
console.log("Orignal array", skills)

// split() Convert String to array
console.log("Before array conversion", arrayToString)
const stringToArray = arrayToString.split(",")
console.log("String converted to array", stringToArray)

// ------------------------------ SORTING IN ARRAY ---------------------------------
const fruits = ["Apple", "Mango", "Orange", "Grapes", "Kiwi", "Banana"]
// const sortedArray = fruits.sort() //Modifies the orignal array
const sortedArray = fruits.toSorted() //It does not Modifies the orignal array (Use this)
console.log("Sorted Array", sortedArray)
console.log("Orignal Array", fruits)

// const reversedArray = fruits.reverse()
const reversedArray = fruits.toReversed()
console.log("Reversed Array", reversedArray)
console.log("Orignal Array", fruits)

// Reminder: Now you will use tospliced() in place of splice() because tospliced() does
// not modify the orignal array

// --------------------------- SORTING IN NUMBERS -------------------------------
const ages = [10, 20, 90, 50, 30, 40, 70, 60, 100, 80]
const sortAges = ages.toSorted((a,b)=>{
    // return a - b //Sort Ascending order
    return b - a //Sort Decending order
})
console.log(sortAges)


// --------------------------- JS SEARCHING METHOD ----------------------------------
// const cars = ["BMW", "VOLVO", "MINI", "CULTUS", "MINI", Log in
// CREATE AN ARRAY OF CARS
// const cars = ["BMW", "VOLVO", "MINI", "CULTUS", "MINI",]
const cars = [
    "BMW",
    "VOLVO",
    "MINI",
    "CULTUS",
    "MINI",
    "TOYOTA",
    "HONDA",
    "SUZUKI",
    "MINI",
    "SUZUKI",
];

console.log(cars);
// indexOf() //Returns the index of the first occurrence of a value in an array,if element not find will return -1
// const indexNumber = cars.indexOf("MINI")
// const indexNumber = cars.indexOf("Mini") //JavaScript array searching methods are case-sensitive will return -1 is value is not found due to small case of Mini
const indexNumber = cars.indexOf("MINI", 3) //Now indexof() will start searching MINI from index 3 and will skip the MINI on index 2 and will find MINI on index 4
console.log(indexNumber)


// lastIndexOf() //Returns the index of the last occurrence of a specified value in an array, or -1 if it is not present
// const indexNumber = cars.lastIndexOf("MINI")
// const indexNumber = cars.lastIndexOf("Mini") //JavaScript array searching methods are case-sensitive will return -1 is value is not found due to small case of Mini
// console.log(indexNumber)

//includes() will return true if array has a certain element if not will return false
// const isFound = cars.includes("VOLVO")
// const isFound = cars.includes("volvo") //JavaScript array searching methods are case-sensitive will return false is value is not found due to small case of volvo
const isFound = cars.includes("MINI",5) //includes() will start searching MINI from index 5 and will skip the MINI on index 2 and index 4 will find MINI on index 8
console.log(isFound)

// ------------------------------JavaScript Array Iterations-----------------------
const car = ['BMW', 'Volvo', 'Mini', "Cultus"];
// The for...of Loop (Recommended)
// The for...of statements hands you the array values.
for(let carName of car){
    console.log(carName)
}

// The for...in Loop (Not Recommended)
// The for...in statements hands you the array indexes.
for(let index in car){
    console.log("Index no", index, "Car name", car[index])
}

