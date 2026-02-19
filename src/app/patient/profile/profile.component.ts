import { Component, OnInit } from '@angular/core';

interface MedicalRecord {
  date: string;
  doctor: string;
  diagnosis: string;
  prescription: string;
}

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {

  patient = {
    id: 'P-10234',
    name: 'Ayesha Rahman',
    age: 29,
    gender: 'Female',
    bloodGroup: 'O+',
    phone: '+880 1712 345678',
    email: 'ayesha@gmail.com',
    address: 'Dhaka, Bangladesh',
    emergencyContact: 'Rahim Rahman (+880 1812 998877)'
  };

  presentRecord = {
    doctor: 'Dr. Ahmed',
    department: 'Cardiology',
    diagnosis: 'Hypertension',
    prescription: 'Amlodipine 5mg',
    nextVisit: '20 Jan 2026'
  };

  pastRecords: MedicalRecord[] = [];

  ngOnInit(): void {
    this.loadPastRecords();
  }

  loadPastRecords() {
    this.pastRecords = [
      {
        date: '15 Aug 2025',
        doctor: 'Dr. Rahman',
        diagnosis: 'Fever',
        prescription: 'Paracetamol'
      },
      {
        date: '10 Feb 2025',
        doctor: 'Dr. Hasan',
        diagnosis: 'Gastritis',
        prescription: 'Omeprazole'
      }
    ];
  }
}
