import { Component } from '@angular/core';

@Component({
  selector: 'app-list-appointments',
  templateUrl: './list-appointments.component.html',
  styleUrls: ['./list-appointments.component.scss']
})
export class ListAppointmentsComponent {

  searchText = '';
  statusFilter = '';

  appointments = [
    { patient: 'Rahim Uddin', doctor: 'Dr. Kamal Hossain', department: 'Cardiology', date: '2025-01-05', time: '10:00 AM', status: 'confirmed' },
    { patient: 'Karim Mia', doctor: 'Dr. Hasan Ali', department: 'Orthopedics', date: '2025-01-06', time: '11:30 AM', status: 'pending' },
    { patient: 'Mitu Sultana', doctor: 'Dr. Samira Rahman', department: 'Gynecology', date: '2025-01-07', time: '09:45 AM', status: 'cancelled' },
    { patient: 'Jannat Ara', doctor: 'Dr. Enamul Haque', department: 'Dermatology', date: '2025-01-08', time: '02:00 PM', status: 'confirmed' },
    { patient: 'Salman Khan', doctor: 'Dr. S. Karim', department: 'Neurology', date: '2025-01-09', time: '01:15 PM', status: 'pending' },
    { patient: 'Tania Begum', doctor: 'Dr. M. Rahman', department: 'Cardiology', date: '2025-01-10', time: '03:30 PM', status: 'confirmed' },
    { patient: 'Nasir Uddin', doctor: 'Dr. N. Chowdhury', department: 'ENT', date: '2025-01-11', time: '11:00 AM', status: 'cancelled' },
    { patient: 'Anika Rahman', doctor: 'Dr. Atik Hossain', department: 'Pediatrics', date: '2025-01-12', time: '09:00 AM', status: 'pending' },
    { patient: 'Mahfuz Ahmed', doctor: 'Dr. Jalal Uddin', department: 'Surgery', date: '2025-01-13', time: '04:00 PM', status: 'confirmed' },
    { patient: 'Shamim Hossain', doctor: 'Dr. S. Akter', department: 'Neurology', date: '2025-01-14', time: '10:30 AM', status: 'confirmed' },
    { patient: 'Saima Islam', doctor: 'Dr. R. Khan', department: 'Orthopedics', date: '2025-01-15', time: '12:00 PM', status: 'pending' },
    { patient: 'Habib Ullah', doctor: 'Dr. T. Rahman', department: 'Dermatology', date: '2025-01-16', time: '01:45 PM', status: 'confirmed' },
    { patient: 'Samiha Noor', doctor: 'Dr. Zara Jahan', department: 'Gynecology', date: '2025-01-17', time: '09:15 AM', status: 'cancelled' },
    { patient: 'Alif Hasan', doctor: 'Dr. Manirul Islam', department: 'Cardiology', date: '2025-01-18', time: '03:00 PM', status: 'confirmed' }
  ];

  filteredAppointments() {
    return this.appointments.filter(a =>
      (a.patient.toLowerCase().includes(this.searchText.toLowerCase()) ||
       a.doctor.toLowerCase().includes(this.searchText.toLowerCase())) &&
      (this.statusFilter === '' || a.status === this.statusFilter)
    );
  }

}
