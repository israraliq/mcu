const name = "ali";
let age = 20;
age = 21
console.log(name);
console.log(age);
let temp = 20;
if(temp >= 35) {
    console.log("aaj bohat garme hy")
} else {
    console.log("aaj moosam acha hy")
}
for(let i = 11; i <= 18; i++) {
    console.log(i);
}
const Name = "sana"
let count = 1
while(count <= 5) {
    console.log(Name);
    count++
}

function checkPass(marks) {
    if(marks >= 50){console.log("Pass");
    } else {
        console.log("Fail");
    }
}
  checkPass(70);
checkPass(35); 
// writing table
// let tableNumber = Number(prompt("5"))
// let startPoint = Number(prompt("1"))
// let endpoint = Number(prompt("10"))
// for (let i = startPoint; i <= endpoint; i++) {
//     console.log(tableNumber + "x" + i + "=" + (tableNumber*i))
// }
// even or odd kese check karte han
function checkevenOdd(limit) {
for (let i = 1; i <= limit; i++) {
        if(i % 2 === 0) {
            console.log(i + "Even");
        } else {
            console.log(i + "Odd");
        }
    }
}
checkevenOdd(5);
let tableno = 7;
let start = 1;
let endpoint = 10;
for(start; start<=10;start++){
console.log(tableno+"x"+start, "="+tableno*start);
}

        
    




