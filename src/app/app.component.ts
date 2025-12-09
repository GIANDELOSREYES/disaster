import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
import { RouterModule, RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule,FormsModule, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class App {
title = signal('APPDEV Angular with Firebase Demonstration with Student ManagementSystem');

studentName = signal('');
studentAge = signal<number | null>(null);

students: any[] = [];

constructor(private firestore: Firestore) {
const studentsCollection = collection(this.firestore, 'students');
collectionData(studentsCollection, { idField: 'id' })
.subscribe(data => {
this.students = data; // Assign to array so Angular detects changes
});
}

addStudent() {
const name = this.studentName();
const age = this.studentAge();
if (name && age) {
const studentsCollection = collection(this.firestore, 'students');
addDoc(studentsCollection, { name, age });
this.studentName.set('');
this.studentAge.set(null);
}
}

deleteStudent(id: string) {
const studentDoc = doc(this.firestore, `students/${id}`);
deleteDoc(studentDoc);
}

updateStudent(id: string, newName: string, newAge: number) {
const studentDoc = doc(this.firestore, `students/${id}`);
updateDoc(studentDoc, { name: newName, age: newAge });
}
}
