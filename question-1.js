const techupPeople = [
  { name: "Alice", age: 17 },
  { name: "Bob", age: 22 },
  { name: "Charlie", age: 16 },
];

const techcoolPeople = [
  { name: "David", age: 25 },
  { name: "Eve", age: 19 },
];

// เริ่มเขียนโค้ดตรงนี้
//รวมทั้ง 2 array 
let allTeac = [...techupPeople,...techcoolPeople]
// console.log(allTeac);

function filterPeople(people) { 
  // กรองโดยใช้ filter ระบุเข้าไปที่ age
  return people.filter((people) => people.age < 20)
  
}

console.log(filterPeople(allTeac));

