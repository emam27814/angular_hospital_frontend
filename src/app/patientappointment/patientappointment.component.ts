import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../services/appointment.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-patientappointment',
  templateUrl: './patientappointment.component.html',
  styleUrls: ['./patientappointment.component.scss']
})
export class PatientappointmentComponent implements OnInit {

  showAddForm = false;
  appointments: any[] = [];
  doctors: any[] = [];

  newAppointment: any = {
    appointmentDateTime: '',
    doctorId: '',
    reason: ''
  };

  constructor(private appointmentService: AppointmentService) { }

  ngOnInit(): void {
    this.loadAppointments();
    this.loadDoctors();
  }

  loadAppointments() {
    this.appointmentService.getMyAppointments().subscribe({
      next: (res) => {
        this.appointments = res;
      },
      error: (err) => {
        console.error('Error fetching appointments', err);
        Swal.fire('Error', 'Failed to load your appointments.', 'error');
      }
    });
  }

  loadDoctors() {
    this.appointmentService.getDoctors().subscribe({
      next: (res) => {
        this.doctors = res;
      },
      error: (err) => {
        console.error('Error fetching doctors', err);
      }
    });
  }

  getUpcomingAppointments() {
    return this.appointments.filter(a =>
      a.status === 'PENDING' || a.status === 'ACCEPTED'
    );
  }

  getPastAppointments() {
    return this.appointments.filter(a =>
      a.status === 'COMPLETED' || a.status === 'REJECTED'
    );
  }

  openAddForm() {
    this.showAddForm = true;
  }

  closeAddForm() {
    this.showAddForm = false;
  }

  bookAppointment() {
    if (!this.newAppointment.appointmentDateTime || !this.newAppointment.doctorId) {
      Swal.fire('Warning', 'Please select both date/time and a doctor.', 'warning');
      return;
    }

    const payload = {
      appointmentDateTime: this.newAppointment.appointmentDateTime,
      reason: this.newAppointment.reason,
      doctor: { id: this.newAppointment.doctorId }
    };

    this.appointmentService.createAppointment(payload).subscribe({
      next: () => {
        Swal.fire('Success', 'Appointment request sent successfully!', 'success');
        this.loadAppointments();
        this.closeAddForm();
        this.newAppointment = { appointmentDateTime: '', doctorId: '', reason: '' };
      },
      error: (err) => {
        console.error('Error booking appointment', err);
        Swal.fire('Error', 'Failed to book appointment. Please try again.', 'error');
      }
    });
  }
}
