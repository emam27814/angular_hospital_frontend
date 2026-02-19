import { Component, OnInit } from '@angular/core';

interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instruction: string;
}

@Component({
  selector: 'app-patientprescription',
  templateUrl: './patientprescription.component.html',
  styleUrls: ['./patientprescription.component.scss']
})
export class PatientprescriptionComponent implements OnInit {

  prescription = {
    prescriptionId: 'RX-2026-0012',
    date: '18 Jan 2026',
    hospitalName: 'MediCare Hospital',
    doctorName: 'Dr. Ahmed Hossain',
    department: 'Cardiology',
    diagnosis: 'Hypertension',
    advice: 'Reduce salt intake, exercise daily, and monitor BP regularly.',
    followUpDate: '20 Feb 2026',
    status: 'Active'
  };

  patient = {
    name: 'Ayesha Rahman',
    age: 29,
    gender: 'Female',
    bloodGroup: 'O+',
    patientId: 'P-10234'
  };

  medicines: Medicine[] = [];

  ngOnInit(): void {
    this.loadMedicines();
  }

  loadMedicines() {
    this.medicines = [
      {
        name: 'Amlodipine',
        dosage: '5 mg',
        frequency: 'Once daily',
        duration: '30 days',
        instruction: 'After breakfast'
      },
      {
        name: 'Losartan',
        dosage: '50 mg',
        frequency: 'Once daily',
        duration: '30 days',
        instruction: 'At night'
      }
    ];
  }
}
