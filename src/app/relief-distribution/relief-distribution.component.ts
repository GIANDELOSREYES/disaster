import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-relief-distribution',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './relief-distribution.component.html',
  styleUrl: './relief-distribution.component.css'
})
export class ReliefDistributionComponent {
date = signal<Date | null>(null);
barangay = signal('');
numberOfFamilies = signal<Number | null>(null);
reliefItems = signal('');
distributedBy = signal('');


relief: any[] = [];

constructor(private firestore: Firestore) {
const Collection = collection(this.firestore, 'relief_distribution');
collectionData(Collection, { idField: 'id' })
.subscribe(data => {
this.relief = data; // Assign to array so Angular detects changes
});
}

addRecord() {
const date = this.date();
const barangay = this.barangay();
const numberOfFamilies = this.numberOfFamilies();
const reliefItems = this.reliefItems();
const distributedBy = this.distributedBy();

if (barangay&&numberOfFamilies&&reliefItems) {
const Collection = collection(this.firestore, 'relief_distribution');
addDoc(Collection, { date, barangay, numberOfFamilies,  reliefItems, distributedBy });
this.date.set(null);
this.barangay.set('');
this.numberOfFamilies.set(null);
this.reliefItems.set('');
this.distributedBy.set('');
}
}

deleteRecord(id: string) {
const disasterDoc = doc(this.firestore, `relief_distribution/${id}`);
deleteDoc(disasterDoc);
}

updateRecord(id:string, newDate: Date, newbarangay: string, newnumberOfFamilies: Number, newreliefItems: string, newdistributedBy: string ) {
const Doc = doc(this.firestore, `relief_distribution/${id}`);
updateDoc(Doc, {date: newDate, barangay:newbarangay, numberOfFamilies:newnumberOfFamilies,  reliefItems:newreliefItems, distributedBy:newdistributedBy });
}

}
