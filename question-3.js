// เริ่มเขียนโค้ดตรงนี้
//ดึงข้อมูลจาก sever โดยใช้ fetch
let getUsers = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    //แปรงข้อมูลเป็น json เป็นข้อมูลดิบต้องแปลงเป็น array ก่อนโดยตัว json นี้จะทำให้
    const data = await response.json()
    return data; 
  };

  //callback ข้อมูลมาใช้
  async function getJohnData() {
    /* Start coding here 🤩 */
    try{
      let users = await getUsers();
      //ประกาศตัวแปร filtername มาก่อนเพื่อเก็บค่าจาก users ที่ดึงมาจากด้านบน
      const filterName = users
      //แนวคิดคือใช้ filter เข้าถึง name และตรวจจำนวนด้วย length
        .filter(user => user.name.length > 17)
      // ใช้ map เพื่อดึงแค่ชื่อออกมา
        .map(user => user.name);
        // console.log(filterName);
     return filterName
    }
    catch(error){
        console.error("เกิดข้อผิดพลาด:", error)
    }
  }
  // ลืมวิธีเรียกใช้ ใน runcode ออก Quokka ไม่ออกไม่แน่ใจว่าถูกไหมครับ
getJohnData()