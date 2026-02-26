// CRUD Object

// Cách khai báo
let person = {};
console.log(typeof person); //object

let person_v2 = {
    fullName: "Huy",
    age: 18,
};

// Read
// Dot notation , bracket notation

// Dot 
console.log(`Tên của bạn là : ${person_v2.fullName}`);
// Bracket
console.log(`Tên của bạn theo cách 2 là :${person_v2[`fullName`]}`)

