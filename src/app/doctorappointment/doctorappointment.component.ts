import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../services/appointment.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-doctorappointment',
  templateUrl: './doctorappointment.component.html',
  styleUrls: ['./doctorappointment.component.scss']
})
export class DoctorappointmentComponent implements OnInit {

  appointments: any[] = [];
  isLoading = false;

  constructor(private appointmentService: AppointmentService) { }

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments() {
    this.isLoading = true;
    this.appointmentService.getMyDoctorAppointments().subscribe({
      next: (res) => {
        this.appointments = res;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching doctor appointments', err);
        Swal.fire('Error', 'Failed to load appointment requests.', 'error');
        this.isLoading = false;
      }
    });
  }

  getPendingAppointments() {
    return this.appointments.filter(a => a.status === 'PENDING');
  }

  getHistoryAppointments() {
    return this.appointments.filter(a =>
      a.status === 'ACCEPTED' || a.status === 'COMPLETED' || a.status === 'REJECTED'
    );
  }

  updateStatus(id: number, status: string) {
    const actionText = status === 'ACCEPTED' ? 'accept' : 'reject';
    const confirmColor = status === 'ACCEPTED' ? '#16a34a' : '#dc2626';

    Swal.fire({
      title: `Are you sure?`,
      text: `Do you want to ${actionText} this appointment request?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: confirmColor,
      cancelButtonColor: '#94a3b8',
      confirmButtonText: `Yes, ${actionText} it!`
    }).then((result: any) => {
      if (result.isConfirmed) {
        this.appointmentService.updateStatus(id, status).subscribe({
          next: () => {
            Swal.fire('Updated!', `Appointment has been ${status.toLowerCase()}.`, 'success');
            this.loadAppointments();
          },
          error: (err) => {
            console.error('Error updating status', err);
            Swal.fire('Error', 'Failed to update status.', 'error');
          }
        });
      }
    });
  }
}
