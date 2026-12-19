// console.log("JS CLASS 12")
// // --------------------JavaScript Sets ---------------------
// // A JavaScript Set is a collection of unique values.
// // Each value can only occur once in a Set.
// // The values can be of any type, primitive values or objects.

// //  Create a Set
const studentsName = new Set(["Ali", "Daniyal", "Zafir", "Ali",
    "Adil", "Basit", "Adil"])
console.log(studentsName)

// CHeck data type of studentData
console.log("Data type of set", typeof (studentsName))

// How to check size of set
console.log("Student name size", studentsName.size)

// How to add values in set
studentsName.add("Zain") // Can store Primitive values
studentsName.add("Ali") // Will not add this value because set only store unique value and "Ali" already exist in our Set.  
studentsName.add(123) // Can store Primitive values
studentsName.add(false) // Can store Primitive values
studentsName.add(undefined) // Can store Primitive values
studentsName.add(["JS", "Python", "Google sheets"]) // Can store Non Primitive values
studentsName.add({ name: "Ali", age: 20, city: "Karachi" }) //Can store Non Primitive values 

console.log("Student name after adding value in a set", studentsName)

// How to delete values in set
studentsName.delete("Daniyal")
console.log("Student name after deleting value in a set", studentsName)

// How to clear values in set
// studentsName.clear()
console.log("Student name after clearing value in a set", studentsName)

// Looping through a set
for (let value of studentsName) {
    console.log(value, studentsName)
}



// // --------------------- contact list ---------------------

let contactList = []

while (true) {
    let choice = prompt("If you want to save contact number press SAVE if delete press DELETE or agar kuch nahe karna to END press karo").toUpperCase()

    if (choice === "SAVE") {
        let contactName = prompt("Enter contact name")
        let contactPhoneNumber = prompt("Enter contact Phone number")
        console.log("Contact name", contactName)
        console.log("Contact Phone number", contactPhoneNumber)

        const contact = { userName: contactName, phoneNumber: contactPhoneNumber }
        console.log(contact)
        contactList.push(contact)
        console.log("Contact list", contactList)
        alert("User contact number has been saved sucessfully!")
        continue
    }

    else if (choice === "END") {
        alert("User abort(cancel) the contact list operation")
        break
    }

    else {
        alert("Only press SAVE for save DELETE for delete END for End Dont press any other key!")
        continue
    }

}
