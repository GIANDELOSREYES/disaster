import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-incident-report',
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './incident-report.component.html',
  styleUrl: './incident-report.component.css'
})
export class IncidentReportComponent {
date = signal<Date | null>(null);
location = signal('');
incidentType = signal('');
damageLevel = signal('');
remarks = signal('');


incident: any[] = [];

constructor(private firestore: Firestore) {
const Collection = collection(this.firestore, 'disaster_incidents');
collectionData(Collection, { idField: 'id' })
.subscribe(data => {
this.incident = data; // Assign to array so Angular detects changes
});
}

addRecord() {
const date = this.date();
const location = this.location();
const incidentType = this.incidentType();
const damageLevel = this.damageLevel();
const remarks = this.remarks();

if (location && incidentType) {
const Collection = collection(this.firestore, 'disaster_incidents');
addDoc(Collection, { date, location, incidentType,  damageLevel, remarks });
this.date.set(null);
this.location.set('');
this.incidentType.set('');
this.damageLevel.set('');
this.remarks.set('');
}
}

deleteRecord(id: string) {
const disasterDoc = doc(this.firestore, `disaster_incidents/${id}`);
deleteDoc(disasterDoc);
}

updateRecord(id:string, newDate: Date, newLocation: string, newIncidentType: string, newDamageLevel: string, newRemarks: string ) {
const studentDoc = doc(this.firestore, `disaster_incidents/${id}`);
updateDoc(studentDoc, { date:newDate, location:newLocation, incidentType:newIncidentType,  damageLevel:newDamageLevel, remarks:newRemarks});
}
}
