import { Component } from '@angular/core';

@Component({
  selector: 'app-manage-appointments',
  templateUrl: './manage-appointments.component.html',
  styleUrls: ['./manage-appointments.component.scss']
})
export class ManageAppointmentsComponent {

  isFormOpen = false;

  appointments = [
    {
      patient: 'Rahim Miah',
      doctor: 'Dr. Karim',
      department: 'Cardiology',
      date: '2025-01-15',
      time: '10:30',
      status: 'confirmed'
    },
    {
      patient: 'Selina Akter',
      doctor: 'Dr. Jahan',
      department: 'Neurology',
      date: '2025-01-17',
      time: '12:00',
      status: 'pending'
    },
    {
      patient: 'Hasan Ali',
      doctor: 'Dr. Rahim',
      department: 'Orthopedic',
      date: '2025-01-21',
      time: '09:15',
      status: 'cancelled'
    }
  ];

  newAppointment = {
    patient: '',
    doctor: '',
    department: '',
    date: '',
    time: '',
    status: 'pending'
  };

  openForm() {
    this.isFormOpen = true;
  }

  closeForm() {
    this.isFormOpen = false;
  }

  addAppointment() {
    this.appointments.push({ ...this.newAppointment });
    this.closeForm();

    this.newAppointment = {
      patient: '',
      doctor: '',
      department: '',
      date: '',
      time: '',
      status: 'pending'
    };
  }

}
