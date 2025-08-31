interface employees  {
    id: number;    // เลข
    name: string;    // ชื่อ
    position: string;  // ตำแหน่ง
    salary: number;       //    เงินเดือร
}

const employees1_MEMBERS: employees[] = [
{ id: 1, name: "Alan", position: "หัวหน้า", salary: 30000 },
{ id: 2, name: "bob", position: "ลูกน้อง", salary: 15000 },
{ id: 3, name: "jo", position: "ลูกน้อง2", salary: 15000 },];


function findEmployeeByName(name: string): employees | undefined {
    const q = name.trim().toLowerCase();
    return employees1_MEMBERS.find(m =>
        m.name.toLowerCase() === q 
    );
}

console.log("รายชื่อพนักงาน:");
employees1_MEMBERS.forEach(m => {
    console.log(`เลข ${m.id} ชื่อ (${m.name}) ตำแหน่ง ${m.position}  เงินเดือน ${m.salary}`);
});



const memberJoe = findEmployeeByName("Joe");
if (memberJoe) {
    console.log(`พบสมาชิกชื่อ Joe: ${memberJoe.name} (${memberJoe.name})`);
} else {
    console.log("ไม่พบสมาชิกชื่อ Joe");
}
  