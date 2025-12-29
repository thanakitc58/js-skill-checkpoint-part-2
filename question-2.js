const students = [
  { name: "Alice", score: 42 },
  { name: "Bob", score: 55 },
  { name: "Charlie", score: 68 },
  { name: "David", score: 48 },
  { name: "Eve", score: 91 },
];

// เริ่มเขียนโค้ดตรงนี้
function studentsUpScore(students) {
  return students
  //ใช้ filter กรองคะแนนก่อนโดยเข้าถึง score
  .filter((item)=> item.score > 50)
  // ใช้ map ในการเพิ่มคะแนนให้คนที่มากกว่า 50 โดยเข้าถึง scre
  // 1.1 เพราะ คะแนนเดิม 100% บวกกับ คะแนนใหม่ 10%  = 110% ทำเป็นทศนิยมจะได้ 1.1
  .map((item) => (item.score*1.1))
  // ใช้ reduce รวมคะแนน
  .reduce((acc,cur)=> acc+cur,0)

  
}

console.log(`Total score is ${studentsUpScore(students)}`);
