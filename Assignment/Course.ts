// ประกาศคลาส Course
export class Course {
    // กำหนด property ของคลาส Course
    name: string; // ชื่อวิชา
    grade: number; // เกรด (number)

    // สร้าง Constructor สำหรับคลาส Course
    constructor(name: string, grade: number) {
        this.name = name; // กำหนดค่าให้กับ property name
        this.grade = grade; // กำหนดค่าให้กับ property grade
        
    }
}