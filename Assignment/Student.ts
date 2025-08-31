// ประกาศคลาส Student
export class Student {
  studentID: string;
  name: string;
  courses: Course[] = [];

  constructor(studentID: string, name: string) {
    this.studentID = studentID;
    this.name = name;
  }

    // Method: เพิ่มรายวิชาใหม่เข้าไปใน Array
    addCourse(course: Course): void {
        this.courses.push(course);
    }

    // Method: คำนวณเกรดเฉลี่ยรวม
    getAverage(): number {
        if (this.courses.length === 0) return 0;
        const totalGrade = this.courses.reduce((sum, course) => sum + course.grade, 0);
        return totalGrade / this.courses.length;
    }

    // Method: แปลงเกรดเฉลี่ยเป็นเกรดตัวอักษร
    getGradeLetter(): string {
        const average = this.getAverage();
        if (average >= 80) {
            return "A";
        } else if (average >= 75) {
            return "B+";
        } else if (average >= 70) {
            return "B";
        } else if (average >= 65) {
            return "C+";
        } else if (average >= 60) {
            return "C";
        } else if (average >= 55) {
            return "D+";
        } else if (average >= 50) {
            return "D";
        } else {
            return "F";
        }
    }
}