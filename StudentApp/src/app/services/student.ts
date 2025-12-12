import { Injectable } from '@angular/core';
import { Student } from '../models/Student';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  students: Student[] = [
    {
      name: "Sharanya",
      class: "9",
      gender: "Female",
      hasHobby: true,
      hobby: "Meditation",
      favoriteSubject: "Math"
    },
    {
      name: "Harshitha",
      class: "6",
      gender: "Female",
      hasHobby: false,
      hobby: "",
      favoriteSubject: "Science"
    }
  ];
   addStudent(student: Student) {
    this.students.push(student);
  }

  getStudents() {
    return this.students;
  }
}