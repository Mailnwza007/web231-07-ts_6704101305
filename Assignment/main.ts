// นำเข้าโมดูลที่จำเป็น
import { Course } from './Course';
import { Student } from './Student';

// สร้างข้อมูลนักศึกษา 3 คน พร้อมรายวิชาและเกรด
const student1 = new Student("S001", "Joe");
student1.addCourse(new Course("Math", 80));     
student1.addCourse(new Course("Web Dev", 81)); 
student1.addCourse(new Course("Database", 75));
student1.addCourse(new Course("Algorithm", 60));

const student2 = new Student("S002", "Zoe");
student2.addCourse(new Course("Math", 70));     
student2.addCourse(new Course("Web Dev", 75)); 
student2.addCourse(new Course("Database", 75));
student2.addCourse(new Course("Algorithm",70));

const student3 = new Student("S003", "Zed");
student3.addCourse(new Course("Math", 70));     
student3.addCourse(new Course("Web Dev", 69)); 
student3.addCourse(new Course("Database", 70));
student3.addCourse(new Course("Algorithm", 60));


const students: Student[] = [student1, student2, student3];

// แสดงผลข้อมูลนักศึกษาทุกคนพร้อมเกรดเฉลี่ย
console.log("--- ข้อมูลนักศึกษาก่อนเพิ่มรายวิชา ---");
students.forEach(student => {
    console.log(`\nรหัสนักศึกษา: ${student.studentID}, ชื่อ: ${student.name}`);
    console.log("รายวิชา:", student.courses.map(course => `${course.name}: ${course.grade}`).join(", "));
    console.log(`เกรดเฉลี่ย: ${student.getAverage().toFixed(2)} (${student.getGradeLetter()})`); 
});

// เพิ่มรายวิชาและเกรด คนละ 1 รายวิชา
student1.addCourse(new Course("English", 89));
student2.addCourse(new Course("English", 76));
student3.addCourse(new Course("English", 94));

// แสดงผลข้อมูลนักศึกษาทุกคนพร้อมเกรดเฉลี่ย หลังจากเพิ่มรายวิชา
console.log("\n--- ข้อมูลนักศึกษาหลังจากเพิ่มรายวิชา ---");
students.forEach(student => {
    console.log(`\nรหัสนักศึกษา: ${student.studentID}, ชื่อ: ${student.name}`);
    console.log("รายวิชา:", student.courses.map(course => `${course.name}: ${course.grade}`).join(", "));
    console.log(`เกรดเฉลี่ย: ${student.getAverage().toFixed(2)} (${student.getGradeLetter()})`);
});