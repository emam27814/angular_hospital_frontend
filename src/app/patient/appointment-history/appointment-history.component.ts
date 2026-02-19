import { Component, OnInit } from '@angular/core';

interface MedicalHistory {
  date: string;
  doctor: string;
  department: string;
  diagnosis: string;
  treatment: string;
  prescription: string;
  reportStatus: 'Completed' | 'Pending';
}

@Component({
  selector: 'app-appointment-history',
  templateUrl: './appointment-history.component.html',
  styleUrls: ['./appointment-history.component.scss']
})
export class AppointmentHistoryComponent implements OnInit {

  patient = {
    id: 'P-10234',
    name: 'Ayesha Rahman',
    age: 29,
    gender: 'Female',
    bloodGroup: 'O+'
  };

  medicalHistory: MedicalHistory[] = [];

  ngOnInit(): void {
    this.loadMedicalHistory();
  }

  loadMedicalHistory() {
    this.medicalHistory = [
      {
        date: '15 Dec 2025',
        doctor: 'Dr. Ahmed',
        department: 'Cardiology',
        diagnosis: 'Hypertension',
        treatment: 'Lifestyle modification',
        prescription: 'Amlodipine 5mg',
        reportStatus: 'Completed'
      },
      {
        date: '20 Aug 2025',
        doctor: 'Dr. Rahman',
        department: 'General Medicine',
        diagnosis: 'Fever',
        treatment: 'Rest & medication',
        prescription: 'Paracetamol',
        reportStatus: 'Completed'
      },
      {
        date: '10 Feb 2025',
        doctor: 'Dr. Hasan',
        department: 'Gastroenterology',
        diagnosis: 'Gastritis',
        treatment: 'Diet control',
        prescription: 'Omeprazole',
        reportStatus: 'Pending'
      }
    ];
  }
}
