import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-evacuation-center',
  imports: [RouterModule,CommonModule, FormsModule],
  templateUrl: './evacuation-center.component.html',
  styleUrl: './evacuation-center.component.css'
})
export class EvacuationCenterComponent {


centerName = signal('');
barangay = signal('');
capacity = signal<Number | null>(null);
currentPopulation = signal<Number | null>(null);
status = signal('');


evacuation: any[] = [];

constructor(private firestore: Firestore) {
const Collection = collection(this.firestore, 'evacuation_centers');
collectionData(Collection, { idField: 'id' })
.subscribe(data => {
this.evacuation = data; // Assign to array so Angular detects changes
});
}

addRecord() {
const centerName = this.centerName();
const barangay = this.barangay();
const capacity = this.capacity();
const currentPopulation = this.currentPopulation();
const status = this.status();

if (centerName && barangay && status) {
const Collection = collection(this.firestore, 'evacuation_centers');
addDoc(Collection, { centerName, barangay, capacity,  currentPopulation, status });
this.centerName.set('');
this.barangay.set('');
this.capacity.set(null);
this.currentPopulation.set(null);
this.status.set('');
}
}

deleteRecord(id: string) {
const disasterDoc = doc(this.firestore, `evacuation_centers/${id}`);
deleteDoc(disasterDoc);
}

updateRecord(id:string, newcenterName: string, newbarangay: string, newcapacity: Number, newcurrentPopulation: Number, newstatus: string ) {
const Doc = doc(this.firestore, `evacuation_centers/${id}`);
updateDoc(Doc, { centerName: newcenterName, barangay: newbarangay, capacity: newcapacity,  currentPopulation:newcurrentPopulation, status: newstatus});
}

}
