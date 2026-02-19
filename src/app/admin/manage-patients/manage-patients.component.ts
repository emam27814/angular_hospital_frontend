import { Component } from '@angular/core';

@Component({
  selector: 'app-manage-patients',
  templateUrl: './manage-patients.component.html',
  styleUrls: ['./manage-patients.component.scss']
})
export class ManagePatientsComponent {

  // Modal control
  isModalOpen = false;

  // Demo Patients
  patients = [
    { name: 'Rahim Mia', age: 35, phone: '01711-223344', condition: 'Fever', status: 'admitted' },
    { name: 'Karim Uddin', age: 50, phone: '01888-112233', condition: 'Heart Issue', status: 'critical' },
    { name: 'Rina Begum', age: 28, phone: '01922-556677', condition: 'Pregnancy Checkup', status: 'released' },
    { name: 'Shahin Alom', age: 45, phone: '01655-334455', condition: 'Accident Injury', status: 'admitted' }
  ];

  // New Patient Model
  newPatient = {
    name: '',
    age: null,
    phone: '',
    condition: '',
    status: 'admitted'
  };

  // Open Modal
  openAddPatient() {
    this.isModalOpen = true;
  }

  // Close Modal
  closeAddPatient() {
    this.isModalOpen = false;
    this.resetForm();
  }

  // Add Patient to Table
  addPatient() {
    // this.patients.push({...this.newPatient});
    this.closeAddPatient();
  }

  // Reset form
  resetForm() {
    this.newPatient = {
      name: '',
      age: null,
      phone: '',
      condition: '',
      status: 'admitted'
    };
  }
}
