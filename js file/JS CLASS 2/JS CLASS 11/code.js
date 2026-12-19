console.log("JS CLASS 11")

// ------------------------------ Array ------------------------------------------
// Array is a collection of index and values 
const studentData = ["Faisal", 19, true, 923265584515, "karachi", "Taha", 18, true, 9256155515, "Lahore"]
console.log(studentData)

// Aagar taha ka data array sy access karna ho to array my yah sb karna hoga means ky
// har aik index par jaa kar value ko access karna hoga line 10 - 14 dekho isi liye 
// sirf talha ka data hi access karna hy to iss sy acha hy talha ka alag object bna lo
console.log(studentData[5])
console.log(studentData[6])
console.log(studentData[7])
console.log(studentData[8])
console.log(studentData[9])

// Accessing values of an Array
console.log(studentData[4])

// ADD new value into an array
studentData[10] = "Zain"
console.log("Array after adding new value", studentData)

// Reassignment in an array
studentData[0] = "Mohammad faisal"
console.log("Array after updating value", studentData)

// Deleting item/element from an array
delete studentData[5]
console.log("ARRAY after deleting value", studentData)

// (OBJECTS IN JS) ---> Dictionaries in PYTHON 
// Object is a pair of key(Property) and values 
const user1 = {
    userName: "Faisal",                //userName (Key/Property hy) "Faisal"(value hy)
    age: 19,
    gender: "Male",
    city: "Karachi",
    phoneNumber: 9244514545154,
  
}

const user2 = {
    userName: "Taha",
    age: 20,
    gender: "Male",
    city: "Lahore",
    "phone Number": 9244514545154
}

// User 1 data (Faisal data)
console.log("Object 1",user1)
// User 2 data (Taha data)
console.log("Object 2",user2)

// ------------------------- Accessing values of an object -----------------------
// Method 1: Dot notation
console.log("User 01 City",user1.city)

// Method 2: Bracket notation
console.log("User 02 Age",user2["age"])
console.log("User 02 Phone number",user2["phone Number"])


// --------------------- Adding new key-value pairs -------------------------
user1.email = "faisal123@gmail.com" 
console.log("User 1 object after adding new key value", user1)

user2["email"] = "taha123@gmail.com"
console.log("User 2 object after adding new key value", user2)


// --------------------- Updating existing values --------------------------
user1.userName = "Mohammad faisal"
user2["userName"] = "Mohammad taha"

console.log("User 1 object after updating", user1)
console.log("User 2 object after updating", user2)


// ---------------------- Deleting properties ----------------------------
delete user1.age
delete user2["age"]

console.log("User 1 object after deletation", user1)
console.log("User 2 object after deletation", user2)

// ----------------------------- OBJECT METHODS IN JS -----------------------------
// Checking whether a key exists
let hasProperty1 = Object.hasOwn(user1,"gender")
console.log("User 1 has property of gender ?", hasProperty1)
let hasProperty2 = Object.hasOwn(user2,["gender"])
console.log("User 2 has property of gender ?", hasProperty2)
let hasProperty3 = Object.hasOwn(user1,"age")
console.log("User 1 has property of age ?", hasProperty3)


// Getting all keys and values

// Object.keys() method (Aik array bana kar dy ga jis my sirf keys hongi user1 ki)
let keys = Object.keys(user1)
console.log("User 01 keys", keys)

// Object.values() method (Aik array bana kar dy ga jis my sirf values hongi user1 ki)
let values = Object.values(user1)
console.log("User 01 values", values)

// ------------------------------JavaScript Objects Iterations-----------------------
// Will return the key of object on every iteration
for(let key in user1){
    console.log(key, user1[key])
}
